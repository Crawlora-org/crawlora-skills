import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const helper = "skills/epic-games-offer-research/scripts/promotions.py";
const window = (startDate, endDate) => ({ startDate, endDate });
const offer = (id, windows) => ({
  id, namespace: "ns", title: id,
  promotions: { promotionalOffers: [{ promotionalOffers: windows }] },
});
const input = (elements) => ({
  code: 200, data: { Catalog: { searchStore: { elements } } },
});
function run(data, at = "2026-12-28T12:00:00Z") {
  return spawnSync("python3", [helper, "--at", at], {
    input: JSON.stringify(data), encoding: "utf8",
  });
}

test("classifies half-open UTC windows and deduplicates identical offers", () => {
  const active = window("2026-12-28T10:00:00Z", "2026-12-28T14:00:00Z");
  const future = window("2026-12-29T00:00:00+02:00", "2026-12-30T00:00:00Z");
  const past = window("2026-12-27T00:00:00Z", "2026-12-28T12:00:00Z");
  const result = run(input([offer("a", [active, active, future, past, window("bad", null)])]));
  assert.equal(result.status, 0, result.stderr);
  const data = JSON.parse(result.stdout);
  assert.deepEqual(data.offers.map((o) => o.status), ["active", "upcoming"]);
  assert.equal(data.offers[1].start_utc, "2026-12-28T22:00:00+00:00");
  assert.equal(data.invalid_windows_or_ids, 1);
});

test("rejects unsuccessful responses and timezone-free observation times", () => {
  assert.equal(run({ code: 401 }).status, 2);
  assert.equal(run(input([]), "2026-12-28T12:00:00").status, 2);
});

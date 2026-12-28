import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const helper = "skills/epic-games-sale-research/scripts/sales.py";
const offer = (id, originalPrice, discountPrice, currencyCode = "USD", decimals = 2) => ({
  id, namespace: "ns", title: id, offerType: "BASE_GAME",
  price: { totalPrice: { originalPrice, discountPrice, currencyCode, currencyInfo: { decimals } } },
});
const response = (elements) => ({ code: 200, data: { Catalog: { searchStore: { elements } } } });
function run(data, args = []) {
  return spawnSync("python3", [helper, ...args], { input: JSON.stringify(data), encoding: "utf8" });
}

test("ranks paid markdowns within currency and scale, excluding free and duplicate offers", () => {
  const p = run(response([
    offer("a", 1000, 500), offer("b", 1000, 100), offer("b", 1000, 100),
    offer("free", 1000, 0), offer("full", 1000, 1000),
    offer("yen", 1000, 300, "JPY", 0), offer("unknown", null, 10),
  ]), ["--limit", "1"]);
  assert.equal(p.status, 0, p.stderr);
  const x = JSON.parse(p.stdout);
  assert.equal(x.groups["USD/2"][0].offer_id, "b");
  assert.equal(x.groups["USD/2"][0].markdown_percent, 90);
  assert.equal(x.groups["JPY/0"][0].current_minor, 300);
  assert.equal(x.excluded_or_duplicate, 4);
});
test("rejects errors and invalid limits", () => {
  assert.equal(run({ code: 429 }).status, 2);
  assert.equal(run(response([]), ["--limit", "0"]).status, 2);
});

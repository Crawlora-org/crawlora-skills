import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("..", import.meta.url));
const catalog = JSON.parse(readFileSync(join(root, "scripts/tools.json"), "utf8"));
const skills = ["fotmob-research", "multi-sport-match-research", "microsoft-store-research",
  "xbox-research", "deal-discovery-research", "substack-research", "google-finance-research",
  "company-ranking-research", "hiring-demand-analysis", "news-media-research",
  "sports-scores-research", "football-match-performance-analysis", "collectibles-market-research", "health-provider-research",
  "prescription-price-research", "rental-housing-research", "product-price-research",
  "travel-accommodation-research",
  "relocation-cost-comparison", "topic-demand-validation", "brand-mention-research", "reddit-stock-sentiment-research", "congressional-disclosure-research",
  "newsletter-topic-landscape", "football-player-comparison", "football-viewing-guide",
  "used-car-price-history-analysis", "investor-fit-research", "developer-talent-discovery",
  "institutional-ownership-research", "patent-landscape-analysis", "flight-itinerary-comparison",
  "book-market-positioning", "film-box-office-comparison", "streaming-availability-comparison",
  "forecast-consensus-comparison", "sec-insider-transaction-analysis", "chain-store-footprint-analysis",
  "app-privacy-disclosure-comparison", "game-price-history-research", "podcast-topic-landscape",
  "broadcast-coverage-comparison", "business-complaint-pattern-analysis", "open-source-project-shortlisting",
  "mlb-statcast-player-comparison", "cricket-player-team-comparison", "twitch-category-opportunity-research",
  "music-release-landscape", "nft-collection-liquidity-research", "creator-membership-comparison",
  "supply-chain-concentration-analysis", "job-posting-comparison", "app-release-feedback-analysis",
  "youtube-content-gap-analysis", "company-identity-reconciliation", "pet-care-provider-shortlisting",
  "cross-corpus-research", "medication-information-research", "sports-team-player-research",
  "flashscore-match-analysis", "serp-keyword-research", "sports-betting-research",
  "tiktok-research", "tiktok-trend-research", "prediction-markets-research",
  "ai-crawler-readiness", "casino-game-research", "fantasy-sports-research",
  "german-amateur-football-research", "horse-racing-research",
  "moto2-race-research",
  "moto3-race-research",
  "worldsbk-race-research",
  "consumer-product-opportunity", "company-fundamentals-comparison",
  "business-location-screening"];

test("changed workflow examples use allowed methods, routes, and real contract parameters", () => {
  const dir = mkdtempSync(join(tmpdir(), "crawlora-examples-"));
  try {
    // Intercept curl, including POST stdin; no production key or network request.
    writeFileSync(join(dir, "curl"), `#!${process.execPath}\n` +
      'const fs = require("node:fs"); console.log(JSON.stringify({ args: process.argv.slice(2), body: fs.readFileSync(0, "utf8") }));\n', { mode: 0o755 });
    for (const skill of skills) {
      const skillDir = join(root, "skills", skill);
      const source = readFileSync(join(skillDir, "SKILL.md"), "utf8");
      const examples = source.split("\n").filter(line => line.startsWith("scripts/crawlora.sh ") && !line.includes("|"));
      assert.ok(examples.length, `${skill} needs an executable example`);
      for (const example of examples) {
        const result = spawnSync("/bin/bash", ["-c", example], { cwd: skillDir, input: "", encoding: "utf8",
          env: { ...process.env, PATH: `${dir}:${process.env.PATH}`, CRAWLORA_API_KEY: "test-key" } });
        assert.equal(result.status, 0, `${skill}: ${example}: ${result.stderr}`);
        const { args, body } = JSON.parse(result.stdout);
        const path = args.at(-1).replace("https://api.crawlora.net/api/v1", "");
        const method = args.includes("-X") ? args[args.indexOf("-X") + 1] : "GET";
        const tool = catalog.find(tool => tool._http.method === method && tool._http.path === path);
        assert.ok(tool, `${method} ${path} must exist in the published catalog`);
        if (method === "GET") {
          const pairs = args.filter((_, index) => args[index - 1] === "--data-urlencode").map(value => {
            const separator = value.indexOf("=");
            return [value.slice(0, separator), value.slice(separator + 1)];
          });
          const keys = pairs.map(([key]) => key);
          for (const key of keys) assert.ok(tool._http.query.includes(key), `${tool.name}: unknown parameter ${key}`);
          for (const [key, value] of pairs) {
            const values = tool.inputSchema.properties[key]?.enum;
            if (values) assert.ok(values.some(allowed => String(allowed) === value), `${tool.name}: invalid ${key}=${value}`);
          }
          for (const key of tool.inputSchema.required) assert.ok(keys.includes(key), `${tool.name}: missing ${key}`);
        } else {
          const value = JSON.parse(body);
          const schema = tool.inputSchema.properties[tool._http.body];
          for (const key of Object.keys(value)) assert.ok(key in schema.properties, `${tool.name}: unknown body field ${key}`);
          for (const key of schema.required || []) assert.ok(key in value, `${tool.name}: missing ${key}`);
        }
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("game skills keep lookup permissions separate and resolve Map Genie path examples", () => {
  const cases = {
    "gta6-missables-guide": ["/gtabase/sections", "/gtabase/guides", "/gtabase/guide"],
    "gta6-completion-tracker": ["/gtabase/sections", "/gtabase/guide", "/gtabase/guide"],
    "gta6-radio-discovery": ["/gtabase/sections", "/gtabase/guide", "/spotify/tracks/search"],
    "gta6-mission-guide": ["/gtabase/sections", "/gtabase/guide", "/gtabase/guide", "/gtabase/guides"],
    "gta6-property-research": ["/gtabase/sections", "/gtabase/guide"],
    "gta6-map-explorer": ["/gtabase/map"],
    "gta6-vehicle-research": ["/gtabase/sections", "/gtabase/database", "/gtabase/item"],
    "game-map-explorer": ["/mapgenie/games", "/mapgenie/games/cyberpunk-2077/maps/night-city",
      "/mapgenie/maps/115/search", "/mapgenie/maps/115/data"],
  };
  const dir = mkdtempSync(join(tmpdir(), "game-examples-"));
  try {
    writeFileSync(join(dir, "curl"), '#!/bin/bash\nprintf "%s" "${!#}"\n', { mode: 0o755 });
    for (const [name, expected] of Object.entries(cases)) {
      const cwd = join(root, "skills", name);
      const env = { PATH: dir + ":" + process.env.PATH, CRAWLORA_API_KEY: "dummy", vehicle_path: "/gta-6/vehicles/example" };
      const examples = readFileSync(join(cwd, "SKILL.md"), "utf8").split("\n")
        .filter(line => line.startsWith("scripts/crawlora.sh "));
      assert.deepEqual(examples.map(example => {
        const [line] = example.split(" | ");
        const r = spawnSync("/bin/bash", ["-c", line], { cwd, env, encoding: "utf8" });
        assert.equal(r.status, 0, r.stderr);
        return r.stdout.replace("https://api.crawlora.net/api/v1", "");
      }), expected);
      for (const path of new Set([...Object.values(cases).flat(), "/mapgenie/maps/115/heatmaps"])) {
        if (expected.includes(path)) continue;
        const r = spawnSync("scripts/crawlora.sh", [path], { cwd, env });
        assert.notEqual(r.status, 0);
        assert.equal(r.stdout.length, 0);
      }
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("GTA VI route skips progress, resolves ties by ID and keeps spoilers local", () => {
  const dir = mkdtempSync(join(tmpdir(), "gta-stops-"));
  try {
    const done = join(dir, "done.txt");
    writeFileSync(done, "found\nremoved\n");
    const markers = [["start", 0], ["found", 1], ["b", -2], ["a", 2], ["c", 3], ["missing", null]]
      .map(([id, x]) => ({id, x, y: 0, category: "card", description: "spoiler"}));
    const run = category => spawnSync("python3", [join(root, "skills/gta6-map-explorer/scripts/stops.py"),
      category, "start", "--done", done, "--limit", "2"], {encoding:"utf8",
      input: JSON.stringify({data:{markers, categories:[{id:"card"}], updated:"today", attribution:"credit"}})});
    const r = run("card");
    assert.equal(r.status, 0, r.stderr);
    const result = JSON.parse(r.stdout);
    assert.deepEqual(result.stops.map(m => m.id), ["a", "c"]);
    assert.equal(result.missing_coordinates, 1);
    assert.deepEqual(result.unknown_done, ["removed"]);
    assert.equal(result.attribution, "credit");
    assert.ok(!r.stdout.includes("spoiler"));
    assert.notEqual(run("unknown").status, 0);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

function offlineGameHelper(skill, file, input, args = []) {
  return spawnSync("python3", [join(root, "skills", skill, "scripts", file), ...args],
    { input: JSON.stringify(input), encoding: "utf8" });
}

test("completion example separates thresholds, duplicates and unknown progress", () => {
  const text = readFileSync(join(root, "skills/gta6-completion-tracker/SKILL.md"), "utf8");
  const rows = JSON.parse(text.split("~~~json")[1].split("~~~")[0]);
  const run = data => offlineGameHelper("gta6-completion-tracker", "progress.py", data);
  const result = run([...rows, { name: "Extra", required: 1, completed: 2 }]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), {
    met: ["Extra"], remaining: [{name: "Card sets", needed: 2}, {name: "Chapters", needed: 3}],
    unverified: ["Optional tasks"]
  });
  for (const bad of [[...rows, rows[0]], [{...rows[0], ids: []}], [{...rows[0], completed: true}],
    [{...rows[1], ids: [""]}], [{...rows[0], required: -1}]]) {
    assert.notEqual(run(bad).status, 0);
  }
});

test("radio search keeps table boundaries, credits and station filter independent", () => {
  const table = station => '<h3 class="contentheading"><a>' + station + '</a></h3>' +
    '<table><tr><td><strong>A &amp; B</strong><span class="article-info">Artist (2026)</span></td></tr>' +
    '<tr><td><strong>Missing artist</strong></td></tr></table>';
  const run = html => offlineGameHelper("gta6-radio-discovery", "tracks.py", {data:{html}},
    ["--station", "flash", "--query", "artist B"]);
  const result = run(table("Flash FM") + table("Other"));
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), {station: "Flash FM", title: "A & B", artist: "Artist (2026)"});
  assert.equal(run(table("Other")).stdout, "");
  assert.notEqual(run("<p>unavailable</p>").status, 0);
});

test("game and travel examples exercise exactly the intended GET routes", () => {
  const workflows = {
    "steam-achievement-planner": ["/steam/search", "/steam/achievements", "/steam/guides", "/steam/guides/3854146440"],
    "rdr2-completion-tracker": ["/gtabase/sections", "/gtabase/guide"],
    "rdr2-horse-finder": ["/gtabase/sections", "/gtabase/database", "/gtabase/item"],
    "chess-opening-analysis": ["/chesscom/player/erik/games/archives", "/chesscom/player/erik/games/archive/2025/01"],
    "board-game-recommender": ["/boardgamegeek/game/13", "/boardgamegeek/recommendations/13", "/boardgamegeek/hotness"],
    "dota2-draft-research": ["/opendota/heroes", "/opendota/hero-matchups"],
    "flight-delay-research": ["/flightradar24/flights/history", "/flightaware/flight", "/flightaware/delays"],
    "japan-restaurant-discovery": ["/tabelog/areas", "/tabelog/search", "/tabelog/restaurant", "/tabelog/reviews"],
  };
  const dir = mkdtempSync(join(tmpdir(), "games-travel-"));
  try {
    writeFileSync(join(dir, "curl"), '#!/bin/bash\nprintf "%s" "${!#}"\n', {mode: 0o755});
    const env = { PATH: dir + ":" + process.env.PATH, CRAWLORA_API_KEY: "dummy" };
    for (const [name, expected] of Object.entries(workflows)) {
      const cwd = join(root, "skills", name);
      const examples = readFileSync(join(cwd, "SKILL.md"), "utf8").split("\n")
        .filter(line => line.startsWith("scripts/crawlora.sh "));
      assert.deepEqual(examples.map(line => {
        const r = spawnSync("/bin/bash", ["-c", line.split(" | ")[0]], {cwd, env, encoding:"utf8"});
        assert.equal(r.status, 0, r.stderr);
        return r.stdout.replace("https://api.crawlora.net/api/v1", "");
      }), expected, name);
      const other = name.startsWith("rdr2") ? "/gtabase/map" : "/gtabase/sections";
      for (const args of [[other], ["-X", "POST", expected[0], "{}"]]) {
        const denied = spawnSync("scripts/crawlora.sh", args, {cwd, env});
        assert.notEqual(denied.status, 0);
        assert.equal(denied.stdout.length, 0);
      }
    }
  } finally { rmSync(dir, {recursive:true, force:true}); }
});

test("flight history separates actual events, exclusions, estimates and route changes", () => {
  const leg = { flightNumber:"UA1", origin:{iata:"SFO"}, destination:{iata:"SIN"},
    scheduledDeparture:1000, actualDeparture:1900, scheduledArrival:5000, estimatedArrival:6500,
    status:{name:"landed"} };
  const flights = [leg, leg, {...leg, scheduledDeparture:2000, actualArrival:4940},
    {...leg, status:{name:"scheduled"}}, {...leg, divertedTo:"XYZ"}, {...leg, origin:{iata:"LAX"}}];
  const run = rows => offlineGameHelper("flight-delay-research", "delays.py",
    {data:{props:{flights:rows}}}, ["ua1", "sfo", "sin"]);
  const result = run(flights);
  assert.equal(result.status, 0, result.stderr);
  const summary = JSON.parse(result.stdout);
  assert.equal(summary.legs.length, 2);
  assert.equal(summary.departure.at_least_15_min_late, 1);
  assert.equal(summary.arrival.missing, 1);
  assert.equal(summary.arrival.median_minutes, -1);
  assert.equal(JSON.parse(run([leg]).stdout).arrival.median_minutes, null);
  assert.notEqual(run(null).status, 0);
});

test("chess archive groups by ECO, color and time class without double counting", () => {
  const game = {uuid:"1", rules:"chess", time_class:"rapid", pgn:'[ECO "B12"]\r\n',
    white:{username:"Hero",result:"win"}, black:{username:"Rival",result:"resigned"}};
  const games = [game, {...game, uuid:"2",white:{...game.white,result:"agreed"},black:{...game.black,result:"agreed"}},
    {...game, uuid:"3", time_class:"daily",pgn:"",white:{username:"Rival",result:"win"},
      black:{username:"Hero",result:"timeout"}}, {...game,uuid:"4",rules:"chess960"}];
  const result = offlineGameHelper("chess-opening-analysis","openings.py",
    [{data:{data:{games}}},{data:{data:{games:[game]}}}],["hero"]);
  assert.equal(result.status, 0, result.stderr);
  const {groups,skipped} = JSON.parse(result.stdout);
  assert.equal(groups.length,2);
  assert.deepEqual(groups.map(g => [g.color,g.eco,g.win_pct,g.score_pct]),
    [["black","unknown",0,0],["white","B12",50,75]]);
  assert.equal(skipped["other rules"],1);
  assert.equal(skipped["missing ID or duplicate"],1);
});

test("RDR2 example preserves unknown progress and distinct bounty IDs", () => {
  const source = readFileSync(join(root, "skills/rdr2-completion-tracker/SKILL.md"), "utf8");
  const result = offlineGameHelper("rdr2-completion-tracker","progress.py",
    JSON.parse(source.split("~~~json")[1].split("~~~")[0]));
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), {met:[],remaining:[
    {name:"Stranger missions", needed:3}, {name:"Bounties",needed:3}],unverified:["Chance encounters"]});
});

test("discovery skills execute their documented GET examples with catalog parameters", () => {
  const names = ["fortnite-island-analytics", "pokemon-go-event-planner", "pokemon-team-research",
    "mtg-card-legality", "valorant-team-analysis", "salary-benchmark-research", "flight-price-calendar",
    "f1-race-strategy-analysis", "camera-lens-comparison", "meme-origin-research"];
  const selected = JSON.parse(readFileSync(join(root, "scripts/skill-tools.json"), "utf8"));
  const dir = mkdtempSync(join(tmpdir(), "discovery-skills-"));
  try {
    writeFileSync(join(dir, "curl"), '#!/bin/bash\nprintf "%s\\n" "$@"\n', {mode:0o755});
    const env = {PATH: dir + ":" + process.env.PATH, CRAWLORA_API_KEY:"dummy"};
    for (const name of names) {
      const cwd = join(root, "skills", name);
      const tools = catalog.filter(t => selected[name].includes(t.name));
      const used = new Set();
      const examples = readFileSync(join(cwd, "SKILL.md"), "utf8").split("\n")
        .filter(line => line.startsWith("scripts/crawlora.sh "));
      for (const line of examples) {
        const r = spawnSync("/bin/bash", ["-c", line], {cwd, env, encoding:"utf8"});
        assert.equal(r.status, 0, r.stderr);
        const args = r.stdout.trim().split("\n");
        const path = args.at(-1).replace("https://api.crawlora.net/api/v1", "");
        const tool = tools.find(t => t._http.method === "GET" &&
          new RegExp("^" + t._http.path.replace(/\{[^}]+\}/g, "[^/]+") + "$").test(path));
        assert.ok(tool, line);
        used.add(tool.name);
        const keys = args.filter((_, i) => args[i-1] === "--data-urlencode").map(pair => pair.split("=")[0]);
        for (const key of keys) assert.ok(tool._http.query.includes(key), line + " " + key);
        for (const key of tool.inputSchema.required ?? []) {
          assert.ok(keys.includes(key) || tool._http.path.includes("{" + key + "}"), line + " missing " + key);
        }
      }
      assert.deepEqual([...used].sort(), [...selected[name]].sort());
      const denied = spawnSync("scripts/crawlora.sh", ["/steam/achievements", "appid=440"], {cwd, env});
      assert.notEqual(denied.status, 0);
      assert.equal(denied.stdout.length, 0);
    }
  } finally { rmSync(dir, {recursive:true, force:true}); }
});

test("calendar helper keeps trip basis, filters weekends and excludes unpriced dates", () => {
  const data = {origin:"A",destination:"B",market:"UK",currency:"GBP",trip_type:"return",fixed_departure:true,
    days:[{date:"2027-01-01",price:1},{date:"2027-01-02",price:130},{date:"2027-01-02",price:120},
      {date:"2027-01-03",price:null},{date:"2027-01-09",price:90}]};
  const run = () => offlineGameHelper("flight-price-calendar","dates.py",{data},
    ["2027-01-01","2027-01-09","--weekends"]);
  const r = run();
  assert.equal(r.status,0,r.stderr);
  const summary = JSON.parse(r.stdout);
  assert.equal(summary.unpriced_days,1);
  assert.equal(summary.fixed_departure,true);
  assert.deepEqual(summary.cheapest.map(d=>d.price),[90,120]);
  data.days[1].currency="USD";
  assert.notEqual(run().status,0);
});

test("salary cohort excludes duplicates and mismatched units and suppresses sparse percentiles", () => {
  const row = {country_id:254,job_family_slug:"engineer",level:"L4",salary_format:"gross",
    employment_type:"full_time",comp_perspective:"employee",user_currency:"USD",base_salary_currency:"USD"};
  const rows = [1,2,3,4,5].map(i=>({...row,uuid:"sample-"+i,base_salary:100*i,
    total_compensation:i===1 ? null : 200*i,is_redacted:i===2}));
  rows.push(rows[0],{...rows[0],uuid:"foreign",base_salary_currency:"CAD"},
    {...rows[0],uuid:"private",hidden:true},{...rows[0],uuid:"other",level:"L3"});
  const r=offlineGameHelper("salary-benchmark-research","benchmark.py",{data:{rows}},
    ["--family","engineer","--country","254","--level","L4","--currency","USD"]);
  assert.equal(r.status,0,r.stderr);
  const result=JSON.parse(r.stdout);
  assert.deepEqual(result.base_salary,{n:5,p25:200,median:300,p75:400});
  assert.deepEqual(result.total_compensation,{n:4});
  assert.equal(result.partially_redacted,1);
  assert.ok(!r.stdout.includes("sample-"));
});

test("stint pace excludes start, pit laps, invalid durations and other drivers", () => {
  const id={session_key:7,driver_number:16};
  const stints=[{...id,stint_number:1,lap_start:1,lap_end:7},{...id,stint_number:2,lap_start:8,lap_end:null}];
  const laps=[90,85,120,100,null,87,91].map((lap_duration,i)=>({...id,lap_number:i+1,lap_duration,is_pit_out_lap:i===3}));
  laps.push({...laps[1],driver_number:4,lap_duration:50});
  const pit=[{...id,lap_number:3}];
  const run=()=>offlineGameHelper("f1-race-strategy-analysis","pace.py",
    [{data:{stints}},{data:{laps}},{data:{pit}}],["7","16"]);
  const r=run();
  assert.equal(r.status,0,r.stderr);
  const result=JSON.parse(r.stdout);
  assert.deepEqual(result[0].laps_used,[2,6,7]);
  assert.equal(result[0].median_seconds,87);
  assert.equal(result[1].median_seconds,null);
  laps.push({...laps[1],lap_duration:50});
  assert.notEqual(run().status,0);
});

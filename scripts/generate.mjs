#!/usr/bin/env node
// Generate per-skill reference/ files and sync the bundled helper from tools.json.
//
// Source of truth: scripts/tools.json (vendored from the crawlora-mcp repo, itself
// generated from Crawlora's published API catalog). Each tool carries an `_http`
// block: { method, path, query[], pathParams[], body, group }.
//
// Run:  node scripts/generate.mjs          (writes files)
//       node scripts/generate.mjs --check   (parity check: exit 1 on any diff)
//
// Outputs:
//   skills/crawlora/reference/catalog.md                 (public-data groups/endpoints)
//   skills/<skill>/reference/endpoints.md                (that skill's groups)
//   skills/<skill>/scripts/crawlora.sh                   (generated helper)

import { readFileSync, writeFileSync, mkdirSync, readdirSync, chmodSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { selectTools } from "./select-tools.mjs";
import { endpointReferenceFiles } from "./reference-files.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHECK = process.argv.includes("--check");
const focusedSkills = JSON.parse(readFileSync(join(ROOT, "scripts/skill-tools.json"), "utf8"));

const tools = JSON.parse(readFileSync(join(ROOT, "scripts/tools.json"), "utf8"));
const all = Array.isArray(tools) ? tools : tools.tools || Object.values(tools)[0];

// Skill → list of _http.group names it covers. The umbrella skill covers all.
const SKILLS = {
  "product-price-research": [
    "Amazon",
    "eBay",
    "Shopify",
    "Shop.app",
    "Target",
    "Costco",
    "Zalando",
    "Walmart",
    "H&M",
    "Kohl's",
    "Lululemon",
    "Macy's",
    "Nike",
    "Old Navy",
    "Sam's Club",
    "Ulta Beauty",
    "Wayfair",
    "Wish",
    "Zappos",
    "Zara",
    // 2026-08-24 catalog-drift fold: same catalog/search/product shape as the
    // bundle above, just newly-added retail platforms with no dedicated skill.
    "Adidas",
    "Best Buy",
    "Home Depot",
    "Sephora",
    "SHEIN",
    "Walgreens",
    "IKEA",
    "Chewy",
    "BigCommerce",
    "Boots",
    "CVS",
    "Lazada",
    "Otto",
    "Tokopedia",
    "SparkFun",
    "AliExpress",
    "Jumia",
  ],
  "youtube-research": ["YouTube"],
  "app-review-mining": ["AppStore", "GooglePlay"],
  "serp-keyword-research": [
    "Google", "Bing", "Brave", "Google Trends", "DuckDuckGo Search", "Yahoo Search",
    "Baidu", "Yandex", "Qwant", "Startpage",
  ],
  "crawlora-datasets": ["Datasets"],
  "finance-markets-research": ["Yahoo Finance", "SEC EDGAR", "Congress", "CoinGecko", "PitchBook"],
  "prediction-markets-research": ["Polymarket", "Kalshi", "Metaculus", "DraftKings Predictions"],
  "german-amateur-football-research": ["FUSSBALL.DE"],
  "job-market-research": [
    "Indeed",
    "Google Jobs",
    "Amazon Jobs",
    "Apple Jobs",
    "Meta Jobs",
    "Tesla Jobs",
    "Jobs",
    "Tes",
    "Upwork",
    "Fiverr",
  ],
  "social-media-research": [
    "Instagram",
    "TikTok",
    "Threads",
    "Bluesky",
    "X",
    "Pinterest",
    "LinkedIn",
    "Facebook",
    "Reddit",
    "Bilibili",
    "Patreon",
  ],
  "travel-hotel-research": [
    "Booking",
    "Expedia",
    "Agoda",
    "TripAdvisor",
    "Trip.com",
    "Airbnb",
    "Ticketmaster",
    "TicketWeb",
    "Accor",
    "Hotels.com",
  ],
  "sports-scores-research": ["ESPN", "SofaScore", "MLB", "Strava", "DraftKings Sportsbook", "Cricinfo", "Sportskeeda"],
  "music-podcast-research": ["Spotify", "SpotifyPodcasts", "ApplePodcasts", "Discogs", "SoundCloud"],
  "book-research": ["Goodreads", "AppleBooks", "Audible"],
  "gaming-research": ["Steam", "PlayStation", "Roblox"],
  "anime-manga-research": ["Anime", "Manga"],
  "developer-oss-research": ["GitHub", "ChromeWebStore"],
  "restaurant-food-delivery-research": [
    "DoorDash", "Yelp", "UberEats", "Instacart", "OpenTable", "7NOW",
    "Arbys", "Burger King", "Chick-fil-A", "Chipotle", "Culvers", "Deliveroo",
    "Dominos", "Dunkin", "FiveGuys", "Foodpanda", "Grubhub", "JimmyJohns",
    "Just Eat", "KFC", "Kroger", "McDonalds", "Panera", "Pandamart",
    "Papa John's", "Pizza Hut", "Popeyes", "Raising Cane's", "Shake Shack",
    "Sonic", "Starbucks", "Subway", "Swiggy", "TacoBell", "Whataburger",
    "Wingstop", "Wolt", "Zomato", "Wendys", "Zaxbys",
  ],
  "business-review-trust-research": ["ProductHunt", "TrustMRR", "Trustpilot", "Capterra", "BBB", "Kickstarter"],
  "resale-secondhand-research": [
    "Poshmark",
    "Etsy",
    "Vinted",
    "StockX",
    "Mercari",
    "Depop",
    "Whatnot",
    "GOAT",
    "Leboncoin",
    "Reverb",
  ],
  "real-estate-autos-research": ["CarMax", "Redfin", "Autotrader", "Zillow", "Cars.com", "Rightmove"],
  "pet-services-research": ["Rover"],
  "web-utilities-research": ["Numbeo", "Geocoding", "Web", "ImportYeti", "SimilarWeb", "Brand"],

  // Per-platform splits of the biggest bundles above (pilot, 2026-08-11) — the bundled
  // umbrella skills stay as-is for backward compat with already-listed directories;
  // these are additive, finer-grained skills for sharper per-platform discovery.
  "amazon-research": ["Amazon"],
  "ebay-research": ["eBay"],
  "shopify-research": [
    "Shopify",
    // 2026-08-24 catalog-drift fold: brand-pinned Shopify storefronts, byte-for-byte
    // the same endpoint shape (*_collection_products/*_product/*_store) as the
    // generic Shopify group above — no dedicated skill of their own existed.
    "Allbirds",
    "Brooklinen",
    "Cole Haan",
    "Everlane",
    "Fashion Nova",
    "Gymshark",
    "J.Crew",
    "Kylie Cosmetics",
    "Oh Polly",
    "Quince",
    "Rothy's",
    "SKIMS",
    "Steve Madden",
    "The Body Shop",
  ],
  "shop-app-research": ["Shop.app"],
  "target-research": ["Target"],
  "costco-research": ["Costco"],
  "zalando-research": ["Zalando"],
  "walmart-research": ["Walmart"],
  "instagram-research": ["Instagram"],
  "tiktok-research": ["TikTok"],
  "threads-research": ["Threads"],
  "bluesky-research": ["Bluesky"],
  "x-research": ["X"],
  "pinterest-research": ["Pinterest"],
  "linkedin-research": ["LinkedIn"],
  "facebook-research": ["Facebook"],
  "reddit-research": ["Reddit"],
  "indeed-research": ["Indeed"],
  "google-jobs-research": ["Google Jobs"],
  "amazon-jobs-research": ["Amazon Jobs"],
  "apple-jobs-research": ["Apple Jobs"],
  "meta-jobs-research": ["Meta Jobs"],
  "tesla-jobs-research": ["Tesla Jobs"],
  "ats-job-boards-research": ["Jobs"],
  "upwork-research": ["Upwork"],
  "fiverr-research": ["Fiverr"],

  // 2026-08-15 catalog sync: 22 platform groups added since the 2026-08-11 split
  // (H&M/Kohl's/Lululemon/Macy's/Nike/Old Navy/Sam's Club/Ulta/Wayfair/Wish/Zappos/Zara
  // also folded into product-price-research above; SoundCloud into music-podcast-research).
  "hm-research": ["H&M"],
  "kohls-research": ["Kohl's"],
  "lululemon-research": ["Lululemon"],
  "macys-research": ["Macy's"],
  "nike-research": ["Nike"],
  "oldnavy-research": ["Old Navy"],
  "samsclub-research": ["Sam's Club"],
  "ulta-research": ["Ulta Beauty"],
  "wayfair-research": ["Wayfair"],
  "wish-research": ["Wish"],
  "zappos-research": ["Zappos"],
  "zara-research": ["Zara"],
  "twitch-research": ["Twitch"],
  "yahoo-network-research": [
    "Yahoo Autos",
    "Yahoo Entertainment",
    "Yahoo Health",
    "Yahoo Life",
    "Yahoo News",
    "Yahoo Shopping",
    "Yahoo Sports",
    "Yahoo Tech",
  ],

  // 2026-08-24 new dedicated skills, per external-demand research:
  // established competitor MCP servers/products exist for all three.
  "website-monitoring": ["Monitors"],
  "patents-research": ["Google Patents", "USPTO Patent Public Search"],
  "gdelt-research": ["GDELT"],

  // 2026-09-07 coverage expansion: coherent public-data surfaces that had
  // enough breadth to deserve their own task-oriented entry point.
  "apple-maps-research": ["Apple Maps"],
  "news-media-research": [
    "Al Jazeera",
    "Axios",
    "BBC",
    "Bloomberg",
    "CNN",
    "FT",
    "ForeignAffairs",
    "ForeignPolicy",
    "Guardian",
    "Harvard Business Review",
    "Los Angeles Times",
    "NPR",
    "New York Times",
    "Politico",
    "Reuters",
    "Washington Post",
    "ABC News Australia",
    "ABC News",
    "AL.com",
    "Android Authority",
    "AP News",
    "Ars Technica",
    "Barrons",
    "Billboard",
    "Birmingham Mail",
    "Bleacher Report",
    "Boston Globe",
    "Breitbart",
    "Business Insider",
    "Business Standard",
    "CBC News",
    "CBR",
    "CBS News",
    "CBS Sports",
    "Chicago Tribune",
    "Cleveland.com",
    "CNA",
    "CNBC",
    "CNET",
    "Collider",
    "CTV News",
    "The Daily Caller",
    "Daily Express",
    "Daily Mail",
    "Daily Record",
    "Daily Star UK",
    "DailyWire",
    "Dawn",
    "Deadline",
    "DW",
    "Economic Times",
    "Engadget",
    "E! News",
    "Euronews",
    "Entertainment Weekly",
    "Fast Company",
    "Fox News",
    "FOX Sports",
    "France 24",
    "Free Malaysia Today",
    "Game Rant",
    "GamesRadar+",
    "GB News",
    "GhanaWeb",
    "Gizmodo",
    "Global News",
    "GlobeAndMail",
    "GMA News",
    "GQ",
    "Gulf News",
    "Hindustan Times",
    "Hollywood Reporter",
    "How-To Geek",
    "HuffPost",
    "IGN",
    "The Independent",
    "The Indian Express",
    "India Today",
    "IndieWire",
    "i",
    "Philippine Daily Inquirer",
    "Investopedia",
    "IOL",
    "Irish Independent",
    "Irish Times",
    "Jerusalem Post",
    "Khaleej Times",
    "Kotaku",
    "Mint",
    "Liverpool Echo",
    "Live Science",
    "MacRumors",
    "MarketWatch",
    "Mashable",
    "Mediaite",
    "Medical News Today",
    "Manchester Evening News",
    "Metro",
    "Mirror",
    "MLive",
    "Moneycontrol",
    "The Motley Fool",
    "Nation Africa",
    "National Post",
    "NBC News",
    "NDTV",
    "News18",
    "News24",
    "News.com.au",
    "Newsmax",
    "Newsweek",
    "The New Yorker",
    "9to5Mac",
    "NJ.com",
    "New York Daily News",
    "New York Magazine",
    "New York Post",
    "NZ Herald",
    "Page Six",
    "PC Gamer",
    "PCMag",
    "PEOPLE",
    "Philadelphia Inquirer",
    "Philstar",
    "PhoneArena",
    "Polygon",
    "Popular Mechanics",
    "ProPublica",
    "Punch",
    "Rappler",
    "Raw Story",
    "RNZ",
    "Rolling Stone",
    "RT\u00c9 News",
    "Salon",
    "SBS News",
    "ScienceAlert",
    "SCMP",
    "ScreenRant",
    "Seattle Times",
    "7NEWS Australia",
    "SFGate",
    "Sky News",
    "Sky Sports",
    "Slate",
    "MIT Sloan Management Review",
    "The Sydney Morning Herald",
    "Space",
    "Sporting News",
    "Evening Standard",
    "Minnesota Star Tribune",
    "The Straits Times",
    "Stuff",
    "The Sun",
    "TechCrunch",
    "TechRadar",
    "The Telegraph",
    "The Age",
    "The Atlantic",
    "The Daily Beast",
    "The Hill",
    "The Hindu",
    "TheJournal.ie",
    "The Star Malaysia",
    "The Verge",
    "This Is Money",
    "TIME",
    "Times of India",
    "Times of Israel",
    "TMZ",
    "Tom's Guide",
    "Tom's Hardware",
    "Toronto Star",
    "Townhall",
    "USA Today",
    "Us Weekly",
    "Vanguard",
    "Vanity Fair",
    "Variety",
    "VICE",
    "Vox",
    "WalesOnline",
    "WIRED",
    "Wall Street Journal",
    "XDA",
    "ZDNet",
    "Android Police",
    "Benzinga",
    "Brisbane Times",
    "The Denver Post",
    "The Express Tribune",
    "Houston Chronicle",
    "The Japan Times",
    "MakeUseOf",
    "The National",
    "9to5Google",
    "TheBlaze",
    "The Next Web",
    "Wccftech",
    "Yardbarker",
    "Daily Kos",
    "Daily Maverick",
    "Malay Mail",
    "Phys.org",
    "TimesLIVE",
  ],
  "collectibles-market-research": [
    "Alt",
    "COMC",
    "Fanatics Collect",
    "Fanatics Live",
    "Goldin",
    "PSA",
    "Pristine Auction",
    "PristineMarketplace",
    "PSAStore",
    "Fanatics",
  ],
  "luxury-resale-research": [
    "1stDibs",
    "Balenciaga",
    "Burberry",
    "Chrono24",
    "Farfetch",
    "Fashionphile",
    "Grailed",
    "Gucci",
    "Hermes",
    "Moda Operandi",
    "Moncler",
    "Prada",
    "Rebag",
    "The RealReal",
    "Tiffany & Co.",
    "Vestiaire",
    "YOOX",
    "Depop",
    "GOAT",
    "Poshmark",
    "StockX",
  ],
  "live-events-ticketing-research": ["SeatGeek", "StubHub"],
  "dining-demand-research": ["OpenTable", "Resy"],
  "opensea-research": ["OpenSea"],
  "auction-research": ["Bonhams"],
  "courtlistener-research": ["CourtListener"],
  "apk-teardown-research": ["AppInsights"],
  "app-store-research": ["AppStore", "GooglePlay", "ChromeWebStore"],
  "travel-accommodation-research": ["Airbnb", "Agoda", "Hotels.com", "Trip.com", "Vrbo"],
  "crypto-market-research": ["CoinGecko"],
  "local-business-reputation-research": ["Yelp", "BBB", "Trustpilot", "OpenTable"],
  "news-briefing-research": ["GDELT", "BBC", "CNN", "Guardian", "Yahoo News"],
  "startup-launch-research": ["ProductHunt", "TrustMRR", "Kickstarter"],
  "podcast-discovery-research": ["ApplePodcasts", "SpotifyPodcasts"],
};

const groupsOf = (t) => (t._http && t._http.group) || "Other";
const byGroup = new Map();
for (const t of all) {
  const g = groupsOf(t);
  if (!byGroup.has(g)) byGroup.set(g, []);
  byGroup.get(g).push(t);
}
for (const list of byGroup.values()) list.sort((a, b) => a.name.localeCompare(b.name));

// A broad catalog group can contain routes owned by another dedicated skill.
// Keep those routes out of the focused skill's generated reference and helper
// instead of relying on the prose description to narrow the capability.
// Routes the API removed on 2026-12-28 (GDELT retired their source).
const RETIRED_GDELT_TV_ROUTES = [
  /^\/gdelt\/tv-(?:showchart|wordcloud|concept-entities|visual-entities)$/,
];

const SKILL_ROUTE_EXCLUDES = {
  "serp-keyword-research": [
    /^\/google\/finance(?:\/|$)/,
    /^\/google\/jobs$/,
    /^\/google\/map(?:\/|$)/,
  ],
  // The sports workflow needs public wiki articles and aggregate activity counts.
  "sports-scores-research": [/^\/sportskeeda\/wiki-(?:contributors|issues)$/],
  "gdelt-research": RETIRED_GDELT_TV_ROUTES,
  "news-briefing-research": RETIRED_GDELT_TV_ROUTES,
};

// scripts/tools.json must equal the published crawlora-mcp catalog, which is
// refreshed in batches. When an API release changes a tool before the next
// batch, scripts/tool-overrides.json holds the released definition so a skill
// does not document parameters the API now rejects. Overrides stop applying as
// soon as the catalog drops the tool named in `whileCatalogHas`; delete the
// file's entries then.
const overrideFile = JSON.parse(readFileSync(join(ROOT, "scripts/tool-overrides.json"), "utf8"));
const toolOverrides = new Map(
  all.some((tool) => tool.name === overrideFile.whileCatalogHas)
    ? overrideFile.tools.map((tool) => [tool.name, tool])
    : []
);
const released = (tool) => toolOverrides.get(tool.name) || tool;

const skillToolsFor = (skill) => {
  const groups = SKILLS[skill] || [];
  const excludes = SKILL_ROUTE_EXCLUDES[skill] || [];
  return groups
    .flatMap((group) => byGroup.get(group) || [])
    .filter((tool) => !excludes.some((pattern) => pattern.test(String(tool._http?.path || ""))))
    .map(released);
};

const catalogForTools = (skillTools) => {
  const catalog = new Map();
  for (const tool of skillTools) {
    const group = groupsOf(tool);
    if (!catalog.has(group)) catalog.set(group, []);
    catalog.get(group).push(tool);
  }
  for (const list of catalog.values()) list.sort((a, b) => a.name.localeCompare(b.name));
  return catalog;
};

function params(t) {
  const props = (t.inputSchema && t.inputSchema.properties) || {};
  const required = new Set((t.inputSchema && t.inputSchema.required) || []);
  const names = Object.keys(props);
  if (names.length === 0) return "_none_";
  return names
    .map((n) => {
      const p = props[n] || {};
      const req = required.has(n) ? "**required**" : "optional";
      const desc = (p.description || "").replace(/\s+/g, " ").trim();
      return `\`${n}\` (${p.type || "string"}, ${req})${desc ? " — " + desc : ""}`;
    })
    .join("; ");
}

function endpointLine(t) {
  const h = t._http || {};
  const out = [];
  out.push(`### \`${t.name}\``);
  out.push("");
  out.push(`- **HTTP:** \`${h.method || "GET"} ${h.path || ""}\``);
  const desc = (t.description || "").replace(/\s+/g, " ").trim();
  if (desc) out.push(`- **What:** ${desc}`);
  out.push(`- **Params:** ${params(t)}`);
  if (h.body) {
    out.push(`- **REST body:** Send the value of the MCP argument \`${h.body}\` directly as the JSON body; do not wrap it in a \`${h.body}\` property.`);
  }
  out.push("");
  return out.join("\n");
}

function renderGroups(groupNames, title, intro, catalog = byGroup) {
  const lines = [];
  lines.push(`# ${title}`);
  lines.push("");
  lines.push("> Generated from `scripts/tools.json` by `scripts/generate.mjs` — do not edit by hand.");
  lines.push("");
  lines.push(intro);
  lines.push("");
  lines.push(
    "All paths are relative to the API base `https://api.crawlora.net/api/v1` and require the header " +
      "`x-api-key: $CRAWLORA_API_KEY`. Path params like `{id}` are substituted into the URL; " +
      "`GET` params go in the query string; `POST` params go in a JSON body."
  );
  lines.push("");
  const total = groupNames.reduce((n, g) => n + (catalog.get(g)?.length || 0), 0);
  lines.push(`**${total} endpoints across ${groupNames.length} platform group(s).**`);
  lines.push("");
  for (const g of groupNames) {
    const list = catalog.get(g) || [];
    if (!list.length) continue;
    lines.push(`## ${g} (${list.length})`);
    lines.push("");
    for (const t of list) lines.push(endpointLine(t));
  }
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}

const outputs = [];

// Umbrella catalog: public-data groups only, alphabetized. Account usage,
// website-monitor management, generic scraping, APK analysis, and bulk
// profile datasets are intentionally outside this skill's scope.
const excludedUmbrellaGroups = new Set(["Monitors", "Usage", "AppInsights", "Datasets", "Web"]);
const allGroupNames = [...byGroup.keys()]
  .filter((group) => !excludedUmbrellaGroups.has(group))
  .sort((a, b) => a.localeCompare(b));
outputs.push([
  "skills/crawlora/reference/catalog.md",
  renderGroups(
    allGroupNames,
    "Crawlora endpoint catalog",
    "The complete Crawlora public-web-data API surface, grouped by platform. Use this to pick the " +
      "right endpoint for any job, then call it via `scripts/crawlora.sh` (see SKILL.md)."
  ),
]);

// Per-skill endpoint references.
for (const [skill, groups] of Object.entries(SKILLS)) {
  const selectedTools = skillToolsFor(skill);
  const selectedCatalog = catalogForTools(selectedTools);
  outputs.push(...endpointReferenceFiles({
    skill,
    groupNames: groups.filter((group) => selectedCatalog.has(group)),
    title: `${skill} — endpoint reference`,
    intro: `Endpoints this skill uses, grouped by platform. Call them via \`scripts/crawlora.sh\` (see SKILL.md).`,
    catalog: selectedCatalog,
    renderGroups,
  }));
}

// Task-oriented skills can select tools within mixed groups such as Google
// and Datasets. Fail on removed/renamed tools instead of silently losing coverage.
for (const [skill, names] of Object.entries(focusedSkills)) {
  if (skill in SKILLS) throw new Error(`Skill has both group and tool selections: ${skill}`);
  const selected = selectTools(all.map(released), names);
  outputs.push(...endpointReferenceFiles({
    skill,
    groupNames: [...selected.keys()],
    title: `${skill} — endpoint reference`,
    intro: "Only the endpoints used by this workflow. Call them via `scripts/crawlora.sh` (see SKILL.md).",
    catalog: selected,
    renderGroups,
  }));
}

// Sync the bundled helper into every skill folder.
const helper = readFileSync(join(ROOT, "lib/crawlora.sh"), "utf8");
const escapeCasePattern = (value) => String(value).replace(/[\\*?\[\]]/g, "\\$&");
const escapeExtendedRegex = (value) => String(value).replace(/[\\.^$|?*+()[\]{}]/g, "\\$&");
const shellSingleQuote = (value) => `'${String(value).replaceAll("'", `'"'"'`)}'`;
const routeCases = (skillTools) => [...new Set(
  skillTools
    .map((tool) => String(tool._http.path))
    .filter((path) => !/\{[^}]+\}/.test(path))
)]
  .sort()
  .map((path) => `  ${escapeCasePattern(path)}) route_allowed=true ;;`)
  .join("\n");
const routeRegex = (path) => {
  const parts = String(path).split(/(\{[^}]+\})/g).filter(Boolean);
  return "^" + parts.map((part) => /^\{[^}]+\}$/.test(part) ? "[^/]+" : escapeExtendedRegex(part)).join("") + "$";
};
const routeRegexes = (skillTools) => [...new Set(
  skillTools
    .map((tool) => String(tool._http.path))
    .filter((path) => /\{[^}]+\}/.test(path))
    .map(routeRegex)
)]
  .sort()
  .map((regex) => `  ${shellSingleQuote(regex)}`)
  .join("\n");
const routeMethodRegexes = (skillTools) => [...new Set(
  skillTools.map((tool) => {
    const method = String(tool._http?.method || "GET");
    const path = String(tool._http?.path || "");
    return `^${escapeExtendedRegex(method)}:${routeRegex(path).slice(1)}`;
  })
)]
  .sort()
  .map((regex) => `  ${shellSingleQuote(regex)}`)
  .join("\n");
const numericProductIdSkills = new Set(["walmart-research"]);
const helperGuard = ({ cases, regexes, label, skillTools }) => {
  const methods = [...new Set(skillTools.map((tool) => String(tool._http?.method || "GET")))].sort();
  const methodPattern = methods.join("|");
  const methodText = methods.join(" and ");
  const methodRegexes = methods.length > 1 ? routeMethodRegexes(skillTools) : "";
  return `
# This skill's helper is limited to its documented Crawlora route set. Keep
# caller-account surfaces and unrelated API routes out of the helper even if
# someone supplies an undocumented path directly.
case "$method" in
  ${methodPattern}) ;;
  *)
    echo "only ${methodText} are supported by the ${label} skill" >&2
    exit 2
    ;;
esac

# Reject path syntax that could smuggle a route through a shell glob check.
case "$path" in
  ""|*[?\#%]*|*..*|*//* )
    echo "invalid path for the ${label} skill" >&2
    exit 2
    ;;
esac

# Static routes use escaped case patterns. Parameterized routes use anchored
# extended regular expressions so every {param} is exactly one non-empty path
# segment; unlike a case '*', [^/]+ cannot consume another slash.
route_allowed=false
case "$path" in
${cases}
esac
if [ "$route_allowed" = false ]; then
  route_regexes=(
${regexes}
  )
  for route_regex in \${route_regexes[@]+"\${route_regexes[@]}"}; do
    if [[ "$path" =~ $route_regex ]]; then
      route_allowed=true
      break
    fi
  done
fi
if [ "$route_allowed" = false ]; then
  echo "path is not in the ${label} skill catalog" >&2
  exit 2
fi

${methodRegexes ? `# Enforce the documented HTTP method for each route, not just the global method set.
route_method_allowed=false
route_method_regexes=(
${methodRegexes}
)
for route_method_regex in \${route_method_regexes[@]+"\${route_method_regexes[@]}"}; do
  if [[ "$method:$path" =~ $route_method_regex ]]; then
    route_method_allowed=true
    break
  fi
done
if [ "$route_method_allowed" = false ]; then
  echo "method is not allowed for this ${label} route" >&2
  exit 2
fi
` : ""}

${numericProductIdSkills.has(label) ? `# Walmart item ids are numeric path parameters in the public contract.
case "$path" in
  /walmart/product/*)
    item_id="\${path#/walmart/product/}"
    item_id="\${item_id%/reviews}"
    case "$item_id" in
      ""|*[!0-9]*) echo "Walmart item_id must be numeric" >&2; exit 2 ;;
    esac
    ;;
esac
` : ""}

${label === "website-monitoring" ? `# Monitor IDs are single path segments; do not allow a crafted nested path.
case "$path" in
  /monitors/*)
    monitor_suffix="\${path#/monitors/}"
    case "$monitor_suffix" in */*) echo "invalid monitor path" >&2; exit 2 ;; esac
    ;;
esac
` : ""}

`;
};
// Directories only. A plain readdirSync picks up macOS .DS_Store and any
// other stray file, and the loop below then tries to mkdir inside it —
// ENOTDIR, mid-run, after some reference files have already been
// rewritten. validate.mjs already filters this way; match it.
const skillDirs = readdirSync(join(ROOT, "skills"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
for (const s of skillDirs) {
  let skillTools;
  if (s === "crawlora") {
    skillTools = all.filter((tool) => !excludedUmbrellaGroups.has(tool._http.group));
  } else if (s in SKILLS) {
    skillTools = skillToolsFor(s);
  } else if (s in focusedSkills) {
    const selected = selectTools(all, focusedSkills[s]);
    skillTools = [...selected.values()].flat();
  } else {
    throw new Error(`No endpoint selection found for skill ${s}`);
  }
  // Exact route templates are important for the umbrella skill too. A
  // platform-prefix wildcard would let undocumented endpoints receive the
  // user's authenticated API key.
  const cases = routeCases(skillTools);
  const regexes = routeRegexes(skillTools);
  const methods = new Set(skillTools.map((tool) => String(tool._http?.method || "GET")));
  let skillHelper = helper.replace(
    '\n# Keep the API key out of the curl process command line.',
    () => `${helperGuard({
      cases,
      regexes,
      label: s,
      skillTools,
    }).replace(/\n{5,}/g, "\n\n\n\n").replace(/\n{4}# Monitor IDs/, "\n\n# Monitor IDs")}# Keep the API key out of the curl process command line.`
  );
  if (methods.size === 1 && methods.has("GET")) {
    // GET-only skills must not retain the generic helper's body-forwarding
    // branch: static scanners and users should see only the capability that
    // the skill actually documents.
    skillHelper = skillHelper.replace(
      /# Usage:[\s\S]*?# \(or pass it with -d '<json>'\)\. Prints raw JSON to stdout — pipe into `jq`\./,
      [
        "# Usage:",
        "#   GET  :  crawlora.sh /path",
        "#",
        "# GET key=value args become the query string. Prints raw JSON to stdout — pipe into `jq`.",
      ].join("\n"),
    );
    skillHelper = skillHelper.replace(
      "usage: crawlora.sh [-X METHOD] /path [k=v ... | json-body]",
      `usage: crawlora.sh /<route> [k=v ...]`,
    );
    skillHelper = skillHelper.replace(
      /method="GET"\nbody=""\nargs=\(\)\nwhile \[ \$# -gt 0 \]; do[\s\S]*?done(?=\n\n\[ "\$\{#args\[@\]\}" -ge 1)/,
      [
        'method="GET"',
        "args=()",
        'while [ $# -gt 0 ]; do',
        '  case "$1" in',
        `    -X|-d) echo "only GET are supported by the ${s} skill" >&2; exit 2 ;;`,
        '    *) args+=("$1"); shift ;;',
        "  esac",
        "done",
      ].join("\n"),
    );
    skillHelper = skillHelper.replace(
      /if \[ "\$method" = "GET" \]; then[\s\S]*?\nfi\n$/,
      [
        "# GET-only skill: no request body or alternate method is accepted.",
        "# -G + --data-urlencode URL-encodes each value (so spaces etc. are safe).",
        "qs=()",
        'for kv in ${rest[@]+"${rest[@]}"}; do',
        '  [ -n "$kv" ] || continue',
        '  case "$kv" in',
        '    *@*) echo "@ is not allowed in query arguments" >&2; exit 2 ;;',
        "  esac",
        '  qs+=(--data-urlencode "$kv")',
        "done",
        'curl -q -fsS -G "${auth[@]}" ${qs[@]+"${qs[@]}"} "${base}${path}"',
      ].join("\n"),
    );
  }
  const generatedMethods = [...methods].sort();
  if (!skillHelper.includes("documented Crawlora route set")) {
    throw new Error(`${s}: generated helper is missing its route allowlist`);
  }
  if (!skillHelper.includes('base="https://api.crawlora.net/api/v1"')) {
    throw new Error(`${s}: generated helper must use the fixed Crawlora API base`);
  }
  if (!skillHelper.includes("curl -q -fsS")) {
    throw new Error(`${s}: every credential-bearing curl invocation must disable inherited curl config`);
  }
  if (/\bcurl -fsS\b/.test(skillHelper)) {
    throw new Error(`${s}: generated helper contains a curl invocation without -q`);
  }
  if (/^\s+\/[^\n]*\*\) route_allowed=true/m.test(skillHelper)) {
    throw new Error(`${s}: generated route allowlist contains a broad path wildcard`);
  }
  if (generatedMethods.length > 1 && !skillHelper.includes("route_method_allowed=false")) {
    throw new Error(`${s}: mixed-method helper is missing route-specific method enforcement`);
  }
  if (generatedMethods.length === 1 && generatedMethods[0] === "GET" && /--data-binary|body=""/.test(skillHelper)) {
    throw new Error(`${s}: GET-only helper must not expose a request-body capability`);
  }
  outputs.push([`skills/${s}/scripts/crawlora.sh`, skillHelper]);
}

// Executable helper scripts must carry the +x bit — writeFileSync alone
// leaves them at the default umask (non-executable), which git then commits
// as 100644. A user who installs the skill and runs `scripts/crawlora.sh`
// as every SKILL.md example shows gets "permission denied". Enforce +x for
// every generated .sh file, and treat a missing +x as drift in --check too.
const isExecutable = (abs) => {
  try {
    return (statSync(abs).mode & 0o111) !== 0;
  } catch {
    return false;
  }
};

let diffs = 0;
for (const [rel, content] of outputs) {
  const abs = join(ROOT, rel);
  const isScript = rel.endsWith(".sh");
  let current = null;
  try {
    current = readFileSync(abs, "utf8");
  } catch {}
  const contentChanged = current !== content;
  const needsExecFix = isScript && current !== null && !isExecutable(abs);
  if (!contentChanged && !needsExecFix) continue;
  diffs++;
  if (CHECK) {
    if (contentChanged) console.error(`DRIFT: ${rel} is out of date — run \`node scripts/generate.mjs\``);
    else console.error(`DRIFT: ${rel} is missing its executable bit — run \`node scripts/generate.mjs\``);
  } else {
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, content);
    if (isScript) chmodSync(abs, 0o755);
    console.log(`wrote ${rel}`);
  }
}

if (CHECK && diffs > 0) {
  console.error(`\n${diffs} generated file(s) out of date.`);
  process.exit(1);
}
if (CHECK) console.log("generator parity OK — all generated files up to date.");
else console.log(`\ndone — ${outputs.length} file(s) checked, ${diffs} written.`);

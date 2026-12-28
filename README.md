# Crawlora Agent Skills

[![Website](https://img.shields.io/badge/website-crawlora.net-2563eb)](https://crawlora.net?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills)
[![Docs](https://img.shields.io/badge/docs-crawlora.net%2Fdocs-555)](https://crawlora.net/docs?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills)
[![Skills](https://img.shields.io/badge/Agent-Skills-7c3aed)](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**Crawlora Agent Skills** are ready-to-install [Agent Skills](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview)
that teach any coding agent (Claude Code, Codex, Cursor, Copilot, …) how to fetch
**structured public web data** with the [Crawlora](https://crawlora.net?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills) REST API —
search engines, marketplaces, social, finance, maps, app stores, media, and reviews —
getting clean JSON instead of HTML to parse.

Each skill is **standalone REST**: a tiny `curl` helper hitting
`https://api.crawlora.net/api/v1` with your `CRAWLORA_API_KEY`. **No MCP setup
required** — install one skill and go. (If you'd rather use agent-native MCP tools,
see [`crawlora-mcp`](https://github.com/Crawlora-org/crawlora-mcp).)

> Get a free Crawlora API key — **2,000 credits/mo, no card** — at
> **[crawlora.net](https://crawlora.net?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills)**. Billing is **pay-on-success** (only `2xx`
> responses are charged).

## The skills

| Skill | What it does | Platforms |
|---|---|---|
| [`crawlora`](skills/crawlora) | Umbrella catalog skill — fetch structured public data from **6,335** Crawlora MCP tools; explains hosted API scope, credit use, and durable crawl/research jobs. | 643 public-data platform groups |
| [`crawlora-datasets`](skills/crawlora-datasets) | Search/facet/fetch Crawlora's pre-built hosted datasets in bulk (jobs, apps, GitHub/Instagram/X users, housing markets, SEC companies, Steam, TrustMRR, and more) instead of live-crawling one record at a time. | Datasets (226 tools) |
| [`product-price-research`](skills/product-price-research) | Find products, compare prices/sellers, pull marketplace/retailer reviews. | Amazon, eBay, AliExpress, Shopify and DTC brands, BigCommerce, Boots, CVS, Lazada, Jumia, Otto, SparkFun, Tokopedia, Shop.app, Target, Costco, Zalando, Walmart, H&M, Kohl's, Lululemon, Macy's, Nike, Old Navy, Sam's Club, Ulta Beauty, Wayfair, Wish, Zappos, Zara, Adidas, Best Buy, Home Depot, Sephora, SHEIN, Walgreens (stores only), IKEA, Chewy |
| [`youtube-research`](skills/youtube-research) | Timestamped transcript evidence, comments, video/channel metadata, and search — no `yt-dlp`. | YouTube |
| [`app-review-mining`](skills/app-review-mining) | App details, reviews, ratings, rankings, similar apps (ASO). | App Store, Google Play |
| [`app-store-research`](skills/app-store-research) | Cross-store app and extension discovery, ratings, reviews, permissions, privacy, and release history. | Apple App Store, Google Play, Chrome Web Store |
| [`sports-betting-research`](skills/sports-betting-research) | Time-stamped public sportsbook odds, game status, and source-attributed market commentary. | FanDuel, DraftKings Sportsbook, ESPN, SofaScore, Flashscore |
| [`serp-keyword-research`](skills/serp-keyword-research) | Localized SERP samples, autocomplete ideas, and Google Trends, with provider-specific coverage limits. | Google, Bing, Brave, DuckDuckGo, Yahoo, Baidu, Yandex, Qwant/Startpage suggestions, Google Trends |
| [`topic-demand-validation`](skills/topic-demand-validation) | Cross-check query phrasing, search trends, SERP competition, and a bounded social sample before testing a topic. | Google Suggest/Trends, Bing, Brave, Reddit, TikTok, YouTube |
| [`finance-markets-research`](skills/finance-markets-research) | Stock quotes/financials, SEC filings & insider trades, congressional stock disclosures, crypto markets, VC/PE profiles. | Yahoo Finance, SEC EDGAR, Congress, CoinGecko, PitchBook |
| [`crypto-market-research`](skills/crypto-market-research) | Coin discovery, market comparisons, global metrics, exchanges, categories, news, unlocks, and treasuries. | CoinGecko |
| [`news-briefing-research`](skills/news-briefing-research) | Source-aware recent-news briefings, publisher comparisons, and coverage timelines. | GDELT, BBC, CNN, The Guardian, Yahoo News |
| [`prediction-markets-research`](skills/prediction-markets-research) | Odds, order books, price history, forecast questions, and selected public market rules. | Polymarket, Kalshi, Metaculus, DraftKings Predictions |
| [`movie-tv-research`](skills/movie-tv-research) | Cast/crew, ratings/reviews, streaming availability, box-office numbers. | IMDb, TMDB, JustWatch, Letterboxd, Rotten Tomatoes, Metacritic, Box Office Mojo |
| [`entertainment-discovery-research`](skills/entertainment-discovery-research) | Cross-source title discovery, score comparisons, reviews, similar titles, and streaming offers. | IMDb, TMDB, JustWatch, Rotten Tomatoes, Metacritic |
| [`startup-launch-research`](skills/startup-launch-research) | Public launch, verified-revenue, and crowdfunding campaign screening. | Product Hunt, TrustMRR, Kickstarter |
| [`job-market-research`](skills/job-market-research) | Search postings, pull any company's ATS board directly, hiring signals, freelance gigs. | Indeed, Google/Amazon/Apple/Meta/Tesla Jobs, Tes, 15+ ATS platforms, Upwork, Fiverr |
| [`social-media-research`](skills/social-media-research) | Public profiles, posts, engagement, search, and trending topics. | Instagram, TikTok, Threads, Bluesky, X, Pinterest, LinkedIn, Facebook, Reddit, Bilibili, Patreon |
| [`travel-hotel-research`](skills/travel-hotel-research) | Hotel/flight/attraction search and reviews, short-term rentals, event tickets. | Booking.com, Expedia, Agoda, TripAdvisor, Trip.com, Airbnb, Accor, Hotels.com, Ticketmaster, TicketWeb |
| [`travel-accommodation-research`](skills/travel-accommodation-research) | Cross-platform accommodation, host, property, flight, and activity research without booking actions. | Airbnb, Agoda, Hotels.com, Trip.com, Vrbo |
| [`spothero-parking-research`](skills/spothero-parking-research) | Compare time-bounded airport, event, and nearby parking listings without booking. | SpotHero |
| [`podcast-discovery-research`](skills/podcast-discovery-research) | Podcast show, episode, chart, ranking, and related-program discovery. | Apple Podcasts, Spotify Podcasts |
| [`sports-scores-research`](skills/sports-scores-research) | Live scores, standings, rosters, player/team stats, boxscores, odds, endurance routes. | ESPN, SofaScore, MLB, Strava, DraftKings Sportsbook, Cricinfo, Sportskeeda |
| [`esports-tournament-research`](skills/esports-tournament-research) | Game-specific tournament schedules, brackets, results, team comparisons, and bounded player statistics. | BO3.gg, LoL Esports |
| [`fortnite-island-analytics`](skills/fortnite-island-analytics) | Compare public island engagement and genre ranks. | Fortnite |
| [`pokemon-go-event-planner`](skills/pokemon-go-event-planner) | Build a local Pokémon GO event and raid agenda. | Serebii |
| [`pokemon-team-research`](skills/pokemon-team-research) | Compare team roles, abilities and learnsets by game edition. | Serebii |
| [`mtg-card-legality`](skills/mtg-card-legality) | Check Magic card format status and published rulings. | Scryfall |
| [`valorant-team-analysis`](skills/valorant-team-analysis) | Compare VALORANT team records by map and side. | VLR.gg |
| [`salary-benchmark-research`](skills/salary-benchmark-research) | Compare reported base pay and total compensation for similar roles. | Levels.fyi |
| [`flight-price-calendar`](skills/flight-price-calendar) | Find lower-priced travel dates using indicative fares. | Skyscanner |
| [`f1-race-strategy-analysis`](skills/f1-race-strategy-analysis) | Analyze Formula 1 tyre stints, lap pace and pit stops. | OpenF1 |
| [`camera-lens-comparison`](skills/camera-lens-comparison) | Compare camera bodies and lenses with source specifications. | DPReview |
| [`meme-origin-research`](skills/meme-origin-research) | Trace a meme’s earliest documented appearance and later spread. | Know Your Meme |
| [`steam-achievement-planner`](skills/steam-achievement-planner) | Plan achievement runs with spoiler-light cutoff warnings. | Steam |
| [`rdr2-completion-tracker`](skills/rdr2-completion-tracker) | Track progress against story-mode completion requirements. | GTABase |
| [`rdr2-horse-finder`](skills/rdr2-horse-finder) | Compare horse coats and chapter availability. | GTABase |
| [`chess-opening-analysis`](skills/chess-opening-analysis) | Compare completed games by opening, color and time class. | Chess.com |
| [`board-game-recommender`](skills/board-game-recommender) | Match games to player count, session length and complexity. | BoardGameGeek |
| [`dota2-draft-research`](skills/dota2-draft-research) | Compare historical hero matchups and sample sizes. | OpenDota |
| [`flight-delay-research`](skills/flight-delay-research) | Compare recent flight delays and current airport conditions. | Flightradar24, FlightAware |
| [`japan-restaurant-discovery`](skills/japan-restaurant-discovery) | Find restaurants by station, meal and budget in yen. | Tabelog |
| [`gta6-missables-guide`](skills/gta6-missables-guide) | Check chapter deadlines with minimal spoilers. | GTABase |
| [`gta6-completion-tracker`](skills/gta6-completion-tracker) | Calculate remaining 100% requirements from a local checklist. | GTABase |
| [`gta6-radio-discovery`](skills/gta6-radio-discovery) | Find radio tracks by station and match Spotify recordings. | GTABase, Spotify |
| [`gta6-mission-guide`](skills/gta6-mission-guide) | Get progressive hints for story and Stranger objectives. | GTABase |
| [`gta6-property-research`](skills/gta6-property-research) | Compare garage costs, parking spaces and access conditions. | GTABase |
| [`gta6-map-explorer`](skills/gta6-map-explorer) | Plan GTA VI collectible stops from a map point and local progress. | GTABase |
| [`gta6-vehicle-research`](skills/gta6-vehicle-research) | Compare GTA VI garage choices, registration costs and real-world counterparts. | GTABase |
| [`game-map-explorer`](skills/game-map-explorer) | Find public Map Genie locations by game, map, region and category. | Map Genie |
| [`speedrun-record-research`](skills/speedrun-record-research) | Compare attributed category and level records with native timing methods and rules preserved. | Speedrun.com |
| [`magic-metagame-research`](skills/magic-metagame-research) | Format metagames, event placements, and representative decks for personal tournament preparation. | MTGGoldfish |
| [`short-drama-catalog-research`](skills/short-drama-catalog-research) | Resolve series and language editions, compare episode metadata, and browse platform rankings. | ReelShort, DramaBox |
| [`community-event-discovery`](skills/community-event-discovery) | Discover public meetups, workshops, and conference side events across city, topic, and organizer calendars. | Luma |
| [`fc27-evolution-research`](skills/fc27-evolution-research) | Compare Ultimate Team Evolution requirements, expiry, costs, tasks, and published upgrades. | FUT.GG |
| [`webtoon-reading-discovery`](skills/webtoon-reading-discovery) | Discover completed or regularly updated series by catalog language and compare public episode schedules. | WEBTOON |
| [`lichess-game-research`](skills/lichess-game-research) | Research public player game histories, chess records, ratings, and tournament broadcasts. | Lichess |
| [`football-match-performance-analysis`](skills/football-match-performance-analysis) | Sourced post-match football/soccer performance reports from SofaScore event statistics, incidents, and lineups. | SofaScore |
| [`twitch-research`](skills/twitch-research) | Channel profile/live status, streams by game, clips, VODs, search, top games, team rosters, VOD chat replay. | Twitch |
| [`kick-streamer-research`](skills/kick-streamer-research) | Discover public channels and compare timestamped live status, category presence, VOD metadata, and bounded clips. | Kick |
| [`music-podcast-research`](skills/music-podcast-research) | Tracks/albums/artists/playlists, podcast shows/episodes, record pressings, SoundCloud track/user stats. | Spotify, Spotify Podcasts, Apple Podcasts, Discogs, SoundCloud |
| [`book-research`](skills/book-research) | Book/author ratings and reviews, reading lists, audiobooks. | Goodreads, Apple Books |
| [`wattpad-story-research`](skills/wattpad-story-research) | Personal, noncommercial Wattpad story discovery, metadata, and chapter counts; no chapter text. | Wattpad |
| [`gaming-research`](skills/gaming-research) | Game pricing, reviews, player counts, deals, charts. | Steam, PlayStation Store, Roblox |
| [`itchio-game-jam-research`](skills/itchio-game-jam-research) | Find public itch.io game jams, inspect public submissions and published rankings; no participation or download actions. | itch.io |
| [`itchio-indie-game-research`](skills/itchio-indie-game-research) | Discover public itch.io indie games, compare storefront metadata, follow sales/bundles, and track devlogs. | itch.io |
| [`modrinth-research`](skills/modrinth-research) | Find Minecraft mods and modpacks, then verify game-version, loader, and dependency fit. | Modrinth |
| [`anime-manga-research`](skills/anime-manga-research) | Title detail, characters, staff, rankings, airing schedule. | Anime, Manga |
| [`developer-oss-research`](skills/developer-oss-research) | Repo/user/org profiles, trending, contributors; Chrome extension detail/reviews. | GitHub, Chrome Web Store |
| [`restaurant-food-delivery-research`](skills/restaurant-food-delivery-research) | Restaurant reviews/reservations, delivery search and menus, grocery search. | Yelp, OpenTable, DoorDash, Uber Eats, Instacart, 7NOW, restaurant chains, grocery delivery, and international food delivery |
| [`allrecipes-research`](skills/allrecipes-research) | Discover recipes and compare source recipe details and bounded reader-review evidence. | AllRecipes |
| [`clinical-trial-research`](skills/clinical-trial-research) | Search and compare public study records by condition, intervention, sponsor, location, status, and protocol fields; retain registry timestamps. | ClinicalTrials.gov |
| [`business-review-trust-research`](skills/business-review-trust-research) | Product launches, business reputation, verified startup revenue, software reviews, crowdfunding campaigns. | Product Hunt, TrustMRR, Trustpilot, Capterra, BBB, Kickstarter |
| [`local-business-reputation-research`](skills/local-business-reputation-research) | Evidence-backed profiles, ratings, reviews, complaints, BBB Scam Tracker patterns, menus, and photos. | Yelp, BBB, Trustpilot, OpenTable |
| [`resale-secondhand-research`](skills/resale-secondhand-research) | Compare C2C resale, streetwear/sneaker, handmade, and used music gear listings, sellers, and sale history. | Poshmark, Etsy, Vinted, StockX, Mercari, Depop, Whatnot, GOAT, Leboncoin, Reverb |
| [`real-estate-autos-research`](skills/real-estate-autos-research) | Home search/estimates/market trends, used-car search and dealer/listing detail. | Zillow, Redfin, CarMax, Autotrader, Cars.com, Rightmove |
| [`pet-services-research`](skills/pet-services-research) | Find public pet sitters and trainers and inspect provider profiles. | Rover |
| [`yahoo-network-research`](skills/yahoo-network-research) | Yahoo's editorial content network: category/home story feeds and full articles across autos, entertainment, health, life, news (with comments), and shopping/tech; deeper scores/standings/rosters for Yahoo Sports. Yahoo Finance and Yahoo Search are separate skills. | Yahoo Autos, Yahoo Entertainment, Yahoo Health, Yahoo Life, Yahoo News, Yahoo Shopping, Yahoo Sports, Yahoo Tech |
| [`web-utilities-research`](skills/web-utilities-research) | URL scraping/extraction, tech-stack fingerprinting, geocoding, cost of living, trade records, site traffic, brand lookup. | Geocoding, Numbeo, ImportYeti, SimilarWeb, Brand, Web (scrape/extract/techstack) |
| [`website-monitoring`](skills/website-monitoring) | Create/list/update/delete website-change monitors (page-diff or sitemap-track), get a signed webhook on change — no polling loop of your own. | Monitors |
| [`patents-research`](skills/patents-research) | Full-text patent search (keyword/inventor/assignee), bibliographic detail, claims/citations/family, CPC classification lookup. | Google Patents, USPTO Patent Public Search |
| [`gdelt-research`](skills/gdelt-research) | Global news search, coverage/sentiment timelines, sentence-level co-occurrence search; TV news speech and on-screen text search, with station comparison. | GDELT, GDELT TV News Explorer |
| [`apple-maps-research`](skills/apple-maps-research) | Search places, categories, guides, routes, transit, reverse geocoding, photos, and travel times. | Apple Maps |
| [`news-media-research`](skills/news-media-research) | Search publisher-native headlines, articles, live coverage, and section/topic archives. | International, regional, business, tech, sports, science, and entertainment publishers; see the generated reference |
| [`opensea-research`](skills/opensea-research) | Research NFT collections, items, traits, listings, offers, sales activity, chains, and creators. | OpenSea |
| [`auction-research`](skills/auction-research) | Search auction calendars and lots, compare estimates and realized prices, and inspect sale details. | Bonhams |
| [`courtlistener-research`](skills/courtlistener-research) | Search public US opinions and browse courts and judicial-person records for initial legal research. | CourtListener |
| [`apk-teardown-research`](skills/apk-teardown-research) | Analyze authorized Android packages for permissions, SDKs, libraries, signing, release history, and ownership signals. | AppInsights |
| [`collectibles-market-research`](skills/collectibles-market-research) | Trading-card and sports-collectible identity, PSA reference data, listings, auctions, sold items, and market trends. | PSA, COMC, Fanatics Collect, Fanatics Live, ALT, Goldin, Pristine Auction, PSAStore, PristineMarketplace, Fanatics |
| [`luxury-resale-research`](skills/luxury-resale-research) | Compare luxury-fashion, handbag, sneaker, streetwear, and watch resale evidence with condition and seller context. | 1stDibs, The RealReal, Fashionphile, Rebag, Vestiaire, Grailed, Chrono24, Farfetch, Gucci, Hermès, Prada, and more |
| [`live-events-ticketing-research`](skills/live-events-ticketing-research) | Timestamped public event discovery and resale-price snapshots; never purchasing or guaranteeing inventory. | SeatGeek, StubHub |
| [`dining-demand-research`](skills/dining-demand-research) | Compare restaurant discovery and time-specific availability snapshots without booking a table. | Resy, OpenTable |

| [`fotmob-research`](skills/fotmob-research) | Football match briefs, player form, league leaders, transfers, and broadcast listings. | FotMob |
| [`multi-sport-match-research`](skills/multi-sport-match-research) | Matched fixtures, score snapshots, standings, and source discrepancies across sports. | Flashscore, LiveScore |
| [`microsoft-store-research`](skills/microsoft-store-research) | Windows app/game discovery, regional offers, charts, publishers, and review samples. | Microsoft Store |
| [`xbox-research`](skills/xbox-research) | Game/edition shortlists with compatibility, accessibility, subscription evidence, and reviews. | Xbox |
| [`deal-discovery-research`](skills/deal-discovery-research) | Posted offers with coupons, eligibility, expiry, and merchant-price caveats. | Slickdeals, RetailMeNot |
| [`substack-research`](skills/substack-research) | Newsletter/writer discovery, public post coverage, Notes, and recommendations. | Substack |
| [`google-finance-research`](skills/google-finance-research) | Exchange-qualified quotes, charts, financials, and attributed market snapshots. | Google Finance |
| [`company-ranking-research`](skills/company-ranking-research) | Edition-aware company rankings, directory shortlists, and attributed wealth profiles. | Fortune, Forbes |

| [`health-provider-research`](skills/health-provider-research) | Public physician/facility directory shortlist with specialty/filter discovery and coverage questions. | Healthgrades |
| [`prescription-price-research`](skills/prescription-price-research) | Exact medication/form/quantity/location price snapshots with coupon and eligibility conditions. | GoodRx |
| [`rental-housing-research`](skills/rental-housing-research) | NYC listing and market context; community shortlists with advertised-price and unit distinctions. | StreetEasy, Greystar |

### Focused research and prospecting workflows

These skills combine selected endpoints into a shortlist or comparison with
source evidence, freshness notes, and explicit selection criteria. They are
self-contained and do not require the broader bundles to be installed.

| Skill | What it delivers | Sources |
|---|---|---|
| [`cross-corpus-research`](skills/cross-corpus-research) | Bounded cited briefs across public web, papers, and indexed developer documentation with source revisions and partial-coverage reporting. | Public web, arXiv, Europe PMC, registered developer-document sources |
| [`flashscore-match-analysis`](skills/flashscore-match-analysis) | Detailed match reports from covered Flashscore team and player statistics, lineups, momentum, sport-specific score feeds, and editorial evidence. | Flashscore |
| [pokemon-tcg-metagame-research](skills/pokemon-tcg-metagame-research) | Compare Pokémon TCG tournament archetypes, results, format context, and representative decklists. | Limitless TCG |
| [`medication-information-research`](skills/medication-information-research) | GoodRx-based medication and health information with review dates; safety-critical claims remain explicitly unverified without official source text. | GoodRx |
| [`sports-team-player-research`](skills/sports-team-player-research) | Player and team dossiers with roster, career, match-log, transfer, and injury-history evidence kept source-qualified. | Flashscore |
| [`google-maps-research`](skills/google-maps-research) | Current place lookups and comparisons, review samples, and photos. | Google Maps (four live tools) |
| [`local-business-prospecting`](skills/local-business-prospecting) | Deduplicated business shortlists with public contacts and qualification evidence. | Google Maps live + dataset, Apple Maps, Yelp, business websites |
| [`local-competitive-landscape`](skills/local-competitive-landscape) | Matched-area comparisons of observed local business supply, categories, attributes, and review-sample themes. | Google Maps live + dataset, Apple Maps, Yelp |
| [`influencer-discovery`](skills/influencer-discovery) | Campaign-fit creator shortlists with selected live profile/content checks, now including newsletter writers and publications. | TikTok, Instagram, YouTube live + datasets; Substack public discovery |
| [`journalist-media-research`](skills/journalist-media-research) | Relevant media lists with verified coverage, beat-fit evidence, and public work contact channels. | Journalists dataset, Bing search/news, author and article pages |
| [`tiktok-ad-research`](skills/tiktok-ad-research) | Matched Top Ads comparisons and evidence-backed creative hypotheses. | TikTok Creative Center Top Ads (ten tools) |
| [`tiktok-trend-research`](skills/tiktok-trend-research) | Country-, period-, and surface-aware TikTok trend briefs across Creative Center, hashtags, Explore, mobile feeds, sounds, and effects. | TikTok web, Creative Center, mobile API |
| [`tiktok-creator-research`](skills/tiktok-creator-research) | TikTok-only public creator vetting with bounded content samples. | TikTok profiles, posts, videos, comments |
| [`competitor-intelligence`](skills/competitor-intelligence) | Sourced competitor briefs and comparisons of positioning, pricing, reviews, and hiring signals. | Company websites, Product Hunt, Similarweb, Trustpilot, Capterra, jobs dataset |
| [`techstack-prospecting`](skills/techstack-prospecting) | Technology-qualified domain shortlists with freshness and live validation evidence. | Techstack dataset, website technology detection, brand and web tools |
| [`customer-feedback-analysis`](skills/customer-feedback-analysis) | Sample-aware review themes, counts, excerpts, and product improvement hypotheses. | App Store, Google Play, Trustpilot, Capterra, Adidas, Reddit, stored app reviews |
| [`google-trends-research`](skills/google-trends-research) | Comparable search-interest series, regional interest, related queries, and trending topics. | Google Trends (eleven tools) |
| [`sec-filings-research`](skills/sec-filings-research) | Filing briefs and financial comparisons with document provenance, reporting periods, and units. | SEC EDGAR live tools, stored SEC company and institutional position datasets |
| [`earnings-event-research`](skills/earnings-event-research) | Dated earnings previews and recaps with estimate, reported-result, filing, comparable-period, and daily-price evidence. | Yahoo Finance earnings and daily history, SEC filings and financials |
| [`supplier-sourcing-research`](skills/supplier-sourcing-research) | Supplier shortlists with observed trade relationships, product evidence, and qualification gaps. | ImportYeti, search, public business websites |
| [`podcast-guest-research`](skills/podcast-guest-research) | Relevant show shortlists, recent-episode evidence, and tailored guest pitch angles. | Apple Podcasts dataset, Apple/Spotify shows and episodes, show websites |
| [`startup-acquisition-research`](skills/startup-acquisition-research) | Acquisition candidate screening with dated metrics, price comparisons, and diligence questions. | TrustMRR live tools, stored records and daily history, product websites |
| [`housing-market-research`](skills/housing-market-research) | Comparable US market panels for prices, inventory, time on market, and modeled affordability. | Housing dataset and Redfin |
| [`app-market-opportunity-research`](skills/app-market-opportunity-research) | App competitor maps, chart trajectories, release evidence, and unmet-need hypotheses. | App/chart/review datasets, App Store, Google Play, Google Trends |
| [`chrome-extension-research`](skills/chrome-extension-research) | Extension comparisons with adoption, publisher-change, permission, and privacy evidence. | Chrome Web Store live tools and stored extension history |
| [`steam-market-opportunity-research`](skills/steam-market-opportunity-research) | Comparable-game studies, activity histories, pricing, and player-feedback hypotheses. | Steam live tools, game/chart/player-count/review/news datasets |
| [`crowdfunding-campaign-research`](skills/crowdfunding-campaign-research) | Dated campaign benchmarks, creator milestones, and sampled backer concerns. | Kickstarter discovery, project details, updates, comments |
| [`event-venue-research`](skills/event-venue-research) | Event calendars and venue comparisons with timing, fee, and availability context. | Ticketmaster, TicketWeb, Songkick |
| [`hiring-demand-analysis`](skills/hiring-demand-analysis) | Cohort-based hiring snapshots, skill demand, employer concentration, and qualified salary comparisons. | Jobs dataset, corpus facets, company and posting details |
| [`restaurant-menu-benchmarking`](skills/restaurant-menu-benchmarking) | Branch- and order-mode-aware comparisons of dishes, bundles, menu breadth, and displayed prices. | DoorDash, Uber Eats, Chipotle, McDonald's |
| [`retail-assortment-gap-analysis`](skills/retail-assortment-gap-analysis) | Catalog coverage ledgers, matched product/variant matrices, and qualified assortment gaps. | Shopify, Target, IKEA |
| [`short-term-rental-market-research`](skills/short-term-rental-market-research) | Aggregate rental supply, density, mix, and price comparisons with separate live listing examples. | Airbnb market datasets and live listings |
| [`used-car-market-comparison`](skills/used-car-market-comparison) | Matched vehicle listings, deduplicated asking-price ranges, and qualified price outliers. | CarMax, Autotrader, Cars.com |
| [`software-vendor-shortlisting`](skills/software-vendor-shortlisting) | Requirements-based vendor shortlists, pricing scenarios, and evidence-led demo questions. | Capterra, Product Hunt, Bing, official vendor websites |
| [`relocation-cost-comparison`](skills/relocation-cost-comparison) | Household expense baskets and city comparisons with explicit currencies and housing context. | Numbeo, US housing dataset |
| [`brand-mention-research`](skills/brand-mention-research) | Disambiguated, deduplicated mention evidence and sample-aware reputation briefs. | Reddit, TikTok, YouTube |
| [`reddit-stock-sentiment-research`](skills/reddit-stock-sentiment-research) | Bounded Reddit investor discussion with optional same-window market-price context. | Reddit, Yahoo Finance |
| [`congressional-disclosure-research`](skills/congressional-disclosure-research) | Filing inventories and supported Senate transaction evidence with dates, owners, and ranges preserved. | House/Senate disclosure index; Senate HTML reports |
| [`newsletter-topic-landscape`](skills/newsletter-topic-landscape) | Publication-by-topic comparisons from bounded public editorial samples. | Substack |
| [`football-player-comparison`](skills/football-player-comparison) | Role/competition/season-aware player statistics with minutes and metric denominators. | FotMob |
| [`football-viewing-guide`](skills/football-viewing-guide) | Current seven-day FotMob schedules plus Flashscore match-level broadcaster listings by market. | FotMob, Flashscore |
| [`used-car-price-history-analysis`](skills/used-car-price-history-analysis) | Observed listing-price events and matched vehicles with temporal and crawl coverage limits. | Vehicle listing dataset; CarMax, Autotrader, Cars.com |
| [`investor-fit-research`](skills/investor-fit-research) | Conditional firm/fund shortlists from public strategy and visible investment evidence. | PitchBook investor/fund/company datasets and public profiles |
| [`developer-talent-discovery`](skills/developer-talent-discovery) | Role-specific developer shortlists with public repository and contribution evidence. | GitHub live tools and user dataset |
| [`institutional-ownership-research`](skills/institutional-ownership-research) | Reported 13F concentration/overlap with period, truncation, class, and unit boundaries. | SEC filings and institutional positions dataset |
| [`patent-landscape-analysis`](skills/patent-landscape-analysis) | Query-defined technology maps, family grouping, assignee reconciliation, and dated counts. | Google Patents, USPTO Patent Public Search |
| [`flight-itinerary-comparison`](skills/flight-itinerary-comparison) | Matched flight offer shortlists with passenger, route, timing, and price-basis controls. | Agoda flights, Expedia departing-leg offers |
| [`moto2-race-research`](skills/moto2-race-research) | Moto2 season calendars, Grand Prix weekends, session results, and championship standings. | SofaScore |
| [`moto3-race-research`](skills/moto3-race-research) | Moto3 season calendars, Grand Prix weekends, Q1/Q2 sessions, race results, and championship standings. | SofaScore |
| [`worldsbk-race-research`](skills/worldsbk-race-research) | WorldSBK calendars, round weekends, Superpole sessions, race results, and championship standings. | SofaScore |
| [`book-market-positioning`](skills/book-market-positioning) | Comparable-title and reception maps with work/edition and sample distinctions. | Goodreads live/catalog datasets, Apple Books, Audible |
| [`film-box-office-comparison`](skills/film-box-office-comparison) | Theatrical gross comparisons with title/release, estimate, territory, and period controls. | Box Office Mojo live charts and dataset |
| [`streaming-availability-comparison`](skills/streaming-availability-comparison) | Country/provider/title/episode offer matrices with viewing-condition gaps. | JustWatch |
| [`forecast-consensus-comparison`](skills/forecast-consensus-comparison) | Matched-proposition forecast divergence with rules, scales, price basis, and timestamps. | Polymarket, Kalshi, Metaculus |
| [`sec-insider-transaction-analysis`](skills/sec-insider-transaction-analysis) | Classified Form 3/4/5 activity with date, owner, security, code, and cap reconciliation. | SEC live filings and stored insider history |
| [`chain-store-footprint-analysis`](skills/chain-store-footprint-analysis) | Deduplicated observed branches, geographic overlap, amenities, and coverage gaps. | Starbucks live/dataset, McDonald's locator, Google Maps live/dataset |
| [`app-privacy-disclosure-comparison`](skills/app-privacy-disclosure-comparison) | App privacy/data-safety/permission declaration matrices with identity and taxonomy boundaries. | App Store, Google Play |
| [`game-price-history-research`](skills/game-price-history-research) | Observed Steam price ranges and current edition/store offers with currency and SKU scope. | Steam price/catalog dataset, live Steam, PlayStation live/dataset |
| [`podcast-topic-landscape`](skills/podcast-topic-landscape) | Show-by-topic matrices from deduplicated episode metadata and bounded archives. | Apple Podcasts live/dataset, Spotify Podcasts |
| [`broadcast-coverage-comparison`](skills/broadcast-coverage-comparison) | Station comparisons with match-channel, time-window, daily-count, and capped-count distinctions. | GDELT TV News Explorer |
| [`business-complaint-pattern-analysis`](skills/business-complaint-pattern-analysis) | Complaint/response ledgers and sample-aware themes with reporting windows and missing lists. | BBB live complaints/profiles and stored business directory |
| [`open-source-project-shortlisting`](skills/open-source-project-shortlisting) | Conditional project shortlists with requirement, version, maintenance, documentation, and license evidence. | GitHub and public project documentation |
| [`mlb-statcast-player-comparison`](skills/mlb-statcast-player-comparison) | Board/role/season/qualification-aware player performance comparisons and metrics. | MLB, Baseball Savant |
| [`cricket-player-team-comparison`](skills/cricket-player-team-comparison) | Format/table/context-specific records with innings, event denominators, and overs notation. | Cricinfo |
| [`twitch-category-opportunity-research`](skills/twitch-category-opportunity-research) | Source-bounded live category concentration and content-planning hypotheses. | Twitch |
| [`music-release-landscape`](skills/music-release-landscape) | Discography/release cohorts with primary/featured credits, edition grouping, and date precision. | Spotify |
| [`nft-collection-liquidity-research`](skills/nft-collection-liquidity-research) | Observed depth/activity/holder comparisons with currencies, cumulative quantities, and eligibility limits. | OpenSea |
| [`creator-membership-comparison`](skills/creator-membership-comparison) | Published benefit and billing matrices with active plans, currencies, and web/in-app distinctions. | Patreon, Substack |
| [`supply-chain-concentration-analysis`](skills/supply-chain-concentration-analysis) | Observed supplier/origin exposure with compatible periods, measures, and partial customs coverage. | ImportYeti and public company evidence |
| [`job-posting-comparison`](skills/job-posting-comparison) | Advertised role matrices with requisition identity, requirement and compensation basis. | Jobs dataset, selected ATS boards, Indeed, public employer pages |
| [`app-release-feedback-analysis`](skills/app-release-feedback-analysis) | Review-theme comparisons around documented releases with version/date attribution and sampling controls. | App Store, Google Play, stored app reviews |
| [`youtube-content-gap-analysis`](skills/youtube-content-gap-analysis) | Sampled topic/format maps and content hypotheses supported by metadata and available captions. | YouTube |
| [`company-identity-reconciliation`](skills/company-identity-reconciliation) | Scoped company/brand/registrant ID crosswalks with provenance, relationships, and unresolved matches. | Public domains, LinkedIn, SEC, employer records |
| [`pet-care-provider-shortlisting`](skills/pet-care-provider-shortlisting) | Provider/service fit with starting-rate units, public experience evidence and unverified availability. | Rover sitters/walkers and dog trainers |
| [`ai-crawler-readiness`](skills/ai-crawler-readiness) | Snapshot benchmarks from the AI-readiness dataset; domains outside its indexed census remain unknown. | AI-readiness dataset |
| [`casino-game-research`](skills/casino-game-research) | Public casino game catalogs and provider-published game attributes; no wager strategy. | FanDuel Casino, DraftKings Casino |
| [`fantasy-sports-research`](skills/fantasy-sports-research) | Dated fantasy contest formats, rules, slates, and provider-published projections. | FanDuel Research, DraftKings DFS and Pick6 |
| [`formula1-race-research`](skills/formula1-race-research) | F1 calendars, session schedules and results, driver and constructor standings with native IDs preserved. | Formula 1 |
| [`formula-e-race-research`](skills/formula-e-race-research) | Formula E season calendars, race-weekend sessions, classifications, and championship tables while preserving source event and stage IDs. | Formula E (SofaScore) |
| [`indycar-race-research`](skills/indycar-race-research) | IndyCar season calendars, race-weekend sessions, classifications, and championship tables with source stage IDs preserved. | IndyCar (SofaScore) |
| [`german-amateur-football-research`](skills/german-amateur-football-research) | Local fixtures, clubs, competitions, tables, and player match records across German amateur football. | FUSSBALL.DE |
| [`horse-racing-research`](skills/horse-racing-research) | Race cards, horse histories, track schedules, and dated results with provider IDs preserved. | FanDuel Racing, DraftKings Racing |
| [`nascar-race-research`](skills/nascar-race-research) | NASCAR schedules, race weekends, standings, pit stops, and lap-level performance from source-published IDs. | NASCAR |
| [`motogp-race-research`](skills/motogp-race-research) | MotoGP calendars, entries, grids, session results, standings, rider profiles, and circuit records. | MotoGP |
| [`wrc-rally-research`](skills/wrc-rally-research) | WRC calendars, rally itineraries, stage classifications, driver progress, and season standings with the source's stage and competition IDs. | WRC (SofaScore) |
| [`cycling-stage-race-research`](skills/cycling-stage-race-research) | Cycling race calendars, stage itineraries, stage results, and season classifications with the source's competition and stage IDs. | SofaScore Cycling Men and Cycling Women |
| [`pgatour-research`](skills/pgatour-research) | PGA Tour calendars, fields, leaderboards, player records, and hole-level scoring with tour and season context. | PGA Tour, Champions, Korn Ferry, PGA Tour Americas |
| [`wta-tennis-research`](skills/wta-tennis-research) | WTA rankings, tournament draws and schedules, player records, and match-level results. | WTA |
| [`consumer-product-opportunity`](skills/consumer-product-opportunity) | Public demand, marketplace-supply, and customer-feedback signals for physical product launch hypotheses. | Amazon, AliExpress, Jumia, Google Trends, Reddit |
| [`company-fundamentals-comparison`](skills/company-fundamentals-comparison) | Period-matched public-company financial statements and source-qualified peer metrics, without valuation recommendations. | SEC EDGAR, Yahoo Finance |
| [`business-location-screening`](skills/business-location-screening) | Early comparisons of user-supplied candidate sites using competitor supply, map access, and explicit real-estate/regulatory gaps. | Google Maps, Apple Maps, Yelp, housing and Numbeo datasets |
| [`klook-activity-discovery`(skills/klook-activity-discovery) | Compare destination activity cards, curated highlights and sampled reviews. | Klook |
| [`epic-games-offer-research`](skills/epic-games-offer-research) | Identify active and upcoming regional free-promotion windows. | Epic Games Store |
| [`epic-games-edition-research`](skills/epic-games-edition-research) | Compare public base-game, edition and DLC offers with explicit catalog evidence. | Epic Games Store |
| [`epic-games-sale-research`](skills/epic-games-sale-research) | Find regional paid markdowns and compare current prices. | Epic Games Store |

The repository contains **236 installable skills**. The Claude Code marketplace
bundle includes **186 skills**; the narrower per-platform alternatives below remain
individually installable through the `skills` CLI.

### Per-platform skills

The three biggest bundles above (`product-price-research`, `social-media-research`,
`job-market-research`) also ship as **individual per-platform skills** — same
endpoints, narrower scope, for when you only need one platform. The bundled skills
stay available too; both cover the same underlying endpoints.

| Bundle | Per-platform skills |
|---|---|
| `product-price-research` | [`amazon-research`](skills/amazon-research), [`ebay-research`](skills/ebay-research), [`shopify-research`](skills/shopify-research), [`shop-app-research`](skills/shop-app-research), [`target-research`](skills/target-research), [`costco-research`](skills/costco-research), [`zalando-research`](skills/zalando-research), [`walmart-research`](skills/walmart-research), [`hm-research`](skills/hm-research), [`kohls-research`](skills/kohls-research), [`lululemon-research`](skills/lululemon-research), [`macys-research`](skills/macys-research), [`nike-research`](skills/nike-research), [`oldnavy-research`](skills/oldnavy-research), [`samsclub-research`](skills/samsclub-research), [`ulta-research`](skills/ulta-research), [`wayfair-research`](skills/wayfair-research), [`wish-research`](skills/wish-research), [`zappos-research`](skills/zappos-research), [`zara-research`](skills/zara-research) |
| `social-media-research` | [`instagram-research`](skills/instagram-research), [`tiktok-research`](skills/tiktok-research), [`threads-research`](skills/threads-research), [`bluesky-research`](skills/bluesky-research), [`x-research`](skills/x-research), [`pinterest-research`](skills/pinterest-research), [`linkedin-research`](skills/linkedin-research), [`facebook-research`](skills/facebook-research), [`reddit-research`](skills/reddit-research) |
| `job-market-research` | [`indeed-research`](skills/indeed-research), [`google-jobs-research`](skills/google-jobs-research), [`amazon-jobs-research`](skills/amazon-jobs-research), [`apple-jobs-research`](skills/apple-jobs-research), [`meta-jobs-research`](skills/meta-jobs-research), [`tesla-jobs-research`](skills/tesla-jobs-research), [`ats-job-boards-research`](skills/ats-job-boards-research) (Greenhouse, Lever, Workday, Ashby, and 10+ more ATS platforms), [`upwork-research`](skills/upwork-research), [`fiverr-research`](skills/fiverr-research) |

## Install

### With the `skills` CLI (any agent)

Install one skill (or several, or all) straight from this repo:

```bash
# one skill
npx skills add github.com/Crawlora-org/crawlora-skills --skill youtube-research

# several
npx skills add github.com/Crawlora-org/crawlora-skills \
  --skill product-price-research --skill serp-keyword-research \
  --skill topic-demand-validation \
  --skill football-match-performance-analysis \
  --skill reddit-stock-sentiment-research

# everything
npx skills add github.com/Crawlora-org/crawlora-skills --all
```

Then set your key once:

```bash
export CRAWLORA_API_KEY=sk_your_key_here
```

### As a Claude Code plugin marketplace

This repo also ships a [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json),
so you can add it as a marketplace and install the bundle:

```text
/plugin marketplace add Crawlora-org/crawlora-skills
/plugin install crawlora-skills@crawlora-skills
```

### As a Codex plugin

This repo also ships a Codex plugin marketplace
([`.agents/plugins/marketplace.json`](.agents/plugins/marketplace.json)) with a
single `crawlora` plugin that bundles every skill:

```bash
codex plugin marketplace add Crawlora-org/crawlora-skills
codex plugin add crawlora@crawlora
export CRAWLORA_API_KEY=sk_your_key_here
```

The Codex plugin carries the skills only. The skills call the REST API with
`CRAWLORA_API_KEY`. Codex's plugin loader does not expand environment variables in
bundled MCP headers, so to also use the agent-native MCP tools, add the server
separately (see [`crawlora-mcp`](https://github.com/Crawlora-org/crawlora-mcp)):

```bash
codex mcp add crawlora --url https://mcp.crawlora.net/mcp --bearer-token-env-var CRAWLORA_API_KEY
```

### As a Cursor plugin

The repo root is also a Cursor plugin ([`.cursor-plugin/plugin.json`](.cursor-plugin/plugin.json)):
the skills load from `skills/`, and [`mcp.json`](mcp.json) registers the hosted Crawlora
MCP server using `${env:CRAWLORA_API_KEY}`. For a local test, copy or link the repo to
`~/.cursor/plugins/local/crawlora`, set `CRAWLORA_API_KEY` in the environment Cursor
launches from, then run **Developer: Reload Window**.

## Usage

Every skill bundles a `scripts/crawlora.sh` helper and a `reference/` file listing
the exact endpoints, methods, and params it uses. The agent reads `SKILL.md`, picks
the right endpoint, and calls it:

```bash
# GET (key=value params)
scripts/crawlora.sh /amazon/search k="standing desk" | jq '.'
scripts/crawlora.sh /youtube/transcript/dQw4w9WgXcQ | jq '.'

# POST (JSON body)
scripts/crawlora.sh -X POST /google/search '{"keyword":"web scraping api","language":"en","country":"us"}' | jq '.'
```

## What's inside

```
crawlora-skills/
├── .claude-plugin/marketplace.json   # also a Claude Code plugin marketplace
├── .agents/plugins/marketplace.json  # Codex plugin marketplace
├── .codex-plugin/plugin.json         # Codex plugin manifest (skills only)
├── .cursor-plugin/plugin.json        # Cursor plugin manifest
├── mcp.json                          # Cursor plugin MCP server (hosted Crawlora MCP)
├── lib/crawlora.sh                   # shared REST helper template (GET + POST)
├── scripts/
│   ├── tools.json                    # endpoint catalog (source of truth, from crawlora-mcp)
│   ├── skill-tools.json              # exact tool selections for focused workflows
│   ├── generate.mjs                  # emits each skill's reference/ + bundled helper
│   └── validate.mjs                  # frontmatter + body-length lint
└── skills/<name>/{SKILL.md, scripts/crawlora.sh, reference/…}
```

The endpoint catalog comes from Crawlora's published API catalog (vendored as
`scripts/tools.json`). Regenerate the per-skill references after a catalog change:

```bash
node scripts/generate.mjs        # write
node scripts/generate.mjs --check  # CI parity check
node scripts/validate.mjs        # lint all SKILL.md
node --test scripts/*.test.mjs   # helper and focused-selection tests
```

## Coverage review

The [decision workflow batch](audits/decision-workflow-additions-2026-10-05.md)
adds supply-chain exposure, role comparisons, release feedback, content gap maps,
company identity crosswalks, and pet-care provider shortlists.

The [creator and sports workflow batch](audits/creator-sports-workflows-2026-10-05.md)
adds baseball/cricket comparisons, Twitch category and music catalog landscapes,
NFT liquidity snapshots, and creator membership offer comparisons.

The [evidence workflow batch](audits/evidence-workflow-additions-2026-10-05.md)
adds privacy disclosure, price history, podcast/broadcast coverage, complaint
pattern, and open-source project comparisons.

The [media and market workflow batch](audits/media-market-workflows-2026-10-05.md)
adds books, box office, streaming offers, matched forecasts, insider transactions,
and chain-store footprint comparisons.

The [next six research workflows](audits/research-workflow-additions-2026-10-05.md)
add observed price histories, investor/developer shortlists, holdings and patent
comparisons, and flight offer matching over the existing catalog.

The [six workflow additions](audits/workflow-additions-2026-10-05.md) build on
existing endpoints with focused tool selections and source-specific interpretation.

The [2026-10-19 workflow expansion](audits/workflow-expansion-2026-10-19.md)
adds cross-corpus research, Flashscore match analysis, medication information,
and sports team/player research, plus focused SERP, betting, viewing, and TikTok
trend coverage.

The [2026-10-25 workflow expansion](audits/workflow-expansion-2026-10-25.md)
adds five focused research skills and expands Jumia, FanDuel, and DraftKings
coverage while keeping unexported API routes out of the packaged catalog.

The [2026-10-25 opportunity expansion](audits/skill-opportunity-expansion-2026-10-25.md)
adds physical-product opportunity screening and public-company fundamentals
comparison with source and period controls.

The [2026-10-25 location-screening expansion](audits/business-location-screening-2026-10-25.md)
adds an early candidate-site comparison workflow with explicit zoning, rent,
demographic, and footfall evidence gaps.

The [2026-10-19 audit](audits/coverage-2026-10-19.md) maps every catalog group
and compares source API routes with the published skill contract. Its
[endpoint matrix](audits/endpoints-2026-10-19.tsv) records every source API
operation, its publication status, and focused skill coverage. Counts measure
routing coverage, not endpoint uptime or workflow quality. The
[2026-10-05 audit](audits/coverage-2026-10-05.md) remains an earlier snapshot.

## Links

- Website: [https://crawlora.net](https://crawlora.net?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills) · Docs & Playground: [https://crawlora.net/docs](https://crawlora.net/docs?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills) · [https://crawlora.net/playground](https://crawlora.net/playground?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills)
- API base: `https://api.crawlora.net/api/v1` · Pricing: [https://crawlora.net/pricing](https://crawlora.net/pricing?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills)
- Agent-native MCP server: https://github.com/Crawlora-org/crawlora-mcp
- Agent Skills (Anthropic): https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview

## License

[MIT](LICENSE). The Crawlora API itself is a hosted SaaS governed by the
[Crawlora terms](https://crawlora.net?utm_source=github&utm_medium=referral&utm_campaign=crawlora-skills); this repository contains the skill
definitions, helper, and manifests.

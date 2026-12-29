# amazon-research — endpoint reference

> Generated from `scripts/tools.json` by `scripts/generate.mjs` — do not edit by hand.

Endpoints this skill uses, grouped by platform. Call them via `scripts/crawlora.sh` (see SKILL.md).

All paths are relative to the API base `https://api.crawlora.net/api/v1` and require the header `x-api-key: $CRAWLORA_API_KEY`. Path params like `{id}` are substituted into the URL; `GET` params go in the query string; `POST` params go in a JSON body.

**11 endpoints across 1 platform group(s).**

## Amazon (11)

### `amazon_charts`

- **HTTP:** `GET /amazon/charts`
- **What:** Amazon product charts. Returns one page of a ranked Amazon chart (Best Sellers, New Releases, or Most Wished For) for a department or department subcategory. Discover valid department/node values with amazon-charts-categories. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites.
- **Params:** `chart` (string, **required**) — Chart type; `department` (string, **required**) — Amazon department slug; `marketplace` (string, optional) — Amazon country site; `node` (string, optional) — Numeric browse node id; `page` (integer, optional) — 1-based page number

### `amazon_charts_categories`

- **HTTP:** `GET /amazon/charts/categories`
- **What:** Amazon chart categories. Returns the department and subcategory values amazon-charts accepts for a given chart. Omit department to list a chart's top-level departments; pass a department (and optionally a node) to get that category's own name plus its immediate child categories. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites, each with its own departments.
- **Params:** `chart` (string, **required**) — Chart type; `department` (string, optional) — Amazon department slug; `marketplace` (string, optional) — Amazon country site; `node` (string, optional) — Numeric browse node id (requires department)

### `amazon_deals`

- **HTTP:** `GET /amazon/deals`
- **What:** List Amazon deals. Returns the products on the deals page, thirty per page: deal price, list price, discount, deal label and state, rating, brand and departments. Filter by department, brand, price, discount, rating and Prime program; the response lists the department and brand ids it accepts. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites.
- **Params:** `brands` (string, optional) — Numeric brand ids from filters.brands, comma-separated; `department` (string, optional) — Numeric department id from filters.departments; `marketplace` (string, optional) — Amazon country site; `max_discount` (integer, optional) — Highest discount in percent; `max_price` (number, optional) — Highest price in the marketplace's currency; `min_discount` (integer, optional) — Lowest discount in percent; `min_price` (number, optional) — Lowest price in the marketplace's currency; `min_rating` (integer, optional) — 4 keeps products rated 4 stars and up; `page` (integer, optional) — 1-based page number; `prime` (string, optional) — Prime program

### `amazon_product`

- **HTTP:** `GET /amazon/product/{asin}`
- **What:** Retrieve Amazon product details. Returns product details for an Amazon ASIN, including price and list price, stock message, seller, delivery, category path, variants, labels, best seller ranks, competing offers, overview data, inline review samples, and descriptive content. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites, in English where Amazon offers it.
- **Params:** `asin` (string, **required**) — Amazon ASIN; `currency` (string, optional) — Currency of the prices. Each marketplace has one, so it can be left out; `language` (string, optional) — Page language. Each marketplace has one, so it can be left out; `marketplace` (string, optional) — Amazon country site

### `amazon_product_offers`

- **HTTP:** `GET /amazon/product/{asin}/offers`
- **What:** List Amazon product offers. Returns every seller's offer for an Amazon ASIN, ten per page and cheapest first: price, condition and condition note, delivery terms, who ships and who sells it, and the seller's rating. The featured offer behind the buy button comes separately. Filter by condition, Prime delivery and free shipping. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites.
- **Params:** `asin` (string, **required**) — Amazon ASIN; `condition` (string, optional) — Condition; join several with commas; `free_shipping` (boolean, optional) — Only offers with free shipping; `marketplace` (string, optional) — Amazon country site; `page` (integer, optional) — 1-based page number; `prime` (boolean, optional) — Only offers with Prime delivery

### `amazon_search`

- **HTTP:** `GET /amazon/search`
- **What:** Search Amazon products. Searches Amazon by keyword, department, category, seller, price range and any filter Amazon shows beside its results, with optional sort order and page. Each result card has the ASIN, title, link, image, price, list price and unit price, rating and review count, labels, coupon, delivery promise, the bought-in-last-month figure, and flags for sponsored placement and free delivery. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites, with prices in that site's currency.
- **Params:** `department` (string, optional) — Department id from amazon-search-departments; `k` (string, optional) — Search keyword. Required unless department, node, refinements or seller_id is given; `marketplace` (string, optional) — Amazon country site; `max_price` (number, optional) — Highest price in the marketplace's currency; `min_price` (number, optional) — Lowest price in the marketplace's currency; `node` (string, optional) — Numeric browse node (category) id from amazon-search-filters; `page` (integer, optional) — 1-based page number; `refinements` (string, optional) — Comma-separated group:value filters from amazon-search-filters. Join values of one group with a pipe; `s` (string, optional) — Sort order; `seller_id` (string, optional) — Merchant id: only this seller's products

### `amazon_search_departments`

- **HTTP:** `GET /amazon/search/departments`
- **What:** List Amazon search departments. Returns the departments in the search menu, read live, each with the id that amazon-search, amazon-search-filters and amazon-suggest accept as `department`. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites, each with its own departments.
- **Params:** `marketplace` (string, optional) — Amazon country site

### `amazon_search_filters`

- **HTTP:** `GET /amazon/search/filters`
- **What:** List Amazon search filters. Returns what Amazon offers to narrow a search: the number of matches, sort orders, the category list, every filter group with its options (brand, rating, delivery, condition, seller and category-specific ones) and the price range. Each value can be passed to amazon-search. Takes the same parameters as amazon-search, so filters can be added step by step. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites, each with its own filters.
- **Params:** `department` (string, optional) — Department id from amazon-search-departments; `k` (string, optional) — Search keyword. Required unless department, node, refinements or seller_id is given; `marketplace` (string, optional) — Amazon country site; `max_price` (number, optional) — Highest price in the marketplace's currency; `min_price` (number, optional) — Lowest price in the marketplace's currency; `node` (string, optional) — Numeric browse node (category) id from amazon-search-filters; `refinements` (string, optional) — Comma-separated group:value filters from amazon-search-filters. Join values of one group with a pipe; `s` (string, optional) — Sort order; `seller_id` (string, optional) — Merchant id: only this seller's products

### `amazon_seller`

- **HTTP:** `GET /amazon/seller/{seller_id}`
- **What:** Retrieve an Amazon seller profile. Returns the public profile of a third-party seller: name, logo, description, phone, registered business name and address, star breakdowns for 30, 90 and 365 days and all time, and the return and shipping policies. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites.
- **Params:** `marketplace` (string, optional) — Amazon country site; `seller_id` (string, **required**) — Amazon merchant id

### `amazon_seller_feedback`

- **HTTP:** `GET /amazon/seller/{seller_id}/feedback`
- **What:** List Amazon seller feedback. Returns the feedback buyers left for a third-party seller, newest first and five per page: buyer, stars, text, date, the seller's reply, and whether Amazon struck the entry through. Filter by stars and period. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites.
- **Params:** `marketplace` (string, optional) — Amazon country site; `page` (integer, optional) — 1-based page number; `period` (string, optional) — Period; `rating` (string, optional) — Rating filter. positive is 4 and 5 stars, critical is 1 to 3; `seller_id` (string, **required**) — Amazon merchant id

### `amazon_suggest`

- **HTTP:** `GET /amazon/suggest/{keyword}`
- **What:** Retrieve Amazon search suggestions. Returns Amazon's search-box autocomplete suggestions for a keyword prefix, for the whole store or one department, as a plain list of suggested search phrases such as `apple watch bands`. Reads amazon.com by default; `marketplace` selects another of Amazon's 23 country sites.
- **Params:** `department` (string, optional) — Department id from amazon-search-departments: suggest within it; `keyword` (string, **required**) — Suggestion prefix; `marketplace` (string, optional) — Amazon country site

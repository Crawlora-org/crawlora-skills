# klook-activity-discovery — endpoint reference

> Generated from `scripts/tools.json` by `scripts/generate.mjs` — do not edit by hand.

Only the endpoints used by this workflow. Call them via `scripts/crawlora.sh` (see SKILL.md).

All paths are relative to the API base `https://api.crawlora.net/api/v1` and require the header `x-api-key: $CRAWLORA_API_KEY`. Path params like `{id}` are substituted into the URL; `GET` params go in the query string; `POST` params go in a JSON body.

**8 endpoints across 1 platform group(s).**

## Klook (8)

### `klook_activity`

- **HTTP:** `GET /klook/activities/{activity_id}`
- **What:** Get a Klook activity card. Returns the public card-level record for one Klook activity: title, destination, price, rating, review count, image, coordinates and tags. Use an activity_id from /klook/search. This is Klook's card surface; the full detail page payload is behind Klook's bot defense and is not served.
- **Params:** `activity_id` (integer, **required**) — Klook activity id from /klook/search

### `klook_attractions_search`

- **HTTP:** `GET /klook/attractions/search`
- **What:** Search Klook attractions by destination or category. Returns one page of Klook's attractions-vertical listings (theme parks, museums, observation decks and the rest of the attraction-ticket catalogue) for an optional destination city and/or attraction category. Use city_id from /klook/destinations and category_id from /klook/attractions/categories; with neither it returns Klook's global attractions listing. Unlike /klook/search this reads Klook's dedicated attractions catalogue, which is a separate inventory from the general experiences search. sort reorders the same result set, page is 1-based, and prices are display strings in the response currency. Klook caps the reported total at 10000 for broad queries.
- **Params:** `category_id` (integer, optional) — Klook attraction category id from /klook/attractions/categories; `city_id` (integer, optional) — Klook city id from /klook/destinations; omit to browse globally; `duration_tag` (integer, optional) — Duration tag id, e.g. 7959 (0-3 hours); `other_filters_tag` (integer, optional) — Other-filter tag id, e.g. 3013 (Free cancellation); `page` (integer, optional) — 1-based result page; `per_page` (integer, optional) — Results per page, 1-50; `price_max` (integer, optional) — Maximum price in the response currency; requires price_min; `price_min` (integer, optional) — Minimum price in the response currency; requires price_max; `service_lang_tag` (integer, optional) — Guided-language tag id, e.g. 3029 (English guided); `sort` (string, optional) — Result ordering

### `klook_categories`

- **HTTP:** `GET /klook/categories`
- **What:** List Klook activity categories. Returns Klook's complete filterable activity category tree with ids, names and listing URLs. Use a category_id with /klook/search to narrow results; the tree is the authoritative value space for that parameter.
- **Params:** _none_

### `klook_cities`

- **HTTP:** `GET /klook/cities`
- **What:** List every Klook city or country destination. Returns Klook's complete destination inventory from its own en-US city or country sitemap: 1,400+ cities with the city id /klook/search accepts as city_id, or the 77 countries that have a landing page, with the country-directory id used by /klook/destinations. Each entry carries the id, the landing-page slug, the absolute destination URL and the sitemap lastmod date. scope selects city (default) or country, query filters by a case-insensitive slug substring or an exact id, and page and per_page page the filtered list (up to 500 per page). Use this when the curated /klook/destinations guide does not list a city; a page past the end returns an empty entries list.
- **Params:** `page` (integer, optional) — 1-based page of the filtered inventory; `per_page` (integer, optional) — Entries per page, 1-500; `query` (string, optional) — Case-insensitive slug substring or exact id; at most 80 characters; `scope` (string, optional) — Inventory to list

### `klook_destinations`

- **HTTP:** `GET /klook/destinations`
- **What:** List Klook countries and destination areas. Returns Klook's bookable country list and its destination-guide tree: the popular areas and the full country groups with their leaf cities, with city ids and listing URLs. Use a city_id with /klook/search to browse that destination.
- **Params:** _none_

### `klook_search`

- **HTTP:** `GET /klook/search`
- **What:** Search Klook travel activities. Returns Klook activity search results for a free-text query, a destination city, or a category. A free-text query runs Klook keyword search against its en-US catalogue and can be combined with city_id and category_id; without a query the request browses a destination or category listing instead. Use city_id from /klook/destinations (or a city from /klook/suggest) and category_id from /klook/categories; the tag filters (interest_tag, service_lang_tag, duration_tag, other_filters_tag) take ids from /klook/search/filters, and interest_tag is browse-only. sort reorders the same result set. A query with no matches returns an empty activities list, Klook caps the reported total at 10000 for broad queries, and prices are display strings in the response currency.
- **Params:** `category_id` (integer, optional) — Klook category id from /klook/categories; `city_id` (integer, optional) — Klook city id from /klook/destinations or /klook/suggest; `duration_tag` (integer, optional) — Duration-bucket id from /klook/search/filters; `interest_tag` (integer, optional) — Interest/topic id from /klook/search/filters; browse only, not with query; `other_filters_tag` (integer, optional) — Service/feature id from /klook/search/filters; `page` (integer, optional) — 1-based result page; `per_page` (integer, optional) — Results per page, 1-50; `price_max` (integer, optional) — Maximum price in the response currency; requires price_min; `price_min` (integer, optional) — Minimum price in the response currency; requires price_max; `query` (string, optional) — Free-text activity search. At least one of query, city_id or category_id is required.; `service_lang_tag` (integer, optional) — Guided-language id from /klook/search/filters; `sort` (string, optional) — Result ordering

### `klook_search_filters`

- **HTTP:** `GET /klook/search/filters`
- **What:** Get Klook search filter metadata. Returns the filter metadata Klook publishes for a search context: the category tree, price bounds, the bookable dates, the destination tree and the accepted sort values. vertical selects the product vertical. experiences (the default) returns the activity category tree, the price slider bounds, the accepted sort values and the resolved destination, but no destination tree and no enumerated dates: use /klook/destinations for the experiences destination tree and /klook/search for the date-range input. attractions returns the attraction category tree with Klook's own enabled flags, the attraction price bounds, the exact bookable start dates and the region -> country -> city destination tree. Use a returned category id with /klook/search (experiences) or /klook/attractions/search (attractions), and a returned city id with either listing.
- **Params:** `category_id` (integer, optional) — Category id from /klook/categories (experiences) or /klook/attractions/categories (attractions) to scope the metadata; `city_id` (integer, optional) — Klook city id from /klook/destinations to scope the metadata; `vertical` (string, optional) — Product vertical whose filters to return

### `klook_suggest`

- **HTTP:** `GET /klook/suggest`
- **What:** Autocomplete Klook activities, cities and countries. Returns Klook autocomplete matches for a partial query: matching activities, destination cities with city ids, and countries. Use a returned city_id with /klook/search, or an activity_id with /klook/activities/{activity_id}.
- **Params:** `limit` (integer, optional) — Maximum activities to return, 1-20; `query` (string, **required**) — Text to complete, 2-80 characters

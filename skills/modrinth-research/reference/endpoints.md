# modrinth-research — endpoint reference

> Generated from `scripts/tools.json` by `scripts/generate.mjs` — do not edit by hand.

Only the endpoints used by this workflow. Call them via `scripts/crawlora.sh` (see SKILL.md).

All paths are relative to the API base `https://api.crawlora.net/api/v1` and require the header `x-api-key: $CRAWLORA_API_KEY`. Path params like `{id}` are substituted into the URL; `GET` params go in the query string; `POST` params go in a JSON body.

**7 endpoints across 1 platform group(s).**

## Modrinth (7)

### `modrinth_dependencies`

- **HTTP:** `GET /modrinth/project/{id}/dependencies`
- **What:** Get project dependency metadata. Returns the native public Modrinth metadata for this resource. See the endpoint reference for exact request and response behavior.
- **Params:** `id` (string, **required**) — Native id

### `modrinth_project`

- **HTTP:** `GET /modrinth/project/{id}`
- **What:** Get the public detail record for one Modrinth project by id or slug. Returns its title, description, project type, client or server compatibility, categories, loaders, game versions, license, download and follow counters, and available links and gallery. Use modrinth_search to discover the id or slug or modrinth_project_versions to inspect its releases and files.
- **Params:** `id` (string, **required**) — Native id

### `modrinth_project_disclosures`

- **HTTP:** `GET /modrinth/project/{id}/disclosures`
- **What:** Get Modrinth public project disclosures. Returns all current public declarations, their type-specific fields and timestamps. Empty declarations are valid. Public AI/system/telemetry/derivative/paid-feature/archive metadata is preserved; moderation, authorship, lock and deletion controls are omitted. No credentials, private/member view or write operation is used.
- **Params:** `id` (string, **required**) — Native project ID or canonical slug

### `modrinth_project_versions`

- **HTTP:** `GET /modrinth/project/{id}/version`
- **What:** List releases for one Modrinth project by id or slug, including version ids, release dates and channels, loaders, game versions, featured flags, downloads and file URLs and hashes. Supply optional loaders and game_versions as JSON-encoded array strings, for example ["fabric"] and ["1.21.1"]. include_changelog defaults to true. Use modrinth_tags to discover valid filter values.
- **Params:** `featured` (boolean, optional) — Native featured selector; false is distinct from omission; `game_versions` (string, optional) — JSON array of game versions from the game_version tag catalog; `id` (string, **required**) — Native id; `include_changelog` (boolean, optional) — Include changelog fields; `loaders` (string, optional) — JSON array of loader names from the loader tag catalog

### `modrinth_search`

- **HTTP:** `GET /modrinth/search`
- **What:** Search Modrinth for public mods, modpacks, plugins and other projects. Returns project ids, slugs, titles, authors, compatibility and popularity fields plus offset, limit and total_hits. Pass optional query text and facets as a JSON-encoded string, for example [["project_type:mod"],["categories:optimization"]]. Facets within a group are ORed and groups are ANDed. Use modrinth_project for full details.
- **Params:** `facets` (string, optional) — Native JSON array of OR groups joined by AND; see the full facet reference; `index` (string, optional) — Native search order; `limit` (integer, optional) — Native result limit, zero to 100; `offset` (integer, optional) — Native result offset, at least zero; `query` (string, optional) — Search text

### `modrinth_tags`

- **HTTP:** `GET /modrinth/tag/{type}`
- **What:** List valid Modrinth values for one catalog by type. Choose category, loader, game_version, license, donation_platform, report_type, project_type or side_type. Use loader and game_version values to filter modrinth_project_versions or modrinth_file_update and license ids with modrinth_license.
- **Params:** `type` (string, **required**) — Native type

### `modrinth_version`

- **HTTP:** `GET /modrinth/version/{id}`
- **What:** Get one Modrinth version by its own version id and return its native metadata: id, project_id, name, version_number, channel, date_published, loaders, game_versions, featured flag, downloads and every file with filename, primary flag, size, hashes and CDN URL. Get version ids from modrinth_project_versions or modrinth_versions.
- **Params:** `id` (string, **required**) — Native id

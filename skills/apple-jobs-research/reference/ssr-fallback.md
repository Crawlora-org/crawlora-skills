# Apple Jobs — no-key SSR fallback

jobs.apple.com is a server-side-rendered Next.js app. Every search and detail
page embeds its full JSON payload in the HTML, so you can fetch and parse it
directly with `curl` — **no Crawlora key, no credits, no browser**. Use this
when `CRAWLORA_API_KEY` is unset, when you want to sweep many pages without
paying per request, or when the API is down.

Verified against the live site 2026-12-09. The Crawlora endpoints in
[`endpoints.md`](endpoints.md) still return the same data normalized for you;
this is the raw equivalent.

## Decoding the payload

Search and detail pages embed their data as:

```html
<script>window.__staticRouterHydrationData = JSON.parse("{\"loaderData\":{...}}");</script>
```

Extract the escaped string and decode it (Python):

```python
import json, re, urllib.request

UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 '
                    '(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'}

def get_json(url):
    html = urllib.request.urlopen(urllib.request.Request(url, headers=UA),
                                  timeout=60).read().decode('utf-8', 'replace')
    m = re.search(r'window\.__staticRouterHydrationData\s*=\s*JSON\.parse\("(.*)"\);',
                  html, re.S)
    if not m:
        raise RuntimeError('no hydration block (page layout change?)')
    s = m.group(1).encode().decode('unicode_escape')  # JS string -> UTF-8
    return json.loads(s)
```

The decoded object is the Next.js router state; the useful payload lives at
`loaderData.<route>.<key>`.

## Search (no key)

```
https://jobs.apple.com/en-us/search?search=<term>&location=<slug>&page=<n>
```

- Payload: `loaderData.search`
  - `searchResults[]` — **metadata only** (no description): `id` (e.g.
    `200674676-0836`, or `PIPE-200314122` for evergreen roles), `postingTitle`,
    `type`, `team`, `locations[]` (see slug pitfalls below), `postingDate`.
  - `totalRecords` — the true count for the query.
  - `requestUrl` — the URL the server *actually ran*. **Always check it.**
  - Page size is fixed at 20 (`pageSize=100` is ignored — probed 2026-12-09,
    page 1 still returned 20 rows). Budget ~`ceil(totalRecords/20)` pages.

## Detail (no key)

```
https://jobs.apple.com/en-us/details/<jobNumber>
```

- No slug needed — the bare job number works for both regular reqs
  (`200697578`) and pipeline roles (`PIPE-200314122`; the URL form is
  `.../details/PIPE-200314122`).
- Payload: `loaderData.jobDetails.jobsData` — the full posting:
  `description`, `minimumQualifications`, `preferredQualifications`,
  `responsibilities`, `jobSummary`, plus `locations[]` with **full state and
  metro fields** (see below).
- `https://jobs.apple.com/api/v1/*` (the XHR endpoints the SPA uses) returns
  **401 without a browser session**. The SSR pages are the only reliable
  unauthenticated path.

## Location slug pitfalls (read this before filtering by city)

- **Silent US-wide fallback.** Some city slugs are *accepted but ignored*: the
  request succeeds, `requestUrl` echoes the slug back, but the result set is
  the full US-wide query. Verified 2026-12-09: `search=engineer&location=portland-POR`
  returned 23 records, **every one tagged "United States"** — zero Portland
  postings. The only tell is `requestUrl` + the `locations` in the results.
- **0 results on the same city, different day.** Other city slugs silently
  return nothing instead. There is no error signal either way — always compare
  `totalRecords` against the US-wide total for the same term.
- **Country-level postings inflate city counts.** A posting whose location is
  the whole country ("United States") is returned for *every* city query in
  that country, so `portland-POR`'s 23 hits were not "23 Portland jobs."
  Filter client-side on the results' `locations[]` names, not on the query.
- **`locations[]` in search results is name-only** (`{postLocationId, name}`,
  e.g. `"Vancouver"` — no state). `Vancouver` could be WA, BC, or NC.
  **State disambiguation is only possible at the detail stage**: fetch
  `/en-us/details/<id>` and read `jobsData.locations[0].stateProvince` /
  `metro`.
- Reliable pattern for a metro sweep: run the US-wide search
  (`location=united-states-USA` — this slug *does* work), then filter
  client-side on the result `locations[].name` against your city set, and
  confirm state at the detail stage.

## Rate limits / etiquette

- The SSR pages are unthrottled as of 2026-12-09 (a 4,700-posting sweep with
  concurrency 3 and no backoff completed without a 429), but they are a
  public page, not an API: keep concurrency ≤ 3, retry with 2–4–8s backoff on
  flaky DNS/network, and cache per-URL.

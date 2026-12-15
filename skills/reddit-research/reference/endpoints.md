# reddit-research — endpoint reference

> Generated from `scripts/tools.json` by `scripts/generate.mjs` — do not edit by hand.

Endpoints this skill uses, grouped by platform. Call them via `scripts/crawlora.sh` (see SKILL.md).

All paths are relative to the API base `https://api.crawlora.net/api/v1` and require the header `x-api-key: $CRAWLORA_API_KEY`. Path params like `{id}` are substituted into the URL; `GET` params go in the query string; `POST` params go in a JSON body.

**39 endpoints across 1 platform group(s).**

## Reddit (39)

### `reddit_archive_comments_ids`

- **HTTP:** `GET /reddit/archive/comments/ids`
- **What:** Look up archived Reddit comments by ids. Looks up known Reddit comment ids in Arctic Shift's historical archive. Supply 1 to 1,000 comma-separated ids; duplicates are removed, results follow input order, and missing ids are listed separately. The service sends at most two upstream requests of up to 500 ids each. Archived scores are snapshots, and removed_by_category is included when available.
- **Params:** `ids` (string, **required**) — Comma-separated Reddit comment ids (1-1,000); optional t1_ prefixes are accepted

### `reddit_archive_comments_search`

- **HTTP:** `GET /reddit/archive/comments/search`
- **What:** Search archived Reddit comments. Searches Arctic Shift's public historical comment archive. Supply at least one of query, author, subreddit, link_id, or parent_id; date bounds can further narrow that search. query searches comment body text and must be combined with author, subreddit, link_id, or parent_id; it maps to Arctic Shift's body parameter. Arctic Shift may time out or throttle broad searches, which return 503 with Retry-After. created_after/created_before are time boundaries, not Reddit listing cursors. Each comment includes created_utc and retrieved_on; archived scores can lag changes for roughly 36 hours. A valid query with no matches returns an empty comments array.
- **Params:** `author` (string, optional) — Public Reddit username filter; `created_after` (string, optional) — Creation-time lower bound; accepts epoch seconds or milliseconds, ISO 8601 dates, or relative offsets such as 1year, 2d, or 5min; `created_before` (string, optional) — Creation-time upper bound; accepts epoch seconds or milliseconds, ISO 8601 dates, or relative offsets such as 1year, 2d, or 5min; `limit` (integer, optional) — Maximum comments, defaults to 25 and clamps to 100; `link_id` (string, optional) — Reddit post id to scope comments; `parent_id` (string, optional) — Parent comment id; an explicitly empty value selects top-level comments; `query` (string, optional) — Full-text search within comment bodies; requires author, subreddit, link_id, or parent_id; `sort` (string, optional) — Sort by creation time; `subreddit` (string, optional) — Subreddit name filter

### `reddit_archive_comments_tree`

- **HTTP:** `GET /reddit/archive/comments/{id}/tree`
- **What:** Get an archived Reddit comment tree. Returns a bounded nested comment tree from Arctic Shift's public archive. `t1` entries contain comments and their replies; `more` entries mark collapsed branches and include child ids/counts. Omitted parent_id requests the whole tree, while an explicitly empty parent_id requests top-level comments only. Empty archived trees return 200 with an empty comments array. Archived scores can lag changes for roughly 36 hours; slow or throttled upstream requests return 503 with Retry-After.
- **Params:** `id` (string, **required**) — Reddit post id or t3_ id; `limit` (integer, optional) — Maximum archive comment nodes to expand, defaults to 50 and clamps to 100; `parent_id` (string, optional) — Parent comment id; an explicitly empty value selects top-level comments; `start_breadth` (integer, optional) — Initial breadth, defaults to 2 and must be between 0 and 8; `start_depth` (integer, optional) — Initial depth, defaults to 3 and must be between 0 and 8

### `reddit_archive_posts_ids`

- **HTTP:** `GET /reddit/archive/posts/ids`
- **What:** Look up archived Reddit posts by ids. Looks up known Reddit post ids in Arctic Shift's historical archive. Supply 1 to 1,000 comma-separated ids; duplicates are removed, results follow input order, and missing ids are listed separately. The service sends at most two upstream requests of up to 500 ids each. Archived scores and comment counts are snapshots, and removed_by_category is included when available.
- **Params:** `ids` (string, **required**) — Comma-separated Reddit post ids (1-1,000); optional t3_ prefixes are accepted

### `reddit_archive_posts_search`

- **HTTP:** `GET /reddit/archive/posts/search`
- **What:** Search archived Reddit posts. Searches Arctic Shift's public historical post archive. Supply at least one of query, author, subreddit, or url; date bounds can further narrow that search. This is separate from the live Reddit search endpoint. created_after/created_before are time boundaries, not Reddit listing cursors; posts include created_utc and retrieved_on so callers can see when the archive captured each record. Archived scores and comment counts can lag changes for roughly 36 hours. A valid query with no matches returns an empty posts array. Slow or throttled upstream searches return 503 with Retry-After.
- **Params:** `author` (string, optional) — Public Reddit username filter; `created_after` (string, optional) — Creation-time lower bound; accepts epoch seconds or milliseconds, ISO 8601 dates, or relative offsets such as 1year, 2d, or 5min; `created_before` (string, optional) — Creation-time upper bound; accepts epoch seconds or milliseconds, ISO 8601 dates, or relative offsets such as 1year, 2d, or 5min; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `query` (string, optional) — Text search across archived post titles and selftext; `sort` (string, optional) — Sort by creation time; `subreddit` (string, optional) — Subreddit name filter; `url` (string, optional) — Linked URL prefix filter; `url_exact` (boolean, optional) — Require an exact URL match; requires url

### `reddit_archive_subreddits_search`

- **HTTP:** `GET /reddit/archive/subreddits/search`
- **What:** Search Reddit's archived subreddit directory. Searches Arctic Shift's native subreddit directory by name prefix. Directory metadata is updated infrequently; subscriber counts are archived snapshots and retrieved_on indicates when the source captured the entry. The selectable fields are limited to the verified public directory fields.
- **Params:** `limit` (integer, optional) — Maximum subreddits, defaults to 25 and clamps to 100; `max_subscribers` (integer, optional) — Maximum archived subscriber count; `min_subscribers` (integer, optional) — Minimum archived subscriber count; `over_18` (boolean, optional) — Filter by archived NSFW status; `query` (string, **required**) — Subreddit name prefix, with or without r/; `sort` (string, optional) — Sort direction; `sort_by` (string, optional) — Sort field

### `reddit_archive_time_series`

- **HTTP:** `GET /reddit/archive/time-series`
- **What:** Get historical Reddit archive time series. Returns Arctic Shift's native time-series values. Supply an absolute creation-time range and a precision; ranges that could exceed 1,000 points are rejected. Counts, score sums, and retrieval-delay sums are archive metrics, not current Reddit totals. Arctic Shift says time-series data may be approximate and take hours or days to update.
- **Params:** `created_after` (string, **required**) — Absolute start time: epoch seconds/milliseconds or ISO 8601; `created_before` (string, **required**) — Absolute end time: epoch seconds/milliseconds or ISO 8601; `metric` (string, **required**) — Archive metric; `precision` (string, **required**) — Time bucket precision; `subreddit` (string, optional) — Optional subreddit scope; required for subreddit_subscribers, and unsupported for retrieval-delay metrics

### `reddit_comment`

- **HTTP:** `GET /reddit/comment/{id}`
- **What:** Get a Reddit comment. Returns one comment by id with its author, body, score, permalink and the post context (`post_id`, `post_title`, `subreddit`). The id accepts a `t1_` comment id or a Reddit comment URL. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, a malformed id returns 400, an unknown or removed comment returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `id` (string, **required**) — Comment id with or without t1_, or a comment URL

### `reddit_comment_awards`

- **HTTP:** `GET /reddit/comment/{id}/awards`
- **What:** Get Reddit comment awards. Returns the award types a comment received, with each award's id, name, description, icon and tags plus how many times it was given. A comment without awards returns 200 with an empty `awards` list. The id accepts a `t1_` comment id or a Reddit comment URL. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, a malformed id returns 400, an unknown comment returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `id` (string, **required**) — Comment id with or without t1_, or a comment URL

### `reddit_comments`

- **HTTP:** `GET /reddit/comments/{id}`
- **What:** Get Reddit post comments. Returns a Reddit post with its public comments, including post engagement metrics (score, upvote ratio, comment count and approximate upvote/downvote totals) and each comment's public score, in one 3-credit request. Per-comment award_count is returned when the serving source exposes it. Large threads may expose only an initial comment subset. Reddit does not expose per-comment upvote ratios or exact upvote/downvote totals anonymously. A post that exists but has no comments yet returns a 200 response with an empty comments list; a post that does not exist returns 404, and a temporary block or upstream failure returns 503 (retryable) rather than 404. If source.type is app, the data was read through Reddit's authenticated app surface: comment award counts are omitted, and the post's score and upvote ratio come from a second app lookup that, if it fails, leaves only comment_count. The credit weight is the same for every source.
- **Params:** `depth` (integer, optional) — Maximum flat comment depth returned.; `id` (string, **required**) — Reddit post id or t3_ id; `limit` (integer, optional) — Maximum comments returned, defaults to 25 and clamps to 100; `sort` (string, optional) — Comment order: confidence, top, new, controversial, old, or qa.

### `reddit_domain_posts`

- **HTTP:** `GET /reddit/domain/{domain}/posts`
- **What:** List Reddit domain posts. Returns public posts submitted from a linked domain. The app source serves this listing when the native feed fails. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is app, the data was read through Reddit's authenticated app surface and the public fields and credit weights are preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `domain` (string, **required**) — Domain hostname, without scheme or path; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `sort` (string, optional) — Sort: hot, new, top, or rising; `time` (string, optional) — Time window for top sort: hour, day, week, month, year, or all

### `reddit_leads`

- **HTTP:** `GET /reddit/leads`
- **What:** Find Reddit buying-intent leads. Scans a Reddit search page for people actively asking for a product or service, scores each post 0-10 for buying intent, and returns them ranked highest-first with the signals that fired. Self-promotion, hiring posts, freelancer service adverts, revenue-milestone posts, duplicate reposts, and Title Case article headlines are filtered out before scoring. A deterministic prefilter always runs; when `classifier` resolves to `llm` the surviving candidates are additionally refined in one batched model call. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. The lead-response fields and credit weights are preserved regardless of the underlying Reddit data source.
- **Params:** `classifier` (string, optional) — Classifier: auto uses the model when configured, heuristic skips it, llm requires it; `limit` (integer, optional) — Maximum leads returned, defaults to 25 and clamps to 100; `min_score` (integer, optional) — Minimum buying-intent score to return, 0-10, defaults to 4; `q` (string, **required**) — What you offer, in plain language; `sort` (string, optional) — Sort: relevance, hot, new, top, or comments; `subreddit` (string, optional) — Restrict the search to a subreddit name, without r/; `time` (string, optional) — Time window: hour, day, week, month, year, or all

### `reddit_popular`

- **HTTP:** `GET /reddit/popular`
- **What:** List Reddit popular posts. Returns posts from Reddit's public popular feed. The feed exposes `hot` and `top`; `top` accepts a time window. This route reads Reddit's authenticated app surface, so it requires the app source to be enabled; a disabled source returns a retryable 503. Invalid sort/time values or limits return 400; empty feeds return 404; upstream blocks and rate limits return 503 with a `Retry-After` header.
- **Params:** `after` (string, optional) — Pagination cursor from a previous response; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `sort` (string, optional) — Sort order: hot or top; `time` (string, optional) — Time window for top: hour, day, week, month, year, or all

### `reddit_post`

- **HTTP:** `GET /reddit/post/{id}`
- **What:** Get Reddit post. Returns a public Reddit post with public engagement metrics (net score, upvote ratio, comment count, and approximate upvote/downvote totals) in one 3-credit request. Reddit fuzzes voting data, so the vote totals are estimates; share, repost/crosspost and view counts are not exposed anonymously. award_count is returned when the serving source exposes awards (the HTML and Redlib sources do); if source.type is app, the data was read through Reddit's authenticated app surface, which carries no award data, so award_count is omitted. The credit weight is the same for every source.
- **Params:** `id` (string, **required**) — Reddit post id or t3_ id

### `reddit_post_awards`

- **HTTP:** `GET /reddit/post/{id}/awards`
- **What:** Get Reddit post awards. Returns the award types a post received, with each award's id, name, description, icon and tags plus how many times it was given. An unawarded post returns 200 with an empty `awards` list. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid post id returns 400, an unknown post returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `id` (string, **required**) — Reddit post id or t3_ id

### `reddit_posts_by_ids`

- **HTTP:** `GET /reddit/posts/ids`
- **What:** Get Reddit posts by ids. Looks up 1 to 100 comma-separated Reddit post ids in one app-surface request and returns the resolved posts in input order, with ids that did not resolve listed in `missing_ids`. This route reads Reddit's authenticated app surface, so it requires the app source to be enabled; a disabled source returns a retryable 503. A missing, malformed, duplicate-only or oversized id list returns 400; when none of the ids resolve the response is 404.
- **Params:** `ids` (string, **required**) — Comma-separated post ids, with or without the t3_ prefix (maximum 100)

### `reddit_search`

- **HTTP:** `GET /reddit/search`
- **What:** Search Reddit posts. Searches public Reddit content and returns public post entries. The app source (source.type=app) is the default because anonymous Reddit search is blocked; `sort`, `time`, and `subreddit` map to the app's own search filters. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is app, the data was read through Reddit's authenticated app surface and the public fields and credit weights are preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `q` (string, **required**) — Search keywords; `sort` (string, optional) — Sort: relevance, hot, new, top, or comments; `subreddit` (string, optional) — Restrict search to a subreddit name, without r/; `time` (string, optional) — Time window for top/comments sorts: hour, day, week, month, year, or all

### `reddit_search_comments`

- **HTTP:** `GET /reddit/search/comments`
- **What:** Search Reddit comments. Searches comments across public Reddit and returns them with the post id, post title and subreddit each comment belongs to. Comment scores are included. This route reads Reddit's authenticated app surface, so it requires the app source to be enabled; a disabled source returns a retryable 503. Invalid sort/time values or limits return 400; empty result sets return 404; upstream blocks and rate limits return 503 with a `Retry-After` header.
- **Params:** `after` (string, optional) — Opaque app pagination cursor from a previous response; `limit` (integer, optional) — Maximum comments, defaults to 25 and clamps to 100; `q` (string, **required**) — Search keywords; `sort` (string, optional) — Sort: relevance, hot, new, top, or comments; `subreddit` (string, optional) — Restrict search to a subreddit name, without r/; `time` (string, optional) — Time window for top/comments sorts: hour, day, week, month, year, or all

### `reddit_search_people`

- **HTTP:** `GET /reddit/search/people`
- **What:** Search Reddit people. Searches public Reddit accounts by username or profile keyword and returns matching users with karma, avatar, follower settings and profile URL. This route reads Reddit's authenticated app surface, so it requires the app source to be enabled; a disabled source returns a retryable 503. An invalid sort or limit returns 400; no matches return 404; upstream blocks and rate limits return 503 with a `Retry-After` header. `after` is the app's opaque page cursor.
- **Params:** `after` (string, optional) — Opaque app pagination cursor from a previous response; `limit` (integer, optional) — Maximum people, defaults to 25 and clamps to 100; `q` (string, **required**) — Username or profile keyword; `sort` (string, optional) — Sort: relevance, hot, new, top, or comments

### `reddit_subreddit_about`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/about`
- **What:** Get Reddit subreddit metadata. Returns public metadata and sample posts for a subreddit. Community counts, description, type, icon, banner, and creation time are populated when the app source (source.type=app) serves the request and are omitted when the anonymous native or Redlib source has no such fields. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is app, the data was read through Reddit's authenticated app surface and the public fields and credit weights are preserved.
- **Params:** `limit` (integer, optional) — Maximum sample posts inspected, defaults to 25 and clamps to 100; `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddit_comments`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/comments`
- **What:** List Reddit subreddit comments. Returns flat public comment entries from a subreddit latest-comments feed. When the native and Redlib sources are unavailable, the app source scans the community's five most recent listings, reads each post's newest comments and merges them newest-first with post context; unavailable posts are skipped and the aggregation serves the first page only. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is redlib, public fields and credit weights are preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `limit` (integer, optional) — Maximum comments, defaults to 25 and clamps to 100; `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddit_flairs`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/flairs`
- **What:** List Reddit community post flairs. Returns a community's public post flair templates (tags) with their ids, text, type, layout colors and moderation flags. `type` is `text` or `richtext`; `allowable_content` is `ALL`, `TEXT` or `LINK`; `text_color` is `DARK` or `LIGHT`. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid subreddit returns 400, an unknown community or one without public flairs returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddit_highlights`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/highlights`
- **What:** List Reddit community highlights. Lists the posts a community currently highlights, each with its optional label, expiry and normalized post fields. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid subreddit returns 400, an unknown community or one without highlights returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddit_leaderboard_categories`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/leaderboard/categories`
- **What:** List Reddit community leaderboard categories. Lists the community leaderboard categories Reddit exposes for a subreddit, with each category's id, name, description, active flag, cadence labels and selectable periods. Reddit serves the category vocabulary publicly but returns a null ranking for anonymous callers, so ranking rows are not exposed by this API. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid subreddit returns 400, an unknown community returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddit_posts`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/posts`
- **What:** List Reddit subreddit posts. Returns public posts from a subreddit. `sort=hot`, `sort=top` and `sort=controversial` are served by the authenticated app listing when the native feed fails, while `sort=new` and `sort=rising` are served by the app feed surface (its page size is upstream-controlled, so `limit` is an upper bound and posts carry the fields that feed exposes). A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is app, the data was read through Reddit's authenticated app surface and the public fields and credit weights are preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `sort` (string, optional) — Sort: hot, new, top, rising, or controversial; `subreddit` (string, **required**) — Subreddit name, without r/; `time` (string, optional) — Time window for top sort: hour, day, week, month, year, or all

### `reddit_subreddit_rules`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/rules`
- **What:** Get Reddit community rules. Returns a community's public posting rules plus the Reddit-wide site rules shown with them. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid subreddit returns 400, an unknown community returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddit_user_flairs`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/user-flairs`
- **What:** List Reddit community user flairs. Returns a community's public user-flair templates (account tags): id, text, layout colors and moderation flags. `type` is `text` or `richtext`; `allowable_content` is `ALL`, `TEXT` or `LINK`; `text_color` is `DARK` or `LIGHT`. A community that offers no public user flairs returns 200 with an empty `flairs` list. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid subreddit returns 400, an unknown community returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddit_wiki`

- **HTTP:** `GET /reddit/subreddit/{subreddit}/wiki`
- **What:** Get Reddit community wiki. Returns a community wiki's page tree plus the requested page content, defaulting to the `index` page. Page paths use letters, digits, underscore, hyphen and slash (for example `config/description`). This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid subreddit or page path returns 400, an unknown community or missing wiki returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `page` (string, optional) — Wiki page path, defaults to index; `subreddit` (string, **required**) — Subreddit name, without r/

### `reddit_subreddits_discover`

- **HTTP:** `GET /reddit/subreddits/discover`
- **What:** List Reddit community discovery feeds. Lists Reddit's public community directory feeds and returns their subreddits with subscriber counts, descriptions, types, icons and creation dates. `feed` accepts the upstream's own variants `popular`, `new` and `default` and defaults to `popular`. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an invalid feed or limit returns 400, an empty feed returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `after` (string, optional) — Pagination cursor from a previous response; `feed` (string, optional) — Community feed: popular, new, or default; `limit` (integer, optional) — Maximum communities, defaults to 25 and clamps to 100

### `reddit_subreddits_posts`

- **HTTP:** `GET /reddit/subreddits/posts`
- **What:** List Reddit multi-subreddit posts. Returns public posts from a combined multi-subreddit feed. When the native and Redlib sources are unavailable, the app source aggregates one bounded listing per community (at most ten), deduplicates posts and merges them by score for `hot`/`top` or creation time for `new`/`rising`; unreadable communities appear in `warnings` and the aggregation serves the first merged page only. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is redlib, public fields and credit weights are preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `sort` (string, optional) — Sort: hot, new, top, or rising; `subreddits` (string, **required**) — Comma-separated subreddit names, without r/, maximum 10; `time` (string, optional) — Time window for top sort: hour, day, week, month, year, or all

### `reddit_subreddits_search`

- **HTTP:** `GET /reddit/subreddits/search`
- **What:** Search Reddit communities. Searches Reddit's public community directory and returns matching subreddits with subscriber counts and descriptions. This route reads Reddit's authenticated app surface, so it requires the app source to be enabled; a disabled source returns a retryable 503. A missing query or invalid limit returns 400; no matches return 404; upstream blocks and rate limits return 503 with a `Retry-After` header.
- **Params:** `after` (string, optional) — Pagination cursor from a previous response; `limit` (integer, optional) — Maximum communities, defaults to 25 and clamps to 100; `q` (string, **required**) — Community name search query

### `reddit_subreddits_suggest`

- **HTTP:** `GET /reddit/subreddits/suggest`
- **What:** Suggest Reddit communities. Returns community typeahead suggestions for a prefix or name, with display name, subscriber count, icon and NSFW flag. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, a missing query returns 400, no matches return 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `q` (string, **required**) — Community name or prefix

### `reddit_topics`

- **HTTP:** `GET /reddit/topics`
- **What:** List Reddit taxonomy topics. Lists the taxonomy topics Reddit's discovery surfaces use, with each topic's id, name, title, type and parent node ids. Use the ids as navigation context, or pass a topic's name to the search endpoints. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, invalid limits return 400, an empty taxonomy returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header. `after` is the app's opaque page cursor.
- **Params:** `after` (string, optional) — Opaque app pagination cursor from a previous response; `limit` (integer, optional) — Maximum topics, defaults to 25 and clamps to 100

### `reddit_topics_broad`

- **HTTP:** `GET /reddit/topics/broad`
- **What:** List Reddit broad topics. Lists Reddit's broad onboarding topics with their id, image and preselection flag. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, an empty taxonomy returns 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** _none_

### `reddit_topics_search`

- **HTTP:** `GET /reddit/topics/search`
- **What:** Search Reddit topics. Searches Reddit's taxonomy topics and returns matching topics with id, name, title, type and parent node ids. This route reads Reddit's authenticated app surface; a disabled source returns a retryable 503, a missing query returns 400, no matches return 404, and upstream blocks or rate limits return 503 with a `Retry-After` header.
- **Params:** `q` (string, **required**) — Topic search query

### `reddit_trends`

- **HTTP:** `GET /reddit/trends`
- **What:** List Reddit trends. Returns public posts from broad Reddit hot, new, rising, or top feeds. For subreddit-specific trends, use `/reddit/subreddit/{subreddit}/posts` with `sort=hot`, `sort=new`, `sort=rising`, or `sort=top`. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is app, the data was read through Reddit's authenticated app surface and the public fields and credit weights are preserved; when source.type is redlib, public fields and credit weights are also preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `sort` (string, optional) — Sort: hot, new, rising, or top; `time` (string, optional) — Time window for top sort: hour, day, week, month, year, or all

### `reddit_user_comments`

- **HTTP:** `GET /reddit/user/{username}/comments`
- **What:** List Reddit user comments. Returns flat public comment entries from a public Reddit user's comments feed. The app source serves this listing when the native feed fails and populates comment scores. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is app, the data was read through Reddit's authenticated app surface and the public fields and credit weights are preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `limit` (integer, optional) — Maximum comments, defaults to 25 and clamps to 100; `username` (string, **required**) — Public Reddit username, without u/

### `reddit_user_posts`

- **HTTP:** `GET /reddit/user/{username}/posts`
- **What:** List Reddit user posts. Returns public posts from a public Reddit user's submitted feed. The app source serves this listing when the native feed fails. A `503` with a `Retry-After` header means Reddit is temporarily throttling the request; wait that many seconds and retry. If source.type is app, the data was read through Reddit's authenticated app surface and the public fields and credit weights are preserved.
- **Params:** `after` (string, optional) — Reddit pagination token; `limit` (integer, optional) — Maximum posts, defaults to 25 and clamps to 100; `username` (string, **required**) — Public Reddit username, without u/

### `reddit_user_profile`

- **HTTP:** `GET /reddit/user/{username}/profile`
- **What:** Get a Reddit user profile. Returns the public profile of a Reddit user: username, karma, post and comment counts, trophy count, avatar, banner, description and account flags. This route reads Reddit's authenticated app surface, so it requires the app source to be enabled; a disabled source returns a retryable 503. An invalid username returns 400, an unknown or deleted user returns 404, and upstream blocks and rate limits return 503 with a `Retry-After` header.
- **Params:** `username` (string, **required**) — Public Reddit username, without u/

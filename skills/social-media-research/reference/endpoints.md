# social-media-research — endpoint reference

> Generated from `scripts/tools.json` by `scripts/generate.mjs` — do not edit by hand.

Endpoints this skill uses, grouped by platform. Call them via `scripts/crawlora.sh` (see SKILL.md).

All paths are relative to the API base `https://api.crawlora.net/api/v1` and require the header `x-api-key: $CRAWLORA_API_KEY`. Path params like `{id}` are substituted into the URL; `GET` params go in the query string; `POST` params go in a JSON body.

**231 endpoints across 11 platform group(s).**

## Instagram (5)

### `instagram_comments`

- **HTTP:** `GET /instagram/post/comments`
- **What:** Retrieve paginated Instagram comments. Returns top-level comments for a public Instagram post or Reel. `reply_count` is included when the logged-out source exposes it; reply bodies are not available on this anonymous surface. Pass `paging_info.max_id` back as `max_id` for the next comment page.
- **Params:** `max_id` (string, optional) — Opaque cursor from the previous response's paging_info.max_id; `url` (string, **required**) — Public Instagram post or Reel URL

### `instagram_post`

- **HTTP:** `GET /instagram/post/{id}/{post_id}`
- **What:** Retrieve a specific Instagram post by URL shortcode. Returns media details for an Instagram URL shortcode. Use media.code from the reels response or shortcode from a public post URL; numeric media IDs are rejected.
- **Params:** `id` (string, **required**) — Instagram user ID retained for route compatibility; ownership is not verified; `post_id` (string, **required**) — Instagram URL shortcode (media.code), not a numeric media ID

### `instagram_profile`

- **HTTP:** `GET /instagram/profile/{username}`
- **What:** Retrieve an Instagram user profile by username. Returns the public profile of an Instagram account by `username`. The response has the user id, full name, biography, bio links, external URL, follower, following and post counts, verified and private flags, profile picture and recent posts with captions. `following_count`, `posts_count`, `biography` and the links are omitted when Instagram does not supply them on a request; an omitted count means unknown, not zero. Category, business location, related profiles and post like counts are not currently available.
- **Params:** `username` (string, **required**) — Instagram username

### `instagram_reels`

- **HTTP:** `GET /instagram/reels/{id}`
- **What:** Retrieve Instagram Reels for a user. Returns up to 12 public Reels via anonymous proxied HTTP for the numeric Instagram user ID. Supports opaque `max_id` pagination. Captions, timestamps and original image dimensions are omitted when the public source does not expose them.
- **Params:** `id` (string, **required**) — Numeric Instagram user ID (not a username); `max_id` (string, optional) — Pagination cursor for fetching the next page of Reels

### `instagram_user_posts`

- **HTTP:** `GET /instagram/user/{username}/posts`
- **What:** Retrieve paginated Instagram user posts. Returns public posts and Reels from the logged-out Posts tab for an Instagram username. Each item exposes the fields available in Instagram's public grid; source-omitted metrics and dimensions are not inferred. Pass `paging_info.max_id` back as `max_id` for the next page.
- **Params:** `max_id` (string, optional) — Opaque cursor from the previous response's paging_info.max_id; `username` (string, **required**) — Instagram username, optionally prefixed with @

## TikTok (77)

### `tiktok_category`

- **HTTP:** `GET /tiktok/category`
- **What:** List TikTok explore categories. Returns the content categories shown on TikTok's Explore page. Each entry has the category name and its numeric type code. Takes no parameters.
- **Params:** _none_

### `tiktok_challenge`

- **HTTP:** `GET /tiktok/hashtag/{name}`
- **What:** Retrieve TikTok hashtag details. Returns the details of a TikTok hashtag page by `name`, for example `christmas`. The response carries `challengeInfo` with the hashtag's metadata, such as cover images, and `shareMeta` with the share title and description. The hashtag id found here feeds `tiktok-challenge-list`.
- **Params:** `name` (string, **required**) — Hashtag name (e.g., 'christmas')

### `tiktok_challenge_list`

- **HTTP:** `GET /tiktok/hashtags`
- **What:** Retrieve TikTok hashtag posts. Lists the videos posted under a TikTok hashtag, identified by the hashtag `id` from the hashtag detail endpoint. `cursor` defaults to 0. The response has `itemList`, `hasMore` and a `cursor`; pass that cursor back to fetch the next page.
- **Params:** `cursor` (integer, optional) — Pagination cursor; `id` (string, **required**) — Hashtag id returned by the hashtag detail endpoint

### `tiktok_comments`

- **HTTP:** `GET /tiktok/comments`
- **What:** Retrieve TikTok video comments. Returns the top-level comments on a TikTok video, by the video id from its URL (`aweme_id`). Results are paged by cursor: pass the `cursor` from one response to get the next page, and read `has_more` to see whether more remain. The response also carries the total comment count.
- **Params:** `aweme_id` (string, **required**) — TikTok video id from the video URL; `cursor` (integer, optional) — Pagination cursor

### `tiktok_creative_center_filters`

- **HTTP:** `GET /tiktok/creative-center/filters`
- **What:** Retrieve TikTok Creative Center filter taxonomy. Returns the complete filter taxonomy for the Creative Center trend endpoints: the countries each trend tab reports, the industry ids and video content tags the filters accept, the supported lookback periods, and the video sort metrics. Use it to discover valid values for the hashtags endpoint's country_code, period, and industry_id parameters and the videos endpoint's country_code, period, sort_by, and content_label_ids parameters. This endpoint performs no upstream request and has no parameters.
- **Params:** _none_

### `tiktok_creative_center_hashtags`

- **HTTP:** `GET /tiktok/creative-center/hashtags`
- **What:** Retrieve TikTok Creative Center trending hashtags. Returns TikTok Creative Center's ranked trending hashtags for a country, period, and optional industry. TikTok gates this endpoint's full result set behind a logged-in TikTok One account: an anonymous request always receives at most 3 hashtags per filter combination regardless of country, period, or industry, so selecting an industry returns that industry's own ranked top three. See the filters endpoint for the complete country, period, and industry value lists.
- **Params:** `country_code` (string, **required**) — ISO-2 country code; `industry_id` (string, optional) — Creative Center industry id to restrict the ranking to; `period` (integer, optional) — Lookback window in days

### `tiktok_creative_center_videos`

- **HTTP:** `GET /tiktok/creative-center/videos`
- **What:** Retrieve TikTok Creative Center trending videos. Returns TikTok Creative Center's ranked trending videos for a country, period, sort order, and optional content tags. TikTok reports the true result-set size (see total_count/page_count in the response) but gates access to it behind a logged-in TikTok One account: an anonymous request always receives page 1 (4 videos) regardless of sort order or period. Country coverage is uneven: only US, JP, ID, VN, and TH have a regional edge host that returns populated results; other countries return an empty videos array (a genuine no-data response, not an error). See the filters endpoint for the complete country, period, sort, and content tag value lists.
- **Params:** `content_label_id` (string, optional) — Deprecated: single content tag id; use content_label_ids instead; `content_label_ids` (array, optional) — Content tag ids to filter by, repeatable; matches videos carrying any selected tag; `country_code` (string, **required**) — ISO-2 country code; `organic_only` (boolean, optional) — Restrict to organic (non-paid) videos only; `period` (integer, optional) — Lookback window in days; `sort_by` (string, optional) — Sort order

### `tiktok_explore`

- **HTTP:** `GET /tiktok/explore/{id}`
- **What:** Retrieve the TikTok explore feed for a category. Returns the TikTok explore feed for a category, given its category type `id` from the category endpoint. The response has `itemList` with the videos, `hasMore` and a `cursor`. A feed that comes back empty is reported as an upstream error, not as an empty list.
- **Params:** `id` (integer, **required**) — Category type id returned by the category endpoint

### `tiktok_live_categories`

- **HTTP:** `GET /tiktok/live/categories`
- **What:** List the TikTok LIVE category drawer. Returns the category drawer of www.tiktok.com/live as the page loads it. scene 0 (default) returns every top tab (Gaming, Lifestyle and the hidden setting section) with its sub_tabs; scene 1 returns the flat Recommended categories strip. Each sub-tab carries tab_name, tab_type, rank_type, viewer_count, position and a cover_url. A sub-tab's tab_type is the tag tiktok-live-feed takes: a Gaming sub-tab with tab=gaming, a Lifestyle sub-tab with tab=lifestyle, a section sub-tab with tab=section. The games, sub-tabs and viewer counts change as streams start and end, so read them rather than hard-coding them.
- **Params:** `scene` (integer, optional) — 0 the full category drawer, 1 the Recommended categories strip

### `tiktok_live_feed`

- **HTTP:** `GET /tiktok/live/feed`
- **What:** List rooms live now on one TikTok LIVE tab. Returns one batch of live rooms for a www.tiktok.com/live tab: for_you (the default, about 20 rooms), recommended, gaming, lifestyle or section. Each data entry is passed through as TikTok's webcast feed returns it, with the room in data: id and id_str, title, owner (id, nickname, avatar, bio), user_count, stats, like_count, cover, stream_url and the room's tags; extra carries has_more and total. tag narrows a tab to one sub-tab from tiktok-live-categories: a game for gaming (omit it for all games), a lifestyle sub-tab such as chatting or fashion for lifestyle (default lifestyle) and a section such as Esports for section, where it is required. A sub-tab with nobody live returns an empty data list; a tab without a tag always has rooms. This is a refresh feed with no cursor: each call returns a fresh batch, so call again for more rooms. Use tiktok-mobile-live-room with a room id for full room detail. The Following tab is the signed-in viewer's own feed and is not offered.
- **Params:** `tab` (string, optional) — LIVE tab; `tag` (string, optional) — Sub-tab tab_type from tiktok-live-categories (gaming, lifestyle, section)

### `tiktok_mobile_anchor_list`

- **HTTP:** `GET /tiktok/mobile/anchor/list`
- **What:** Anchor catalogue used by the video composer. Returns the anchor catalogue TikTok exposes for attaching a tag, product or place to a video. Entry shapes vary by anchor type, so each entry is returned as raw JSON rather than coerced into one schema.
- **Params:** _none_

### `tiktok_mobile_comment_replies`

- **HTTP:** `GET /tiktok/mobile/comment/replies`
- **What:** Retrieve replies to a TikTok comment. Returns the replies to one comment as the mobile app returns them, with `cursor`, `has_more` and `total`. The measured call sends both the video id and the comment id; this route answers even in windows where the top-level comment list is degraded.
- **Params:** `aweme_id` (string, **required**) — Video id the comment belongs to; `comment_id` (string, **required**) — Comment id to list replies for; `count` (integer, optional) — Replies per page (max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_comments`

- **HTTP:** `GET /tiktok/mobile/comments`
- **What:** Retrieve comments for a TikTok video. Returns the top-level comments of one video as the mobile app returns them: each comment has its full `user` projection, `text`, `digg_count` and `reply_comment_total`, plus `cursor`, `has_more` and `total`. This route needs a signed-in app session and throttles independently of the replies route. A page with no comments (including an empty body) is returned as an empty result, because that is the documented degraded shape in a throttle window.
- **Params:** `aweme_id` (string, **required**) — Video id to list comments for; `count` (integer, optional) — Comments per page (max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_feed`

- **HTTP:** `GET /tiktok/mobile/feed`
- **What:** Retrieve the TikTok mobile For You feed. Returns one page of videos from TikTok's mobile For You feed. Each item carries `aweme_id`, `create_time`, `author_id`, `share_url` and the verified statistics block (`play_count`, `digg_count`, `comment_count`, `share_count`, `collect_count`, `download_count`, `forward_count`, `lose_count`, `lose_comment_count`, `whatsapp_share_count`, `repost_count`). A zero `count` uses the app's default page size; `count` is capped at 50.
- **Params:** `count` (integer, optional) — Videos to request (0 = app default, max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_feed_post`

- **HTTP:** `GET /tiktok/mobile/feed/post`
- **What:** Fetch the app's primary feed call (POST, protobuf) decoded without a schema. Calls the app's primary feed route - `POST /aweme/v2/feed/`, which the Android client sends with a protobuf request body and answers with protobuf - and returns a schema-free decode: field numbers become keys, length-delimited fields become strings when printable, nested messages when they parse and base64 otherwise, plus a flat list of every string leaf. Field numbering is inferred because TikTok publishes no schema for this message; use the JSON `GET /tiktok/mobile/feed` route when you need the stable structured contract.
- **Params:** _none_

### `tiktok_mobile_hashtag`

- **HTTP:** `GET /tiktok/mobile/hashtag`
- **What:** Retrieve a TikTok hashtag. Returns one hashtag's detail by name: `challenge_info` (cid, hashtag_name, desc, ...) and `stats` (view and video counts), exactly as the mobile API returns them. Hashtags are addressed by name; an internal id is rejected upstream.
- **Params:** `name` (string, **required**) — Hashtag name without the leading #

### `tiktok_mobile_hashtag_posts`

- **HTTP:** `GET /tiktok/mobile/hashtag/posts`
- **What:** Retrieve videos for a TikTok hashtag. Lists videos for one hashtag name as the mobile app returns them (`aweme_list` with author, music and statistics), plus `cursor` and `has_more`. A page holds at most 20 videos, and can hold fewer than `count` while `has_more` is true, so continue with the returned `cursor`. A page with no videos and `has_more` true carries `empty_window: true`: TikTok served that window empty (deleted, private or hidden videos), so continue with the returned `cursor` rather than stopping. TikTok decides the order: `sort=fresh` and `sort=popular` currently return the same list, and it is not in publication order, so read `create_time` on each video rather than treating the first rows as the newest.
- **Params:** `count` (integer, optional) — Videos per page. TikTok serves at most 20; values from 21 to 50 are accepted but return no more than 20; `cursor` (integer, optional) — Pagination cursor; `name` (string, **required**) — Hashtag name without the leading #; `sort` (string, optional) — Upstream listing to request. TikTok currently returns the same list, not in publication order, for both values

### `tiktok_mobile_hashtags`

- **HTTP:** `GET /tiktok/mobile/hashtags`
- **What:** Search TikTok hashtags. Searches hashtags by keyword and returns the matching hashtag objects unmodified, with `cursor` and `has_more` for paging.
- **Params:** `count` (integer, optional) — Results per page (max 50); `cursor` (integer, optional) — Pagination cursor; `keyword` (string, **required**) — Keyword to search hashtags for

### `tiktok_mobile_live_effects`

- **HTTP:** `GET /tiktok/mobile/live/effects`
- **What:** Retrieve TikTok LIVE effects. Returns the complete LIVE effects/sticker asset catalogue in one call: `data.assets` (2,032 assets, each with `id`, `name`, `describe`, `resource_url`, `resource_uri`, `md5`, `size`, `resource_type`, `download_type`, `model_requirements`, `sticker_asset_variant` and `video_resource_list`). There are no request parameters and no paging, and the body is large because the catalogue is complete.
- **Params:** _none_

### `tiktok_mobile_live_gifts`

- **HTTP:** `GET /tiktok/mobile/live/gifts`
- **What:** Retrieve TikTok LIVE gifts. Returns the complete LIVE gift catalogue in one call: `data.gifts` (771 gift objects with `diamond_count`, `describe`, `duration`, `gift_resources`, `gift_skins`, `batch_gift_info` and `combo`) plus the gift config and resource maps (`gift_configs`, `gifts_info`, `doodle_templates`, `gift_name_group_map`, `gift_resource_group_map`). There are no request parameters and no paging: the response is a single complete catalogue.
- **Params:** _none_

### `tiktok_mobile_live_hashtags`

- **HTTP:** `GET /tiktok/mobile/live/hashtags`
- **What:** LIVE category/game reference catalogue (hashtags, live-studio/voice/third-party tags, game tags). Returns the reference set the app's "go LIVE" flow uses to tag a stream: the general LIVE hashtags (`hashtags`, measured 18 entries of `{id, image, namespace, title}`, where `id` 0 is the "None" tag), the live-studio/live-voice/third-party hashtag subsets (`live_studio_hashtags` 16, `live_voice_hashtags` 16, `third_party_hashtags` 9), the single `game_hashtag`, and a 1,500-entry game catalogue (`game_tag_list`, `game_tag_count`) where every entry carries the same 12 keys: `id`, `short_name`, `show_name`, `full_name`, `bundle_id`, `package_name`, `game_category` (`[{game_type, title}]` with PC games/Mobile games/Console games/Others), `hashtag_id`, `hashtag_list`, `gar`, `landscape` (0/1/2) and `is_new_game`. The upstream is `/webcast/room/hashtag/list/` on the webcast edge host (no origin header); the measured body is 539,361 B and byte-identical on both working webcast hosts, `language`/`count` do not change it, and there is no cursor/has_more, so it is a one-shot reference dump. Measured 2026-10-22,.
- **Params:** _none_

### `tiktok_mobile_live_room`

- **HTTP:** `GET /tiktok/mobile/live/room`
- **What:** LIVE room detail: status, viewers, owner, stream URLs, cover. Returns one LIVE room's detail, keyed by `room_id` — the numeric id that `/api/v1/tiktok/mobile/live/search` returns under `data[].lives.author.room_id`. The upstream is `/webcast/room/info/` on the webcast edge host (no origin header), captured from the running 47.4.3 app's LIVE surface and reproduced against the live gateway. The response projects the fields callers key on — `title`, `status` (2 = live), `user_count` (concurrent viewers), `create_time`, `owner` (user id, nickname, avatar), `stats` (cumulative `enter_count`/`total_user`, `watch_user_count`, `like_count`, `comment_count`, `share_count`, `follow_count`, `replay_viewers`), `stream` (playable `flv_pull_url` per resolution plus `default_resolution`/`candidate_resolution` and the HLS/RTMP URLs) and `cover` — and keeps the upstream room object unmodified in `data` (it has ~500 keys, so a partial struct would drop fields). Measured 2026-10-22: one room returned 193-198 KB with 1,595-1,600 concurrent viewers, 27,916 cumulative viewers, 27,096 enters and FLV URLs for FULL_HD1/HD1/SD1/SD2. `anchor_id` is deliberately NOT forwarded: it was measured to suppress the audience-only `stats.total_user` (27,916 -> 0 on the same room). A missing, non-numeric or unknown room id answers the webcast envelope's status 10011 and is surfaced as a 400; a finished room (status 30003) is a 400 too.
- **Params:** `room_id` (string, **required**) — Numeric LIVE room id from /api/v1/tiktok/mobile/live/search (data[].lives.author.room_id)

### `tiktok_mobile_live_room_by_user`

- **HTTP:** `GET /tiktok/mobile/live/room-by-user`
- **What:** LIVE room by user: the room a user is currently streaming. Returns the LIVE room a TikTok user is currently streaming, keyed by `user_id`. The upstream is `/webcast/room/info_by_user/` on the webcast edge host (no origin header) and returns the same room payload as `/api/v1/tiktok/mobile/live/room` (title, status, concurrent viewers, owner, cumulative stats, per-resolution FLV URLs, cover and the ~500-key room object in `data`), except that the caller addresses a user and the room id is filled from the payload (both `user_id` and `room_id` are echoed). Measured 2026-10-22: `user_id=6707748031095751686` answered 184,575 B (195,220 B on the second webcast host); `anchor_id` alone answers a 57-byte empty payload, so `user_id` is the address. A user with no live room answers status 30003 "room has finished" and is surfaced as a 400; a non-numeric user id is a 400 (status 10011); a bare call answers a 57-byte empty success envelope, which is why this endpoint requires `user_id`.
- **Params:** `user_id` (string, **required**) — Numeric TikTok user id (e.g. the owner id from a profile, video author or live search row)

### `tiktok_mobile_live_search`

- **HTTP:** `GET /tiktok/mobile/live/search`
- **What:** Search TikTok LIVE streams. Searches the mobile app's LIVE surface by keyword: `data` of `{type, anchor}` entries with `feedback_type` set to `live`, plus `cursor` and `has_more`. `keyword` is required; without it the gateway answers a valid but empty envelope. This is the API's first LIVE endpoint.
- **Params:** `count` (integer, optional) — Results to request (0 = app default, max 50); `keyword` (string, **required**) — Search keyword

### `tiktok_mobile_live_tabs`

- **HTTP:** `GET /tiktok/mobile/live/tabs`
- **What:** Fetch the LIVE tab catalogue. Returns the app's LIVE tab catalogue: `data[]` holds one entry per tab with the tab's `id`, `name`, `style`, `enable`/`event` flags and the exact `url`/`inter_url` feed template the client calls for that tab. The measured tab 1 ("live") points at `/webcast/feed/?content_type=0&style=2&channel_id=21&sub_channel_id=0&tab_id=1&type=live&sub_type=live&req_type=0&cate_id=0` on `webcast.tiktokv.com`. This closes the route round 553 could not find a host for; it is served by the webcast edge hosts (non-webcast hosts answer 403).
- **Params:** _none_

### `tiktok_mobile_music_beats`

- **HTTP:** `GET /tiktok/mobile/music/beats`
- **What:** Retrieve TikTok music beats. Returns the mobile app's beats/songs chart unmodified: `music_list` of the same full sound objects the pick chart returns (`id_str`, `title`, `user_count`, `album`, `artists`, `cover_*`), ordered as the app's beats list. The measured envelope carries no paging fields.
- **Params:** `count` (integer, optional) — Accepted for compatibility; not measured to change the page (max 50)

### `tiktok_mobile_music_choices`

- **HTTP:** `GET /tiktok/mobile/music/choices`
- **What:** Recommended sounds for video creation. Returns the app's "music choices" list: the recommended sounds it offers on the video-creation page. The upstream is `/aweme/v1/music/choices/`; each `music_list` entry is the same full sound object the chart routes return (title, album, artists, covers, play URL, duration, ...). Measured 2026-10-21: 56,078 B / 6 full sound objects on one call and 7 on later calls (the same six at the front), and the payload carries NO paging fields (no cursor/has_more), so this is a one-shot recommendation list. The measured `item_id`, `music_id`, `count` and `scene` parameters did not deterministically change the list — the recommendations rotate — so none is exposed.
- **Params:** _none_

### `tiktok_mobile_music_collection_list`

- **HTTP:** `GET /tiktok/mobile/music/collection-list`
- **What:** Music collection list (paged browse). Returns the app's music-collection LIST (`mc_list` of collection objects with covers), the browse list of curated music collections. This is a different route from `/api/v1/tiktok/mobile/music/collections`, which is the collection FEED (`mcf_list`, with each entry's music inline). The upstream is `/aweme/v1/music/collection/`. Unlike the feed, this route PAGES for real: `count` is honoured (measured 1 -> 1 item with `cursor: 1, has_more: 1`; 5 -> 5 items with `cursor: 5`; 10/100 -> all 8 collections) and `cursor` advances (measured `count=5&cursor=5` -> the remaining 3 with `has_more: 0`). A negative count answers upstream status 5, which is rejected locally. Measured 2026-10-21: 8 collections total.
- **Params:** `count` (integer, optional) — Page size: honoured (1-50 measured, capped by the collection set); `cursor` (integer, optional) — Next-page token from the previous response (0 = first page)

### `tiktok_mobile_music_collections`

- **HTTP:** `GET /tiktok/mobile/music/collections`
- **What:** Retrieve TikTok music collections. Returns the mobile app's sound-collection feed unmodified: `mcf_list`, where each entry is `{collection, music_list}` (the measured default page holds 8 entries), plus `cursor` and `has_more`. This route is first-page only: the returned `cursor` is not a reusable page token, so callers should not page with it.
- **Params:** `count` (integer, optional) — Collections to request (0 = app default, max 50); `cursor` (integer, optional) — Accepted for shape compatibility only; not a verified page token

### `tiktok_mobile_music_pick`

- **HTTP:** `GET /tiktok/mobile/music/pick`
- **What:** Retrieve TikTok sound chart picks. Returns the mobile app's sound pick/chart list: `music_list` of full sound objects (id, title, author, user_count, duration, ...) plus the chart list `mc_list` and `radio_cursor`.
- **Params:** `count` (integer, optional) — Sounds per page (max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_music_posts`

- **HTTP:** `GET /tiktok/mobile/music/posts`
- **What:** Retrieve videos for a TikTok sound. Lists the videos that use one sound, as the mobile app returns them: `aweme_list` of full video objects (with `author`, `statistics` and `added_sound_music_info`), plus `cursor` and `has_more`. `music_id` is required. `count` is accepted but ignored upstream - TikTok chooses the page size, which varies, so page with `cursor`. TikTok also decides the order: `sort=fresh` and `sort=popular` currently return the same videos in the same order, and it is not publication order, so read `create_time` on each video rather than treating the first rows as the newest.
- **Params:** `count` (integer, optional) — Accepted for compatibility; the server ignores it (max 50); `cursor` (integer, optional) — Pagination cursor; `music_id` (string, **required**) — Sound (music) id; `sort` (string, optional) — Upstream listing to request. TikTok currently returns the same videos, not in publication order, for both values

### `tiktok_mobile_music_related`

- **HTTP:** `GET /tiktok/mobile/music/related`
- **What:** Retrieve sounds related to a TikTok video. Returns sounds related to one video: `music_list` of full sound objects, `recall_info_list` explaining why each was recalled, `similar_song_ids`, plus `cursor` and `has_more`.
- **Params:** `aweme_id` (string, **required**) — Video id to find related sounds for; `count` (integer, optional) — Sounds per page (max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_music_trending`

- **HTTP:** `GET /tiktok/mobile/music/trending`
- **What:** Retrieve TikTok trending sounds. Returns the mobile app's trending sound chart: `music_list` of full sound objects (`id_str`, `title`, `user_count`, `album`, `artists`, `cover_large`/`cover_medium`/`cover_thumb`, `binded_challenge_id`, `collect_stat`, `audition_duration`) unmodified, plus `cursor` and `has_more` for paging. This is the chart behind `music.trending`.
- **Params:** `count` (integer, optional) — Sounds per page (max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_mv_videos`

- **HTTP:** `GET /tiktok/mobile/mv/videos`
- **What:** MV channel feed: the app's music-video tab, paged. Returns one page of an MV channel feed, the app's music-video ("MV") tab. The upstream is `/aweme/v1/mv/aweme/`; `mv_id` is a small numeric CHANNEL index, NOT a video id — measured ids 0-10 each returned a 15-video page of full aweme objects (1.05-1.24 MB), while 100 returned a valid empty page and a real aweme id returned an empty list. The server's page size is 15 and `count` was measured IGNORED (`count=5` and `count=10` both returned 15 items), so `count` is not exposed; page with `cursor`. The returned `cursor` is a reusable next-page token (measured page 1 `cursor: 18, has_more: 1`; `cursor=18` returned a fresh page with `cursor: 38, has_more: 1`). The envelope's `top_awemes` (pinned entries), `original_aweme_id`, `page_extra` and `extra`/`log_pb` are kept as measured. Measured 2026-10-22, A missing or non-numeric `mv_id` is a 400; an unknown numeric channel is a valid empty page.
- **Params:** `cursor` (integer, optional) — Next-page token from the previous response (0 = first page); `mv_id` (string, **required**) — MV channel index (small integer; measured 0-10 populated, 100 empty)

### `tiktok_mobile_place_detail`

- **HTTP:** `GET /tiktok/mobile/place/detail`
- **What:** Place (POI) detail from the mobile app's Places surface. Returns one place detail page, keyed by the `poi_id` that the place search endpoint returns. The upstream is TikTok's server-driven UI (`/tiktok/poi/slash/v1`) frame stream, assembled here into the component map of the place-detail screen: `food_head_info` (place name, formatted address, category, phone, coordinates, opening hours, rating/score with mention count, price range, tags and photo album), `poi_top_videos` (top videos strip), `poi_limited_post` (posts about the place: full video items plus `aweme_cursor`/`has_more_aweme`), `poi_review` (review preview with `has_more`) and `ai_summary` when the place has one. `nodes` is opaque and complete, `frames` keeps the raw ordered frames, and the typed counters (`top_video_count`, `post_count`, `post_cursor`, `has_more_posts`, `review_count`, `has_more_reviews`) are convenience projections. The measured page-size controls are forwarded with the app's defaults but the server applies its own bounds.
- **Params:** `enter_from` (string, optional) — Forwarded analytics origin (default search_places); `merged_count` (integer, optional) — Posts page size forwarded upstream (default 9, bounded at 50); `poi_id` (string, **required**) — Place id from the place search endpoint; `review_count` (integer, optional) — Review preview size forwarded upstream (default 20, bounded at 50); `review_cursor` (integer, optional) — Review cursor forwarded upstream (default 0); `video_cursor` (integer, optional) — Top-videos cursor forwarded upstream (default 0)

### `tiktok_mobile_place_info`

- **HTTP:** `GET /tiktok/mobile/place/info`
- **What:** Compact place (POI) record: address, coordinates, rating, hours, counters. Returns one place's compact record, keyed by the `poi_id` that the place search endpoint returns. The upstream is TikTok's POI read (`/tiktok/poi/get/v1`), the record behind a place card: `name`, `address`, `category`, `average_price`, `latitude`/`longitude`, `city_code`/`region_code`, `review_score` with `review_count`/`no_rating`, `video_count`, `favorite_count`, `opening_hours`/`opening_status`, `cover`, `share_url`/`share_desc` and `parent_poi`, plus the upstream POI object unmodified in `place` so a richer field is never lost. This is the cheap lookup to use instead of the ~1 MB slash detail page when only the place record is needed. A nonexistent id answers 400 (the upstream business status 3009009 "poi not exist" is a caller error, not an outage). Measured 2026-10-21: 4,594 B for a coffee shop (score 4.7 / 2 reviews, price "$", hours "8:00 AM – 5:00 PM", 11 videos), 4,623 B for a second location (score 4.8 / 13 reviews).
- **Params:** `poi_id` (string, **required**) — Place id from the place search endpoint

### `tiktok_mobile_place_photos`

- **HTTP:** `GET /tiktok/mobile/place/photos`
- **What:** Place photo album with per-photo attribution. Returns one place's photo album, keyed by the `poi_id` that the place search endpoint returns. The upstream is `/tiktok/poi/picture_album/v1`: `categories` holds each album tab (`name`, `pic_tab_typecode`, `pictures` of bare image URL lists and `pictures_v2`, the same photos with `author` attribution, `pic_id`, `source` and origin/compressed URL info), `photo_count` sums the categories' pictures, and `title` is the app's own header. Measured 2026-10-21: one place answered 5,368 B, title "Gallery (3)", 1 category with 3 photos whose `pictures_v2` entries name the Google-places contributor; another answered 24,196 B with more photos. The album is one-shot: `count` and `pic_tab_typecode` were measured and did not change the page. A nonexistent id answers 500 (the upstream answers status 4 "Server is currently unavailable" on this route, unlike the poi-not-exist code the other place routes use).
- **Params:** `poi_id` (string, **required**) — Place id from the place search endpoint

### `tiktok_mobile_place_videos`

- **HTTP:** `GET /tiktok/mobile/place/videos`
- **What:** Videos posted at one place (paged). Returns one page of the videos posted at a place, keyed by the `poi_id` that the place search endpoint returns. The upstream is `/tiktok/poi/video/list/v1`: `aweme_list` holds the app's full video objects (id, description, author, statistics, media URLs, music, anchors, ...) and `item_count` is this page's size. Page with `cursor`: the returned `cursor` is a reusable next-page token (measured page 1 `cursor: 20` with `has_more: 1`, page 2 `cursor: 40`), never with arithmetic on `count`. `count` is a page-size hint, not a strict size: 1/2/5 returned exactly that many items on the first page, a later page returned 8 for count=5, and 10/20/50 were all server-capped at 17. Measured 2026-10-21: 11 videos (940-944 KB) on one place, 17 videos (1.4 MB) on another. The route exposes no sort control: `sort_type` and `order` were measured and did not change the page or its order. The upstream throttles bursts, so paced clients are expected.
- **Params:** `count` (integer, optional) — Page-size hint: 1-50 measured, server caps larger pages (default is the app default); `cursor` (integer, optional) — Next-page token from the previous response (0 = first page); `poi_id` (string, **required**) — Place id from the place search endpoint

### `tiktok_mobile_search`

- **HTTP:** `GET /tiktok/mobile/search`
- **What:** Search TikTok videos on the mobile API. Keyword search returning the mobile API result documents unmodified: each entry has `aweme_info` (a full video object with statistics), `card_profile` and search metadata, plus `cursor` and `has_more`. Keep `count` small (20 already exceeds one megabyte of upstream JSON).
- **Params:** `count` (integer, optional) — Results per page (max 20); `keyword` (string, **required**) — Search keyword; `offset` (integer, optional) — Result offset; pass search_id with a non-zero offset; `search_id` (string, optional) — search_id returned by a previous page of the same search

### `tiktok_mobile_search_effects`

- **HTTP:** `GET /tiktok/mobile/search/effects`
- **What:** Search TikTok effects/stickers by keyword. Searches TikTok's effect catalogue by `keyword`, returning the app's full effect objects (`name`, `hint`, `icon_url`, `file_url`, `effect_id`, `types`, `tags`, `parent`/`children`, `effect_type`, `music`, `source`, `designer_id`, `schema`). The upstream is `/aweme/v1/search/effect/`; the page is unfolded to the top level (`effects`, `cursor`, `has_more`, `search_id`, `use_hot`, plus `bind_effects`/`collection` on some queries). Paging is real but needs BOTH halves of the token: pass the previous response's `cursor` and `search_id` together (measured: page 1 `cursor: 100`, page 2 with `cursor=100&search_id=...` returned the final effect with `has_more: false`; a cursor without its `search_id` returns an empty page, which the service rejects as a 400). `count` and `offset` were measured as no-ops. Measured 2026-10-21: `keyword=green screen` -> 6 effects (11,831 B) + 1 on page 2, `green` -> 2, `字幕` -> 4; a keyword with no matches is a valid empty page.
- **Params:** `count` (integer, optional) — Accepted for shape parity; the server was measured to ignore it; `cursor` (integer, optional) — Next-page token from the previous response (0 = first page); `keyword` (string, **required**) — Effect name or text, e.g. green screen; `search_id` (string, optional) — Search-session token from the previous response; required together with cursor

### `tiktok_mobile_search_hashtags`

- **HTTP:** `GET /tiktok/mobile/search/hashtags`
- **What:** Hashtag suggestions for a keyword (hashtag typeahead). Returns the hashtag suggestions the app shows while typing in the search box, keyed by `keyword`. The upstream is `/aweme/v1/search/challengesug/`; each `sug_list` row carries `cha_name` (hashtag name), `view_count`, `use_count` and `cid` (the numeric hashtag id), so this is the discovery step for the hashtag endpoints (`hashtag info` is name-keyed). Measured 2026-10-21: `keyword=lofi` returned 10 rows (`lofi` 18.2B views / 1.9M uses, then `lofiasmr`, `lofihiphop`, ...), `coffee` and `ラーメン` also returned 10 rows, and a keyword with no suggestions is a valid empty page (`sug_list: []`). `count` is accepted for shape parity but the server was measured to ignore it (5/20/100 all returned 10 rows), and the route has no paging.
- **Params:** `count` (integer, optional) — Accepted for shape parity; the server was measured to ignore it (always up to 10 rows); `keyword` (string, **required**) — Text typed so far; the server also accepts prefixes (e.g. lofi -> lofihiphop)

### `tiktok_mobile_search_music`

- **HTTP:** `GET /tiktok/mobile/search/music`
- **What:** Search TikTok sounds on the mobile API. Keyword search over sounds, returning `music_info_list` of full sound objects unmodified with `cursor`, `has_more` and `total`.
- **Params:** `count` (integer, optional) — Sounds per page (max 50); `keyword` (string, **required**) — Search keyword; `offset` (integer, optional) — Result offset

### `tiktok_mobile_search_place`

- **HTTP:** `GET /tiktok/mobile/search/place`
- **What:** Search TikTok places. Returns TikTok's place (POI) search results for a keyword, unmodified: each row carries `poi_name`, `poi_id`, `poi_type`, `video_count`, `poi_rating`, `poi_distance`, `poi_location`, `lat`/`lng`, `img_url`, `opening_time`, `price_level` and `parent_poi`. Useful for mapping a location or category to the places TikTok knows about, and for seeing how many videos each place carries. `keyword` is required. The page holds up to 30 rows (`count` 1-30 measured; a larger count makes the upstream answer an empty page, so the service rejects it) and the route is first-page-only — the returned `cursor` is not a reusable page token.
- **Params:** `count` (integer, optional) — Rows to return, 1-30 measured (a larger count yields an empty upstream page and is rejected); `keyword` (string, **required**) — Place name or category to search for

### `tiktok_mobile_search_pre_info`

- **HTTP:** `GET /tiktok/mobile/search/pre-info`
- **What:** Pre-search info token for a search session. Returns the `pre_info_id` token the app attaches to a search session (with its TTL). The token is short-lived; the app requests one before the search stream and reuses it for the following calls.
- **Params:** `count` (integer, optional) — Suggestion count (max 50); `keyword` (string, optional) — Seed keyword (optional; the app also requests this with an empty keyword)

### `tiktok_mobile_search_suggestions`

- **HTTP:** `GET /tiktok/mobile/search/sug`
- **What:** Retrieve TikTok search suggestions. Returns the mobile app's search typeahead for a seed keyword: `sug_list` of suggestions, each with `content`, `sug_type`, `word_record` (`group_id`, `words_position`, `words_content`, `words_source`) and positional fields, unmodified. Useful for query expansion and for seeing the phrases the app itself associates with a seed term. `keyword` is required; without it the upstream answers a well-formed but empty envelope.
- **Params:** `count` (integer, optional) — Suggestions to return (max 50); `keyword` (string, **required**) — Seed keyword to expand

### `tiktok_mobile_search_tabs`

- **HTTP:** `GET /tiktok/mobile/search/tabs`
- **What:** Search tabs available for a keyword. Returns the tab keys the mobile search screen offers for a keyword (`general`, `video`, `photos`, `user`, `music`, `live`, `place`, `hashtag`), plus the gateway's `is_failed` flag. Measured on the mobile search edge with a form POST.
- **Params:** `keyword` (string, **required**) — Search keyword

### `tiktok_mobile_search_user`

- **HTTP:** `GET /tiktok/mobile/search/user`
- **What:** Search TikTok users on the mobile API. Keyword search over users, returning `user_list` unmodified. Each `user_info` carries the populated creator statistics (follower_count, following_count, total_favorited, aweme_count, custom_verify).
- **Params:** `count` (integer, optional) — Users per page (max 50); `cursor` (integer, optional) — Pagination cursor; `keyword` (string, **required**) — Search keyword (a username or display name)

### `tiktok_mobile_trending_categories`

- **HTTP:** `GET /tiktok/mobile/trending/categories`
- **What:** Retrieve TikTok trending categories. Returns the discover-category feed unmodified: each `category_list` entry is `{aweme_list, category_type, challenge_info, click_track_url_list, desc, track_url_list}`, with `cursor` and `has_more` for paging.
- **Params:** `count` (integer, optional) — Categories per page (max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_trending_effects`

- **HTTP:** `GET /tiktok/mobile/trending/effects`
- **What:** Retrieve TikTok trending effects. Returns the effect/sticker discovery feed unmodified: `aweme_list` of full video objects, each additionally carrying `stickers` and `sticker_detail`, plus `feed_session_id`, `cursor` and `has_more`.
- **Params:** `count` (integer, optional) — Videos per page (max 50); `cursor` (integer, optional) — Pagination cursor

### `tiktok_mobile_user_posts`

- **HTTP:** `GET /tiktok/mobile/user/posts`
- **What:** Retrieve the videos posted by a TikTok creator. Lists one creator's videos newest-first: `aweme_list` holds the full video objects (author, statistics, music, video renditions, anchors), and the page is positioned by `max_cursor`/`min_cursor` with `has_more`. Paging is by `max_cursor`: pass the `max_cursor` returned by the previous page back as `cursor`. `count` is the requested page size (the app default returned 9 items; 20 and 30 were honoured). When TikTok gates the app route for anonymous traffic, the same posts are served from the web posts source (`extra.fallback` is `web`); that path returns its own page size and its own `max_cursor`, so paging on `count` is not guaranteed there, and each row keeps the web keys while also carrying `aweme_id`, `create_time`, `statistics` and `author.unique_id`/`sec_uid`.
- **Params:** `count` (integer, optional) — Videos per page (sanity bound: 50; omitted = app default, measured 9); `cursor` (integer, optional) — Page token: the max_cursor returned by the previous page (omitted at 0 = first page); `sec_user_id` (string, optional) — Creator sec_user_id; one of user_id or sec_user_id is required; `sort_type` (integer, optional) — Sort type (0 = the app default; always sent, non-zero values are forwarded as given); `user_id` (string, optional) — Creator user id; one of user_id or sec_user_id is required (user_id wins if both are sent)

### `tiktok_mobile_user_profile`

- **HTTP:** `GET /tiktok/mobile/user/profile`
- **What:** Retrieve a TikTok creator profile. Returns one creator's profile page: `common` (the identity, account and relation blocks: user_profile_info, user_account_info, user_relation_info, user_statics_info with the follower/following/heart counters), plus the `header`, `nav_bar` and `profile_tab` layout components and the app's status/provenance fields. Address the creator by `user_id` or by `sec_user_id`; at least one is required and `user_id` wins when both are supplied.
- **Params:** `sec_user_id` (string, optional) — Creator sec_user_id (alternate identifier; use instead of user_id); `user_id` (string, optional) — Creator user id

### `tiktok_mobile_user_recommendations`

- **HTTP:** `GET /tiktok/mobile/user/recommendations`
- **What:** Recommended creators on the mobile app's Following page. Returns the app's suggested creators for the Following page unmodified: `user_list` entries are `{user, aweme_list}` where `user` is the full creator projection (uid, sec_uid, nickname, signature, avatars, follower/following counts, verification and privacy flags) and `aweme_list` holds up to three recent videos, so this is a creator-discovery surface rather than a bare id list. The route has no paging fields and returns one page of 13-17 creators (fresh recommendations differ per call). `count` is accepted for parity but the gateway was measured to ignore it.
- **Params:** `count` (integer, optional) — Requested page size; forwarded when set, but the gateway was measured to ignore it

### `tiktok_mobile_video_subtitles`

- **HTTP:** `GET /tiktok/mobile/video/subtitles`
- **What:** Video captions translated into a target language. Returns one video's own captions translated into the requested language, as TikTok's caption/language (`cla`) service serves them. The response carries the track twice: `webvtt` is the upstream WebVTT text verbatim, and `cues` is the same track parsed into `{start_ms, end_ms, start, end, text}` records so a caller does not have to implement WebVTT. `video_id` is the aweme id returned by the feed, search, profile-posts and hashtag endpoints. Measured 2026-10-21: the Korean-caption video 7696141388324293918 answered 11 English cues for `language=en`, and the same video answered Japanese, Chinese, Spanish, French, German, Korean, Portuguese, Russian, Arabic, Hindi, Indonesian, Thai, Vietnamese, Turkish and Italian tracks; a Portuguese-lyrics video answered an 18,494-character English track (240 cues). Track size is a snapshot rather than a contract (the upstream re-translates from a cache), so assert a non-empty track in the requested language, not a byte count. A video with no captions answers 400 (upstream status 5); a nonexistent video answers 500 (upstream status 4).
- **Params:** `language` (string, **required**) — Target language code: ar, de, en, es, fr, hi, id, it, ja, ko, pt, ru, th, tr, vi, zh; `video_id` (string, **required**) — Numeric id of the video (aweme id)

### `tiktok_popular_trend_country_industry_meta`

- **HTTP:** `GET /tiktok/popular-trend/country-industry-meta`
- **What:** Retrieve TikTok popular-trend country and industry metadata. Lists the country and industry filter values used by the TikTok Creative Center popular-trend endpoints. Countries have an `id` such as `AR` and a name; industries have a numeric `id` and a name such as Apparel & Accessories. A maintained fallback list is returned if TikTok's own metadata is unavailable.
- **Params:** _none_

### `tiktok_post`

- **HTTP:** `GET /tiktok/post/{id}`
- **What:** Retrieve TikTok video details. Returns TikTok's detail record for one video by video id. `itemInfo.itemStruct` holds the video's description, the author's profile and the author's statistics (such as followers, following and hearts) along with the rest of TikTok's video object; `shareMeta` holds the share title and description.
- **Params:** `id` (string, **required**) — TikTok video id: the number after /video/ in the video URL, up to 19 digits. Anything else is a 400.

### `tiktok_posts`

- **HTTP:** `GET /tiktok/posts`
- **What:** Retrieve posts from a TikTok profile. Lists posts from a TikTok profile identified by `secUid`. `sort_type` is `0` latest (default), `1` popular or `2` oldest. `cursor` defaults to 0. The response has `itemList`, `hasMore` and a `cursor` to pass back to fetch the next page.
- **Params:** `cursor` (integer, optional) — Pagination cursor; `secUid` (string, **required**) — TikTok secUid for the profile; `sort_type` (integer, optional) — Sort mode: 0 latest, 1 popular, 2 oldest

### `tiktok_profile`

- **HTTP:** `GET /tiktok/profile/{handler}`
- **What:** Retrieve a TikTok profile. Returns a public TikTok profile by `handler`, the username without the leading `@`. The `user` object has the id, `uniqueId`, nickname, signature, verified and private flags, region, language, avatar, bio link and `secUid`; `stats` has follower, following, heart, video and friend counts. A missing, deleted or banned handle returns 404.
- **Params:** `handler` (string, **required**) — TikTok handle without the leading @

### `tiktok_search`

- **HTTP:** `GET /tiktok/search`
- **What:** Search TikTok videos. Searches TikTok videos for `keyword`. `cursor` defaults to 0 and `count` defaults to 20, capped at 50. The response has the matching video items, a `cursor` and `has_more` for paging. An empty, blocked or malformed result from TikTok returns an upstream error.
- **Params:** `count` (integer, optional) — Result count, clamped to 50; `cursor` (integer, optional) — Pagination cursor; `keyword` (string, **required**) — Search keyword

### `tiktok_search_hashtag`

- **HTTP:** `GET /tiktok/search/hashtag`
- **What:** Search TikTok hashtags. Searches TikTok hashtags (challenges) for `keyword`. `cursor` defaults to 0 and `count` defaults to 20, capped at 50. The response has `challenge_list` with each hashtag's name and id, plus a `cursor` and `has_more` for paging. An empty, blocked or malformed result returns an upstream error.
- **Params:** `count` (integer, optional) — Result count, clamped to 50; `cursor` (integer, optional) — Pagination cursor; `keyword` (string, **required**) — Search keyword

### `tiktok_search_user`

- **HTTP:** `GET /tiktok/search/user`
- **What:** Search TikTok users. Searches TikTok users for `keyword`, with `cursor` (default 0) for paging. The response has `user_list` with the matching accounts, plus a `cursor` and `has_more` to continue. Pass the returned `cursor` back to fetch the next page.
- **Params:** `cursor` (integer, optional) — Pagination cursor; `keyword` (string, **required**) — Search keyword

### `tiktok_shortdrama_categories`

- **HTTP:** `GET /tiktok/shortdrama/categories`
- **What:** List the TikTok short-drama filter taxonomy. Returns the filter rows of www.tiktok.com/shortdrama exactly as the page loads them: four rows (setting/genre, characters, stories, releases), each led by its "all" option. Every value carries categoryFilterType (1 the row's all-option, 2 a tag, 3 a release window), name and starlingKey; tags carry the categoryID to pass as genre (row 1), character (row 2) or story (row 3) to tiktok-shortdrama-list, and release values carry recentDays (7 or 30) for its released parameter. This is the discovery endpoint for those filters; the set is served by TikTok and can change, so read it rather than hard-coding ids.
- **Params:** _none_

### `tiktok_shortdrama_creator`

- **HTTP:** `GET /tiktok/shortdrama/creator`
- **What:** List one page of a TikTok creator's short dramas. Returns one page of the short dramas a creator publishes, as their profile's short-drama tab loads them: a dramaList of cards (dramaID, dramaName, description, cover and zoomCover, numVideos, numWatched, totalDuration, themes, isLimitedFree, metadataLanguageCode) with a cursor and hasMore. Take sec_uid from author.user.secUid on any short-drama card, or from tiktok-profile. A creator with no short dramas returns an empty page.
- **Params:** `count` (integer, optional) — Titles per page, 1-100; `cursor` (string, optional) — cursor from the previous page; omit for the first page; `sec_uid` (string, **required**) — Creator secUid

### `tiktok_shortdrama_detail`

- **HTTP:** `GET /tiktok/shortdrama/detail`
- **What:** Get one TikTok short drama. Returns one short drama's detail card as the www.tiktok.com drama page loads it: dramaID, dramaName, description, cover and zoomCover image links, numVideos, numWatched, totalDuration, themes, isLimitedFree, metadataLanguageCode, authorUID and the creator's author object (user and stats). Take drama_id from any short-drama list. An id TikTok does not know is answered upstream with a card that echoes only the id, which is returned as not found.
- **Params:** `drama_id` (string, **required**) — dramaID from any short-drama list

### `tiktok_shortdrama_episodes`

- **HTTP:** `GET /tiktok/shortdrama/episodes`
- **What:** List one page of a TikTok short drama's episodes. Returns one page of a short drama's episodes in order, as the drama page's player loads them, with totalEpisodeCount. Each episode is the full TikTok video item passed through: id, desc, createTime, video (cover image links and duration), stats, author and a dramaInfo block with the episode's position. TikTok sends no play or download address for short-drama episodes, and width and height are 0. Image links expire after about two days. Pass cursor back unchanged to read the next page while hasMore is true. A title with no episodes (or an unknown drama_id) is returned as not found.
- **Params:** `count` (integer, optional) — Episodes per page, 1-100; `cursor` (string, optional) — cursor from the previous page; omit for the first page; `drama_id` (string, **required**) — dramaID from any short-drama list

### `tiktok_shortdrama_list`

- **HTTP:** `GET /tiktok/shortdrama/list`
- **What:** List one page of TikTok short dramas. Returns one page of the www.tiktok.com/shortdrama catalogue for one of the page's tabs: all (themeType 10, the default), trending and new (the Rankings tab's two toggles, themeType 7 and 8, which also return rankingUpdateTsp) or latest (themeType 9). Each title in dramaList is passed through as TikTok returns it: dramaID, dramaName, description, cover and zoomCover image links, numVideos, numWatched, totalDuration, themes, the isLimitedFree/labelHot/labelNew badges, authorUID and the creator's author object. genre, character and story take categoryIDs from tiktok-shortdrama-categories and narrow the all and latest tabs (an id TikTok does not know returns an empty page); released (7 or 30) narrows the all tab. The ranking tabs ignore every filter upstream, so a filter sent with them is rejected. Pass cursor back unchanged to read the next page while hasMore is true. Take a dramaID to tiktok-shortdrama-detail or tiktok-shortdrama-episodes.
- **Params:** `character` (string, optional) — Character categoryID from tiktok-shortdrama-categories row 2 (all and latest tabs); `count` (integer, optional) — Titles per page, 1-100; `cursor` (string, optional) — cursor from the previous page; omit for the first page; `genre` (string, optional) — Setting/genre categoryID from tiktok-shortdrama-categories row 1 (all and latest tabs); `released` (integer, optional) — Release window in days (all tab); `story` (string, optional) — Story categoryID from tiktok-shortdrama-categories row 3 (all and latest tabs); `tab` (string, optional) — Catalogue tab

### `tiktok_shortdrama_recommendations`

- **HTTP:** `GET /tiktok/shortdrama/recommendations`
- **What:** List the short dramas TikTok recommends next to one title. Returns the "more like this" list the drama page shows beside one title: a dramaList of cards in the same shape as tiktok-shortdrama-list. TikTok requires both the title's dramaID and its creator's authorUID (both are on every card), so pass the pair from the same card. There is no cursor: the upstream returns one list.
- **Params:** `author_uid` (string, **required**) — authorUID from the same card; `drama_id` (string, **required**) — dramaID from any short-drama list

### `tiktok_top_ads_analysis`

- **HTTP:** `GET /tiktok/top-ads/analysis`
- **What:** Retrieve TikTok Top Ads interactive time analysis. Returns the detail-page interactive time analysis chart and percentile for a Top Ads material. Metric values are `retain_ctr` (CTR), `retain_cvr` (CVR), `click_cnt` (Clicks), `convert_cnt` (Conversion), and `play_retain_cnt` (Remain).
- **Params:** `material_id` (string, **required**) — Top Ads material id; `metric` (string, optional) — Interactive time analysis metric; `period_type` (integer, optional) — Percentile lookback period in days

### `tiktok_top_ads_detail`

- **HTTP:** `GET /tiktok/top-ads/detail`
- **What:** Retrieve TikTok Top Ads detail. Returns detail for one TikTok Creative Center Top Ads material. Use `material_id`; the upstream does not accept `id` or `materialId`.
- **Params:** `material_id` (string, **required**) — Top Ads material id

### `tiktok_top_ads_filters`

- **HTTP:** `GET /tiktok/top-ads/filters`
- **What:** Retrieve TikTok Top Ads filters. Returns filter metadata for TikTok Creative Center Top Ads. Dynamic values come from TikTok; static UI enums are included for `order_by`, `duration`, `like`, and `ad_format`.
- **Params:** _none_

### `tiktok_top_ads_list`

- **HTTP:** `GET /tiktok/top-ads/list`
- **What:** Retrieve TikTok Top Ads. Returns high-performing auction ads from TikTok Creative Center. The service defaults `period` to 30, `page` to 1, `limit` to 20, and `order_by` to `for_you`. Use `/tiktok/top-ads/filters` for dynamic enum values and static enums for order, duration, likes, and ad format. Creative Center lists only the first 500 ads of a query: a page that starts past ad 500 returns 400, and the page that reaches ad 500 has `has_more` false.
- **Params:** `ad_format` (string, optional) — Ad format id; `ad_language` (string, optional) — Ad language id or comma-separated ids from /tiktok/top-ads/filters; `country_code` (string, optional) — Country code or comma-separated country codes from /tiktok/top-ads/filters; `duration` (string, optional) — Video duration bucket; `industry` (string, optional) — Industry filter id or comma-separated ids from /tiktok/top-ads/filters; `keyword` (string, optional) — Brand or product keyword search; `like` (string, optional) — Like percentile bucket id or comma-separated ids; `limit` (integer, optional) — Maximum number of ads to return; `objective` (string, optional) — Objective filter id or comma-separated ids from /tiktok/top-ads/filters; `order_by` (string, optional) — Sort order; `page` (integer, optional) — Page number; `pattern_label` (string, optional) — Pattern label id or comma-separated ids from /tiktok/top-ads/filters; `period` (integer, optional) — Lookback period in days

### `tiktok_top_ads_location_info`

- **HTTP:** `GET /tiktok/top-ads/location-info`
- **What:** Retrieve TikTok Top Ads location info. Returns TikTok's inferred initial country and industry targeting context for Top Ads. Use it when you need starting targeting values; use the locations, filters, and list endpoints to choose criteria and retrieve ads.
- **Params:** `module` (integer, optional) — Optional upstream Creative Center module identifier; omitted or 0 defaults to 1, other nonzero IDs are passed through without local range validation

### `tiktok_top_ads_locations`

- **HTTP:** `GET /tiktok/top-ads/locations`
- **What:** Retrieve TikTok Top Ads locations. Lists the country filters offered by TikTok Creative Center Top Ads. Each country has an `id` such as `US`, a `value` (the country name), a `label` and a `has_conversion` flag. Takes no parameters.
- **Params:** _none_

### `tiktok_top_ads_recommend`

- **HTTP:** `GET /tiktok/top-ads/recommend`
- **What:** Retrieve TikTok Top Ads recommendations. Lists Top Ads materials that TikTok Creative Center recommends as related to the ad with `material_id`. `page` starts at 1; `limit` defaults to 20 and is capped at 100. Each ad has its title, brand, likes, comments, shares, CTR, objectives and video info. The list can be empty for a valid id.
- **Params:** `limit` (integer, optional) — Maximum number of ads to return; `material_id` (string, **required**) — Top Ads material id; `page` (integer, optional) — Page number

### `tiktok_top_ads_safety`

- **HTTP:** `GET /tiktok/top-ads/safety`
- **What:** Retrieve TikTok Top Ads safety configuration. Returns the Creative Center safety configuration flags for search: `top_ads_search`, `keyword_search`, `hashtag_search`, `creator_search`, `sound_search` and `cc_banner_key`. It carries feature flags only, not ad materials. Takes no parameters.
- **Params:** _none_

### `tiktok_top_ads_spotlight`

- **HTTP:** `GET /tiktok/top-ads/spotlight`
- **What:** Retrieve TikTok Top Ads Spotlight. Lists the Top Ads Spotlight materials that TikTok Creative Center hand-picks. `page` starts at 1; `limit` defaults to 20 and is capped at 100. Each ad has its title, brand, likes, comments, shares, CTR, objectives and video info. `data.pagination` gives the page, size, total and `has_more`.
- **Params:** `limit` (integer, optional) — Maximum number of ads to return; `page` (integer, optional) — Page number

### `tiktok_top_ads_suggestions`

- **HTTP:** `GET /tiktok/top-ads/suggestions`
- **What:** Get suggested search terms from TikTok Creative Center Top Ads. Set count to cap suggestions, default 50, and scenario to select the suggestion context, default 1. Returns suggested strings in query, which can be empty. Use tiktok_top_ads_list to find matching ads or tiktok_top_ads_recommend for related ads when you have a material ID.
- **Params:** `count` (integer, optional) — Maximum number of suggestions to return; `scenario` (integer, optional) — Suggestion scenario id

### `tiktok_trending`

- **HTTP:** `GET /tiktok/trending`
- **What:** Retrieve TikTok trending posts. Returns the current TikTok trending feed: `itemList` holds the videos, and `hasMore` and `cursor` describe paging. The response also has a `trendingTopics` field. Takes no parameters.
- **Params:** _none_

## Threads (10)

### `threads_post`

- **HTTP:** `GET /threads/post/{username}/{code}`
- **What:** Retrieve a public Threads post. Returns one public Threads post by `username` (with or without a leading `@`) and the post `code` from its URL. The response includes the text, canonical URL, preview image, and author, plus post ID, timestamp, engagement counts, media, and topic when available. An unavailable post returns 404. The post's `extras` object returns every other embedded field in the upstream shape.
- **Params:** `code` (string, **required**) — Threads post code; `username` (string, **required**) — Threads username

### `threads_post_replies`

- **HTTP:** `GET /threads/post/{username}/{code}/replies`
- **What:** Retrieve public replies to a Threads post. Returns the public replies currently exposed to logged-out visitors. The response identifies when Threads reports additional replies but withholds a usable continuation cursor. Each item's `extras` object returns every other field Threads embeds for the post in the upstream shape (media type, every image and video candidate, accessibility caption, author profile fields such as picture and verification, caption details, link previews, text fragments, share info and the rest of the topic tag); a key the typed item models is never repeated.
- **Params:** `code` (string, **required**) — Threads post code; `username` (string, **required**) — Threads username

### `threads_profile`

- **HTTP:** `GET /threads/profile/{username}`
- **What:** Retrieve a public Threads profile. Returns a public Threads profile by `username` (with or without a leading `@`): name, profile URL, biography, avatar URL, `followers_count` and `threads_count`. Counts are derived from the compact figures shown on the profile page. The profile ID, verification state, and bio links are included when available. An unavailable profile returns 404. The `extras` object returns every other field of the matching embedded profile object (exact follower count, picture versions, biography entities and more) when one is present.
- **Params:** `username` (string, **required**) — Threads username

### `threads_profile_media`

- **HTTP:** `GET /threads/profile/{username}/media`
- **What:** Retrieve public media posts from a Threads profile. Returns the first public page shown on a profile's Media tab. Items include image and video URLs, including carousel attachments, plus post and topic metadata. The logged-out page exposes no continuation cursor or media-type filter; `pagination_limited` reports when additional results are gated by login or lack a supported cursor. Each item's `extras` object returns every other field Threads embeds for the post in the upstream shape (media type, every image and video candidate, accessibility caption, author profile fields such as picture and verification, caption details, link previews, text fragments, share info and the rest of the topic tag); a key the typed item models is never repeated.
- **Params:** `username` (string, **required**) — Threads username

### `threads_profile_posts`

- **HTTP:** `GET /threads/profile/{username}/posts`
- **What:** Retrieve public posts from a Threads profile. Lists public posts from the profile's Threads tab by `username`. Each item has its code, URL, text, creation time, image and video URLs, like, reply, repost and quote counts, reply flag and author. When `has_more` is true, pass `next_cursor` unchanged as `cursor` to fetch the next page; `pagination_limited` is true if Threads withholds a usable cursor. Each item's `extras` object returns every other field Threads embeds for the post in the upstream shape (media type, every image and video candidate, accessibility caption, author profile fields such as picture and verification, caption details, link previews, text fragments, share info and the rest of the topic tag); a key the typed item models is never repeated.
- **Params:** `cursor` (string, optional) — Opaque cursor returned by the previous response; `username` (string, **required**) — Threads username

### `threads_profile_replies`

- **HTTP:** `GET /threads/profile/{username}/replies`
- **What:** Retrieve public items from a Threads profile's Replies tab. Returns the first public page shown on a profile's Replies tab. Each item preserves its actual author and public reply metadata. The logged-out page has no continuation cursor; `pagination_limited` is true when Threads reports more items without a cursor or shows a login wall for additional items. Each item's `extras` object returns every other field Threads embeds for the post in the upstream shape (media type, every image and video candidate, accessibility caption, author profile fields such as picture and verification, caption details, link previews, text fragments, share info and the rest of the topic tag); a key the typed item models is never repeated.
- **Params:** `username` (string, **required**) — Threads username

### `threads_profile_reposts`

- **HTTP:** `GET /threads/profile/{username}/reposts`
- **What:** Retrieve public posts reposted by a Threads profile. Returns the first public page shown on a profile's Reposts tab. Each item preserves the original post author and metadata. `pagination_limited` is true when Threads gates more items behind login or reports more items without a supported cursor. Each item's `extras` object returns every other field Threads embeds for the post in the upstream shape (media type, every image and video candidate, accessibility caption, author profile fields such as picture and verification, caption details, link previews, text fragments, share info and the rest of the topic tag); a key the typed item models is never repeated.
- **Params:** `username` (string, **required**) — Threads username

### `threads_profile_topics`

- **HTTP:** `GET /threads/profile/{username}/topics`
- **What:** Discover public topic tags on a Threads profile. Returns every topic tag listed on a public profile, including the numeric tag id and canonical `name` to pass as `q` to `/threads/search/topics`. Community topics include their community metadata. Each topic's `extras` object returns the other fields of the topic node.
- **Params:** `username` (string, **required**) — Threads username

### `threads_search`

- **HTTP:** `GET /threads/search`
- **What:** Search public Threads posts. Returns the first public page of Threads search results for a query. Request `top` or `recent`. The response reports `sort: top` and `requested_sort: recent` when Threads redirects a Recent request to its default search page. `pagination_limited` marks the login wall for more results. Each item's `extras` object returns every other field Threads embeds for the post in the upstream shape (media type, every image and video candidate, accessibility caption, author profile fields such as picture and verification, caption details, link previews, text fragments, share info and the rest of the topic tag); a key the typed item models is never repeated.
- **Params:** `q` (string, **required**) — Search query (1-100 characters); `sort` (string, optional) — Result order; defaults to top

### `threads_topic_search`

- **HTTP:** `GET /threads/search/topics`
- **What:** Search posts for a public Threads topic tag. Returns the public first page of posts for a topic tag. Discover the required `tag_id` and its canonical query `name` from `/threads/profile/{username}/topics` or a post's `topic` metadata. Topic results have no logged-out continuation cursor; `pagination_limited` marks the login wall for more results. Each item's `extras` object returns every other field Threads embeds for the post in the upstream shape (media type, every image and video candidate, accessibility caption, author profile fields such as picture and verification, caption details, link previews, text fragments, share info and the rest of the topic tag); a key the typed item models is never repeated.
- **Params:** `q` (string, **required**) — Canonical topic query from a profile topic's `name` or a post topic's `search_query`; `tag_id` (string, **required**) — Numeric Threads topic tag id

## Bluesky (11)

### `bluesky_author_feed`

- **HTTP:** `GET /bluesky/author-feed`
- **What:** A Bluesky account's posts. Returns a page of a Bluesky account's posts, newest first, including text, engagement counts, and any attached images/link card/quoted post.
- **Params:** `actor` (string, **required**) — A handle (e.g. bsky.app) or DID; `cursor` (string, optional) — Pagination cursor from a previous response's cursor field; `limit` (integer, optional) — Page size, 1-100

### `bluesky_followers`

- **HTTP:** `GET /bluesky/followers`
- **What:** A Bluesky account's followers. Returns a page of a Bluesky account's followers. `actor` is required and is a handle such as `bsky.app` or a DID. `limit` is 1 to 100 (default 25); pass the returned `cursor` back to continue. Each follower has `did`, `handle`, `display_name`, `description`, `avatar_url` and `created_at`, and `subject` describes the account itself.
- **Params:** `actor` (string, **required**) — A handle (e.g. bsky.app) or DID; `cursor` (string, optional) — Pagination cursor from a previous response's cursor field; `limit` (integer, optional) — Page size, 1-100

### `bluesky_follows`

- **HTTP:** `GET /bluesky/follows`
- **What:** List the accounts a Bluesky actor follows. Pass `actor` as a handle such as bsky.app or a DID. Returns the subject account, followed account profiles, and a cursor when more results are available. Set `limit` from 1 to 100 and reuse the response `cursor` for the next page. Use bluesky_followers to look up who follows the actor.
- **Params:** `actor` (string, **required**) — A handle (e.g. bsky.app) or DID; `cursor` (string, optional) — Pagination cursor from a previous response's cursor field; `limit` (integer, optional) — Page size, 1-100

### `bluesky_post_likes`

- **HTTP:** `GET /bluesky/post-likes`
- **What:** List actors who liked a Bluesky post. Lists the accounts that liked a Bluesky post, identified by its `at://` post `uri`, which is required. `limit` defaults to 25 and is capped at 100; pass the returned `cursor` back for the next page. Each actor has `did`, `handle`, `display_name`, `description`, `avatar_url` and `created_at`.
- **Params:** `cursor` (string, optional) — Pagination cursor; `limit` (integer, optional) — Page size, 1-100; `uri` (string, **required**) — The post's at:// URI

### `bluesky_post_quotes`

- **HTTP:** `GET /bluesky/post-quotes`
- **What:** List quotes of a Bluesky post. Lists the Bluesky posts that quote a given post, identified by its `at://` post `uri`, which is required. `limit` defaults to 25 and is capped at 100; pass the returned `cursor` back for the next page. Each post has its `text`, `author`, `created_at`, `langs`, like, quote, reply and repost counts, `images` and `external` link card.
- **Params:** `cursor` (string, optional) — Pagination cursor; `limit` (integer, optional) — Page size, 1-100; `uri` (string, **required**) — The quoted post's at:// URI

### `bluesky_post_reposted_by`

- **HTTP:** `GET /bluesky/post-reposted-by`
- **What:** List actors who reposted a Bluesky post. Lists the accounts that reposted a Bluesky post, identified by its `at://` post `uri`, which is required. `limit` defaults to 25 and is capped at 100; pass the returned `cursor` back for the next page. Each actor has `did`, `handle`, `display_name`, `description`, `avatar_url` and `created_at`.
- **Params:** `cursor` (string, optional) — Pagination cursor; `limit` (integer, optional) — Page size, 1-100; `uri` (string, **required**) — The post's at:// URI

### `bluesky_post_thread`

- **HTTP:** `GET /bluesky/post-thread`
- **What:** A Bluesky post and its reply tree. Returns a Bluesky post along with its nested replies (and, when the post is itself a reply, its parent chain), up to `depth` levels deep.
- **Params:** `depth` (integer, optional) — Reply-tree depth, 1-10; `uri` (string, **required**) — The post's at:// URI, e.g. from an author-feed or search-actors result's post uri field

### `bluesky_posts`

- **HTTP:** `GET /bluesky/posts`
- **What:** Look up Bluesky posts in a batch. Returns public Bluesky posts for 1-25 at:// post URIs. Missing, deleted, or blocked posts are omitted when the public AppView omits them.
- **Params:** `uris` (array, **required**) — One or more at:// post URIs (1-25); repeat the parameter for multiple URIs

### `bluesky_profile`

- **HTTP:** `GET /bluesky/profile`
- **What:** Retrieve one public Bluesky account profile by actor handle or DID. Returns identity and profile fields, such as display name, bio and avatar, plus follower, following and post counts where available. Use bluesky_search_actors to discover accounts, bluesky_author_feed for their posts or bluesky_followers and bluesky_follows for their relationships.
- **Params:** `actor` (string, **required**) — A handle (e.g. bsky.app) or DID (e.g. did:plc:z72i7hdynmk6r22z27h6tvur)

### `bluesky_search_actors`

- **HTTP:** `GET /bluesky/search-actors`
- **What:** Search Bluesky accounts. Returns Bluesky accounts matching a query against display name, handle, and profile description.
- **Params:** `cursor` (string, optional) — Pagination cursor from a previous response's cursor field; `limit` (integer, optional) — Page size, 1-100; `q` (string, **required**) — Search text

### `bluesky_trending_topics`

- **HTTP:** `GET /bluesky/trending-topics`
- **What:** Bluesky's current trending topics. Returns Bluesky's current trending topics and suggested feeds, each with a link to its feed. This surface is less stable than the rest of this family -- Bluesky may change its shape without notice.
- **Params:** _none_

## X (8)

### `x_post`

- **HTTP:** `GET /x/post/{id}`
- **What:** Retrieve an X post. Returns a public X post by numeric post id, including author, text, visible metrics, and a quoted post preview when present.
- **Params:** `id` (string, **required**) — X post id; `username` (string, optional) — Expected author username. When provided, mismatched authors return 404.

### `x_post_detail`

- **HTTP:** `GET /x/post/{id}/detail`
- **What:** Retrieve full public X post detail. Returns the rich public payload for one X post: full text (including long-form note text), creation time, language, author, complete interaction counts (replies, reposts, likes, bookmarks, quotes, views), media attachments with dimensions and video URLs, hashtags, mentions, expanded URLs, and a quoted-post preview. Use this when `x_post`'s smaller page-parsed payload is not enough; it reads the same public post X's logged-out client receives and does not require login.
- **Params:** `id` (string, **required**) — X post id

### `x_profile`

- **HTTP:** `GET /x/profile/{username}`
- **What:** Retrieve an X profile. Returns the public profile of an X account by `username`, with or without a leading `@`: name, description, location, avatar and banner images, creation date, verification flags, and `metrics` for followers, following, posts, likes, listed and media. `verified_type` and `affiliate_label` appear only when the account has them. Returns 404 when the profile is not public.
- **Params:** `username` (string, **required**) — X username

### `x_profile_highlights`

- **HTTP:** `GET /x/profile/{username}/highlights`
- **What:** List public X profile highlights. Returns a page of an X profile's curated `highlights` timeline: the posts X selects for the profile's Highlights area, not the chronological timeline. This feed is curated rather than real-time and can lag the profile's newest posts. Pass `next_cursor` back as `cursor` to fetch the next page; a page with `has_more: false` and no `next_cursor` is the end of the list.
- **Params:** `cursor` (string, optional) — Opaque pagination cursor from a previous page's next_cursor.; `limit` (integer, optional) — Maximum posts returned per page. Defaults to 20 and must be 1-50.; `username` (string, **required**) — X username

### `x_profile_posts`

- **HTTP:** `GET /x/profile/{username}/posts`
- **What:** List public X profile posts. Returns posts present in the first public profile page payload for an X username. The endpoint does not paginate replies, media-only tabs, or search results.
- **Params:** `limit` (integer, optional) — Maximum posts returned from the first page payload. Defaults to 20 and must be 1-50.; `username` (string, **required**) — X username

### `x_trending`

- **HTTP:** `GET /x/trending`
- **What:** List public X trending posts. Returns the posts in X's logged-out trending timeline, newest first as X serves them. This is a post feed, not a trends/topic list: the payload carries no trend names, ranks, or categories. X returns one fixed set per call (no pagination cursor) and may include fewer than twenty posts.
- **Params:** _none_

### `x_trends`

- **HTTP:** `GET /x/trends`
- **What:** List X trending topics for a location. Returns X's trending topics for one WOEID location: each trend's name, the search query and URL X links it to, whether it is promoted, and X's tweet-volume estimate when X supplies one. This is the topics list that complements `x_trending` (which returns posts); it is not a paginated search. `woeid` defaults to `1` (Worldwide); discover the complete accepted value space with `x_trends_locations`. X returns one fixed set per call (no cursor) with up to fifty trends, and `tweet_volume` is null for many trends.
- **Params:** `woeid` (integer, optional) — X trends location WOEID. Defaults to 1 (Worldwide); use x_trends_locations to list valid values.

### `x_trends_locations`

- **HTTP:** `GET /x/trends/locations`
- **What:** List or resolve X trends locations. Without coordinates, returns X's complete trends location catalog: each location's name, WOEID, place type, parent WOEID, country and ISO country code. Pass those WOEIDs to `x_trends` for that location's trending topics. With both `lat` and `long`, resolves the single nearest catalog location instead of listing the catalog; both coordinates are required together.
- **Params:** `lat` (number, optional) — Latitude (-90 to 90) for nearest-location resolution; requires long.; `long` (number, optional) — Longitude (-180 to 180) for nearest-location resolution; requires lat.

## Pinterest (8)

### `pinterest_board`

- **HTTP:** `GET /pinterest/board/{username}/{slug}`
- **What:** Get a Pinterest board's detail. Returns a Pinterest board's metadata (name, description, cover image, pin/follower counts, owner) plus a page of pins from that board. Public data sourced from Pinterest's own board pages.
- **Params:** `slug` (string, **required**) — Board URL slug, from the board's own /{username}/{slug}/ URL; `username` (string, **required**) — Pinterest username that owns the board

### `pinterest_categories`

- **HTTP:** `GET /pinterest/categories`
- **What:** Get Pinterest's "Ideas" category list. Returns Pinterest's top-level "Ideas" category taxonomy (e.g. "Animals", "Home Decor", "Food And Drink"). Each entry's id is usable directly with GET /pinterest/ideas/{id}. Public data sourced from Pinterest's own ideas.pinterest.com-style category hub.
- **Params:** _none_

### `pinterest_idea`

- **HTTP:** `GET /pinterest/ideas/{id}`
- **What:** Get a Pinterest "Ideas" category's detail feed. Returns one "Ideas" category's metadata (name, description, follower count) plus a page of pins from that category's feed. Public data sourced from Pinterest's own ideas category pages.
- **Params:** `id` (string, **required**) — Pinterest ideas category id. See GET /pinterest/categories for the full list.

### `pinterest_pin`

- **HTTP:** `GET /pinterest/pin/{id}`
- **What:** Get a Pinterest pin's full detail. Returns a single Pinterest pin's full detail: title, description, image, board, pinner, comment count, save count, and creation time. Public data sourced from Pinterest's own pin pages.
- **Params:** `id` (string, **required**) — Pinterest pin id

### `pinterest_search`

- **HTTP:** `GET /pinterest/search`
- **What:** Search Pinterest pins. Returns public Pinterest pins matching a text query: title, description, image, board, and pinner for each result. Public data sourced from Pinterest's own web search.
- **Params:** `query` (string, **required**) — Search text

### `pinterest_user`

- **HTTP:** `GET /pinterest/user/{username}`
- **What:** Get a Pinterest user's public profile. Returns a Pinterest user's public profile: display name, bio, website, avatar, and follower/following/pin/board counts. Public data sourced from Pinterest's own profile pages.
- **Params:** `username` (string, **required**) — Pinterest username

### `pinterest_user_boards`

- **HTTP:** `GET /pinterest/user/{username}/boards`
- **What:** Get a Pinterest user's boards. Returns a page of a Pinterest user's own boards: name, description, cover image, and pin/follower counts for each. Public data sourced from Pinterest's own profile pages.
- **Params:** `username` (string, **required**) — Pinterest username

### `pinterest_user_pins`

- **HTTP:** `GET /pinterest/user/{username}/pins`
- **What:** Get a Pinterest user's own pins. Returns a page of a Pinterest user's own pins: title, description, image, board, and pinner for each. Public data sourced from Pinterest's own profile pages.
- **Params:** `username` (string, **required**) — Pinterest username

## LinkedIn (5)

### `linkedin_company`

- **HTTP:** `GET /linkedin/company/{id}`
- **What:** Get LinkedIn Company info by ID. Returns a LinkedIn company page by its company `id`. The response has the name, headline, about text, industry, company size, employee count on LinkedIn, follower count, founding year, headquarters, locations, specialties, website, logo, Products section cards, affiliated and similar pages, and recent updates with reactions and comment counts.
- **Params:** `id` (string, **required**) — LinkedIn Company ID

### `linkedin_product`

- **HTTP:** `GET /linkedin/product/{id}`
- **What:** Get LinkedIn Product info by ID. Returns a LinkedIn product page by its product `id`. The response has the name, about text, category, owning organization, external link, logo, cover image, media items, featured customers with industry and follower count, and lists of other and similar products. A renamed page is followed to its new address, which `link` shows.
- **Params:** `id` (string, **required**) — LinkedIn Product ID

### `linkedin_product_categories`

- **HTTP:** `GET /linkedin/product/categories`
- **What:** Discover LinkedIn product categories. Returns the standardized product categories accepted by the products/search endpoint's category_id filter. With a keyword, returns matching categories from LinkedIn's own category search. Without one, returns every known category.
- **Params:** `keyword` (string, optional) — Narrow results to categories matching this term. Omit to return every known category.

### `linkedin_products_search`

- **HTTP:** `GET /linkedin/products/search`
- **What:** Search the LinkedIn product directory. Returns one page of LinkedIn's public product directory search results, optionally scoped to a keyword and/or category. Keyword matching is on word prefixes. start is an upstream card offset advanced by the previous response's next_start; LinkedIn's guest search stops returning results at offset 1200.
- **Params:** `category_id` (string, optional) — Numeric category id from /linkedin/product/categories; `keyword` (string, optional) — Search keyword, matched on word prefixes; `start` (integer, optional) — Upstream card offset, 0 to 1199

### `linkedin_showcase`

- **HTTP:** `GET /linkedin/showcase/{id}`
- **What:** Get Linkedin Showcase Page Info. Returns a LinkedIn showcase page by its showcase page `id`. The response has the name, headline, about text, industry, follower count, employees on LinkedIn, headquarters, locations, specialties, website, logo, Products section cards when present, affiliated and similar pages, and recent updates with reactions and comment counts. A renamed page is followed to its new address, which `link` shows. A showcase page that LinkedIn moved to a company page returns that company page, so `link` is then a `/company/` URL.
- **Params:** `id` (string, **required**) — LinkedIn Showcase Page ID

## Facebook (2)

### `facebook_marketplace_search`

- **HTTP:** `GET /facebook/marketplace/search`
- **What:** Search Facebook Marketplace. Fetches Facebook Marketplace search or browse results for a location: listing id, title, price, city/state, and a thumbnail image per result. Only the first page Facebook's own server-rendered results page returns is available — Facebook's own further pagination requires a logged-in session and is out of scope. Omit both query and category to get the location's browse feed instead of running a search. minPrice, maxPrice, sortBy, daysSinceListed, and condition only take effect alongside a query or category (Facebook itself ignores them on the plain browse feed), except for the property_rentals category, which has its own always-filtered listing page. This endpoint can take noticeably longer than other search endpoints (up to roughly a minute in the slowest case) as it retries to get past an intermittent upstream condition; priced accordingly.
- **Params:** `category` (string, optional) — Marketplace category; `condition` (string, optional) — Comma-separated listing conditions; requires query or category; `days_since_listed` (integer, optional) — Restrict to listings posted within this many days; requires query or category; `location` (string, **required**) — Facebook Marketplace location vanity slug; `max_price` (integer, optional) — Maximum price in whole currency units; requires query or category; `min_price` (integer, optional) — Minimum price in whole currency units; requires query or category; `query` (string, optional) — Free-text search terms; omit (with category) for the location's browse feed; `sort_by` (string, optional) — Result order; requires query or category

### `facebook_page`

- **HTTP:** `GET /facebook/{page}`
- **What:** Get Facebook page details. Fetches public data about a Facebook Page given its page ID, vanity name, or full page URL: name, follower/like counts, intro, category, business hours/price range, review count, stable numeric page id, any public contact details (email, phone, address, website, WhatsApp number) and linked social accounts exposed on the Page's About tab, and a personal profile's current city and hometown. Also returns the Page's most recent public timeline entries (up to 5) with per-post message, publish time, attachment type, image and reaction/comment/share counts, plus its verified badge, when Facebook's public page-embed widget carries them for that Page.
- **Params:** `page` (string, **required**) — Facebook Page reference: vanity name, handle, profile.php id, or full Facebook URL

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

## Bilibili (62)

### `bilibili_anime_home`

- **HTTP:** `GET /bilibili/anime-home`
- **What:** Get Bilibili anime home sections. Returns the anonymous anime homepage's featured titles, latest updates, schedule, popular ranking, and new recommendations. Personalized rotating feed items are excluded.
- **Params:** _none_

### `bilibili_article`

- **HTTP:** `GET /bilibili/article`
- **What:** Get a Bilibili article's card. Returns the title, author, images and counters of one article. The article text is not included: Bilibili does not serve it to anonymous readers reliably. `url` links to the article. An unknown article returns `404`.
- **Params:** `id` (string, **required**) — Article number, with or without cv, or an article URL.

### `bilibili_article_categories`

- **HTTP:** `GET /bilibili/article-categories`
- **What:** List Bilibili article categories. Returns every article category and sub-category with its id and name. Main categories hold their sub-categories in `children`. `/bilibili/articles` accepts both.
- **Params:** _none_

### `bilibili_article_ranking`

- **HTTP:** `GET /bilibili/article-ranking`
- **What:** Get Bilibili's top articles. Returns Bilibili's current article ranking, best first. Bilibili sends the same ranking for every category, so there is no category filter.
- **Params:** _none_

### `bilibili_articles`

- **HTTP:** `GET /bilibili/articles`
- **What:** List Bilibili articles by category. Returns the articles of one category, or the newest articles of all categories. Each article has an `id`, `title`, `summary`, `url`, `images`, `category`, `published_at`, `words`, `author` and `stats`. The orders other than `newest` cover recent articles of one category, so they need a `category_id`.
- **Params:** `category_id` (integer, optional) — A category id from `/bilibili/article-categories`. Omit it for all categories.; `order` (string, optional) — newest (default), likes, comments, favorites or views. Any order but newest needs a category_id.; `page` (integer, optional) — Page number from 1. Each page has up to 20 articles.

### `bilibili_autocomplete`

- **HTTP:** `GET /bilibili/autocomplete`
- **What:** Get Bilibili search suggestions. Returns Bilibili search-box suggestions for the partial text in `q`, which is required (up to 100 characters). The response has the `query`, a `count` and deduplicated `suggestions` in Bilibili's order. A query with no matches returns an empty `suggestions` array; invalid input returns 400.
- **Params:** `q` (string, **required**) — Partial search text

### `bilibili_categories`

- **HTTP:** `GET /bilibili/categories`
- **What:** List Bilibili video categories. Returns every Bilibili video category id that the other endpoints accept, with Bilibili's own name. `video_categories` (130) are the sub-categories that `/bilibili/category-videos` and `/bilibili/category-tags` accept. `ranking_categories` (14) are the ids that `/bilibili/category-ranking` accepts; `0` is the whole site.
- **Params:** _none_

### `bilibili_category_ranking`

- **HTTP:** `GET /bilibili/category-ranking`
- **What:** Get a Bilibili category's top videos. Returns Bilibili's official ranking of up to 100 videos for one category or the whole site. Bilibili still updates the ranking of 14 main categories, listed as `ranking_categories` by `/bilibili/categories`. Any other id returns `400`.
- **Params:** `category_id` (integer, optional) — A ranking_categories id from `/bilibili/categories`. Omit it for the all-site ranking.

### `bilibili_category_tags`

- **HTTP:** `GET /bilibili/category-tags`
- **What:** List the hot tags of a category. Returns the hot tags of one video category, up to a few hundred. `highlighted` marks tags that Bilibili emphasizes. Bilibili has no hot tags for a few categories, for example `37`, `83`, `180` and `197`. They return an empty `tags` array.
- **Params:** `category_id` (integer, **required**) — A video_categories or search_categories id from `/bilibili/categories`.

### `bilibili_category_videos`

- **HTTP:** `GET /bilibili/category-videos`
- **What:** List videos of a Bilibili category. Returns the videos uploaded to one category in a date range, sorted by plays, comments, favorites, coins, danmaku or upload time. Order `newest` is Bilibili's own order, which can differ from `published_at` by a few minutes.
- **Params:** `category_id` (integer, **required**) — A video_categories id from `/bilibili/categories`.; `from` (string, optional) — First upload day, YYYY-MM-DD in Beijing time. Set it together with to. Defaults to the last 7 days.; `order` (string, optional) — plays (default), comments, favorites, coins, danmaku or newest.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Videos per page, 1 to 100. Defaults to 20.; `q` (string, optional) — Optional keyword the video must match.; `to` (string, optional) — Last upload day, YYYY-MM-DD in Beijing time, at most 90 days after from.

### `bilibili_comic_ranking`

- **HTTP:** `GET /bilibili/comic-ranking`
- **What:** Get a Bilibili comic ranking. Returns one of the rankings of Bilibili Comics (哔哩哔哩漫画). `title` and `description` are Bilibili's own name and explanation of the ranking. `metric` is the number the ranking is made by, for example readers or tickets.
- **Params:** `ranking` (string, optional) — new (default), chinese, korean, tipped, monthly_tickets, treasure, rising, free, male, female or finished.

### `bilibili_comment_replies`

- **HTTP:** `GET /bilibili/comment-replies`
- **What:** List replies to a Bilibili comment. Returns the replies to one comment, page by page, with the comment itself. `parent_id` tells which reply another reply answers. It equals the comment's own id for a direct reply. An unknown comment returns `404`.
- **Params:** `comment_id` (string, **required**) — The id of a top-level comment from `/bilibili/comments`.; `content_type` (string, optional) — video (default) or article.; `id` (string, **required**) — The video or article the comment belongs to, as in `/bilibili/comments`.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Replies per page, 1 to 20. Defaults to 20.

### `bilibili_comments`

- **HTTP:** `GET /bilibili/comments`
- **What:** List comments on a video or article. Returns the comments under one video or article, hottest or newest first, with the first replies of each. Pass `next_cursor` back as `cursor` while `has_more` is `true`. Each comment has the `text`, `likes`, `replies` (how many) and `author`. `top_replies` holds the few replies Bilibili shows under it; `/bilibili/comment-replies` has them all.
- **Params:** `content_type` (string, optional) — video (default) or article.; `cursor` (string, optional) — next_cursor from the previous page. Omit it for the first page.; `id` (string, **required**) — For a video: a BV id, an av id or a video URL. For an article: its number, with or without cv.; `sort` (string, optional) — hot (default) or newest.

### `bilibili_creator`

- **HTTP:** `GET /bilibili/creator`
- **What:** Get a Bilibili creator profile. Returns the public profile of one Bilibili creator by numeric `mid`: name, avatar, signature, level, VIP and nameplate, official verification, fans, following, friends, total likes, archive and article counts, plus every other public card key in `extras`. An unknown MID returns 404 and a non-numeric MID returns 400.
- **Params:** `mid` (string, **required**) — Numeric Bilibili creator MID

### `bilibili_creator_articles`

- **HTTP:** `GET /bilibili/creator-articles`
- **What:** List a Bilibili creator's articles. Returns the articles (专栏) one creator published, newest, most viewed or most favorited first. Each article has an `id`, `title`, `summary`, `url`, `images`, `category`, `published_at`, `words` and `stats`. A creator without articles returns an empty `articles` array.
- **Params:** `mid` (string, **required**) — Numeric creator MID.; `order` (string, optional) — newest (default), views or favorites.; `page` (integer, optional) — Page number from 1. Each page has up to 12 articles.

### `bilibili_creator_collection_videos`

- **HTTP:** `GET /bilibili/creator-collection-videos`
- **What:** List the videos of a collection. Returns the videos of one creator collection in the creator's order. The title and cover of a `season` are included. Bilibili does not send them for a `series`; `/bilibili/creator-collections` has them.
- **Params:** `id` (string, **required**) — Collection id from `/bilibili/creator-collections`.; `kind` (string, optional) — season (default) or series, as `/bilibili/creator-collections` reports it.; `mid` (string, **required**) — MID of the creator who owns the collection.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Videos per page, 1 to 100. Defaults to 30.

### `bilibili_creator_collections`

- **HTTP:** `GET /bilibili/creator-collections`
- **What:** List a Bilibili creator's playlists. Returns the video collections of one creator, with the first videos of each. `kind` is `season` (合集) or `series` (视频列表). Bilibili lists the seasons first and adds the series on the last page. Pass a collection's `id` and `kind` to `/bilibili/creator-collection-videos` for all its videos.
- **Params:** `mid` (string, **required**) — Numeric creator MID.; `page` (integer, optional) — Page number from 1. Each page has up to 20 collections.

### `bilibili_creator_stats`

- **HTTP:** `GET /bilibili/creator-stats`
- **What:** Get follower counts for creators. Returns the current follower and following counts of up to 20 creators in one call. Creators come back in the order asked for. Ids that Bilibili does not know are listed in `missing`.
- **Params:** `mids` (string, **required**) — 1 to 20 comma-separated numeric creator MIDs.

### `bilibili_creator_top_video`

- **HTTP:** `GET /bilibili/creator-top-video`
- **What:** Get a Bilibili creator's pinned (top) video. Returns the pinned/top video of one Bilibili creator by numeric `mid`, with its AID, BVID, canonical URL, title, description, cover, duration, publication and creation timestamps, part count, category, owner and engagement counts; every other public upstream key is in `extras`. A creator without a pinned video returns 404.
- **Params:** `mid` (string, **required**) — Numeric Bilibili creator MID

### `bilibili_creator_videos`

- **HTTP:** `GET /bilibili/creator-videos`
- **What:** List a Bilibili creator's videos. Returns the uploads of one creator, newest or most played first, with an optional keyword. `total` counts all matching uploads.
- **Params:** `mid` (string, **required**) — Numeric creator MID, the number in space.bilibili.com URLs.; `order` (string, optional) — newest (default) or plays.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Videos per page, 1 to 100. Defaults to 30.; `q` (string, optional) — Optional keyword to filter the creator's videos by title.

### `bilibili_esports_filters`

- **HTTP:** `GET /bilibili/esports-filters`
- **What:** List Bilibili esports filter values. Returns the games, tournaments and teams that `/bilibili/esports-matches` accepts. Each entry has the `id` to send as `game_id`, `tournament_id` or `team_id`, and its `name`.
- **Params:** _none_

### `bilibili_esports_matches`

- **HTTP:** `GET /bilibili/esports-matches`
- **What:** List esports matches on Bilibili. Returns esports matches with teams, scores and times, filtered by game, tournament, team, status or date. `status` is `upcoming`, `live` or `finished`, and `unknown` when Bilibili sends a state with no known meaning. `room_id` is the live room that shows the match; `replay_url` is set once a recording exists.
- **Params:** `from` (string, optional) — First match day, YYYY-MM-DD in Beijing time. Set it together with to.; `game_id` (integer, optional) — Game id from `/bilibili/esports-filters`.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Matches per page, 1 to 50. Defaults to 20.; `sort` (string, optional) — oldest (default) or newest first.; `status` (string, optional) — any (default), upcoming, live or finished.; `team_id` (integer, optional) — Team id from `/bilibili/esports-filters`.; `to` (string, optional) — Last match day, YYYY-MM-DD in Beijing time.; `tournament_id` (integer, optional) — Tournament id from `/bilibili/esports-filters`.

### `bilibili_event_cities`

- **HTTP:** `GET /bilibili/event-cities`
- **What:** List Bilibili event cities. Returns the provinces and cities that `/bilibili/events` accepts. `popular` holds the cities with the most events and their `event_count`. `kind` is `province` or `city`.
- **Params:** _none_

### `bilibili_events`

- **HTTP:** `GET /bilibili/events`
- **What:** List events sold on Bilibili. Returns the shows, exhibitions, conventions and pop-up shops that Bilibili sells tickets for. Prices are in fen: `8000` is 80 yuan. `longitude` and `latitude` use the GCJ-02 datum of Chinese maps.
- **Params:** `city_id` (integer, optional) — City or province id from `/bilibili/event-cities`. Omit it for the whole country.; `page` (integer, optional) — Page number from 1. Each page has up to 20 events. The source repeats events after its last page instead of ending, so stop when a page brings no new ids.; `type` (string, optional) — all (default), performance (演出), exhibition (展览) or local (本地生活).

### `bilibili_guochuang_home`

- **HTTP:** `GET /bilibili/guochuang-home`
- **What:** Get Bilibili Chinese-animation home sections. Returns the anonymous Chinese-animation homepage's featured titles, latest updates, schedule, popular ranking, and new recommendations. Personalized rotating feed items are excluded.
- **Params:** _none_

### `bilibili_live_areas`

- **HTTP:** `GET /bilibili/live-areas`
- **What:** List Bilibili live areas. Returns every live area and sub-area with its id and name. Main areas hold their sub-areas in `children`. `is_hot` marks the areas that Bilibili promotes.
- **Params:** _none_

### `bilibili_live_room`

- **HTTP:** `GET /bilibili/live-room`
- **What:** Get a Bilibili live room. Returns one live room, on or off air, with its streamer. `status` is `live`, `replay` or `offline`. The short room number from a URL works too; `room_id` in the response is the full number.
- **Params:** `room_id` (string, **required**) — Room number from a live.bilibili.com URL; the short number works too.

### `bilibili_live_rooms`

- **HTTP:** `GET /bilibili/live-rooms`
- **What:** List live rooms by area. Returns the rooms that are on air now, for all areas, one main area or one sub-area. `total` counts the rooms on air in the area. `status` is `live`, `replay` or `offline`.
- **Params:** `area_id` (integer, optional) — A sub-area id from `/bilibili/live-areas`. Set it together with main_area_id.; `main_area_id` (integer, optional) — A main area id from `/bilibili/live-areas`. Omit it for all areas.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Rooms per page, 1 to 99. Defaults to 30.; `sort` (string, optional) — popular (default), newest or income. Bilibili ranks only some sub-areas by income and returns no rooms for the others.

### `bilibili_live_status`

- **HTTP:** `GET /bilibili/live-status`
- **What:** Check which creators are live. Returns the live rooms of up to 50 creators in one call. `status` is `live`, `replay` or `offline`. Creators without a live room are listed in `missing`.
- **Params:** `mids` (string, **required**) — 1 to 50 comma-separated numeric creator MIDs.

### `bilibili_live_supporters`

- **HTTP:** `GET /bilibili/live-supporters`
- **What:** List a live room's top supporters. Returns the paid members of a live room, or the viewers who gave the most in the current stream. `members` ranks paid members (大航海) by days of support in `days`. The first three are in `top` on every page. `contributors` ranks the viewers in the room now by `score`. It is empty when the room is off air.
- **Params:** `kind` (string, optional) — members (default, paid members by days of support) or contributors (viewers in the room now, by gifts).; `mid` (string, **required**) — MID of the room's streamer, as `/bilibili/live-room` or `/bilibili/live-rooms` returns it.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `room_id` (string, **required**) — Room number.

### `bilibili_media_filters`

- **HTTP:** `GET /bilibili/media-filters`
- **What:** List anime and film filter values. Returns every filter, filter value and sort order that `/bilibili/media-index` accepts for one type of title. Each filter has a `name`, which is the parameter name in `/bilibili/media-index`, and `values` with the `value` to send and Bilibili's `label`. Each order has a `value` and an `ascending` flag that tells whether `direction` `asc` works.
- **Params:** `type` (string, optional) — anime (default), movie, documentary, guochuang (Chinese animation), tv, variety or short_drama.

### `bilibili_media_index`

- **HTTP:** `GET /bilibili/media-index`
- **What:** Browse Bilibili anime and films. Browses Bilibili's catalog of anime, Chinese animation, films, series, documentaries, shows and short dramas with filters and sorting. `total` counts the titles that match the filters. `metric` is Bilibili's own text for the value the list is sorted by, such as plays or score.
- **Params:** `area` (string, optional) — Country value from `/bilibili/media-filters`. For anime, movie and tv.; `copyright` (string, optional) — Exclusive or not, from `/bilibili/media-filters`. For anime and guochuang.; `direction` (string, optional) — desc (default) or asc. Order score has no asc.; `is_finish` (string, optional) — 1 finished or 0 airing. For anime and guochuang.; `order` (string, optional) — updated, danmaku, plays, followers, score, started, released or overall. `/bilibili/media-filters` lists the orders of each type; the first is the default.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Titles per page, 1 to 50. Defaults to 20.; `producer_id` (string, optional) — Producer value from `/bilibili/media-filters`. For documentary.; `release_date` (string, optional) — Release range from `/bilibili/media-filters`. For movie, documentary, tv and short_drama.; `season_month` (string, optional) — Season month from `/bilibili/media-filters`: 1, 4, 7 or 10. For anime.; `season_status` (string, optional) — Free, paid or member-only value from `/bilibili/media-filters`. Every type.; `season_version` (string, optional) — Series, film or other, from `/bilibili/media-filters`. For anime and guochuang.; `spoken_language_type` (string, optional) — 1 original audio or 2 Chinese dub. For anime.; `style_id` (string, optional) — Style value from `/bilibili/media-filters`. Every type.; `type` (string, optional) — anime (default), movie, documentary, guochuang (Chinese animation), tv, variety or short_drama.; `year` (string, optional) — Year range from `/bilibili/media-filters`. For anime and guochuang.

### `bilibili_media_ranking`

- **HTTP:** `GET /bilibili/media-ranking`
- **What:** Get Bilibili's top anime and films. Returns Bilibili's current ranking of anime, Chinese animation, films, series, documentaries or shows. `note` is Bilibili's own explanation of how the ranking is made. Bilibili has no ranking for short dramas.
- **Params:** `type` (string, optional) — anime (default), movie, documentary, guochuang (Chinese animation), tv or variety.

### `bilibili_media_recommendations`

- **HTTP:** `GET /bilibili/media-recommendations`
- **What:** List titles similar to a season. Returns the titles that Bilibili recommends next to one season. An unknown season returns an empty `titles` array: Bilibili does not tell it apart from a season without recommendations.
- **Params:** `season_id` (string, **required**) — Season id.

### `bilibili_media_reviews`

- **HTTP:** `GET /bilibili/media-reviews`
- **What:** List reviews of an anime or film. Returns the short or long user reviews of one title, with scores out of 10. Pass `next_cursor` back as `cursor` for the next page. `id` identifies a review. A long review also has an `article_id` and `url`.
- **Params:** `cursor` (string, optional) — next_cursor from the previous page. Omit it for the first page.; `kind` (string, optional) — short (default) or long.; `media_id` (string, **required**) — media_id from `/bilibili/media-season`, `/bilibili/media-index` or `/bilibili/search-media`. It is not the season id.; `sort` (string, optional) — default or newest.

### `bilibili_media_schedule`

- **HTTP:** `GET /bilibili/media-schedule`
- **What:** Get the Bilibili episode schedule. Returns the episodes released on each day around today, for anime, Chinese animation or films and series. Each day has the `date`, `day_of_week` (1 is Monday) and `episodes` with their release time. `is_delayed` and `delay_reason` tell when a planned episode is late.
- **Params:** `days_after` (integer, optional) — Days after today, 0 to 7. Defaults to 6.; `days_before` (integer, optional) — Days before today, 0 to 7. Defaults to 6.; `type` (string, optional) — anime (default), movie or guochuang (Chinese animation).

### `bilibili_media_season`

- **HTTP:** `GET /bilibili/media-season`
- **What:** Get a Bilibili anime or film season. Returns one season of an anime, film or show, with its cast, score, counters and every episode. Give either `season_id` (the number after `ss` in the URL) or `episode_id` (after `ep`). `episodes` are the main episodes; `sections` holds trailers and extras; `seasons` lists the other seasons of the series.
- **Params:** `episode_id` (string, optional) — Episode id, the number after ep in a bangumi URL. Set either season_id or episode_id.; `season_id` (string, optional) — Season id, the number after ss in a bangumi URL. Set either season_id or episode_id.

### `bilibili_music_chart`

- **HTTP:** `GET /bilibili/music-chart`
- **What:** Get one Bilibili music chart issue. Returns the songs of one weekly chart issue with their rank, last rank and heat. `mv_bvid` is the song's own video; `video_bvid` is the Bilibili video that used the song most successfully. An unknown issue returns `404`.
- **Params:** `id` (string, **required**) — Issue id from `/bilibili/music-charts`.

### `bilibili_music_charts`

- **HTTP:** `GET /bilibili/music-charts`
- **What:** List Bilibili music chart issues. Returns every weekly issue of one Bilibili music chart, newest first. `hot` (热歌榜) started in 2022. `fan_made` (二创榜) replaced `original` (原创榜) in November 2025. Pass an issue's `id` to `/bilibili/music-chart` for its songs.
- **Params:** `chart` (string, optional) — hot (default, 热歌榜), fan_made (二创榜, since November 2025) or original (原创榜, the chart it replaced, last issued in November 2025).

### `bilibili_music_track`

- **HTTP:** `GET /bilibili/music-track`
- **What:** Get a song on Bilibili. Returns one song with its artists, plays, chart positions and daily heat for the last 30 days or more. `plays` counts the plays of all videos that use the song. An unknown song returns `404`.
- **Params:** `id` (string, **required**) — music_id from `/bilibili/music-chart` or `/bilibili/video-tags`. It starts with MA.

### `bilibili_music_videos`

- **HTTP:** `GET /bilibili/music-videos`
- **What:** List videos that use a song. Returns the top videos that use one song. An unknown song returns an empty `videos` array: Bilibili does not tell it apart from a song without videos.
- **Params:** `id` (string, **required**) — music_id from `/bilibili/music-chart` or `/bilibili/video-tags`. It starts with MA.

### `bilibili_must_watch`

- **HTTP:** `GET /bilibili/must-watch`
- **What:** Get Bilibili's curated must-watch videos. Returns Bilibili's curated must-watch collection, split into `classic_videos` and `latest_videos` with their counts, plus the collection `title`, `subtitle` and `explanation`. Each video has `bvid`, `aid`, `title`, `url`, `cover`, `uploader`, `published`, `stats` and `achievement`. Takes no parameters.
- **Params:** _none_

### `bilibili_popular`

- **HTTP:** `GET /bilibili/popular`
- **What:** Get current popular Bilibili videos. Returns Bilibili's current popular videos in Bilibili's own order. Start with `cursor` 0 (the default; max 10000000) and pass back `next_cursor` for the next batch. Each video has `bvid`, `aid`, `title`, `url`, `cover`, `duration`, `uploader`, `views_and_age` and an optional `reason`. At the end of the feed `no_more` is `true` and `videos` is empty.
- **Params:** `cursor` (integer, optional) — Upstream cursor from the previous response; defaults to 0

### `bilibili_ranking`

- **HTTP:** `GET /bilibili/ranking`
- **What:** Get the current Bilibili all-site ranking. Returns the current Bilibili all-site video ranking in rank order. Each video has its `rank`, `aid`, `title`, `url`, `cover`, `views`, `danmaku`, `replies`, `favorites`, `likes`, `duration_seconds`, `published_at`, `category` and `creator` (name, `mid`, `followers`). Takes no parameters.
- **Params:** _none_

### `bilibili_related_videos`

- **HTTP:** `GET /bilibili/related-videos`
- **What:** List videos related to a Bilibili video. Returns the up to 40 videos that Bilibili recommends next to one video. An unknown video returns `404`.
- **Params:** `id` (string, **required**) — A BV id, an av id or a video URL.

### `bilibili_search_articles`

- **HTTP:** `GET /bilibili/search-articles`
- **What:** Search Bilibili articles. Searches Bilibili articles (专栏) and notes by text, with a category filter. Each article has an `id`, `title`, `summary`, `url`, `images`, `category`, `published_at` and `stats`. At most 50 pages of 20 articles are available for any search.
- **Params:** `category` (string, optional) — all (default), animation, games, film, life, hobbies, light_novels, technology or notes.; `order` (string, optional) — relevance (default), newest, views, likes or comments.; `page` (integer, optional) — Page number, 1 to 50. Each page has 20 articles.; `q` (string, **required**) — Search text.

### `bilibili_search_creators`

- **HTTP:** `GET /bilibili/search-creators`
- **What:** Search Bilibili creators. Searches Bilibili creators by name, with their follower count, level, verification and latest videos. `user_type` `uploader` keeps accounts with videos, `ordinary` those without, and `verified` those with an official badge. At most 50 pages of 20 creators are available for any search.
- **Params:** `order` (string, optional) — relevance (default), most_fans, fewest_fans, highest_level or lowest_level.; `page` (integer, optional) — Page number, 1 to 50. Each page has 20 creators.; `q` (string, **required**) — Creator name to look for.; `user_type` (string, optional) — any (default), uploader, ordinary or verified.

### `bilibili_search_live`

- **HTTP:** `GET /bilibili/search-live`
- **What:** Search Bilibili live rooms. Returns the Bilibili live rooms that match a title or streamer name, with room_id, status, area and popularity for each result. `rooms` finds rooms that are on air by title. `streamers` finds streamers by name, on air or not. `status` is `live`, `replay` or `offline`.
- **Params:** `kind` (string, optional) — rooms (default, live now) or streamers (on or off air).; `order` (string, optional) — popular (default) or newest. Only for rooms.; `page` (integer, optional) — Page number, 1 to 50.; `q` (string, **required**) — Search text.

### `bilibili_search_media`

- **HTTP:** `GET /bilibili/search-media`
- **What:** Search Bilibili anime and films. Returns the licensed anime, films, series and shows that match a title, with season_id, media_id, score and episodes for each result. `anime` covers anime and Chinese animation. `film` covers films, series, documentaries and shows. Pass `season_id` to `/bilibili/media-season` for all episodes, or `media_id` to `/bilibili/media-reviews`.
- **Params:** `kind` (string, optional) — anime (default) or film (movies, TV, documentaries and variety shows).; `page` (integer, optional) — Page number, 1 to 50.; `q` (string, **required**) — Title to look for.

### `bilibili_search_topics`

- **HTTP:** `GET /bilibili/search-topics`
- **What:** Search Bilibili topics. Returns the Bilibili topics (话题) that match a name, with the id, view count and post count of each result. Pass `next_cursor` back as `cursor` while `has_more` is `true`.
- **Params:** `cursor` (integer, optional) — next_cursor from the previous page. Omit it for the first page.; `q` (string, **required**) — Search text.

### `bilibili_search_videos`

- **HTTP:** `GET /bilibili/search-videos`
- **What:** Search Bilibili videos. Searches Bilibili videos by text, with filters for length, category and upload date. Bilibili returns at most 50 pages of 20 videos for any search, so `total` stops at 1000. Narrow the date range to reach more.
- **Params:** `category_id` (integer, optional) — Optional id from search_categories or video_categories in `/bilibili/categories`.; `duration` (string, optional) — Length in minutes: any (default), under_10, 10_to_30, 30_to_60 or over_60.; `from` (string, optional) — First upload day, YYYY-MM-DD in Beijing time. Set it together with to.; `order` (string, optional) — relevance (default), plays, newest, danmaku, favorites or comments.; `page` (integer, optional) — Page number, 1 to 50. Each page has 20 videos.; `q` (string, **required**) — Search text.; `to` (string, optional) — Last upload day, YYYY-MM-DD in Beijing time.

### `bilibili_tag`

- **HTTP:** `GET /bilibili/tag`
- **What:** Get a Bilibili tag. Returns one tag by name or id, with its description and counters. Give either `name` or `id`, not both. An unknown tag returns `404`.
- **Params:** `id` (string, optional) — Tag id. Set either id or name.; `name` (string, optional) — Exact tag name. Set either id or name.

### `bilibili_tag_videos`

- **HTTP:** `GET /bilibili/tag-videos`
- **What:** List videos with a Bilibili tag. Returns recent videos that carry one tag, with the tag itself and similar tags. An unknown tag returns `404`.
- **Params:** `id` (string, **required**) — Tag id, from `/bilibili/tag`, `/bilibili/category-tags` or a video record.; `page` (integer, optional) — Page number from 1. Defaults to 1.; `page_size` (integer, optional) — Videos per page, 1 to 50. Defaults to 20.

### `bilibili_topic`

- **HTTP:** `GET /bilibili/topic`
- **What:** Get a Bilibili topic. Returns one topic with its description, counters and the user who opened it. An unknown topic returns `404`.
- **Params:** `id` (string, **required**) — Topic id from `/bilibili/search-topics`.

### `bilibili_topic_posts`

- **HTTP:** `GET /bilibili/topic-posts`
- **What:** List the posts under a topic. Returns the posts under one topic, hottest or newest first. Pass `next_cursor` back as `cursor` while `has_more` is `true`. A post can be a video, a picture post or an article; `type` is Bilibili's name for it. A video post has a `bvid`.
- **Params:** `cursor` (string, optional) — next_cursor from the previous page. Omit it for the first page.; `id` (string, **required**) — Topic id from `/bilibili/search-topics`.; `sort` (string, optional) — hot (default) or newest.

### `bilibili_trending_searches`

- **HTTP:** `GET /bilibili/trending-searches`
- **What:** Get Bilibili trending searches. Returns what people search for on Bilibili right now, in Bilibili's order. `pinned` holds the entries Bilibili places above the list. `is_commercial` marks paid entries.
- **Params:** `limit` (integer, optional) — Number of searches, 1 to 100. Defaults to 50.

### `bilibili_vertical_home`

- **HTTP:** `GET /bilibili/vertical-home`
- **What:** Get Bilibili documentary, movie, TV, or variety home sections. Returns stable server-rendered editorial sections for one Bilibili vertical. Allowed category values: documentary, movie, tv, variety. Rotating feeds, pagination, account state, and streaming URLs are excluded.
- **Params:** `category` (string, **required**) — Vertical: documentary, movie, tv, variety

### `bilibili_video_danmaku`

- **HTTP:** `GET /bilibili/video-danmaku`
- **What:** Get the danmaku of a Bilibili video. Returns the danmaku (comments that fly over the picture) of one video part. Each entry has the `text`, `at_seconds` in the video, `sent_at`, `mode`, `color` and `font_size`. `sender_hash` is Bilibili's anonymous sender id. `mode` is `scroll`, `bottom`, `top`, `reverse`, `positioned`, `code`, `advanced` or `unknown`.
- **Params:** `cid` (string, **required**) — The cid of one video part, from `/bilibili/video-parts` or `/bilibili/videos`.

### `bilibili_video_parts`

- **HTTP:** `GET /bilibili/video-parts`
- **What:** List the parts of a Bilibili video. Returns every part of one video with its `cid`, title, length and picture size. Every video has at least one part. The `cid` of a part is what `/bilibili/video-danmaku` needs. An unknown video returns `404`.
- **Params:** `id` (string, **required**) — A BV id, an av id or a video URL.

### `bilibili_video_tags`

- **HTTP:** `GET /bilibili/video-tags`
- **What:** List the tags of a Bilibili video. Returns the tags of one video, including its background music. A tag has an `id`, a `name` and a `type`. A music tag also has the `music_id` for `/bilibili/music-track`. An unknown video returns `404`.
- **Params:** `id` (string, **required**) — A BV id, an av id or a video URL.

### `bilibili_videos`

- **HTTP:** `GET /bilibili/videos`
- **What:** Get Bilibili videos by id. Returns details and counters for up to 50 videos by BV or av id. Videos come back in the order asked for. Ids that Bilibili does not know are listed in `missing`.
- **Params:** `ids` (string, **required**) — 1 to 50 comma-separated BV ids, av ids or video URLs.

### `bilibili_weekly`

- **HTTP:** `GET /bilibili/weekly`
- **What:** Get a Bilibili weekly selected-video issue. Returns one issue of Bilibili's weekly selected-video series: `number` (1 to 1000000) picks the issue, and omitting it returns the latest. The issue has `subject`, `label`, `description` and `reminder`, and each video has `bvid`, `title`, `uploader`, `duration_seconds`, `recommendation` and `stats_text`. An unknown issue number returns 404.
- **Params:** `number` (integer, optional) — Positive issue number; omit for the latest issue

## Patreon (4)

### `patreon_creator`

- **HTTP:** `GET /patreon/creator`
- **What:** Get a public Patreon creator profile. Returns public profile metadata from a creator's Patreon page: creator identity, summary, images, membership and creation counts, public earnings snapshot, membership/RSS availability flags, and public external profile links. Every other campaign field Patreon sends (thanks message, video, goals, image sizes, remaining attributes and included resources) is returned in `extras`. handle is the creator's page handle, e.g. CachyOS for patreon.com/CachyOS.
- **Params:** `handle` (string, **required**) — Creator page handle

### `patreon_creator_tiers`

- **HTTP:** `GET /patreon/creator/tiers`
- **What:** Get a creator's public Patreon membership tiers. Returns published membership tiers and their published benefits from a creator's public Patreon page. Every tier field and every reward and reward item Patreon sends beyond the modelled ones (capacity, patron counts, image, publish time, unpublished rewards and benefits) is returned in `extras`. handle is the creator's page handle, e.g. CachyOS for patreon.com/CachyOS.
- **Params:** `handle` (string, **required**) — Creator page handle

### `patreon_explore`

- **HTTP:** `GET /patreon/explore`
- **What:** Browse public Patreon creators by topic. Returns Patreon's public curated creator shelves for one topic: Top creators, Popular this week, and New on Patreon. topic must be one of podcasts_and_shows, visual_arts, tabletop_games, video_games, music, lifestyle, writing, handicrafts, apps_and_software, social_impact.
- **Params:** `topic` (string, **required**) — Public Explore topic. Allowed values: podcasts_and_shows, visual_arts, tabletop_games, video_games, music, lifestyle, writing, handicrafts, apps_and_software, social_impact

### `patreon_rss`

- **HTTP:** `GET /patreon/rss`
- **What:** Get an explicitly public Patreon podcast RSS feed. Returns public podcast channel metadata and episodes from Patreon's canonical public RSS feed. campaign_id and show_id are the numeric IDs in the public feed URL. Private member feeds and authentication URLs are not supported.
- **Params:** `campaign_id` (string, **required**) — Numeric Patreon campaign id; `show_id` (string, **required**) — Numeric Patreon show id

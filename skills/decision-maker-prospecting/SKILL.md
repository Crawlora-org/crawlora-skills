---
name: decision-maker-prospecting
description: Build an account list of businesses with the person who decides, a deliverability-checked email when one can be established, and a dated "why now" signal, using Crawlora's Google Maps search, website contact crawl, email verification, page extraction, ATS hiring signals and tech-stack detection. Use for B2B prospect research where each row needs a named decision maker and evidence, not just a company list.
---

# Decision-maker prospecting

Turn a buyer description into rows of: company, decision maker (name and
title, with the page that names them), contact route, email status, and one
dated reason to reach out now. Every field keeps its source. Research does not
authorize outreach, a CRM import, or sending; do those only when the user asks,
and only within the laws that apply to them (for example CAN-SPAM, GDPR, CASL).

## Setup

Set `CRAWLORA_API_KEY` to your key from [crawlora.net](https://crawlora.net).
Run the bundled `scripts/crawlora.sh` from this skill directory or by absolute
path. It sends the key as `x-api-key` to `https://api.crawlora.net/api/v1` and
allows only the routes in [reference/endpoints.md](reference/endpoints.md).

## Workflow

1. **Define the buyer.** From the brief, fix the business type, geography,
   company size hints, the decision-maker titles that count (owner, founder,
   general manager, head of a named function), the signals that matter, and
   the target row count. Ask only when a missing criterion changes the list.
2. **Find companies.** `POST /google/map/search` with flat
   `{"keyword":"<type> <city>","country":"us"}` returns up to 20 places a call.
   Use narrower phrases or more cities for more. Keep the `place_id`, phone and
   website; a place with no website cannot be researched further here, so list
   it as phone-only rather than dropping it silently.
3. **Read the website once.** `POST /contact` with flat
   `{"url":"https://…","max_pages":5}` crawls the homepage and contact, about,
   team and imprint pages. Keep `crawled_pages` (candidate team pages), each
   email with its `status`, `type` and `source_page`, phones and socials.
   `crawl_status` other than `ok` (for example `blocked`) means the site was not
   read: record it and move on, do not treat it as "no contacts".
4. **Name the decision maker.** Run `POST /extract` on the team or about page
   from step 3 with a small schema such as
   `{"people":[{"name":"","title":""}]}` (send a real JSON Schema; see the
   reference). Keep a person only when the page itself shows the name and a
   matching title. Never take a name from search snippets, reviews, or memory.
5. **Establish the email.**
   - A published personal address for that person (`type: personal`) is the
     best route. A published role address (`info@`, `office@`) is a valid
     company route; label it as role, not as the person.
   - Otherwise you may test at most three common patterns for the named person
     at the company's own domain (`first@`, `first.last@`, `flast@`) with
     `POST /email/verify` `{"emails":[…]}` (up to 50 per call).
   - Report an address as the person's email **only** when its status is
     `verified`. `risky` (catch-all, role, disposable), `unverified` and
     `invalid` are not deliverable findings: keep the person, leave the email
     blank, and state the status.
   - If the response has `smtp_checked: false`, mailbox probing did not run for
     that call and nothing can be verified: say so and do not present any
     pattern as an address. Never output an unverified guess as an email.
6. **Find why now.** Pick the signals the user cares about and keep the date:
   - Hiring: find the careers link with `POST /web/scrape`
     `{"url":"https://…","formats":["links"]}` on the homepage. When it points
     at a supported ATS (Greenhouse, Lever, Ashby, Workday, SmartRecruiters,
     Workable and others listed in the reference), call
     `GET /jobs/hiring-signals` with `provider` and that board's slug for open
     roles and roles new in the last 7/30 days; the Greenhouse, Lever, Ashby
     and Workable board endpoints list the job titles.
   - Website facts: `POST /extract` or `POST /web/scrape` on a relevant page for
     an explicit claim (for example "quotes in 48 hours", a new location).
   - Technology: `POST /web/techstack` for tools present or missing.
   - Reputation: `GET /google/map/place/{place_id}` for rating and review count.
   A signal is a dated, quoted observation, not an inference about budget.
7. **Assemble and stop.** Deduplicate by domain (or `place_id` when there is no
   site). Rank by fit and signal strength and explain the ranking. Stop at the
   requested count or when sources run out, and report the shortfall.

```sh
scripts/crawlora.sh -X POST /google/map/search '{"keyword":"roofing contractor denver co","country":"us"}'
scripts/crawlora.sh -X POST /contact '{"url":"https://example.com","max_pages":5}'
scripts/crawlora.sh -X POST /email/verify '{"emails":["jane@example.com","j.doe@example.com"]}'
```

## Output

A table or CSV with: `company`, `domain`, `place_id`, `phone`,
`decision_maker`, `title`, `person_source_url`, `email`, `email_status`
(`verified`, `published_role`, `not_found`, `not_verifiable`), `email_source`,
`why_now`, `why_now_source_url`, `observed_at`, and `notes` (blocked crawl,
no website, shortfall). Keep unknowns blank; never fill them with guesses.

## Limits

- Small-business sites often publish only role addresses or a form; a blank
  personal email is a normal, honest result.
- Verification depends on the recipient's mail server. Catch-all domains return
  `risky` for every address, and some servers refuse probes; neither is proof
  the address exists.
- Google Maps search returns one page of up to 20 places per phrase. Keep calls
  at least one second apart. On `429`, back off; retry a transient `5xx` once;
  stop on `401`/`403`; check the application `code` in every response.
- `/contact` and `/email/verify` are billed per call; bound them to the rows the
  user asked for instead of crawling every search result.
- Respect opt-outs and the user's local law before using any row for
  outreach.

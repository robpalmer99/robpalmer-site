# SEO review and action plan, 2026-12-08

Method: `~/dev/seo-vault/bin/seo` review, coverage, invariants, links, templates and gsc (reports in
`~/dev/seo-vault/reports/robpalmer-site/2026-12-08-*`), plus custom Search Console pulls by week,
by page and by query. Every finding below was reproduced on the live site or in Search Console.
Search Console data ends 2026-12-05.

## Baseline

| Measure | Now | Before | Window |
|---|---|---|---|
| Google clicks (property total) | 949 | 1,139 | 2026-11-07..12-05 vs 10-09..11-06 |
| Google impressions | 109,320 | 86,165 | same |
| Average position | 13.6 | 10.5 | same |
| GA4 organic engaged sessions | 684 | 807 | 2026-11-10..12-07 vs 10-13..11-09 |
| GA4 unpaid AI-assistant sessions | 138 | 128 | same |
| Branded impressions / clicks | 203 / 17 | 208 / 16 | 28 days |
| Sitemap URLs indexed | 155 of 196 | 148 of 195 | 2026-12-08 vs 11-23 |

## Findings, by expected effect

### F1. Three URLs now split "financial copywriter"; the vertical fell from 9 to 24. SHIPPED 2026-12-08

Evidence (Search Console, query = `financial copywriter`, page dimension):

| Window | /verticals/financial-copywriter | /blog/financial-copywriters | /blog/best-financial-copywriters |
|---|---|---|---|
| 09-20..10-17 | 127 impr @ 10.5 | none | none |
| 10-18..11-07 | 139 @ 9.9 | none | none |
| 11-08..11-21 | 97 @ 9.0 | none | 30 @ 39.6 |
| 11-22..12-05 | 119 @ 23.6 | 75 @ 25.6 | 49 @ 49.6 |

The vertical held 9 to 10 through the October repositioning and dropped in the fortnight the
blog post came back into the index (it was one of the nine posts given the substance pass and an
indexing request on 2026-11-23). Cause is inferred from timing, not proven.
Scope: checked `direct response copywriter`, `vsl copywriter`, `supplement copywriter`,
`creative strategist`, `best copywriters`; only the financial query shows a new split.
Recommended fix: 308 `/blog/financial-copywriters` to `/verticals/financial-copywriter`, carrying
its "Six Checks" hiring section across; keep the list post (a different format) and give it an
exact-anchor body link to the vertical.
Done 2026-12-08 with Rob's yes: live results for the query are service pages, agencies and job
boards, so the vertical is the matching format. 308 live (`curl -sI` returns 308 to the vertical),
six checks on the vertical, three posts relinked, indexing requested. Experiment file:
`seo-vault/experiments/2026-12-08-robpalmer-site-financial-copywriter-consolidation.md`, re-measure 12-29.
Check after: same query-by-page pull two and four weeks later; target the vertical back under 12.

### F2. 28 sitemap pages have no crawl record at Google; the November rewrite is mostly unread. PART DONE

Evidence: `seo coverage robpalmer-site` 2026-12-08. 19 "Discovered", 9 "URL is unknown to Google",
13 "Crawled - currently not indexed". Twenty-two posts that had a May to August crawl date on
11-23 now show none, so Google dropped the record rather than re-reading them. Of the pages
edited on 11-23, only `/blog/landing-page-vs-sales-page` shows a crawl on or after that date
(and it was dropped), and `/blog/saas-copywriting` was indexed. Five November posts were indexed.
So the experiment (`seo-vault/experiments/2026-11-23-robpalmer-site-unindexed-posts.md`, due
12-21) cannot be judged yet: Google has not looked.
Fix: request indexing in the Search Console UI, about ten a day, in this order:
`/blog/hire-a-vsl-copywriter`, `/blog/best-sales-letter-copywriters`, `/blog/vsl-vs-tsl`,
`/blog/free-vsl-copywriting-guide`, `/blog/claude-code-angle-finder-skill`,
`/blog/claude-code-static-ad-skill`, `/services/upsell-downsell-copywriter`,
`/blog/what-is-direct-response-copywriting`, `/blog/landing-page-copywriting`,
`/blog/email-copywriting`, `/tools/headline-analyzer`.
Command: `node scripts/gsc-request-indexing.cjs <url> 9223` (browser profile
`~/.cache/claude-google-chrome-profile` was signed out on 12-08).
Requested 2026-12-08 (confirmed "Indexing requested"): hire-a-vsl-copywriter,
best-sales-letter-copywriters, vsl-vs-tsl, free-vsl-copywriting-guide, claude-code-static-ad-skill,
plus the financial vertical. Search Console then returned errors for every further request, so
these six remain: claude-code-angle-finder-skill, /services/upsell-downsell-copywriter,
what-is-direct-response-copywriting, landing-page-copywriting, email-copywriting,
/tools/headline-analyzer.
Done today: 82 URLs changed since 11-10 submitted to IndexNow (HTTP 200), which reaches Bing only.
Check after: `seo coverage robpalmer-site` on 2026-12-21.

### F3. Related-page pill linked to a 404 on the financial list post. FIXED, deployed (28a3400)

Evidence: `seo links` found `/services/financial-copywriter` (404) linked from
`/blog/best-financial-copywriters`. Root cause: `src/lib/content-links.ts` filed two financial
tags under `tagToService` with a vertical slug. The new list post's automatic link to its own
money page was the broken one.
Scope after widening: every slug in the four maps checked against services.ts and verticals.ts;
that was the only bad slug. Three pages had no pill title and would have shown a raw slug
(`google-ads-management`, `executive-speechwriter`, `corporate-copywriter`); added.
Guard: `scripts/check-internal-links.mjs` (prebuild) now fails on an unknown slug or missing
title; run against the old file it reported all four faults.
Verified live: `curl -s https://robpalmer.com/blog/best-financial-copywriters | grep -c 'href="/services/financial-copywriter"'` returns 0.

### F4. "Direct response copywriter" is sliding: 8.7 to 17.1 in ten weeks. OPEN

Evidence: query = `direct response copywriter`, ranking page
`/blog/best-direct-response-copywriter-to-hire`: 96 impr @ 8.7 (09-20..10-17), 43 @ 10.0,
25 @ 13.2, 60 @ 17.1 (11-22..12-05). The service page still does not rank for it.
Fix: bring forward the 2027 refresh already planned in Tier C of the content plan (title and
year, availability lines, rates), then request indexing.
Check after: same pull four weeks after the refresh.

### F5. Head terms on the two biggest traffic posts slipped a few places. WATCH

`best copywriters` on `/blog/famous-copywriters`: 2.6 to 5.0. `/blog/is-copywriting-dead`
page average 5.1 to 6.9. `sales-letter-examples` 12 to 21. No deploy lines up with these.
No fix proposed until the next monthly pull shows whether it holds.

### F6. Schema dates and robots. FIXED, deployed (28a3400)

`seo invariants` gave 5 warnings: date-only schema dates on four templates and `ChatGPT-User`
not named in robots.txt. Both case studies also hardcoded `dateModified` to their 2024 publish
date while the sitemap said 2026-11-28. Dates now go through `isoDateTime()` and the case studies
read `STATIC_UPDATED`. Rerun after deploy: 0 failed, 0 warnings, 113 passed.

## What the headline numbers mean

Clicks fell 17% while impressions rose 27% and average position went from 10.5 to 13.6. Most of
the position change is mix: the extra impressions are deep long-tail and anonymised queries
(for `/blog/claude-code-ad-copy-skill` in the last week, 5 of 415 impressions had a visible query).
The real losses are F1, F4 and F5, plus the definitional VSL queries that AI Overviews answer
(`what is a vsl`: 1,117 impressions, 1 click at 7.5).
Working: `/blog/best-vsl-copywriters` holds 2.7 to 3.5 for its query with 9 clicks;
`/blog/best-claude-code-skills-for-copywriting` took 62 clicks in its first month; AI-assistant
sessions held (138 vs 128).
Not working yet: the creative-strategist cluster. `/services/creative-strategist` gets about
12 impressions a week; the explainer's position on `creative strategist` went 31 to 47.
`/services/creative-team` (agency demand test, check due 12-10): 89 impressions in four weeks,
no clicks, position improving 22 to 15.

## Verified false alarms

- Last-week position of 25.9 on `/blog/claude-code-ad-copy-skill` and 14.5 on the skills hub:
  anonymised long-tail impressions; visible target queries moved by about one place.
- "Google chose a different canonical: / -> https://robpalmer.com": the same URL without the slash.
- `/blog`, `/privacy`, `/terms`, `/tools` with no inbound content link: linked from navigation and footer.
- `seo links` still listing the F3 link after the deploy: the tool's page cache; live HTML is clean.

## Search Console UI numbers, read 2026-12-08

- Generative AI features, 28 days to 12-05: 250 clicks, 25.2K impressions. That is about a
  quarter of all Google clicks (927 in the UI for the same window). Top pages:
  claude-code-copywriting-skills 37 clicks, famous-copywriters 28, best-claude-code-skills 20,
  is-copywriting-dead 18, copywriting-hooks 17, claude-code-ad-copy-skill 16. First recorded reading.
- Links report: 177 external links from 88 linking sites. vumiko.com (Rob's own) is the largest
  at 22 pages. First recorded reading from this report.
- Sitemap: Success, last read 2026-12-04, 196 pages.

## Not checked

Bing links: no Bing key on this Mac. Performance and LCP, and prose similarity, were not re-run.

## Later on 2026-12-08

- F4 shipped: the hire list and the cost guide are live as 2027 editions (titles verified with curl).
  Experiment: `seo-vault/experiments/2026-12-08-robpalmer-site-dr-hire-list-2027-edition.md`, re-measure 2027-01-05.
- Headline analyzer: body links added from how-to-write-a-headline, how-to-write-a-sales-page and
  copywriting-formulas. It already had links from four posts, so links were not why it is uncrawled.
- Indexing requests still to make (Search Console returned "Quota Exceeded" on 12-08):
  best-direct-response-copywriter-to-hire, how-much-does-a-direct-response-copywriter-cost,
  claude-code-angle-finder-skill, /services/upsell-downsell-copywriter,
  what-is-direct-response-copywriting, landing-page-copywriting, email-copywriting, /tools/headline-analyzer.
- The six other list posts (financial, VSL, email, sales letter, supplement, ecommerce) and
  how-much-does-a-vsl-cost are live as 2027 editions; Rob confirmed every availability line and the
  VSL rates on 12-08. Availability now reads "as of December 2026". Three dated facts about other
  people were left at 2026 (Email Players' fifteenth year, the 80/20 Email MBA release, boot camps
  still running). No indexing requests made for these seven (quota); 13 URLs sent to IndexNow.

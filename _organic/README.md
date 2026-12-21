# 6PM Lab — organic-to-paid media workflow (draft-only)
The existing Campaign Agent already has MuAPI image and video helpers and a working lander/ad workflow. Do not replace it. This extension makes **original educational media** the testing layer before any paid campaign.

## Run in Claude Code
- /research-niche broad instagram US — compare audience niches with current evidence and choose a validation pilot.
- /match-offers business tools instagram US — match relevant programs and verify specific offer approval and traffic permissions.
- /find-outliers business website setup instagram — identify topics from public, comparable metrics.
- /launch-organic <existing-slug> start 2026-12-21 days 7 posts 2 platform instagram — schedule draft concepts and map to existing angle pages. Choose a topic and publisher aligned with the target audience; don't put unrelated finance or solar offers on a business-tools brand.
- /create-reel <slug> <content-id> — private production spec; MuAPI generation only after price and spending cap are approved.
- /create-carousel <slug> <content-id> — private slide spec; optional approved image generation.
- /content-calendar <slug> instagram — inspect the queue, review approval gates.
- /campaign-report <slug> from YYYY-MM-DD to YYYY-MM-DD — report real recorded results from a private Command Center workspace JSON export. Use `all` for every campaign; omit dates for all recorded dates.
- /launch-offer and /make-video remain existing paid-campaign commands, separate from this extension. Their original behavior is unchanged.

The offline planner needs only Node 18+:
```
node _tools/organic-plan.mjs <slug> --start YYYY-MM-DD --days 7 --posts 2 --platform instagram
node --test _tools/organic-plan.test.mjs
```
Use the actual campaign slug and replace YYYY-MM-DD. It creates a non-overwriting JSON draft in .organic-local/. Instagram and Facebook can alternate reels/carousels; YouTube uses Shorts and TikTok uses reels. The 6PM Lab brand concept is subject to name/domain checks.

## Guardrails
No draft should be published or driven to an offer before user review and current verification of the offer's allowed traffic and promotion methods, claims, business/legal details, disclosure, destination and attribution. The repository is public: .organic-local/ and secrets must never be committed, even on non-main branches. A GitHub Pages exclusion is not a privacy boundary. The Command Center has manual offer, content and analytics records; it is not connected to ad or affiliate accounts. There is no automatic publication, no API call, no account hookup, and no live reporting in the planner.

## MuAPI
Reuse _tools/muapi-image.mjs and _tools/muapi-models.json. Configure MUAPI_API_KEY privately. Verify current model prices/parameters before billing. Require explicit cost ceiling before any paid generation. Keep media scratch outputs local. Do not accidentally use the original paid-ad scripts to deploy private content.

## Tracking
Draft destination URLs contain campaign, source, medium and content-level UTM fields plus content_angle. This does not imply the tracker stores them or that the network passes them through; configure/verify that separately. Measure real clicks, qualified leads, approved conversions, expenses and refunds in a private reporting system. Do not assume paid results from organic views. Use no affiliate link when promotion permission is unverified.

## Private performance reporting
Use the Command Center's top-bar Export button to download the workspace JSON. Keep it outside the public repo or in an ignored .organic-local/ directory. Confirm metrics are non-overlapping actual records with consistent USD currency and approved conversions. Example (replace the slug and path):
```
node _tools/campaign-report.mjs ".organic-local/workspace.json" --campaign solar-generator --from 2026-12-01 --to 2026-12-31
node --test _tools/campaign-report.test.mjs
```
Use --all instead of --campaign to aggregate every campaign. The helper calculates totals and ratios locally, gives null for undefined ratios, and writes nothing by default. Export or log actual metrics before calling /campaign-report. Private data, links and screenshots must never be committed. Gross revenue minus recorded spend is not full business profit.

---
description: Prepare private original organic content drafts for a pre-existing affiliate campaign (no publication or paid generation)
argument-hint: <campaign-slug> [start YYYY-MM-DD] [days 7] [posts 2] [platform instagram]
---

Prepare an organic content campaign for $ARGUMENTS under the 6PM Lab media brand. Read CLAUDE.md and _organic/README.md first.

1. Verify the campaign folder and read research.md, ad-copy.md and relevant angle pages. Do not invent performance or approval status; verify the affiliate network and offer permit the chosen organic traffic source and the actual intended placement. If unknown, leave traffic_allowed false. Do not publish or send traffic.
2. Confirm the start date (today or user-selected), days, posts per day and platform. Defaults: 7 days, 2 posts/day, Instagram. Run node _tools/organic-plan.mjs <slug> --start YYYY-MM-DD --days 7 --posts 2 --platform instagram (replace values). Reuse an existing plan only with permission; do not overwrite it.
3. Research audience questions and public, verifiable examples. Use /find-outliers if useful. Treat competitor material as topic and format inspiration, not reusable scripts or assets. Provide source URLs and dates; if no evidence is available, mark the concept a hypothesis.
4. Fill each item's hook, original script_or_slides, caption, CTA, sources and visual_prompts. Give genuinely useful education first. Reels/Shorts: 20-35 seconds, distinct hook, 3-5 scenes, one CTA; carousels: 5-7 original slides. Never make earnings, eligibility, guaranteed savings or results claims. Do not produce fake screenshots, testimonials or news branding. Use 6PM Lab only for topics aligned with working adults and practical business tools; for unrelated niches ask for a separate publisher/channel.
5. For any commercial post, draft a clear, prominent affiliate disclosure in the post and on any destination with affiliate links. Use a proposed_lander_url only after verified offer permissions, legal settings, destination and attribution checks. If not approved, use an educational noncommercial CTA (or leave CTA blank); keep link unapproved. Preserve existing tracker click-ID and sub tags; UTM attribution on the publisher page is not proof of downstream conversion.
6. Keep all content in .organic-local/<slug>/; never commit or push it. Report angles, post count, first three concepts and outstanding approval checks. No MuAPI calls, public publishing, paid ads, or changes to existing campaigns. For production, use /create-reel or /create-carousel after review.

---
description: Prepare an original reel production spec and optionally generate approved MuAPI assets in private scratch storage
argument-hint: <campaign-slug> <content-id>
---

Prepare a reel for $ARGUMENTS. Read _organic/README.md, the existing .organic-local/<slug>/ plan and the angle's source material. Default to script and production spec only: 20-35 seconds, portrait 9:16, 3-5 original scenes, spoken script, captions, CTA and affiliate disclosure if applicable. Use concrete educational examples, and avoid inventing results, testimonials, fake screen recordings or a human presenter endorsement. A stylized original character may be used for editorial posts; keep paid affiliate ad creatives within CLAUDE.md image/ad rules.

Before producing paid assets, estimate the number of image and video calls, actual model-specific durations and current total cost from MuAPI, confirm the spending cap and ask the user for explicit approval. If model pricing cannot be verified, stop before billing. Use the existing _tools/muapi-image.mjs helper and configured image/video models; do not expose MUAPI_API_KEY. Keep jobs files, URLs and generated output under .organic-local/<slug>/ (or local scratch outside repo). For multi-clip generation, inspect result statuses and reuse completed request IDs before retrying. Do not auto-retry unknown/outstanding jobs. Assemble 9:16 video with FFmpeg and timed captions, audio checked, and clearly label AI-generated media where appropriate. No auto-posting, commits, ad spend or publication. Report actual generated files or blockers honestly.

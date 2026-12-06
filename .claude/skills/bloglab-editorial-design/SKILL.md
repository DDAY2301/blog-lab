---
name: bloglab-editorial-design
description: "For BlogLab web layout, photo quality, article presentation, accessible responsive design and the public event calendar. Use only in this repository for a requested design or editorial UI task."
---
# BlogLab Editorial Design

## Identity
BlogLab is a cheerful Slovenian digital editorial magazine. Only the wordmark "blog lab" appears as a brand; no extra mascots, fabricated magazine logos or abstract AI images.

## Design rules
- Use a vivid but readable palette: ink #1a2640, pink #e63c74, blue #424cda, warm cream #fffaf6, lilac #eee7ff, lime #e9f8ac.
- Use real subject-matched article photography with verified licence, provenance and an accessible credit; never substitute an unrelated photo merely to fill space.
- Keep the events preview high on the homepage and preserve a working full calendar.
- Make the article grid image-led, polished and responsive without giant blank areas.
- Respect Slovenian editorial language; do not generate or publish facts without source verification.
- Check keyboard navigation, focus visibility, image alt text, mobile widths 360/390/768 and desktop 1440.
- Avoid full-page sticky banners, decorative stock photos, fake articles, duplicated editorial feed blocks and intrusive controls.
- Preserve existing routes and functional publishing paths. Do not edit API keys or secrets.

## Workflow
1. Inspect src/App.jsx, src/components/, src/media-v2.css, src/bloglab-vibrant-2026.css, public/data and current CI before making changes.
2. Describe the component or visual problem and the smallest safe change.
3. Implement scoped edits. Prefer this single final CSS layer rather than creating further competing themes.
4. Run npm ci, npm run build, responsive checks and any existing relevant tests.
5. Present before/after screenshots and a list of altered files.
6. No publication or changes to main without explicit user authorisation.

## Disable unnecessary skills
No third-party skills are bundled with this repo. Do not silently delete or disable personal global Claude skills; inventory them locally and deactivate only independently confirmed irrelevant skills after preserving a reversible backup.

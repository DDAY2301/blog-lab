# BlogLab 2.0 Upgrade Plan

## Objective
Transform BlogLab into a professional, contemporary Slovenian digital media platform with distinctive editorial identity, authentic photography, natural Slovenian journalism, reliable automated news acquisition, cultural events/nightlife coverage, interactive event calendar, and robust editorial system.

## Current State Analysis

### Working Infrastructure
- React 19 + Vite 8 frontend (builds successfully)
- Cloudflare Worker for terminal (auth-v6.29-production)
- GitHub Actions: Publisher Agent, Production Guardian, Article Learning, Self Heal, Deploy Pages
- Editorial terminal with private authentication
- Article data embedded in `src/App.jsx` (~1.3MB, 3400+ lines)
- Event feed at `public/events-feed.json` (K4, Metelkova, Gala Hala events)
- Wikimedia Commons images with proper licensing
- Site settings, rubrics, starter articles

### Critical Issues
1. **App.jsx is a monolith** - 3400+ lines with 100+ articles embedded as JS objects
2. **JSON corruption risk** - Already experienced one build failure from malformed article data
3. **Tourism theme active** - Dark "tourism-site" CSS overrides professional design
4. **No schema validation** - Articles can break the entire build
5. **Categories mismatch** - Using old tourism categories (kolesarstvo, dediscina, sezonsko, gore, gourmet, vodniki) instead of new editorial structure (Aktualno, Kultura, Zabava, Šport, Weekend, Dogodki)
6. **Duplicate images** - Same cyclist image used for 8+ articles
7. **No event calendar UI** - Events exist in JSON but no calendar component
8. **Image provenance incomplete** - Some articles lack hero images, no systematic duplicate detection

## Phase Plan

### Phase 1: Architecture Refactoring (Foundation)
**Goal**: Separate data from components, add validation, prevent corruption

**Steps**:
1. Extract articles to `src/data/articles.json` with JSON Schema validation
2. Extract events to `src/data/events.json` (already in public/events-feed.json)
3. Create Zod schemas for Article and Event
4. Add validation script run before build
5. Update App.jsx to load articles from data file
6. Create ArticleList/ArticleCard components

**Acceptance**:
- `npm run validate` passes
- Build succeeds with articles loaded from external JSON
- No article data in App.jsx

### Phase 2: Visual Reconstruction (Design)
**Goal**: Remove tourism theme, implement professional editorial design

**Steps**:
1. Disable tourism-site CSS (lines 1120-1181 in styles.css)
2. Implement new editorial theme with:
   - Professional typography (Georgia/Inter)
   - Clean hero with real Ljubljana photograph
   - Article cards with real images
   - Category navigation: Aktualno, Kultura, Zabava, Šport, Weekend, Dogodki
   - Professional footer
3. Ensure immediate content visibility (no scroll animations)
4. Mobile-first responsive layout

**Acceptance**:
- Homepage shows real Ljubljana hero photo
- No dark tourism background
- Content visible immediately
- Works at 360, 390, 768, 1440px

### Phase 3: Editorial Structure & Content (Content)
**Goal**: Reorganize articles into new categories, ensure natural Slovenian journalism

**Steps**:
1. Map existing articles to new categories:
   - Kolesarstvo → Šport / Weekend
   - Dediščina → Kultura
   - Sezonsko → Aktualno / Weekend
   - Gore & traili → Šport / Weekend
   - Gourmet → Zabava / Weekend
   - Vodniki → Weekend / Dogodki
2. Audit article quality - remove AI filler patterns
3. Ensure every article has relevant, licensed hero image
4. Add weekend/nightlife emphasis for Fri-Sun

**Acceptance**:
- All articles assigned to new primary categories
- No generic AI introductions/conclusions
- Every article has unique, relevant hero image
- Weekend shows nightlife/events focus

### Phase 4: Event Calendar (Feature)
**Goal**: Fully functional interactive event calendar

**Steps**:
1. Create Calendar component (month/week/day views)
2. Category filters (K4, Metelkova, Gala Hala, Concerts, Exhibitions)
3. Location filters
4. Event detail pages with official links
5. Automatic expiry of past events
4. Duplicate prevention

**Acceptance**:
- Monthly/weekly/daily views work
- Filters functional
- Past events auto-hidden
- K4/Metelkova events display correctly

### Phase 5: Autonomous Editorial System (Automation)
**Goal**: Reliable automated news acquisition and publication

**Steps**:
1. Audit publisher agent (22 recent failures)
2. Fix source discovery v2
3. Implement image deduplication (perceptual hashes)
4. Add article deduplication (content similarity)
5. Improve editorial guard validation
6. Rate-limit API calls

**Acceptance**:
- Zero failed runs in 7 days
- No duplicate articles/images
- Article learning memory updates correctly

### Phase 6: Legal, Security & Release (Compliance)
**Goal**: Production readiness with legal compliance

**Steps**:
1. Verify publisher info, contact, privacy policy
2. Image attribution on all photos
3. Terminal security audit
4. Update version, README, changelog
5. Visual regression tests
6. Production verification

**Acceptance**:
- Legal pages accessible
- All images attributed
- Terminal secure
- Production verified at bloglab.eu

## Risk Mitigation
- Work on main branch only (per instructions)
- Maximum 2 correction attempts per failure
- Preserve all existing valid content
- No force pushes
- Run validation before every commit

## Next Action
Start Phase 1: Extract articles from App.jsx to `src/data/articles.json` with Zod validation.
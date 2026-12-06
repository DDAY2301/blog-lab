# BlogLab PRO Implementation Plan

## Current State Analysis
- ✅ Tailwind CSS v3.4.19 initialized
- ✅ Google Fonts: Inter + Merriweather loaded
- ✅ 5 palettes consolidated in palette.json
- ✅ Photo deduplication complete (111 duplicates removed)
- ✅ Build passes (105KB CSS, 256KB JS)
- ✅ Production deployed to https://bloglab.eu

## Required Enhancements

### 1. UI/UX Advancements (€300-500)
- [ ] Sticky header with smooth scroll behavior
- [ ] Enhanced typographic hierarchy with clamp(), line-height, letter-spacing
- [ ] Sticky CTA bar on article pages
- [ ] WCAG 2.1 AA contrast verification (4.5:1 minimum)

### 2. Color System PRO (€200-300)
- [ ] Add semantic color variables: `--bg-dark`, `--bg-light`, `--surface`, `--text-primary`, `--text-secondary`
- [ ] Add "Midnight" palette (#0a1628) and "Sage Green" (#345F4A)
- [ ] Smooth transitions with `prefers-reduced-motion` support

### 3. Performance Optimization (€200-300)
- [ ] Create WebP converter tool (`tools/convert-webp.mjs`)
- [ ] Add `loading="lazy"` + `fetchpriority` for images
- [ ] Vite build optimization (code splitting, minification)

### 4. Accessibility (€200-300)
- [ ] WCAG 2.1 AA contrast audit
- [ ] ARIA labels and roles
- [ ] Keyboard navigation flow
- [ ] Focus visible enhancements
- [ ] Screen reader support

### 5. Commercial Viability (€200-300)
- [ ] CTA "Prijavi se / Prijavi delo" in every article
- [ ] "Contact Editor" widget (1-2 click contact)
- [ ] GDPR cookie banner

## Implementation Order
1. **tailwind.css** - Enhanced color system + semantic variables
2. **App.jsx** - Sticky header, CTA bar, Contact Editor widget
3. **ArticleCard.jsx** - CTA buttons
4. **tools/convert-webp.mjs** - WebP converter
5. **Accessibility** - ARIA, keyboard nav, focus styles
6. **GDPR Cookie Banner** component
7. **Tests** - Build, Playwright, Lighthouse
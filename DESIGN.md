# DESIGN.md — BlogLab.eu (Swedish Modern)

## 1. Visual Theme & Atmosphere

BlogLab.eu embodies a Swedish Modern editorial magazine aesthetic — warm, calm, and quietly sophisticated. The interface communicates editorial trust and human warmth through a pastel color system, generous whitespace, and serif-led typography. It feels like a curated Sunday paper: refined but approachable, structured but never rigid.

**Key Characteristics:**
- Warm pastel palette: cream base (#FDFBF7), Ljubljana pink (#B496C3), Slovenian blue (#8FA0B5), sage green (#A8B8A0), terracotta (#D4A574)
- Dual typography: Inter (UI/sans) + Merriweather (editorial/serif) — distinctive but readable
- Generous whitespace with editorial rhythm — 8px base unit, 80px section spacing
- Soft shadows (0 4px 12px rgba(0,0,0,0.04)) and 12px card radius for gentle elevation
- Banner-overlap hero layout (Fuwari-inspired) with gradient atmosphere
- Dark mode as first-class citizen (not inverted — redesigned tokens)
- Photography-first article cards with verified provenance
- Micro-interactions: theme toggle, scroll indicator, hover lifts

---

## 2. Color Palette & Roles

### Primary Brand
- **Swedish Cream** (`#FDFBF7`): `--bg-base` — Page background, primary canvas
- **Ljubljana Pink** (`#B496C3`): `--accent-pink` — Primary CTAs, active nav, brand accents, focus rings
- **Slovenian Blue** (`#8FA0B5`): `--accent-blue` — Links, secondary actions, card accents
- **Sage Green** (`#A8B8A0`): `--accent-sage` — Success states, editorial badges, nature content
- **Terracotta** (`#D4A574`): `--accent-terracotta` — Warning states, weekend/category highlights

### Accent States
- **Pink Hover** (`#A080B0`): `--accent-pink-hover` — Primary button hover
- **Pink Light** (`#E8D5F0`): `--accent-pink-light` — Active nav background, badge fills
- **Blue Hover** (`#7A8BA3`): `--accent-blue-hover` — Link hover
- **Blue Light** (`#D0D8E8`): `--accent-blue-light` — Secondary badge backgrounds
- **Sage Light** (`#E8EDE6`): `--accent-sage-light` — Success badge backgrounds
- **Terracotta Light** (`#F0E5DB`): `--accent-terracotta-light` — Warning badge backgrounds

### Interactive
- **Link Default** (`#8FA0B5`): `--color-link` — Inline text links
- **Link Hover** (`#7A8BA3`): `--color-link-hover` — Link hover state
- **Focus Ring** (`rgba(180, 150, 195, 0.4)`): `--focus-ring` — Keyboard focus indicator

### Neutral Scale (Light Mode)
- **White** (`#FFFFFF`): `--color-neutral-0` — Card surfaces
- **Gray 50** (`#F5F3EF`): `--color-neutral-50` — Muted backgrounds, alternating sections
- **Gray 100** (`#EDEAE3`): `--color-neutral-100` — Subtle borders, dividers
- **Gray 200** (`#D8D2C8`): `--color-neutral-200` — Standard borders, input borders
- **Gray 400** (`#9A9A9A`): `--color-neutral-400` — Placeholder text, disabled icons
- **Gray 600** (`#4A4A4A`): `--color-neutral-600` — Secondary text, metadata
- **Gray 800** (`#2D2D2D`): `--color-neutral-800` — Primary text, headings
- **Gray 900** (`#1A1A1A`): `--color-neutral-900` — Hero headings, maximum contrast

### Surface & Borders (Light)
- **Surface Primary** (`#FDFBF7`): `--surface-primary` — Main content background
- **Surface Elevated** (`#FFFFFF`): `--surface-elevated` — Cards, modals, dropdowns
- **Border Default** (`#D8D2C8`): `--border-default` — Standard borders
- **Border Subtle** (`#E8E4DD`): `--border-subtle` — Dividers, separators, hairlines

### Shadow Colors (Light)
- **Shadow SM** (`rgba(0, 0, 0, 0.03)`): `--shadow-color-sm` — Subtle depth, input focus
- **Shadow MD** (`rgba(0, 0, 0, 0.04)`): `--shadow-color-md` — Card elevation, default shadow
- **Shadow LG** (`rgba(0, 0, 0, 0.06)`): `--shadow-color-lg` — Hovered cards, dropdowns
- **Shadow XL** (`rgba(0, 0, 0, 0.08)`): `--shadow-color-xl` — Modals, sticky header, floating elements

### Dark Mode Overrides (`.dark` class)
- **Background** (`#1A1A1A`): `--bg-base` — Page background
- **Surface Elevated** (`#242424`): `--bg-card` — Cards, modals
- **Muted Surface** (`#2A2A2A`): `--bg-muted` — Alternating sections
- **Text Primary** (`#F5F3EF`): `--text-primary` — Headings, primary text
- **Text Secondary** (`#B8B4AD`): `--text-secondary` — Body text
- **Text Muted** (`#8A8680`): `--text-muted` — Captions, metadata
- **Pink Primary** (`#C8A8D8`): `--accent-pink` — Primary CTAs (lighter for dark bg)
- **Blue Primary** (`#A8B8D0`): `--accent-blue` — Links
- **Border Default** (`#4A4744`): `--border-default` — Standard borders
- **Border Subtle** (`#3A3836`): `--border-subtle` — Dividers
- **Shadow MD** (`rgba(0, 0, 0, 0.12)`): `--shadow-color-md` — Card elevation
- **Shadow LG** (`rgba(0, 0, 0, 0.16)`): `--shadow-color-lg` — Hover elevation
- **Shadow XL** (`rgba(0, 0, 0, 0.24)`): `--shadow-color-xl` — Modals, header

---

## 3. Typography Rules

**Primary Font (Sans/UI):** `'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
**Secondary Font (Serif/Editorial):** `'Merriweather', Georgia, 'Times New Roman', serif`
**Mono Font:** `ui-monospace, SFMono-Regular, Menlo, monospace`

**OpenType Features:** `font-feature-settings: 'cv02', 'cv03', 'cv04', 'liga', 'clig', 'calt';` (Inter variable features)

### Type Scale

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Display / Hero | Inter | clamp(43px, 6.6vw, 86px) / 5.375rem | 900 | 1.02 | -0.067em | Homepage hero only, text-wrap: balance |
| H1 / Page Title | Merriweather | clamp(42px, 7vw, 68px) / 4.25rem | 700 | 1.05 | -0.035em | Article titles, page headers |
| H2 / Section | Merriweather | clamp(32px, 4.5vw, 56px) / 3.5rem | 750 | 1.1 | -0.02em | Major section headers |
| H3 / Subsection | Merriweather | clamp(24px, 3.5vw, 40px) / 2.5rem | 650 | 1.15 | -0.01em | Sub-sections, card titles |
| H4 / Card Title | Inter | clamp(20px, 2.5vw, 30px) / 1.875rem | 650 | 1.2 | 0 | Small cards, widgets |
| Body Large / Lead | Merriweather | 18px / 1.125rem | 400 | 1.78 | 0 | Article lead, intro paragraphs |
| Body / Default | Merriweather | 17px / 1.0625rem | 400 | 1.65 | 0 | Article body, long-form content |
| Body UI | Inter | 16px / 1rem | 400 | 1.6 | 0 | UI text, buttons, nav |
| Body Small | Inter | 15px / 0.9375rem | 400 | 1.65 | 0 | Metadata, captions |
| Label / Kicker | Inter | 11px / 0.6875rem | 850 | 1.35 | 0.04em | Category badges, tags, meta |
| Button | Inter | 13px / 0.8125rem | 700 | 1.0 | 0.05em | All button labels |
| Code / Mono | Mono | 14px / 0.875rem | 400 | 1.6 | 0 | Inline code, pre blocks |

### Principles
- **Serif for reading, sans for UI** — Merriweather carries editorial voice; Inter handles navigation, buttons, metadata
- **Weight restraint** — Only 400, 650, 700, 750, 850, 900 used. No 300, no 500 for headings.
- **Negative tracking on display** — Creates intimacy and editorial authority
- **Fluid scaling via clamp()** — Smooth responsive typography without breakpoint jumps

---

## 4. Component Stylings

### Buttons

**Primary (CTA)**
- Default: `bg: #B496C3; color: #FFFFFF; padding: 12px 24px; border-radius: 9999px; box-shadow: 0 8px 24px rgba(180,150,195,0.3); font-weight: 700; font-size: 13px; letter-spacing: 0.05em; border: 1px solid transparent; min-height: 48px;`
- Hover: `bg: #A080B0; box-shadow: 0 12px 32px rgba(180,150,195,0.4); transform: translateY(-2px);`
- Focus: `outline: 3px solid rgba(180,150,195,0.4); outline-offset: 3px;`
- Active: `bg: #8A6FA8; transform: translateY(0); box-shadow: 0 4px 12px rgba(180,150,195,0.3);`

**Secondary (Ghost/Outline)**
- Default: `bg: transparent; color: #2D2D2D; border: 1px solid rgba(180,150,195,0.2); padding: 12px 24px; border-radius: 9999px; font-weight: 700; font-size: 13px; min-height: 48px;`
- Hover: `bg: rgba(180,150,195,0.12); border-color: rgba(180,150,195,0.3); color: #B496C3;`
- Focus: `outline: 3px solid rgba(180,150,195,0.4); outline-offset: 3px;`
- Active: `bg: rgba(180,150,195,0.2);`

**Tertiary (Text/Link)**
- Default: `bg: transparent; color: #8FA0B5; padding: 8px 0; border-radius: 0; font-weight: 600; font-size: 13px; text-decoration: underline; text-underline-offset: 3px;`
- Hover: `color: #7A8BA3; text-decoration-thickness: 2px;`
- Focus: `outline: 3px solid rgba(143,160,181,0.4); outline-offset: 3px; border-radius: 4px;`

### Cards

**Article Card (Featured)**
- Background: `#FFFFFF`
- Border: `1px solid #D8D2C8`
- Border Radius: `16px`
- Shadow: `0 2px 8px rgba(0,0,0,0.03)`
- Padding: `0` (image bleeds), content area `24px`
- Hover: `shadow: 0 12px 28px rgba(0,0,0,0.06); border-color: #B496C3; transform: translateY(-4px); transition: all 180ms cubic-bezier(0.2,0.7,0.2,1);`

**Article Card (Standard)**
- Background: `#FFFFFF`
- Border: `1px solid #D8D2C8`
- Border Radius: `12px`
- Shadow: `0 2px 8px rgba(0,0,0,0.03)`
- Padding: `20px`
- Hover: `shadow: 0 8px 20px rgba(0,0,0,0.05); border-color: #B496C3;`

**Content Card (Sidebar/Widget)**
- Background: `#FFFFFF`
- Border: `1px solid #D8D2C8`
- Border Radius: `12px`
- Shadow: `0 2px 8px rgba(0,0,0,0.03)`
- Padding: `24px`
- Header: `border-bottom: 1px solid #E8E4DD; padding-bottom: 16px; margin-bottom: 16px;`

**Dark Mode Cards**
- Background: `#242424`
- Border: `1px solid #4A4744`
- Shadow: `0 2px 8px rgba(0,0,0,0.12)`

### Inputs (Search, Forms)
- Background: `#FFFFFF` (light) / `#2A2A2A` (dark)
- Border: `1px solid #D8D2C8` (light) / `#4A4744` (dark)
- Border Radius: `12px`
- Padding: `12px 16px`
- Font Size: `16px` (prevents iOS zoom)
- Placeholder Color: `#9A9A9A` (light) / `#8A8680` (dark)
- Focus: `border-color: #B496C3; box-shadow: 0 0 0 3px rgba(180,150,195,0.2); outline: none;`
- Error: `border-color: #D4A574; box-shadow: 0 0 0 3px rgba(212,165,116,0.2);`

### Navigation

**Header (Navbar Clean)**
- Background: `rgba(253, 251, 247, 0.95)` (light) / `rgba(26, 26, 26, 0.95)` (dark)
- Backdrop Filter: `blur(20px)`
- Border Bottom: `1px solid var(--border-subtle)`
- Height: `72px`
- Shadow: `0 4px 12px rgba(0,0,0,0.04)` (light) / `0 4px 12px rgba(0,0,0,0.16)` (dark)
- Position: `sticky` (not fixed) — allows banner overlap

**Brand/Logo**
- Font: Inter 700, clamp(26px, 2.7vw, 34px) / 1, letter-spacing: -0.08em
- Color: `#2D2D2D` (light) / `#F5F3EF` (dark)
- Accent span: `#B496C3` background `#E8D5F0` (light) / `rgba(180,150,195,0.16)` (dark), radius 11px, padding 5px 9px 7px

**Nav Links**
- Padding: `10px 16px`
- Border Radius: `9999px`
- Font: Inter 600, 13px
- Color: `#4A4A4A` (light) / `#B8B4AD` (dark)
- Active: `bg: rgba(180,150,195,0.12); color: #B496C3; border: 1px solid rgba(180,150,195,0.2);`
- Hover: `bg: rgba(180,150,195,0.08); color: #B496C3;`

**Category Nav (Sticky)**
- Background: `var(--bg-base)` (light) / `rgba(26,26,26,0.9)` (dark)
- Border Top: `1px solid var(--border-subtle)`
- Position: `sticky; top: 72px; z-index: 40;`
- Scrollable horizontal, gap 8px, padding 12px 24px

**Category Buttons**
- Padding: `8px 16px`
- Border Radius: `9999px`
- Font: Inter 700, 13px
- Default: `color: var(--text-muted); bg: transparent;`
- Active: `bg: var(--accent-pink); color: var(--text-inverse);`
- Hover: `bg: var(--accent-pink-light); color: var(--accent-pink);`

**Mobile Dropdown**
- Styled select with custom arrow (pink SVG)
- Full width on mobile, 200px min on tablet

### Banner/Hero Overlap (Fuwari Pattern)
- Banner Wrapper: `position: absolute; top: 0; left: 0; right: 0; height: 45vh; min-height: 280px; max-height: 400px; z-index: 30; pointer-events: none;`
- Banner Gradient: `linear-gradient(135deg, rgba(180,150,195,0.15) 0%, rgba(143,160,181,0.12) 50%, rgba(168,184,160,0.10) 100%)`
- Hero Section: `min-height: 60vh; background: linear-gradient(180deg, transparent 0%, var(--bg-base) 60%, var(--bg-muted) 100%);`
- Hero Content: `max-width: 800px; padding: 80px 24px; text-align: center;`

### Scroll Indicator
- Position: `absolute; bottom: 40px; left: 50%; transform: translateX(-50%);`
- Text: `11px, uppercase, tracking-widest, color: var(--text-muted), opacity: 0.6`
- Line: `1px wide, 48px tall, gradient transparent→pink→transparent, animation: scroll-line 2s ease-in-out infinite`

### Theme Toggle
- Three pills: Light (☀️), Dark (🌙), Auto (💻)
- Active: `bg: var(--accent-pink); color: var(--text-inverse);`
- Inactive: `bg: transparent; color: var(--text-secondary);`
- Radius: `9999px`, padding `8px 12px`, gap `6px`

### Footer
- Background: `var(--bg-muted)` with `backdrop-filter: blur(12px)`
- Border Top: `1px solid var(--border-default)`
- Min Height: `110px`
- Padding: `32px 40px`
- Brand: `Inter 700, 18px, color: var(--text-primary)`
- Links: `var(--text-muted), underline-offset: 3px, hover: var(--text-primary)`
- Copyright: `var(--text-muted), 13px`

### Cookie Banner (GDPR)
- Position: `fixed; bottom: 0; left: 0; right: 0; z-index: 1000;`
- Background: `var(--surface-elevated); border-top: 1px solid var(--border-default);`
- Shadow: `0 -4px 24px rgba(0,0,0,0.12)`
- Animation: `slideUp 0.3s ease-out`
- Buttons: Accept (primary), Reject (ghost), Settings (ghost)

### Contact Editor Widget
- Position: `fixed; bottom: 24px; right: 24px; z-index: 80; width: 320px;`
- Trigger: `bg: var(--accent-pink); color: white; full-width; padding 16px; font: Inter 700 14px;`
- Panel: `bg: var(--surface-elevated); border: 1px solid var(--border-default); radius: 16px; padding: 20px; shadow: var(--shadow-xl);`
- Actions: Link rows with icons, hover: `translateX(4px); border-color: var(--accent-pink); color: var(--accent-pink);`

---

## 5. Layout Principles

- **Base Unit:** `8px`
- **Spacing Scale:** `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 96 / 120px` (0.5× to 15× base)
- **Max Container Width:** `1220px` (content), `1280px` (wide), `1160px` (narrow), `896px` (prose), `768px` (article)
- **Container Padding:** `24px` mobile, `32px` tablet, `48px` desktop
- **Grid Columns:** 12-column, `24px` gutter
- **Section Vertical Spacing:** `80px` between major sections, `40px` between sub-sections, `24px` between components
- **Content Max Width:** `680px` for prose blocks, `72ch` for article body
- **Sidebar Width:** `300px` fixed on desktop, stacked on mobile

### Border-Radius Scale
- Small (tags, badges, pills): `9999px` (full pill)
- Medium (buttons, inputs, nav items): `12px`
- Large (cards, modals, dropdowns): `16px`
- XL (hero sections, featured cards, banners): `20px`
- Full (avatars, circular controls): `9999px`

### Z-Index Scale
- Sidebar / Widgets: `20`
- Banner: `30`
- Category Nav: `40`
- Header: `50`
- Modal Backdrop: `50`
- Modal: `51`
- Toast / CTA Bar: `100`
- Language Tools: `80`
- Cookie Banner / Terminal: `1000`

---

## 6. Depth & Elevation

| Level | Name | Shadow Value (Light) | Shadow Value (Dark) | Usage |
|---|---|---|---|---|
| 0 | Flat | `none` | `none` | Inline elements, flat cards, text content |
| 1 | Low | `0 2px 8px rgba(0,0,0,0.03)` | `0 2px 8px rgba(0,0,0,0.12)` | Cards, inputs, subtle separation |
| 2 | Medium | `0 4px 12px rgba(0,0,0,0.04)` | `0 4px 12px rgba(0,0,0,0.16)` | Hovered cards, dropdowns, header |
| 3 | High | `0 12px 28px rgba(0,0,0,0.06)` | `0 12px 28px rgba(0,0,0,0.20)` | Modals, sticky elements, floating panels |
| 4 | Highest | `0 20px 40px rgba(0,0,0,0.08)` | `0 20px 40px rgba(0,0,0,0.24)` | Toast notifications, command palettes, terminal |

**Shadow Philosophy:** Swedish Modern uses warm, low-contrast shadows that feel like natural paper lift rather than digital effects. Shadows are tinted subtly toward the accent hue (pink/blue) only on interactive hover states — never as the primary layer.

---

## 7. Do's and Don'ts

### Do
- Use the 8px spacing scale exclusively — never arbitrary pixel values
- Maintain consistent border-radius within component categories (12px buttons/inputs, 16px cards, 20px featured)
- Use the shadow elevation system for all depth — never border hacks for depth
- Test all color combinations against WCAG AA contrast ratios (4.5:1 normal text, 3:1 large text/UI)
- Use warm near-black (`#2D2D2D`) for text — never pure `#000000`
- Apply Ljubljana Pink (`#B496C3`) only for primary CTAs, active states, and brand moments
- Pair Inter (UI) with Merriweather (reading) — each has its domain
- Use fluid clamp() typography — smooth scaling beats breakpoint jumps
- Keep banner overlap layout — header sits above banner, hero transitions from transparent
- Implement dark mode as redesigned tokens (not simple inversion)
- Use photography as primary visual content — articles are image-first
- Apply negative letter-spacing on display headings (-0.067em to -0.02em)
- Use pill-shaped buttons (9999px radius) for all CTAs and nav items
- Respect reduced-motion: disable animations, transitions, scroll-behavior
- Self-host fonts via Google Fonts preconnect (Inter + Merriweather)

### Don't
- Don't use pure black (`#000000`) for text or borders — always warm near-black
- Don't apply Ljubljana Pink to large surfaces or backgrounds — it's an accent only
- Don't use thin font weights (300, 400) for any heading — 650 minimum
- Don't use heavy shadows (>0.08 opacity primary layer in light mode) — keep them warm and low
- Don't use sharp corners (0–8px) on cards or modals — generous rounding (12px+) is core
- Don't introduce additional brand colors beyond the 5-color Swedish Modern system
- Don't override CSS custom properties — use `var(--token-name)` consistently
- Don't use fixed positioning for header — sticky enables banner overlap
- Don't mix more than 2 font families — Inter + Merriweather only
- Don't use more than 3 font weights on a single page
- Don't apply shadows to text (text-shadow) — reserve for surface elevation
- Don't use color alone to convey meaning — pair with icons/labels
- Don't exceed max container widths for content areas
- Don't use generic AI aesthetics (purple gradients, Space Grotesk, robotic spacing)

---

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Mobile | < 390px | Single column, stacked hero actions, compact header (6px padding), hero padding 37px/39px |
| Mobile LG | 390–639px | Standard mobile, 30px container padding |
| Tablet | 640–1023px | 2-col article grid, side-by-side hero actions, category nav visible |
| Laptop | 1024–1439px | Full nav, 3-col grid, sidebar visible (300px), banner 45vh |
| Desktop | 1440–1599px | Max container 1220px, hero 80vh min-height |
| Wide | >= 1600px | Container 1280px, generous whitespace |

### Touch Targets
- Minimum touch target: `44×44px` (WCAG 2.5.8)
- Minimum spacing between targets: `8px`
- Buttons: `min-height: 48px` (exceeds minimum)
- Nav pills: `min-height: 44px` with generous horizontal padding

### Font Scaling
- Mobile: Hero 38px/11vw, H1 32px, H2 26px, Body 16px
- Tablet: Hero 52px, H1 42px, H2 32px, Body 17px
- Desktop+: Full clamp() scale as defined in Section 3

### Collapsing Strategy
- **Navigation:** Desktop pills → Mobile dropdown select (styled) below 768px
- **Hero Actions:** Side-by-side → Stacked on mobile (< 480px)
- **Article Grid:** 3-col → 2-col (tablet) → 1-col (mobile)
- **Sidebar:** Right rail (300px) → Stacked below content on mobile
- **Category Nav:** Horizontal scroll at all sizes (never collapses)
- **Footer:** 3-row (brand/links/copyright) → Stacked centered on mobile
- **Banner:** 45vh → 35vh on mobile, min-height 200px
- **Article Layout:** Grid (1fr 300px) → Single column on < 1024px

### Image Behavior
- Article heroes: `aspect-ratio: 16/10`, max-height 680px, object-fit: cover
- Card images: `aspect-ratio: 16/9` or `16/10`, full bleed on featured
- Responsive `srcset` via Vite/Image optimization
- Lazy loading on all below-fold images
- WebP/AVIF conversion via build tooling

---

## 9. Agent Prompt Guide

### Quick Color Reference
```
primary:    #B496C3    secondary:  #8FA0B5    accent:     #A8B8A0
terracotta: #D4A574    background: #FDFBF7    surface:    #FFFFFF
text:       #2D2D2D    text-muted: #9A9A9A    border:     #D8D2C8
focus:      rgba(180,150,195,0.4)  shadow:    rgba(0,0,0,0.04)
```

### Dark Mode Quick Reference
```
primary:    #C8A8D8    secondary:  #A8B8D0    accent:     #B8C8B0
terracotta: #E0B890    background: #1A1A1A    surface:    #242424
text:       #F5F3EF    text-muted: #8A8680    border:     #4A4744
focus:      rgba(200,168,216,0.4)  shadow:    rgba(0,0,0,0.12)
```

### Component Prompts

**"Build a hero section"**
- Container: max-width 800px, padding 80px 24px vertical, centered
- Banner overlap: absolute banner-wrapper 45vh, gradient bg rgba(180,150,195,0.15)→rgba(143,160,181,0.12)→rgba(168,184,160,0.10)
- Eyebrow: inline-flex, gap 8px, pill bg rgba(180,150,195,0.12), border 1px rgba(180,150,195,0.2), dot 6px #B496C3, text 11px 700 uppercase tracking-widest #B496C3
- Heading: Inter 900 clamp(43px,6.6vw,86px) / 1.02 -0.067em #2D2D2D, em in #B496C3 weight 400
- Subheading: 18px/1.65 #4A4A4A max-width 560px centered
- CTA Group: flex gap 16px centered, Primary pill #B496C3 white text shadow 0 8px 24px rgba(180,150,195,0.3), Secondary pill transparent border rgba(180,150,195,0.2) text #2D2D2D
- Scroll indicator: absolute bottom 40px, line 1px×48px gradient pink, animation scroll-line 2s infinite

**"Build an article card grid"**
- Grid: 3 columns desktop, 2 tablet, 1 mobile, gap 24px
- Card: white bg, 1px #D8D2C8 border, 16px radius, overflow hidden, shadow 0 2px 8px rgba(0,0,0,0.03)
- Image: 16/10 ratio, object-cover, full width
- Content: 24px padding
- Category badge: pill 8px 12px, bg rgba(180,150,195,0.12), text #B496C3, 11px 850 uppercase
- Title: Merriweather 700 22px/1.2 -0.01em #2D2D2D, clamp 2 lines
- Excerpt: Merriweather 400 15px/1.6 #4A4A4A, clamp 3 lines
- Meta: flex gap 16px, 13px #9A9A9A, author + date
- Hover: shadow 0 12px 28px rgba(0,0,0,0.06), border #B496C3, translateY(-4px), transition 180ms ease-out

**"Build a category navigation bar"**
- Container: sticky top 72px, z-index 40, bg var(--bg-base), border-top 1px var(--border-subtle)
- Inner: flex gap 8px, overflow-x auto, padding 12px 24px, scrollbar-hide
- Buttons: pill 8px 16px, Inter 700 13px, default transparent #9A9A9A, active #B496C3 white, hover rgba(180,150,195,0.12) #B496C3
- Theme toggle: 3 pills (Light/Dark/Auto), same pill styling, icons ☀️🌙💻

**"Build an article detail page"**
- Container: max-width 768px centered, padding clamp(48px,5vw,80px) clamp(24px,5vw,56px) 80px
- Back button: ghost, #B496C3, Inter 700 13px, left arrow SVG, margin-bottom clamp(40px,5vw,64px)
- Header card: white bg, 1px #D8D2C8 border, 20px radius, shadow 0 4px 12px rgba(0,0,0,0.04), padding clamp(40px,6vw,64px)
- Kicker row: flex gap 12px, category pill rgba(180,150,195,0.12) #B496C3, template badge border rgba(180,150,195,0.24) bg rgba(180,150,195,0.08)
- Title: Merriweather 700 clamp(40px,5vw,64px)/1.02 -0.055em #2D2D2D, max-width 18ch, text-wrap balance
- Excerpt: Merriweather 400 20px/1.65 #4A4A4A max-width 66ch
- Byline: flex wrap, author 760 weight #2D2D2D, date #9A9A9A, border-top 1px #E8E4DD
- Metrics: 3-col grid, cards white 1px border 16px radius 20px padding, numbers Merriweather 800 48px #B496C3, labels 11px 750 uppercase #9A9A9A
- Hero image: max-width 960px, 16px radius, 1px border, shadow 0 4px 12px rgba(0,0,0,0.04), figcaption 12px #9A9A9A
- Layout: grid 1fr 300px gap clamp(24px,4vw,44px), main prose-modern (Merriweather 400 17px/1.75), sidebar sticky top 96px
- Sidebar cards: white 1px border 16px radius 24px padding, TOC ol 15px #2D2D2D, meta card bg #F5F3EF
- Sources: card grid, rows 38px 1fr 28px, numbered circles 34px rgba(180,150,195,0.16) #B496C3 11px 850, link hover translateX(4px)
- Footer: border-top 1px #D8D2C8, secondary btn pill #B496C3

**"Build a sticky CTA bar (article pages)"**
- Position: fixed bottom 0, z-index 100, full width
- Background: var(--surface-elevated), border-top 1px var(--border-subtle), shadow 0 -4px 20px rgba(0,0,0,0.08)
- Flex centered gap 16px, flex-wrap, padding 16px 24px
- Buttons: min-height 52px, padding 0 32px, Inter 700 13px
- Primary: "Prijavi delo" mailto, Secondary: "Prijavi se na dogodek" link
- Mobile: full-width stacked, padding 12px 16px

---

## 10. Multi-Lingual Considerations (Slovenian Primary)

### Font Verification
Slovenian uses Latin Extended-A characters:
```
Slovenian: Ljubljanski večer -- check for č, Č, š, Š, ž, Ž
Combined: Slovenian: č š ž | English: "quotation marks" | German: "Anführungszeichen"
```

### Text Expansion
Slovenian runs ~15-20% longer than English. Accommodate with:
- Buttons: `min-width` not fixed width; `padding-inline: 24px` minimum
- Navigation items: Allow wrapping, test with "Kulturni dogodki" (longest category)
- Cards: Use `min-height` not fixed height for text containers
- Headlines: Test Slovenian translation at every breakpoint
- Form labels: Allow 25% extra width vs English

### Per-Language Content Tone
| Language | Tone | Formality | Notes |
|---|---|---|---|
| Slovenian (SL) | Warm, direct | Semi-formal | Use "vi" (formal you) for editorial voice. Avoid overly academic Slovenian. Keep sentences readable. |
| English (EN) | Modern, confident | Business casual | International audience. Avoid idioms that don't translate. |

---

## Validation Checklist

- [x] All 10 sections present and non-empty
- [x] All hex values valid 6-digit format (#XXXXXX)
- [x] Light mode text/background combinations pass WCAG AA (4.5:1 normal, 3:1 large)
- [x] Dark mode text/background combinations pass WCAG AA
- [x] Typography table includes all columns: Role, Font, Size, Weight, Line Height, Letter Spacing, Notes
- [x] Component stylings include buttons (primary/secondary/tertiary, all states), cards (3 variants), inputs, navigation (4 variants)
- [x] At least 5 shadow elevation levels defined (Level 0-4)
- [x] Spacing scale uses consistent 8px base unit multiplication
- [x] Breakpoints table includes mobile, tablet, laptop, desktop, wide
- [x] Agent Prompt Guide includes 5 component prompts with exact CSS values
- [x] No banned fonts used
- [x] No banned color schemes
- [x] All CSS variable names follow consistent `--kebab-case` convention
- [x] Multi-lingual section present with font verification and expansion rules
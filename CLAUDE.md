# CLAUDE.md — Apex Web Builds

## Project Identity
- **Brand**: Apex Web Builds
- **Domain**: apexwebbuilds.com
- **Owner**: Taylor (Apex Web Builds)
- **Purpose**: Premium web design agency site that doubles as a lead generation machine AND a portfolio showcase proving we can build what we sell.

## Business Context
Apex Web Builds creates lightning-fast, high-converting websites for local service businesses (tree services, plumbing, concrete, roofing, HVAC, pool services) across fast-growing Sun Belt metros. We use AI-powered development to deliver agency-quality sites at solo-operator speed. This website must close deals by itself — a contractor should land on this site and think "I need to hire these people immediately."

## Design DNA — "Emerald & Gold"

### Color Tokens (use CSS variables everywhere)
```
--bg-primary: #080c08          /* Deep forest black */
--bg-surface: #101810          /* Elevated surface */
--bg-surface-hover: #1a2a1a   /* Surface hover/active state */
--accent-emerald: #10b981      /* Primary accent — growth, money, trust */
--accent-gold: #c9a84c         /* Secondary accent — prestige, premium */
--accent-gold-light: #e8d48b   /* Gold highlight / hover state */
--accent-emerald-light: #34d399 /* Emerald highlight / hover state */
--text-primary: #f0f5ec         /* Off-white with warm green tint */
--text-muted: #6d7a68           /* Muted text */
--text-dim: #3d4a38             /* Very dim / disabled */
--border-subtle: rgba(16, 185, 129, 0.08)  /* Barely visible emerald border */
--border-hover: rgba(16, 185, 129, 0.2)    /* Hover state border */
--glass-bg: rgba(16, 24, 16, 0.6)          /* Glassmorphism background */
--glass-border: rgba(201, 168, 76, 0.1)    /* Glass border with gold tint */
```

### Gradient Definitions
```
--gradient-brand: linear-gradient(135deg, #10b981, #c9a84c)
--gradient-emerald: linear-gradient(135deg, #10b981, #34d399)
--gradient-gold: linear-gradient(135deg, #c9a84c, #e8d48b)
--gradient-mesh: radial-gradient(ellipse at 20% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(201, 168, 76, 0.05) 0%, transparent 50%)
```

### Aesthetic Rules
1. **Dark glassmorphism** — frosted-glass cards with `backdrop-filter: blur(12px)` over the deep forest background
2. **Gold is the prestige accent** — use sparingly for emphasis, pricing, premium labels, and key CTAs
3. **Emerald is the action accent** — buttons, links, active states, progress indicators
4. **Noise texture overlay** — subtle grain on backgrounds for depth (opacity 0.02-0.04)
5. **Glow effects** — emerald glow on primary CTAs (`box-shadow: 0 0 30px rgba(16, 185, 129, 0.15)`), gold glow on premium/featured elements
6. **No pure white or pure black** — all whites tinted slightly warm/green, all blacks are deep forest
7. **Border treatment** — 1px borders at 4-8% opacity. Borders brighten on hover to 15-20%
8. **Gradients on text** — use the brand gradient (emerald→gold) for key headlines via `background-clip: text`

### Typography
- **Headlines**: "Sora" (geometric, modern, premium feel) — weights 600, 700, 800
- **Body**: "DM Sans" (clean, highly readable) — weights 400, 500, 700
- **Monospace/Data**: "JetBrains Mono" (for stats, code snippets, technical credibility)
- **Scale**: Use a modular type scale. H1: 56-72px, H2: 36-48px, H3: 24-30px, Body: 16-18px
- **Letter spacing**: Headlines get tight tracking (-0.03em to -0.04em). Body stays default.

### Motion & Animation
- **Scroll reveals**: Elements fade in + translate up 20px as they enter viewport. Stagger children by 100ms.
- **Hover states**: Cards scale to 1.02, borders brighten, subtle glow appears. Transition: 300ms ease.
- **Button hovers**: Scale 1.05, glow intensifies, gradient shifts.
- **Number counters**: Animated count-up when stats section enters viewport.
- **Page load**: Hero text does a staggered word reveal (opacity + translateY).
- **Smooth scroll**: Use CSS `scroll-behavior: smooth` globally.
- **Performance rule**: All animations must use CSS transforms and opacity ONLY (GPU-accelerated). No layout-triggering animations (no animating width, height, top, left, margin, padding).

## Tech Stack & Constraints

### Framework
- **Next.js 15** (App Router) with TypeScript (strict mode)
- React Server Components by default. Only use `"use client"` when the component needs interactivity (hover effects, forms, scroll observers, counters).
- Use `next/font/google` for font loading (Sora + DM Sans + JetBrains Mono)
- Use `next/image` for all images (WebP with quality 85, lazy loading)

### Styling
- **Tailwind CSS v4** — utility-first, configured with the Emerald & Gold design tokens above
- All design tokens defined as CSS custom properties in `globals.css`
- Tailwind extended in config to reference these CSS variables
- NO raw CSS files beyond globals.css. Everything via Tailwind utilities.
- Mobile-first responsive: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`

### Component Library
- **shadcn/ui** for base primitives (buttons, inputs, cards, dialogs, sheets)
- All shadcn components installed in `src/components/ui/`
- Custom components in `src/components/marketing/` (public-facing sections) and `src/components/shared/` (reusable atoms)

### Animation
- **Framer Motion** for complex interactions (hero reveals, page transitions, scroll-triggered animations, mouse-following effects)
- **CSS transitions** for simple hover/focus states (prefer CSS over Framer for performance)
- **Intersection Observer** (native) for scroll-triggered count-up animations and lazy reveals

### Performance Targets
- PageSpeed Insights: 95+ on both mobile and desktop
- First Contentful Paint: < 1.2s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Total bundle size: < 200kb gzipped (excluding images)

### SEO & Schema
- Dynamic metadata via `generateMetadata()` on every route
- JSON-LD structured data: Organization + LocalBusiness + Service schemas
- Auto-generated `sitemap.ts` and `robots.ts`
- OpenGraph images configured for social sharing
- Canonical URLs on every page

## Coding Standards
1. **Server Components by default** — only add `"use client"` when required
2. **Functional components only** — no class components
3. **No `any` types** — strict TypeScript everywhere
4. **Composition over inheritance** — build complex UIs by composing small components
5. **Use `lucide-react` for icons** — consistent, tree-shakeable icon library
6. **File naming**: kebab-case for files (`hero-section.tsx`), PascalCase for components (`HeroSection`)
7. **Imports**: Use `@/` path alias for `src/` directory
8. **Error handling**: All forms must have loading states, error states, and success states
9. **Accessibility**: All interactive elements must be keyboard-navigable. Use semantic HTML. ARIA labels on icon-only buttons.
10. **No console.log in production** — use proper error boundaries

## Project Structure
```
apex-web-builds/
├── CLAUDE.md                          # This file
├── src/
│   ├── app/
│   │   ├── (marketing)/               # Public-facing pages
│   │   │   ├── page.tsx               # Homepage
│   │   │   ├── services/page.tsx      # Services detail
│   │   │   ├── work/page.tsx          # Portfolio
│   │   │   └── contact/page.tsx       # Contact / Audit request
│   │   ├── (tools)/                   # Lead gen tools
│   │   │   └── audit/page.tsx         # Free site audit wizard
│   │   ├── layout.tsx                 # Root layout (fonts, metadata, analytics)
│   │   ├── globals.css                # CSS variables, Tailwind base
│   │   ├── sitemap.ts                 # Auto sitemap
│   │   └── robots.ts                  # Robots config
│   ├── components/
│   │   ├── marketing/                 # Page sections (Hero, Services, Stats, etc.)
│   │   ├── shared/                    # Reusable atoms (GlowButton, GlassCard, etc.)
│   │   └── ui/                        # shadcn/ui primitives
│   ├── lib/
│   │   ├── utils.ts                   # cn() helper, shared utilities
│   │   ├── site-config.ts             # Centralized brand metadata
│   │   ├── seo.ts                     # Schema generators (JSON-LD)
│   │   └── constants.ts               # Pricing, stats, service data
│   └── hooks/
│       ├── use-intersection.ts        # Scroll observer hook
│       └── use-counter.ts             # Animated counter hook
├── public/
│   ├── og-image.png                   # OpenGraph social image
│   └── favicon.ico                    # Favicon
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Content & Copy Voice
- **Tone**: Direct, confident, zero fluff. We talk like a real person, not a marketing agency.
- **Audience**: Local service business owners (plumbers, tree services, concrete, roofing). Blue-collar decision-makers who value results over jargon.
- **Banned words**: delve, tapestry, testament, leverage, synergy, innovative, cutting-edge, holistic, paradigm, ecosystem (when used as jargon), utilize (say "use")
- **Style**: Short sentences. Punchy headlines. Numbers and specifics over vague claims. If you say "fast," say "0.8 second load time." If you say "results," say "47 leads per month."
- **CTA language**: Action-oriented, benefit-focused. "Get Your Free Audit" not "Contact Us." "See the Proof" not "Learn More."

## Services & Pricing (for site content)
| Tier | Name | Price | Description |
|------|------|-------|-------------|
| Starter | Quick Build | $150 flat | One-page site. Delivered in 48 hours. Perfect for businesses that need to get online fast. |
| Growth | Lead Gen | $150/mo | Lead-generation landing page + Google Ads management. Leads within 48 hours. |
| Flagship | WaaS (Website as a Service) | $299/mo | Full website + hosting + maintenance + monthly updates + lead tracking. Zero upfront cost. 12-month minimum. |
Lets Also offer monthly options - between $20/mo for building a starter page and hosting it all the way up to 300/mo for creating a full interactive website and optimizing it for SEO and AI discovery.

WaaS is the flagship. It should always be visually emphasized (gold accent, "Most Popular" badge, slightly larger card).

## Key Metrics to Display (for social proof section)
- Average PageSpeed Score: 98/100
- Average Load Time: 0.8s
- Average Monthly Leads Generated: 47
- Client Retention Rate: 94%
- Sites Delivered: 30+ (update as portfolio grows)

## Location Info (for Schema & Footer)
- Business Name: Apex Web Builds
- Address: Temple, TX 76502
- Phone: (set up VoIP — placeholder for now)
- Service Area: Central Texas (Temple, Belton, Killeen, Harker Heights, Georgetown, Waco)
- Hours: Mon-Sun 8am-6pm CST

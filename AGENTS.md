# AGENTS.md — Design, UI/UX & Animation Reference Toolkit for Building Websites

This workspace collects **26 repositories** (10 design/UI/UX skill & pattern repos + 16 animation/motion/UI/export repos, all with top-level MIT or Apache licenses) to guide AI coding agents in designing, building, animating, auditing, and shipping high-craft websites.

> **Directory Naming Note:**
> - `design-skills/skills/` → **`emilkowalski/skills`**

---

## 1. End-to-End Website Building Workflow

Follow this phase order when building or redesigning a website. Load only the relevant `SKILL.md` or reference files for the phase you are in.

| Phase | Goal | Primary Repo(s) to Consult |
|---|---|---|
| **1. Brief & Brand Reference** | Anchor visual language, typography, color, spacing, and mood instead of generic AI defaults | `design-skills/awesome-design-md/` (134 brand `DESIGN.md` files), `design-skills/ui-ux-pro-max-skill/` |
| **2. Art Direction & Landing Structure** | Choose layout structure around the page's actual job, avoid AI slop, write crisp UI copy | `design-skills/taste-skill/`, `design-skills/hallmark/` |
| **3. Identity, Logo & Technical Specs** | Create real SVG logos, favicons, brand marks, or Apple-style dimensional component spec sheets | `design-skills/logo-design-skill/`, `design-skills/dimensional-drawing/` |
| **4. UI Components & Polish** | Build clean, accessible, responsive components (and AI-agent UIs when applicable) with Vercel/Linear-grade craft | `design-skills/skills/` (`emil-design-eng`, `apple-design`, `fix-layout-shift`, `pick-ui-library`), `animation/beui/`, `animation/affectui/`, `animation/lucide-animated/`, `design-skills/pattern-craft/` |
| **5. Motion & Animation** | Pick the right engine for the job (see Section 4 Decision Matrix) and respect `prefers-reduced-motion` | `design-skills/gsap-skills/`, `animation/motion/`, `animation/anime/`, `design-skills/skills/` (`animate`, `choreograph`, `animation-performance`), etc. |
| **6. Self-Review, Audit & Visual Check** | Critique aesthetics, lint for AI tells, audit accessibility/contrast/mobile layout, verify in a browser | `design-skills/impeccable/`, `design-skills/hallmark/`, `design-skills/skills/` (`review-animations`, `break-ui`, `improve-animations`) |
| **7. Video, GIF & Explainer Assets** | Produce hero loops, product walkthrough videos, math visuals, DOM snapshots, or animated GIF exports | `animation/motion-canvas/`, `animation/manim/`, `animation/gifenc/`, `animation/snapdom/`, `animation/lottie-web/` |

---

## 2. Design, UI/UX & Brand Skill Repositories (`design-skills/`)

### 2.1 `design-skills/impeccable/` — Self-Review & Design Vocabulary
- **Repo:** https://github.com/pbakaus/impeccable
- **Category:** Self-review, Critique, Audit, Design Vocabulary
- **Key Skill File:** `design-skills/impeccable/plugin/skills/impeccable/SKILL.md` (mirrors also provided for `.claude`, `.cursor`, `.agent`, `.agents`, `.gemini`, `.github`, `.opencode`, etc.)
- **Install CLI:** `npx impeccable install`
- **Use for websites:**
  - Steering visual quality with concrete design vocabulary (`bolder`, `typeset`, `layout`, `animate`, etc.) instead of vague prose.
  - Running `critique` and `audit` passes to eliminate generic AI templates and verify hierarchy, contrast, spacing, and polish before shipping.

### 2.2 `design-skills/taste-skill/` — Taste, Art Direction & Browser Checks
- **Repo:** https://github.com/Leonxlnx/taste-skill
- **Category:** Taste, Layout, Copywriting, Visual Direction
- **Install CLI:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`
- **Key Skill Files (`SKILL.md`):**
  - `design-skills/taste-skill/skills/taste-skill/SKILL.md` (main Taste Skill 2.6 orchestrator)
  - `design-skills/taste-skill/skills/taste-copywriting/SKILL.md` (headings, nav, CTAs, error copy)
  - Subskills under `design-skills/taste-skill/skills/taste-skill/subskills/`:
    - `brand-mark`, `character`, `data-picture`, `illustrate`, `image-direction`, `index`, `mascot`, `objects`, `operations`, `photographic`, `print`, `signal`, `space`, `type`, `workspace`
- **Use for websites:**
  - Designing websites, portfolios, and dashboards with strong aesthetic coherence and single-design-system discipline.
  - Directing photography/imagery, typography, spatial rhythm, and checking rendered pages across mobile-to-desktop viewports.

### 2.3 `design-skills/ui-ux-pro-max-skill/` — Searchable UI/UX Design Intelligence
- **Repo:** https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- **Category:** UX Systems, Palettes, Font Pairings, Reasoning Rules (194 rules, 80 searchable UI styles)
- **Key Skill Files (`SKILL.md`):**
  - `design-skills/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/SKILL.md`
  - `design-skills/ui-ux-pro-max-skill/.claude/skills/design/SKILL.md`
  - `design-skills/ui-ux-pro-max-skill/.claude/skills/design-system/SKILL.md`
  - `design-skills/ui-ux-pro-max-skill/.claude/skills/ui-styling/SKILL.md`
  - `design-skills/ui-ux-pro-max-skill/.claude/skills/brand/SKILL.md`
  - `design-skills/ui-ux-pro-max-skill/.claude/skills/banner-design/SKILL.md`
  - `design-skills/ui-ux-pro-max-skill/.claude/skills/slides/SKILL.md`
- **Use for websites:**
  - Choosing industry-matched UI styles, color palettes, typography pairings, accessibility guidelines, and responsive patterns.
  - Building consistent multi-page design systems and component styling rules.

### 2.4 `design-skills/hallmark/` — Anti-AI-Slop Landing Pages & Audit
- **Repo:** https://github.com/Nutlope/hallmark
- **Category:** Landing Pages, Themes, Redesigns, Browser Linting
- **Key Skill File:** `design-skills/hallmark/skills/hallmark/SKILL.md`
- **Install CLI:** `npx skills add nutlope/hallmark -g`
- **Use for websites:**
  - Selecting from 50 material-based themes (paper, type, color, surfaces, components, texture) or building custom pages from a brief.
  - Building around the visitor's actual job (booking, shop, newsletter, SaaS) without generic AI tells (excess eyebrows, tracked-caps everywhere, one colored headline word, dead forms).
  - Running tiered quality gates: **Floor** (contrast, focus, reduced motion, no broken mobile layout, no invented facts), **Reflex** (model defaults you can consciously overrule), and **Finish** (craft details).
  - Redesigning existing pages (`/hallmark redesign <path>`) while preserving content/wiring, or auditing (`/hallmark audit <path>`).

### 2.5 `design-skills/skills/` (`emilkowalski/skills`) — UI Engineering & Motion Polish
- **Repo:** https://github.com/emilkowalski/skills
- **Category:** Design Engineering Polish, Interaction Craft, Animation Decisions (Vercel / Linear lineage)
- **Key Skill Files (`design-skills/skills/skills/<name>/SKILL.md`):**
  - **UI & Craft:** `emil-design-eng`, `apple-design`, `learn-taste`, `ui-research`, `pick-ui-library`, `prototype`, `break-ui`, `fix-layout-shift`, `mobile-native`, `interrupt-ui`, `ask-emil`, `ask-sonner`
  - **Motion & Interaction:** `animate`, `choreograph`, `gestures`, `animation-performance`, `animation-vocabulary`, `find-animation-opportunities`, `improve-animations`, `remove-animations`, `review-animations`
  - **Native / Other:** `animate-expo`, `write-swift`
- **Use for websites:**
  - Deciding *whether* and *how* something should animate (and when to remove unnecessary animations).
  - Fixing layout shift (CLS), making UIs interruptible, refining micro-interactions, and auditing animation smoothness/performance.

### 2.6 `design-skills/awesome-design-md/` — 134 Brand `DESIGN.md` References
- **Repo:** https://github.com/VoltAgent/awesome-design-md
- **Category:** Brand Design System References
- **Location:** `design-skills/awesome-design-md/design-md/<brand>/`
- **Count:** **134** developer-focused and consumer brand `DESIGN.md` analyses.
- **Notable Included Brands:**
  - **Dev Tools & SaaS:** `linear.app`, `vercel`, `stripe`, `supabase`, `prisma`, `planetscale`, `resend`, `raycast`, `warp`, `cursor`, `replit`, `netlify`, `vite`, `svelte`, `tailwindcss`, `storybook`, `sentry`, `posthog`, `sanity`, `mintlify`, `framer`, `figma`, `webflow`, `notion`, `airtable`, `github`, `gitlab`, `docker`, `hashicorp`, `algolia`, `cloudflare` (check directory listing for exact slug)
  - **AI Brands:** `anthropic`, `claude`, `openai`, `gemini`, `deepseek`, `mistral.ai`, `cohere`, `perplexity`, `elevenlabs`, `huggingface`, `ollama`, `replicate`, `runwayml`, `suno`, `together.ai`, `v0`, `x.ai`, `midjourney`
  - **Consumer & Iconic:** `apple`, `airbnb`, `shopify`, `spotify`, `uber`, `tesla`, `nike`, `ibm`, `oracle`, `paypal`, `coinbase`, `mastercard`, `chase`, `bmw`, `ferrari`, `bugatti`, `lamborghini`, `ysl`, `starbucks`, `pinterest`, `dribbble`
- **Use for websites:**
  - When a user requests a specific aesthetic ("make it feel like Linear / Stripe / Apple / Notion"), read the matching `DESIGN.md` file first to ground your tokens, spacing, borders, typography, and surface hierarchy. Do not blindly clone trademarks/logos—adapt the *system principles*.

### 2.8 `design-skills/logo-design-skill/` — Disciplined SVG Logo & Favicon Design
- **Repo:** https://github.com/kaankiziltug/logo-design-skill
- **Category:** Logos, Identity Systems, SVG Construction, Favicons
- **Key Skill File:** `design-skills/logo-design-skill/skills/logo-design/SKILL.md`
- **Use for websites:**
  - Designing original, geometrically sound SVG brand marks using optical corrections (overshoot, bone effect, irradiation).
  - Browsing/studying the bundled 1,400+ classified reference SVG logos (to study construction and avoid look-alikes, never to copy).
  - Using bundled dependency-free Python tools to audit SVGs, run 16px pixel/one-color/reversed/squint/mirror tests, and export complete favicon / app-icon / web-manifest sets.

### 2.9 `design-skills/gsap-skills/` — Official GSAP AI Skills
- **Repo:** https://github.com/greensock/gsap-skills
- **Category:** Motion, ScrollTrigger, Timelines, Framework Integration
- **Key Note:** GSAP (including formerly Club plugins like **SplitText** and **MorphSVG**) is **100% free** for commercial use via the public `gsap` npm package—no private registry or token needed.
- **Key Skill Files (`design-skills/gsap-skills/skills/<name>/SKILL.md`):**
  - `gsap-core` — Core tweening API (`to`, `from`, `fromTo`, `set`, transforms, `autoAlpha`)
  - `gsap-timeline` — Sequencing, labels, positioning, overlapping timelines
  - `gsap-scrolltrigger` — Scroll-linked animations, pinning, scrubbing, `toggleActions`
  - `gsap-plugins` — Flip, MotionPath, SplitText, MorphSVG, etc.
  - `gsap-react` — Proper `useGSAP()` hook & cleanup in React
  - `gsap-frameworks` — Vue, Svelte, and other framework patterns
  - `gsap-performance` — GPU transforms, avoiding layout thrashing
  - `gsap-utils` — `gsap.utils.*` helpers (`clamp`, `mapRange`, `interpolate`, `snap`, etc.)

### 2.10 `design-skills/dimensional-drawing/` — Apple-Style Component Spec Sheets
- **Repo:** https://github.com/enesozturk/dimensional-drawing
- **Category:** Technical Specs, UI Architecture Diagrams, Design Docs
- **Key Skill Files (`SKILL.md`):**
  - `design-skills/dimensional-drawing/skills/dimensional-drawing/SKILL.md`
  - `design-skills/dimensional-drawing/skills/dimensional-drawing-motion/SKILL.md`
- **Use for websites:**
  - Producing calm, dense, Apple-style one-page technical drawings of UI components (cards, dialogs, navbars) showing paddings, gaps, corner radii, layers, and viewport placement—great for design-system documentation pages and engineering handoffs.

### 2.11 `design-skills/pattern-craft/` — Copy-Paste CSS & Tailwind Background Patterns
- **Repo:** https://github.com/megh-bari/pattern-craft
- **Category:** Background Patterns, Gradients, Visual Surface Textures
- **Use for websites:**
  - Dropping in ready-made modern CSS & Tailwind background patterns and gradients for hero sections, cards, and landing pages without heavy image assets or runtime dependencies.

---

## 3. Animation & Motion Repositories (`animation/`)

| # | Local Folder | Repo URL | Stack / Version | What It Does & Best Website Use Case |
|---|---|---|---|---|
| 1 | `animation/affectui/` | https://github.com/flohoeller/affectui | React 19, shadcn registry, MIT (75 free items) + `skills/affectui/SKILL.md` | **UI for AI agents.** Single-file React components for agent trees, tool calls, execution traces, handoffs, approvals, and general app UI. Best for AI SaaS apps & agentic dashboards. |
| 2 | `animation/motion/` | https://github.com/motiondivision/motion | JS / React / Vue (`motion`, formerly Framer Motion) + `.agents/skills/{fix,improve}/SKILL.md` | **Primary React/UI animation engine.** GPU-accelerated animations, spring physics, shared-element `layout` transitions, `AnimatePresence` exit animations, gestures, and scroll-linked effects. Use `motion/react` imports. |
| 4 | `animation/lottie-web/` | https://github.com/airbnb/lottie-web | `lottie-web` `5.13.0` | **After Effects vector animations.** Parses JSON exported from Bodymovin/After Effects and renders as SVG, Canvas, or HTML. Best for designer-authored illustrations, animated icons, onboarding graphics, and micro-animations. |
| 5 | `animation/anime/` | https://github.com/juliangarnier/anime | `animejs` `5.1.0` | **Versatile lightweight JS engine.** Works across CSS, SVG, HTML, WebGL, WebGPU, and Canvas2D with a clean modular API. Great for SVG line drawing, staggered reveals, text/DOM choreography, and vanilla JS sites. |
| 6 | `animation/motion-canvas/` | https://github.com/motion-canvas/motion-canvas | TypeScript + Vite + HTML5 Canvas | **Procedural vector explainer videos.** Uses generator functions and a live Vite editor with audio sync. Best for crisp technical explainers, architecture diagrams, and feature walkthroughs rendered for landing pages. |
| 7 | `animation/manim/` | https://github.com/ManimCommunity/manim | Python (Manim Community) | **Mathematical & technical animation engine.** Renders ultra-precise equations, geometry, and algorithm visuals to video/images. Best for educational/scientific/AI-research websites and explainer assets. |
| 8 | `animation/two.js/` | https://github.com/jonobr1/two.js | `two.js` `v0.8.26` | **Renderer-agnostic 2D drawing API.** One API renders to SVG, Canvas2D, or WebGL. Best for creative coding hero backgrounds, interactive 2D shapes, generative vector art, and smooth data graphics. |
| 9 | `animation/konva/` | https://github.com/konvajs/konva | `konva` `10.14.0` | **Interactive HTML5 2D Canvas framework.** Layered scene graph with hit-testing, drag-and-drop, transforms, and serialization. Best for web-based design editors, whiteboards, annotators, diagram builders, and interactive configurators. |
| 10 | `animation/TweenJS/` | https://github.com/CreateJS/TweenJS | `tweenjs` `1.0.2` | **Classic chained tweening library.** Simple `.to().wait().set().call()` chains for numeric properties and CSS styles; pairs cleanly with EaselJS. Best for legacy/CreateJS canvas projects and straightforward sequential tweens. |
| 11 | `animation/lume/` | https://github.com/lume/lume | `lume` `0.3.0-alpha.46` | **HTML-first 2D & 3D toolkit.** Declarative custom elements for rich interactive 3D/2D scenes in the DOM. Best for interactive 3D product showcases, spatial UIs, and WebGL/CSS3D scenes using familiar HTML/DOM patterns. |
| 12 | `animation/gifenc/` | https://github.com/mattdesl/gifenc | `gifenc` `1.0.3` (~9KB pre-gzip) | **Ultra-fast pure-JS GIF encoder.** Browser & Node.js (ESM/CJS), supports Web Workers, transparency, and PnnQuant palette quantization. Best for client-side "Export GIF" features, animated stickers, or canvas-to-GIF tooling. |
| 13 | `animation/shifty/` | https://github.com/jeremyckahn/shifty | `shifty` `3.0.9` (TypeScript) | **Minimal, high-speed tweening core.** Renderer-agnostic, low memory, lifecycle hooks, `Promise`/`async`/`await` support. Best as a tiny dependency inside custom animation systems, games, or canvas/WebGL loops. |
| 14 | `animation/ola/` | https://github.com/franciscop/ola | `ola` `1.2.2` | **Tiny real-time number interpolation.** Smoothly tweens continuously changing values (`Ola({ y: 0 })` → `pos.set({ y: 100 })`). Best for silky cursor followers, scroll inertia, live gauges, parallax targets, and drag smoothing. |
| 15 | `animation/beui/` | https://github.com/starc007/ui-components | React / Next.js, Tailwind, Motion, shadcn registry + `skills/{beui,beui-pro}/SKILL.md` | **Animated React UI component toolkit.** Copy-and-own animated primitives, micro-interactions, toasts, tabs, command palettes, forms, and charts. Complements `affectui` (which focuses specifically on AI-agent traces/trees/approvals). |
| 16 | `animation/lucide-animated/` | https://github.com/pqoqubbw/icons | MIT, 469 animated `.tsx` icons (Lucide + Motion, shadcn registry) | **Animated UI icon library.** Crisp, Lucide-consistent hover/interaction icons ready to copy-paste or add via shadcn CLI. |
| 17 | `animation/snapdom/` | https://github.com/zumerlab/snapdom | `@zumer/snapdom` `3.10.2` (zero-dependency JS) | **High-performance DOM capture & export engine.** Captures rendered DOM elements in the browser and exports to PNG, SVG, or canvas (plugins add PDF, vector, GIF, video, and agent context). Best for shareable cards, UI export buttons, and visual snapshots. |

---

## 4. Quick Animation Engine Decision Matrix

When building a website feature, choose the **simplest tool that fits**:

- **React UI transitions, springs, layout animations, modals, tabs, drawers:** → `animation/motion/` (`motion/react`)
- **Complex timelines, scroll-driven storytelling, pinning, ScrollTrigger, SplitText, MorphSVG:** → `design-skills/gsap-skills/` (`gsap`)
- **Vanilla JS / lightweight CSS + SVG + staggered animations:** → `animation/anime/`
- **Cursor smoothing, live scroll/mouse interpolation, parallax damping:** → `animation/ola/`
- **Tiny custom TypeScript tween loop with `async`/`await`:** → `animation/shifty/`
- **After Effects / designer-exported vector animations:** → `animation/lottie-web/`
- **Interactive canvas editors, whiteboards, drag-and-drop diagrams:** → `animation/konva/`
- **Creative 2D generative art (SVG/Canvas2D/WebGL swap):** → `animation/two.js/`
- **Interactive 2D/3D DOM scenes & spatial web apps:** → `animation/lume/`
- **Client-side or Node.js GIF generation/export:** → `animation/gifenc/`
- **Procedural TS vector explainer videos:** → `animation/motion-canvas/`
- **Math / science / ML equation explainer videos:** → `animation/manim/`
- **AI agent UIs (traces, tool calls, approvals, trees):** → `animation/affectui/`
- **General animated React/Tailwind UI components (toasts, tabs, forms, charts, command palettes):** → `animation/beui/`
- **Animated UI icons (Lucide-consistent, copy-paste):** → `animation/lucide-animated/`
- **DOM element screenshot / PNG / SVG / canvas export:** → `animation/snapdom/`
- **CSS & Tailwind background patterns & gradients:** → `design-skills/pattern-craft/`
- **Simple chained CreateJS/EaselJS tweens:** → `animation/TweenJS/`

---

## 5. Non-Negotiable Quality Guardrails for Every Website

1. **Respect reduced motion:** Always guard animations with `@media (prefers-reduced-motion: reduce)` or framework equivalents (e.g., Motion's `<MotionConfig reducedMotion="user">`).
2. **Animate GPU-composited properties:** Prefer `transform` (`x`, `y`, `scale`, `rotate`) and `opacity` / `autoAlpha`. Avoid animating `width`, `height`, `top`, `left`, `margin`, or heavy `filter: blur()`.
3. **Zero layout shift (CLS):** Reserve explicit dimensions/aspect ratios for images, videos, canvases, and Lottie containers.
4. **No generic AI slop:** Ground every project in a concrete brief, real content, and intentional typography/palette (consult `hallmark`, `impeccable`, `taste-skill`, and `awesome-design-md`).
5. **Accessibility floor:** Maintain WCAG contrast ratios, visible keyboard focus styles, semantic HTML landmarks, alt text, and working form/error states.
6. **Responsive browser verification:** Test layouts across mobile (~375px), tablet (~768px), laptop (~1280px), and wide desktop (~1440px+) before finishing.
7. **Originality & licensing:** Use `awesome-design-md` and `logo-design-skill`'s 1,400+ logo reference library strictly to study *patterns and structure*—never copy brand logos, trademarks, or proprietary assets.
8. **Use real assets & credit openly licensed media:** Avoid empty placeholder boxes or broken image links.

---

## 6. How to Reference This Workspace in Other Projects

When working in a separate website repository, you can point your agent to this guide:
- Reference `D:\design-ui-ux-skill\AGENTS.md` for the full tool index and workflow.
- Read specific `SKILL.md` files on demand (e.g., `D:\design-ui-ux-skill\design-skills\gsap-skills\skills\gsap-scrolltrigger\SKILL.md`) rather than dumping entire repositories into context.
- Read brand references on demand from `D:\design-ui-ux-skill\design-skills\awesome-design-md\design-md\<brand>\`.

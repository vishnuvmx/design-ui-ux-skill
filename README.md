# design-ui-ux-library

A lightweight, **zero-dependency CLI installer** and curated index of **26 open-source repositories** (all with explicit MIT or Apache licenses) for UI/UX design skills, brand design systems, motion engines, animated React components, icons, background patterns, and DOM export tools.

> **Important:** This package does **not** bundle, mirror, or redistribute any third-party source code. It only ships a manifest (`registry.json`), an agent routing guide (`AGENTS.md`), and a CLI that runs `git clone --depth 1` directly from each original upstream GitHub repository (and strips `.git` folders by default so your editor's Source Control stays clean).

---

## Quick Start

Requires **Node.js ≥ 18** and **Git**.

```bash
# Interactive picker (choose all, a category, or specific repos)
npx design-ui-ux-library

# Install everything into ./design-ui-ux-skill (or current dir with --dir .)
npx design-ui-ux-library --all --dir ./design-ui-ux-skill

# Install only Design / UI / UX skill repos (10)
npx design-ui-ux-library --design --dir ./my-toolkit

# Install only Animation / Motion / UI component repos (16)
npx design-ui-ux-library --animation --dir ./my-toolkit

# Install specific repos by slug
npx design-ui-ux-library --only hallmark,impeccable,beui,lucide-animated,pattern-craft,snapdom

# Preview the full list of repositories and URLs
npx design-ui-ux-library --list
```

### CLI Options

| Flag | Description |
|---|---|
| `--all` | Clone all 26 repositories |
| `--design` | Clone only the 10 repositories under `design-skills/` |
| `--animation` | Clone only the 16 repositories under `animation/` |
| `--only <a,b,c>` | Clone specific repositories by slug (see `--list`) |
| `--dir <path>` | Target directory (defaults to current working directory) |
| `--keep-git` | Keep nested `.git` directories (stripped by default) |
| `--no-agents` | Skip copying `AGENTS.md` into the target directory |
| `--list` | List all repositories, slugs, categories, and upstream URLs |
| `-h`, `--help` | Show usage help |

---

## How It Works

When you run `npx design-ui-ux-library`:

1. Only this lightweight package (~17 kB) is downloaded from npm — no third-party code is inside it.
2. The CLI reads `registry.json` and runs `git clone --depth 1` directly from each selected repository's original GitHub URL.
3. Selected repos are placed into `design-skills/` and `animation/`, matching the layout documented in `AGENTS.md`.
4. Nested `.git` folders are stripped automatically (unless you pass `--keep-git`) so your editor's Source Control stays clean.
5. `AGENTS.md` is copied into the target folder (unless you pass `--no-agents`) so your AI coding agent can immediately route tasks to the right skill.

Existing folders are skipped rather than overwritten, and if any single upstream repo fails to clone, the CLI logs `[FAIL]` and continues with the rest.

---

## Using with AI Coding Agents

After running `npx design-ui-ux-library`, follow these 3 steps:

1. **Open your folder** in your AI coding editor (Antigravity, Cursor, Claude Code, Windsurf, Codex, etc.).
2. **Add this short rule** to your project or global AI instructions so the agent uses `AGENTS.md` as an **on-demand router** (without reading all 26 repos at once):

   ```text
   For UI/UX design, redesign, or "unslop" tasks, read ./AGENTS.md first
   and load only the 1–2 relevant SKILL.md or DESIGN.md files for the current phase.
   ```

   *(Tip: replace `./AGENTS.md` with an absolute path like `D:/design-ui-ux-skill/AGENTS.md` so one install works across all your projects.)*

3. **Prompt normally** — a few examples:
   - **Unslop an existing app:** *"Audit this landing page using `hallmark` (or `impeccable`) and unslop the layout, typography, and spacing without changing my copy or logic."*
   - **Pick a visual direction:** *"Use `awesome-design-md/linear.app` as a reference for spacing, borders, and dark-mode hierarchy — don't copy branding."*
   - **Add polished UI pieces:** *"Add an animated command palette from `beui`, hover icons from `lucide-animated`, and a subtle background pattern from `pattern-craft`."*
   - **Polish motion:** *"Review our animations using `design-skills/skills` (`review-animations`) and respect `prefers-reduced-motion`."*

> **Avoid conflicting tastes:** Pick one primary design skill per pass (for example, `hallmark` *or* `impeccable`) rather than stacking all of them at once.

---

## Included Repositories (26)

Every repository listed below is fetched directly from its original GitHub owner, has a top-level MIT or Apache license file, and remains the property of its respective authors.

### Design, UI/UX & Brand Skills (`design-skills/` — 10)

| # | Slug | Folder | Upstream Repository | License | What It Provides |
|---|---|---|---|---|---|
| 1 | `impeccable` | `design-skills/impeccable/` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache | Self-review, critique, audit & design vocabulary |
| 2 | `taste-skill` | `design-skills/taste-skill/` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT | Taste, art direction, copywriting & visual direction |
| 3 | `ui-ux-pro-max-skill` | `design-skills/ui-ux-pro-max-skill/` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | Searchable UI/UX rules, palettes, font pairings & design systems |
| 4 | `hallmark` | `design-skills/hallmark/` | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | MIT | Anti-AI-slop landing pages, themes, redesigns & audits |
| 5 | `emil-skills` | `design-skills/skills/` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT | Design engineering polish, interaction craft & animation decisions |
| 6 | `awesome-design-md` | `design-skills/awesome-design-md/` | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | MIT | 134 brand `DESIGN.md` design system analyses |
| 7 | `logo-design-skill` | `design-skills/logo-design-skill/` | [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) | MIT | Original SVG logo design, optical corrections & favicon tooling |
| 8 | `gsap-skills` | `design-skills/gsap-skills/` | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | MIT | Official GSAP skills (core, timeline, ScrollTrigger, plugins, React) |
| 9 | `dimensional-drawing` | `design-skills/dimensional-drawing/` | [enesozturk/dimensional-drawing](https://github.com/enesozturk/dimensional-drawing) | MIT | Apple-style dimensional UI component spec sheets |
| 10 | `pattern-craft` | `design-skills/pattern-craft/` | [megh-bari/pattern-craft](https://github.com/megh-bari/pattern-craft) | MIT | Copy-paste CSS & Tailwind background patterns and gradients |

### Animation, Motion, UI & Export (`animation/` — 16)

| # | Slug | Folder | Upstream Repository | License | What It Provides |
|---|---|---|---|---|---|
| 1 | `affectui` | `animation/affectui/` | [flohoeller/affectui](https://github.com/flohoeller/affectui) | MIT | React/shadcn UI components for AI agents (traces, trees, approvals) |
| 2 | `motion` | `animation/motion/` | [motiondivision/motion](https://github.com/motiondivision/motion) | MIT | Motion (formerly Framer Motion) animation engine |
| 3 | `lottie-web` | `animation/lottie-web/` | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | MIT | After Effects / Bodymovin JSON vector animations |
| 4 | `anime` | `animation/anime/` | [juliangarnier/anime](https://github.com/juliangarnier/anime) | MIT | Lightweight JS animation engine (CSS, SVG, Canvas, WebGL) |
| 5 | `motion-canvas` | `animation/motion-canvas/` | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | MIT | Procedural TypeScript vector explainer videos |
| 6 | `manim` | `animation/manim/` | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | MIT | Python mathematical & technical animation engine |
| 7 | `two.js` | `animation/two.js/` | [jonobr1/two.js](https://github.com/jonobr1/two.js) | MIT | Renderer-agnostic 2D drawing API (SVG, Canvas2D, WebGL) |
| 8 | `konva` | `animation/konva/` | [konvajs/konva](https://github.com/konvajs/konva) | MIT | Interactive HTML5 2D Canvas scene-graph framework |
| 9 | `TweenJS` | `animation/TweenJS/` | [CreateJS/TweenJS](https://github.com/CreateJS/TweenJS) | MIT | Classic chained JavaScript tweening library |
| 10 | `lume` | `animation/lume/` | [lume/lume](https://github.com/lume/lume) | MIT | HTML-first 2D & 3D custom-element toolkit |
| 11 | `gifenc` | `animation/gifenc/` | [mattdesl/gifenc](https://github.com/mattdesl/gifenc) | MIT | Fast pure-JS GIF encoder (browser & Node.js) |
| 12 | `shifty` | `animation/shifty/` | [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | MIT | Minimal, high-speed TypeScript tweening core |
| 13 | `ola` | `animation/ola/` | [franciscop/ola](https://github.com/franciscop/ola) | MIT | Smooth real-time number interpolation |
| 14 | `beui` | `animation/beui/` | [starc007/ui-components](https://github.com/starc007/ui-components) | MIT | Copy-and-own animated React/Tailwind/Motion UI components & skills |
| 15 | `lucide-animated` | `animation/lucide-animated/` | [pqoqubbw/icons](https://github.com/pqoqubbw/icons) | MIT | 469 animated `.tsx` icons (Lucide + Motion, shadcn registry) |
| 16 | `snapdom` | `animation/snapdom/` | [zumerlab/snapdom](https://github.com/zumerlab/snapdom) | MIT | Zero-dependency DOM capture & export engine (PNG, SVG, canvas) |

---

## Local Development Note

The `design-skills/` and `animation/` directories are listed in `.gitignore` and excluded from npm publishing via `"files"` in `package.json`. You can keep cloned repositories locally in this folder without ever accidentally committing or publishing third-party code.

---

## Attribution, Licensing & Disclaimer

- **Own code only:** The MIT license in [LICENSE](./LICENSE) covers **only** the original CLI (`bin/cli.js`), manifest (`registry.json`), `package.json`, `README.md`, and `AGENTS.md` in this repository.
- **No redistribution:** This repository and npm package do **not** contain, host, or redistribute any code, fonts, icons, logos, or assets from any third-party repository listed above.
- **Independent upstream licenses:** Every cloned repository is downloaded directly from its official GitHub URL and is governed solely by its own license, terms, and copyright notices. You are responsible for reviewing and complying with each upstream repository's license before using it in any project (commercial or otherwise).
- **No affiliation or endorsement:** This project is an independent index and is not affiliated with, sponsored by, or endorsed by any of the listed repository authors, organizations, or referenced brands. All trademarks and brand names belong to their respective owners.
- **No warranty / no liability:** This software and index are provided **"AS IS"**, without warranty of any kind, express or implied. The maintainers accept no liability for the contents, availability, licensing terms, security, or behavior of any external repository fetched via this CLI.

If you are a repository owner and would like your project updated or removed from this index, please open an issue.

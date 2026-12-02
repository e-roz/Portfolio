# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A personal portfolio for an IT student. Its first job is to support OJT (on-the-job training) applications. Later it should grow into a professional portfolio. It shows skills, projects and the learning journey. The project started on December 2, 2026 (PH time).

**Design direction:** an Instagram-style profile layout. That means a profile header (photo, name, short bio, stats), story-style "highlights", and a grid of posts where each post is a project. This is the general layout pattern, not a copy of Instagram's branding, logos or assets.

## Stack

- **Language:** TypeScript
- **Hosting:** Vercel
- **Framework:** React, built with Vite. It is a single-page app, with no server rendering.
- **Styling:** plain CSS (a global stylesheet and/or CSS Modules). No CSS framework.

Chosen to teach React and core CSS. Vercel detects Vite projects automatically, so deploying needs no extra setup.

## Commands

```
npm install        # install dependencies
npm run dev        # dev server with hot reload at http://localhost:5173 (does NOT type-check)
npm run build      # tsc -b (type-check only, noEmit) then vite build -> dist/
npm run preview    # serve the built dist/ at http://localhost:4173
npm run lint       # oxlint (config: .oxlintrc.json)
```

There is no test runner yet. Adding one (for example Vitest) is a new dependency, so ask first.

Vercel auto-detects Vite: the build command is `npm run build` and the output folder is `dist/`.

## Architecture

The page loads in this order: `index.html` (holds an empty `<div id="root">`) → `src/main.tsx` (imports global CSS and renders `<App />` into `#root`) → `src/App.tsx` (the root component; all UI goes inside it). It is a single-page app, so the raw HTML has no content. Link-preview and SEO meta tags must go directly in `index.html`.

TypeScript has two configs: `tsconfig.app.json` for browser code in `src/`, and `tsconfig.node.json` for `vite.config.ts`, which runs in Node. Both are linked from `tsconfig.json`.

Planned layout (from the milestone roadmap): typed content data in `src/data/`, and section components (profile header, highlights, post grid, post popup) in `src/components/`. Create those folders when the milestone that needs them begins.

## How to Work in This Repo (required)

1. **Plan first, then wait for approval.** Before writing any code, give a plan and stop until the user explicitly approves it.
2. **One milestone per session.** Implement only the milestone that was approved. Don't start the next one.
3. **Explain every change in plain terms.** The user is a student learning web development. For each change, say what changed, why, and how it fits into the rest of the site. Explain new syntax and concepts instead of assuming them.
4. **Never add a library or dependency without asking first.** This includes npm packages, CDN scripts, fonts, UI kits and CSS frameworks. Ask, say what it would do and offer an alternative, then wait for a yes.

# AGENTS.md

## What this is

Zanuar's personal site: a field guide to coding with agents, built as a static
Next.js App Router site. It is a portfolio aimed at EU/AU remote-first hiring
managers for an AI agent engineering role. There is no database, auth, API
routes, or runtime environment config; all copy lives in `lib/`. Live at
https://zanuar.dev.

## Layout

- `app/page.tsx`: composes the homepage sections.
- `app/herdr-rig/page.tsx`: herdr-rig page; renders the `HERDR_RIG` data object.
- `app/layout.tsx`: local fonts, metadata, `Nav`/`Footer`; imports `app/globals.css`.
- `app/globals.css`: design tokens, base type, focus ring, reduced-motion rules.
- `lib/content.ts`: homepage copy and types (hero, guide index, tools, about).
- `lib/herdr-rig.ts`: herdr-rig page copy and types.
- `lib/site.ts`: external links (GitHub, LinkedIn, X, email).
- `components/home/`, `components/sections/`: homepage and shared page sections.
- `components/ui/`: `Button`, `Tag`, `Container` primitives (no UI library).
- `components/motion/reveal.tsx`: scroll reveal; CSS animates, Framer Motion gates in-view.
- `components/nav.tsx`, `components/footer.tsx`: shared chrome; mobile menu is a native `<dialog>`.
- `tailwind.config.ts`: maps tokens to utilities and defines breakpoints.
- `DESIGN.md`: design-system rulebook; read before any UI change.
- `docker-compose.traefik.yml`: production deploy definition (see Deploy).

## Setup in a fresh worktree

A new `git worktree` has no `node_modules` and no `.next`. From the worktree root:

```bash
npm ci
```

- Requires Node 20+ and network access; tested with Node 24.11.1 / npm 11.0.0.
- Takes about 5 minutes and installs 362 packages.
- No environment variables, database, or services are needed. No generated
  files are required before working.

Use `npm ci`, not `npm install`, to match `package-lock.json`.

## Verify

Run from the worktree root:

```bash
npm run lint          # next lint, about 10s
npx tsc --noEmit      # about 7s
npm run build         # about 75s cold; also runs lint and typecheck
```

- Focused check: `npx next lint --file app/page.tsx` (replace with the changed file).
- There is no unit-test runner and no test script, so do not invent one.
- Typecheck is project-wide; there is no working single-file `tsc` mode here.
- No CI workflows exist (no `.github/`); the local commands above are the gate.

Reviewer: read the diff, then run `npm run lint` and `npx tsc --noEmit`. Run
`npm run build` when the change touches routes, metadata, fonts,
`next.config.js`, or Tailwind config. Otherwise trust the worker's pasted build
output and screenshots; full builds are slow and add little for copy-only or
style-token changes.

## Known failures and traps

- `npm run lint` prints a "`next lint` is deprecated" warning. That is a
  warning, not a failure; the run ends with "No ESLint warnings or errors".
- Before `npm ci`, commands fail with `next: not found` or module resolution
  errors. Check `ls node_modules`; install instead of debugging a "regression".
- `.next/` is generated. `next-env.d.ts` is generated too; never edit it. A
  fresh checkout already matches what Next writes.
- Do not start `npm run dev` or kill node processes unless the owner asks. The
  owner usually runs the dev server on port 3000.
- `docker-compose.yml` and `Caddyfile` are legacy pre-Traefik files. They are
  not the production path; see Deploy.

## Conventions

- Pages are data, not templates. Add or edit copy in `lib/content.ts` or
  `lib/herdr-rig.ts`; do not fork `app/herdr-rig/page.tsx` per section.
- Never use raw hex colors or hardcoded motion durations in components. Use
  tokens from `app/globals.css` / `tailwind.config.ts` (`color/*`, `radius/*`,
  `motion/*`, `text/*`).
- No em dashes in copy, in JSX or in `lib/`. Use a comma, colon, or period.
- Never invent metrics, integrations, or claims. Small tools stay "Idea" unless
  the owner confirms otherwise. Ask before changing years of experience,
  employment status, or what is shipped versus planned.
- Ask before subjective content or design rewrites. `DESIGN.md` is the visual
  source of truth; extend the existing style instead of inventing a new one.
- Respect reduced motion: CSS handles CSS animations, and scripted motion must
  also read `useReducedMotion`.
- One focused commit per change, imperative subject. Do not push or open PRs
  unless asked.

## Deploy

Production runs on the VPS with
`sudo docker compose -f docker-compose.traefik.yml up -d --build`, behind the
shared Traefik in `vps-infra`. The file header documents the command and why
the plain compose file is wrong. Never run a deploy or restart production; the
owner does that.

## Lessons

<!-- managers append one line per FIX round: what went wrong and the rule that prevents it -->

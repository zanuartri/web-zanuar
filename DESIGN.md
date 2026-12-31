# Design System

The source of truth is rev-04. Do not edit the design folder:

`C:\Users\zen\Desktop\workspace\design\web-zanuar\rev-04\`

Read `web-zanuar-rev-04.html` for markup, copy and geometry, `REPORT.md` for
decisions, and `QA-rev-04.md` for measured accessibility results. The
`.figcraft` file is the editable visual reference. rev-02 and rev-03 are
history.

The site is the homepage plus `/tools`. There are no project detail routes or
retired project names.

## Tokens

CSS custom properties live in `app/globals.css`; `tailwind.config.ts` maps them
to utilities. Components use token classes or CSS variables, never raw hex.

| Role | Light | Dark |
|---|---|---|
| paper | `#FCFAF4` | `#100E0C` |
| surface | `#FFFEFA` | `#191612` |
| sunken | `#F6F3E9` | `#15130F` |
| chip | `#F5F2E8` | `#2B241C` |
| ink | `#171612` | `#F4EFE5` |
| ink-soft | `#5C5648` | `#C4BCAC` |
| ink-muted | `#6A6354` | `#A79E8E` |
| line | `#E4DFD2` | `#332E27` |
| line-strong / connector | `#C9C1AE` | `#4A4438` |
| accent | `#22523B` | `#8CBF96` |
| on-accent | `#FFFEFA` | `#14120F` |

Bottle green is the only accent. No other accent hues remain.
The accent-hover and accent-tint values are shades of this same accent.

Radius: `lg` 32, `md` 24, `pill` 999. Content width 1120. Focus ring: 2px
`--color-focus` with a 2px offset on every link and button.

Type: Fraunces display 72 hero / 56 featured / 40 footer, DM Sans body 19
hero lede / 18 featured / 17 base / 16 card, DM Mono eyebrow and metadata 12
with 0.14em tracking. Mobile scales hero to 46, featured to 38, sections to 34.

Motion: `--motion-fast` 150ms, `--motion-base` 250ms, one easing token
`--motion-ease`. Reduced motion uses `--motion-reduced`; never hardcode a
duration in a component.

## Page

1. Hero: h1, one lede, accent "Explore work" to `#work`, outline "Small tools"
   to `#tools`, square avatar on an accent-tint block with the "hi, i'm Zanuar"
   chip.
2. Featured: one wide `zanuar-stack` block with "Open source", "Agent teams",
   "Skills", one ink CTA, and the Orchestrator / Repo manager / Worker and
   Reviewer diagram.
3. Small tools: two cards, `router-mini` and `agent-memory`. Each card is one
   `<a>` to its repo, with neutral chips on the left and an accent "Repo" action
   on the right.
4. Other work: two compact rows, `herdr-rig` (Orchestration) and `web-zanuar`
   (This site). Each row is one `<a>` to its repo.
5. About band on `--color-sunken`.
6. Footer: one line, email CTA, "Tools I use" link to `/tools`, "Zanuar,
   December 2026".

`/tools` is in Indonesian (`lang="id"` on `main`):

1. Hero: h1, one lede and the portrait, small on phones so the h1 stays in view.
2. Featured: ElevenLabs with the "Rekam sekali" to Shorts diagram.
3. Two groups of cards. Each card is one `<a>` with the tool's logo or name, one
   use, an optional drawback, a chip and a "Buka" action.

Copy is short everyday Indonesian with the usual English tech words. A tool with
an `affiliateUrl` gets the "link affiliate" chip. The featured tool also gets the
support note, and the disclosure line in it is required by the ElevenLabs terms,
so keep both facts when rewording.

Logos are official files in `public/logos/`, unaltered, one for each theme.
Claude uses the Slate and Ivory lockups from Anthropic's press kit; ChatGPT uses
the black and white lockups from OpenAI's brand assets. A card shows its name as
text until both of its files exist: `claude-light.svg` and `claude-dark.svg`, or
`chatgpt-light.svg` and `chatgpt-dark.svg`. Use the version that includes the name.

Header anchors: brand to `/#top`, Work to `/#work`, About to `/#about`, GitHub to
the profile, then the 44x44 theme toggle. The theme boot script runs in
`<head>` before CSS paint; the toggle stores `zanuar-theme` as `light` or
`dark` and exposes `aria-pressed`.

## Content rules

- All copy and structured data live in `lib/content.ts`, not in templates.
- Copy exactly as rev-04. No em dashes, invented metrics or invented claims.
- Six GitHub URLs must return 200: zanuar-stack, router-mini, agent-memory,
  herdr-rig, web-zanuar and the zanuartri profile. One semantic link per card.
- Keep 0 console and page errors, 0 horizontal overflow at 390/1280/1440,
  touch targets at least 44px, and reduced motion support.

# Design System

The design source of truth is the FigCraft file:

`C:\Users\zen\Desktop\workspace\design\zanuar-dev\zanuar-dev.figcraft`

Read the "Layout and handoff" frame (2263) first, then Tokens (1589), Components
(1705), Motion (1796), and "Loading, empty and error" (1889).

| Screen | Desktop frame | Mobile frame |
|--------|---------------|--------------|
| Homepage | 1024 | 1367 |
| herdr-rig | 2014 | 2195 |
| Mobile menu open | | 1568 |
| 404 | 1953 | |

Frame 1468 covers interaction states. The chapter 1 handoff sits beside the
canonical file in `zanuar-stack/handoff.md`.

The site code mirrors the FigCraft `zanuar` variable collection. Values live in
`app/globals.css` as CSS custom properties, and `tailwind.config.ts` maps them
to Tailwind classes. Components use tokens, never raw hex.

## Tokens

Color:

| Token | Value | Use |
|-------|-------|-----|
| `color/cream` | `#EFE4D2` | Page background |
| `color/paper` | `#FBF6EE` | Cards, secondary buttons |
| `color/ink` | `#2A2226` | Text, outlines, primary buttons |
| `color/ink-soft` | `#5A4D4F` | Body copy |
| `color/muted` | `#8C7F7A` | Labels, quiet metadata |
| `color/faint` | `#B9AB9C` | Disabled text |
| `color/line` | `#E2D6C3` | Dividers |
| `color/peach` | `#E9967A` | Accent decoration, hover shadow |
| `color/peach-soft` | `#F6CDBB` | Hover fills, open-source pill |
| `color/skeleton` | `#E6DACA` | Loading blocks |
| `color/highlight` | `#F6D577` | Chapter 1 repo manager node and project label in the guide index |
| `color/connector` | `#AE9D88` | Diagram connector lines |

Radius: `card` 32, `card-mobile` 28, `inner` 20, `pill` 999.
Stroke: `outline` 2px, `tag` 1.5px.

Space: `1` 4, `2` 8, `3` 12, `4` 16, `5` 24, `6` 36, `7` 56, `8` 96, `9` 128.
The 390 mobile frame uses 20px side padding, which is outside this scale.
The desktop layout adds its own steps: `card` 28 (card padding), `section` 72
(between sections), `close` 48 (footer close line to its actions) and `footer`
64 (footer bottom padding). Widths: `--content` 1080 and `--content-wide`
1184.

Type: `display` 76, `h1` 60, `h2` 50, `h3` 34, `h4` 27, `lead` 21,
`body` 17, `small` 14, `mono` 14, `close` 40 (the footer line, 40/44).
Below 768 the display and heading scale
multiplies by 0.86: 45, 34, 31, 24. Page heroes are the drawn exceptions:
from 768px, the homepage title is 75 and the herdr-rig title is 117. Below
768px, they are 45 and 65 respectively.

Motion: `fast` 150ms, `base` 250ms, `slow` 450ms. Easing: `out`
`cubic-bezier(0.2, 0.8, 0.2, 1)` and `pop`
`cubic-bezier(0.34, 1.56, 0.64, 1)`. FigCraft stores durations as numbers;
the CSS properties use `ms`.

## Fonts

Fonts are loaded with `next/font/local` from `app/fonts/`.

- Fraunces variable for headings and the `zanuar` wordmark. Always set
  `font-variation-settings: "SOFT" 100, "WONK" 0`.
- DM Sans variable for body copy.
- DM Mono 400 and 500 for labels, numbers, and system-style text.

## Layout

- Below 768: mobile, 390 design width, 20px side padding, one column.
- 768 to 1199: tablet, one column, 48px side padding, tool cards 2 across.
- 1200 and up: desktop, 1440 design width. Content below the hero sits on a
  1080 grid centred in the page (x=180 at 1440). The nav and the homepage hero
  keep the wider 1184 shell (x=128, avatar stage at x=842).

`components/ui/container.tsx` implements both shells: by default it is the
1080 content grid, and `wide` keeps the 1184 line for the nav and the hero.
Use it for every page section instead of repeating the shell classes.

On desktop, a typical section uses 72px of bottom spacing. The homepage hero
keeps 64px below its art. Chapter 1 leaves 44px before the chapter cards.
The About band has 28px of padding on each vertical edge. The footer takes
72px above and 64px below,
with a 40px close line 48px above its actions.

## Homepage

At `/`, show the personal hero, guide index, featured zanuar-stack chapter,
cards for chapters 2–5, About, and the shared footer, in that order. The hero
links **Meet zanuar-stack** to `#zanuar-stack` and **Read the guide** to
`#guide`. `lib/content.ts` holds the guide copy.

| Chapter | Index title | Topic | Destination |
|---------|-------------|-------|-------------|
| 1 | When one agent isn’t enough | zanuar-stack | `#zanuar-stack` |
| 2 | When it forgets how you work | Agent skills | `#skills` |
| 3 | When it can’t reach your tools | Plugins and MCP | `#plugins` |
| 4 | When the same steps repeat | CLI tools | `#cli` |
| 5 | When your team works in Herdr | herdr-rig | `#herdr` |

- The index reserves a separate number column on every row so wrapped titles
  align with their first line. Below 1200px, use a 32px slot and 12px gap, with
  a filled circle for chapter 1 and plain numbers for chapters 2–5. At 1200px
  and up, use 34px badges and a 20px gap, with outlined badges for chapters 2–5.
  Topic labels appear from 768px, with the zanuar-stack label in yellow.
- Chapter 1 uses the `01 / OPEN SOURCE` label, the chapter title as its H2,
  and a diagram showing the orchestrator, repo manager, worker and reviewer.
  The diagram has one accessible description. On desktop it sits to the right
  of the copy. Below 1200px it follows the project actions. Allow those
  actions to wrap at narrow widths.
- **Install the skills** links to the project's README install section and
  **View on GitHub** links to the repository. Both destinations are defined
  in `lib/site.ts`. **Working in Herdr? See
  herdr-rig** links to `#herdr`. The chapter 5 card title opens `/herdr-rig`.
- At 1440px and 390px, verify that all five index links reach their chapters.
  At 320px, verify that the index and chapter 1 fit without horizontal scroll.

## herdr-rig

`/herdr-rig` is the detail page for chapter 5. Its breadcrumb links **The
guide** to `/` and displays **Projects** as text. The hero uses the **Open
source · MIT** pill and links **Get it on GitHub** to the project repository.
From 768px, **See how it works** links to `#how` on the same page.

The hero is followed by the demo, promises, **Why a manager?** callout,
**How it works**, board showcase, **What’s tested** checklist, and footer.
Below 768px, show the board illustration in the demo frame, use the shorter
copy and checklist, and hide the secondary CTA, steps, and board showcase.
Content lives in `lib/herdr-rig.ts` and images in `public/herdr-rig/`.

## Navigation

- The wordmark and **The guide** link to `/`, **herdr-rig** to `/herdr-rig`,
  and **About** to `/#about`. Mark the current page link with `aria-current`.
  Desktop navigation adds a GitHub button.
- Below 768px, **Open menu** opens the full-screen modal in frame 1568. It
  repeats the site links and includes GitHub, X, and **Say hi by email**.
  Opening locks page scroll and focuses **Close menu**. Escape and the close
  button dismiss it and return focus to the trigger. Site links dismiss it
  on selection.
- The 404 page offers links to `/` and `/herdr-rig`.

## Components

- `Button`: primary is an ink pill with paper text. Secondary is a paper pill
  with an ink outline. Both are 58px tall, 17px DM Sans semibold, radius pill.
  Hover lifts 2px with a 4px peach shadow below. Secondary also fills
  peach-soft on hover. Pressed returns to the baseline and drops the shadow.
  Disabled uses faint border and text.
- `Tag`: the herdr-rig detail hero uses the `open-source` treatment with a
  peach-soft fill, ink text, and an ink outline. Chapter cards use cream
  pills with muted text at 768px and up, and inline chapter labels below.
- Card: paper fill, 2px ink outline, `card` radius (32, 28 below 768), and the
  28px `card` padding on desktop. Homepage chapter cards use 24px of padding
  below 1200px, with visuals that fit the available card width.
- Focus ring: 2px ink with a 2px offset on every link and button. It is set
  globally in `app/globals.css`, so do not add per-component rings.

## Content rules

- Copy text exactly as it appears in the design.
- No invented stars, users, or metrics. No private projects.
- Peach is decoration only, never text on cream.
- No raw hex in components or page code. Use the token classes or CSS variables.
- No em dashes in copy. Use a comma, colon, or period.
- Respect reduced motion: nothing loops or moves when the user asks it not to.

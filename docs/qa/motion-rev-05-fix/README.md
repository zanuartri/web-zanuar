# Motion rev-05 fix QA

Baseline screenshots come from the live rev-05 site at https://zanuar.dev/.
Candidate screenshots come from the production build of branch
`zanuartri/motion-rev-05-fix`. Full page captures force reveal states in the
browser only so every section is visible in a static image.

| File | View |
| --- | --- |
| `before-1280-light.jpg`, `after-1280-light.jpg` | Desktop light, full page |
| `before-1280-dark.jpg`, `after-1280-dark.jpg` | Desktop dark, full page |
| `before-390-light.jpg`, `after-390-light.jpg` | Mobile light, full page |
| `theme-reveal.jpg` | Circular theme reveal mid transition |
| `diagram-live.jpg` | Diagram with live dot, pulse and node hover |

Browser checks on the candidate build:

- `startViewTransition` called once per click; old root has no animation and new
  root runs the 500 ms circular clip-path reveal; saved theme and `aria-pressed`
  stay correct; no console errors during interaction.
- Buttons transition only transform, background-color, border-color, color and
  box-shadow at 200 ms; hover is `translateY(-1px)` plus a soft shadow; active is
  `scale(0.98)` at 90 ms; focus-visible shows a 2 px accent ring with 2 px offset.
- Other work rows stay static at rest; arrow moves `translate(3px, -3px)` at
  220 ms and the accent underline draws from the left at 280 ms on hover or
  focus-visible.
- The diagram enters once, runs the dot and pulse loop while visible and the tab
  is active, pauses offscreen or on a hidden tab, and stays static with reduced
  motion.
- No horizontal overflow at 390, 1280 or 1440 pixels in light or dark.

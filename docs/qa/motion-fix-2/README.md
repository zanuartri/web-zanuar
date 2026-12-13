# Motion fix 2 QA

Branch: `zanuartri/motion-fix-2`. Base: `origin/main` at `8fb4a72`.

## Changes

- Diagram lines and dots now share one measured SVG path per edge. `components/motion/diagram-flow.tsx` reads `getBoundingClientRect()` for nodes and the fork line, writes the three `d` strings into the overlay, and remeasures with `ResizeObserver`.
- Dots use `offset-path: path(...)` on those exact paths, sit at `z-index: 0` under nodes at `z-index: 1`, start at the parent bottom edge and fade before touching the child top edge. Both branches run together.
- Other work hover no longer draws an underline. The title eases to bottle green in 200ms and the arrow moves `3px` up-right in 220ms with `cubic-bezier(.2,.7,.2,1)`.

## Checks

`npm run lint`, `npx tsc --noEmit` and `npm run build` passed on this branch. The production build was served locally on port 3001 for browser checks.

| Width | Theme | Horizontal overflow | Path lengths (stem / left / right) | Dot deviation at 25/50/75% |
| --- | --- | --- | --- | --- |
| 390 | light + dark | 0 | 26 / 98.8 / 93.7 px | 0.000 px |
| 768 | light + dark | 0 | 26 / 79.3 / 73.8 px | 0.000 px |
| 1280 | light + dark | 0 | 26 / 97.9 / 92.4 px | 0.000 px |
| 1440 | light + dark | 0 | 26 / 97.9 / 92.4 px | 0.000 px |

Frames were sampled at 1000ms, 2000ms and 3000ms of the 4s loop by pausing each CSS animation with the Web Animations API and setting `currentTime`. Each dot center was compared with `path.getPointAtLength()` at its own `offset-distance`. Dot z-index was 0 and node z-index was 1 in every run.

Hover on Other work: title color `rgb(34, 82, 59)` in light and `rgb(140, 191, 150)` in dark; arrow transform `matrix(1, 0, 0, 1, 3, -3)` in both; underline `none`, background transparent, title transform `none`.

Reduced motion: `html.motion` false, dots `display: none`, path animation `none`, row title and arrow transitions `none`; connector lines stay fully drawn. Theme toggle cycled light → dark → light. Console had 0 entries.

## Screenshots

- [390 light, 25%](diagram-390-light-25.png), [50%](diagram-390-light-50.png), [75%](diagram-390-light-75.png)
- [1280 light, 25%](diagram-1280-light-25.png), [50%](diagram-1280-light-50.png), [75%](diagram-1280-light-75.png)
- [390 dark, 50%](diagram-390-dark-50.png), [768 light, 50%](diagram-768-light-50.png), [768 dark, 50%](diagram-768-dark-50.png)
- [1280 dark, 50%](diagram-1280-dark-50.png), [1440 light, 50%](diagram-1440-light-50.png), [1440 dark, 50%](diagram-1440-dark-50.png)
- [Other work hover, light](other-work-1280-light-hover.png), [dark](other-work-1280-dark-hover.png)
- [Reduced motion, 1280 light](diagram-1280-light-reduced.png)

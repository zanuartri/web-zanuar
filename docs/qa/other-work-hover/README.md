# Other work hover QA

Branch: `zanuartri/other-work-hover`. Base: `origin/main` at `25f966e`.

## Changes

- Other work rows get a 10px-radius bottle-green tint behind the text, using
  `--color-row-tint` at 7% accent opacity in each theme. The `::before` layer
  uses `inset: -12px` and `z-index: -1`, so it wraps the row without changing
  layout or covering the 1px horizontal borders.
- On hover and keyboard focus, the title moves 10px right and turns accent, the
  right label reaches full opacity and ink color, and the arrow moves 6px
  up-right at 1.1x scale in accent hover. Motion is limited to
  transform/opacity/color/background-color at 260ms with
  `cubic-bezier(.2,.7,.2,1)`.
- Hover rules sit inside `@media (hover: hover)`. Focus still works on
  hover-less devices, and the existing reduced-motion rule drops all movement
  while keeping the color and tint changes.

## Checks

`npm run lint`, `npx tsc --noEmit` and `npm run build` passed. The production
build was served with `npm run start -- -p 3011` for browser checks.

| Width | Theme | Horizontal overflow |
| --- | --- | --- |
| 390 | light + dark | 0 |
| 1280 | light + dark | 0 |
| 1440 | light + dark | 0 |

Computed transition on every animated property: `0.26s
cubic-bezier(0.2, 0.7, 0.2, 1)`. Hover state: tint opacity `1`, title
`translateX(10px)` with accent color, label opacity `1` with ink color, arrow
`translate(6px, -6px) scale(1.1)` with accent-hover color, border width `1px`.
Both row rectangles stayed at `x=74, y=330.797 / 398.797, w=1120, h=68`
before and after hover, so layout shift is 0. Keyboard Tab focus matched
`:focus-visible` and applied the same state. With `prefers-reduced-motion:
reduce`, `html.motion` was false, transitions and transforms were `0s`/`none`,
and only the tint, text colors and label opacity changed. Console had 0
entries.

## Pixel comparison

Normal and hover screenshots were taken at the same scroll position
(`scrollY=1398`) with the same 1280x900 viewport. Pixel difference was measured
in the first-row region `(50, 310) to (1215, 425)`, 133,975 pixels total.

| Theme | Pixels changed by >2/255 | Pixels changed by >12/255 | Diff bbox (full viewport) |
| --- | --- | --- | --- |
| light | 101,796 | 101,752 | `(61, 319, 1205, 410)` |
| dark | 101,796 | 1,937 | `(62, 319, 1206, 410)` |

The changed area covers the tint rectangle and all four moving/recoloring
elements, which confirms the effect is visible rather than a few pixels of
color drift.

## Screenshots

- [1280 light, normal](other-work-1280-light-normal.png)
- [1280 light, hover](other-work-1280-light-hover.png)
- [1280 light, amplified diff](other-work-1280-light-diff.png)
- [1280 dark, normal](other-work-1280-dark-normal.png)
- [1280 dark, hover](other-work-1280-dark-hover.png)
- [1280 dark, amplified diff](other-work-1280-dark-diff.png)

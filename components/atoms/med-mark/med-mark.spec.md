# mk-med-mark

**Purpose:** The MED mark, Mehmet Ergul Design, in place of the name: the site header's brand and the footer's name.
**Atomic level:** Atom.
**Status:** Ready. Matches `MED mark motion` on the Portfolio v2 Brand canvas (option C, Draw, chosen 2026-11-15).

## API

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | `string` | `"Mehmet Ergul"` | The accessible name. The mark is an image named by it |
| `still` | `boolean` | false | The reduced-motion version, on demand: the whole mark at rest |

Every other `svg` prop passes through. It takes the text colour and is 1.1em tall at an aspect of 500 : 164, so the
host sets its size with `font-size`, or with `block-size` on a class.

## Shape

Eight sticks, 50 units thick with 6–8 unit gaps: three vertical bars make the M; three rows of horizontal bars make
the E and the D, the middle row one long bar through both letters. The outer corners of the M and the D are rounded.

## Motion

The mark is written like pen strokes, on a loop of `motion.duration.mark-loop` (10s):

- **Draw**, the first 6.5% (650ms), on `motion.easing.default`. The M bars rise from the baseline, then each row of E
  and D is drawn left to right.
- **Order:** sticks start `motion.delay.stagger` (60ms) apart, counted 0, 1, 2 for the M, a beat, then 4 E top, 5 the
  middle bar, 6 E bottom, 7 D top, 9 D bottom.
- **Hold**, until 94.3%.
- **Retract**, 94.3% to 98.5% (420ms), on `motion.easing.exit`. The origin moves to the far end, so each stroke leaves
  the way it was drawn. Then a beat empty.

Each stick runs its own loop, offset by its delay, so the retract and the next build travel as one wave.

## Accessibility

`role="img"` named by `label`, so a link around it is named too. Reduced motion, or `still`, shows the whole mark
without animation. In forced colours the sticks take CanvasText or LinkText through `currentColor`.

## Lineage

**Contains:** nothing. **Used in:** the portfolio's Header brand and Footer name.

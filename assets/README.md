# Assets

Graphic files that ship with MED·Kit, imported by path:

```ts
import nasa from "@ergulmehmet92/medkit/assets/logos/nasa.svg";
```

Every file is one colour, `currentColor`, so it takes the text colour of wherever it sits and works on Forest and
Paper alike. Two ways to keep that:

- **Inline** the SVG (an SVGR import, or the markup itself). It inherits `color`. This is the default.
- **As a mask**, when it has to stay a file: `background: currentColor; mask: url(…) center / contain no-repeat;`.

As a plain `<img>`, `currentColor` falls back to black, so only use `<img>` on Paper.

Each file is `role="img"` with a `<title>` naming the brand. Inside a link that already names it, hide the logo with
`aria-hidden="true"` instead.

## Brand

| File | What | Aspect | Notes |
|---|---|---|---|
| `brand/med-mark.svg` | The MED mark, Mehmet Ergul Design | 500 : 164 | The still mark. For the drawn one, use the `MedMark` atom |

## Logos

Partners and clients from the portfolio's "Collaborated with" list. Set them on one shared cap height rather than
one width: a logo wall reads as even when the letters are the same height.

| File | Brand | Aspect | Source | Notes |
|---|---|---|---|---|
| `logos/mantro.svg` | Mantro | 285 : 74 | Typeset stand-in | The word set in the system sans, not Mantro's artwork. Replace with the official logo when there is one |
| `logos/nasa.svg` | NASA | 900 : 251 | The NASA "worm" logotype | |
| `logos/mrsmith.svg` | MrSmith Studio | 309 : 42 | Typeset stand-in | As Mantro. Wide and short, so give it a little less height than the others |
| `logos/basf.svg` | BASF | 974 : 281 | BASF wordmark | |
| `logos/artemide.svg` | Artemide | 228 : 45 | Artemide wordmark, with ® | Cleaned of Inkscape metadata |

### Adding a logo

1. One colour: every fill `currentColor`, set once on the root `<svg>`; no strokes unless the mark is drawn in them.
2. `viewBox` cropped to the artwork, with `role="img"`, `aria-label` and a `<title>` naming the brand.
3. Lower-case file name, the brand's own short name: `logos/<brand>.svg`.
4. A row in the table above, and a line in `CHANGELOG.md`.

Logos are the brands' trademarks and appear here only to show work done with them.

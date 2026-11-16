# mk-section-head

**Purpose:** Opens a section: its number, its name, one line on what it holds, and the way into its own page.
**Atomic level:** Molecule: a numeral, a Heading, a lead and an action.
**Status:** Ready.

## Anatomy

| Part | Element | Notes |
|---|---|---|
| root | `div` | One column, left aligned, at most 48rem |
| index | `span` | The numeral face, label size, muted. `aria-hidden`: the heading names the section |
| title | Heading, size `heading` | |
| lead | `p` | Lead size, muted, at most 34em |
| action | `div` | A Button or a link |

## API

| Prop | Type | Default | Notes |
|---|---|---|---|
| `index` | `string` | none | Such as "01" |
| `title` | `ReactNode` | required | |
| `titleId` | `string` | none | Point the section's `aria-labelledby` at it |
| `level` | `2 \| 3 \| 4` | `2` | |
| `lead` | `ReactNode` | none | |
| `action` | `ReactNode` | none | |
| native props | | | Passed to the root |

## Layout

Everything starts at the same edge, in reading order. The numeral is a small label above the heading, never a graphic: the heading carries the size, and the numeral stays at label size so it reads as an index.

## States

Static. The action brings its own states.

## Tokens and theming

**Tokens consumed:** `--mk-font-family-numeral`, `--mk-font-size-label`, `--mk-font-size-lead`, `--mk-tracking-label`, `--mk-tracking-title`, `--mk-line-height-snug`, `--mk-line-height-body`, `--mk-color-text-muted`, `--mk-gap-sm`, `--mk-gap-md`, `--mk-space-1`, and Heading's.

## Lineage

**Contains:** Heading. **Used in:** the landing page's sections, inside Section.

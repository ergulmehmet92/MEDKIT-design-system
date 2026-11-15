# mk-dropdown

**Purpose:** Reach the pages under a link without going through it first, such as a section's projects from the header.
**Atomic level:** Molecule: a link, a button and a list of links.
**Status:** Ready.

## Anatomy

| Part | Element | Notes |
|---|---|---|
| root | `div` | Positions the panel |
| trigger | the link it's given | Still navigates |
| toggle | `button` | Chevron. `aria-expanded`, `aria-controls` the panel |
| panel | `div` | Glass. Out of the tab order while closed |
| list | `ul` of `li.mk-dropdown-item` | One link per row, with optional meta |
| footer | `div` | One link set apart, such as "All projects" |

## API

| Prop | Type | Default | Notes |
|---|---|---|---|
| `trigger` | `ReactNode` | required | A link. Plain anchors and framework links both work |
| `label` | `string` | required | Names the toggle, such as "Product Design pages" |
| `children` | `DropdownItem`s | required | |
| `footer` | `ReactNode` | none | |
| `align` | `"start" \| "end"` | `start` | The preferred edge. It takes the other one when the panel wouldn't fit on screen |

`DropdownItem` takes one link as `children` and an optional `meta`, such as a `time`.

## Behaviour

The WAI-ARIA disclosure navigation pattern, not a `menu`: these are links, so they keep link semantics and Tab moves through them. The trigger navigates; the toggle shows and hides the panel. A mouse also opens it by hovering, and it closes 240ms after the pointer leaves, so a diagonal move to the panel doesn't lose it. Opened from the toggle, it stays open until the toggle, Esc, a press outside or focus moving away closes it. Esc returns focus to the toggle. Touch never opens it by hover, so tapping the link navigates.

Each row's link stretches over the row, so the whole row is the target and the meta stays out of the link's name.

## Material

Glass, from the material tokens: `--mk-glass-surface`, `--mk-glass-backdrop`, `--mk-glass-edge`, and the raised shadow `--mk-glass-shadow-raised` because it floats above the page. It turns solid where glass does. Inside another glass surface, that surface must paint its glass on `::before` (see Foundations/Materials), or the panel blurs only the surface around it.

## States

| State | Look and behaviour |
|---|---|
| closed | Panel hidden and out of the tab order |
| open | Panel fades in and settles down 8px; the chevron turns |
| row hover | An 8% text-colour wash |
| focus-visible | 2px outline on the row, the toggle or the footer link |
| forced colours | CanvasText border, no shadow |
| reduced motion | Shows and hides without moving |

## Tokens and theming

**Tokens consumed:** `--mk-glass-*`, `--mk-radius-panel`, `--mk-radius-control`, `--mk-space-*`, `--mk-gap-lg`, `--mk-page-inset`, `--mk-color-text-default`, `--mk-color-text-muted`, `--mk-color-border-default`, `--mk-color-border-focus`, `--mk-border-width-*`, `--mk-motion-duration-interaction`, `--mk-motion-duration-settle`, `--mk-motion-easing-default`, plus type roles.

## Known limit

Opening needs JavaScript. Before hydration the trigger link still works.

## Lineage

**Contains:** nothing. **Used in:** Header, for the site's section links.

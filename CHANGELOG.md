# Changelog

MED·Kit follows [semantic versioning](docs/versioning.md). Dates are when a version is tagged.

## Unreleased

### Added

- Dropdown: a link with a glass panel of related links, on the disclosure pattern. Opens from its chevron button or a mouse hover, closes on Esc, a press outside or focus leaving. Header styles its own links only, so Dropdown rows keep theirs, and its phone menu shows a Dropdown's link alone.
- Glass tokens: `glass.tint`, `glass.blur` and `glass.saturate`, composed once into `--mk-glass-surface`, `--mk-glass-backdrop`, `--mk-glass-edge`, `--mk-glass-shadow` and `--mk-glass-shadow-raised`, with the solid fallbacks built in. Card and Panel read them instead of their own copies, so Card now also turns solid for reduced transparency and more contrast, as Foundations/Materials says.
- `MedMark`, an atom: the MED mark in place of the name, drawn stroke by stroke on a 10s loop. The M rises from the baseline, each row of E and D is drawn left to right, it holds, retracts the way it was drawn and draws again. Still under reduced motion or `still`. Named "Mehmet Ergul" for screen readers by default.
- `assets/`, exported as `@ergulmehmet92/medkit/assets/*`: the still MED mark and the partner logos (Mantro, NASA, MrSmith Studio, BASF, Artemide), each one colour in `currentColor`. Documented in `assets/README.md`.
- Tokens: `motion.duration.mark-loop` (10s) and `motion.easing.exit`, slow to start and then gone, with the primitives `time.10000` and `curve.in-expo`.
- `SectionHead`, a molecule: a section's small numeral, its heading, one lead line and the way in, in one left-aligned column.
- `font.family.numeral`, the face for section numbers and dates (the mono).
- Footer takes `mark`, shown at the header brand's size over the name, and `action`, shown under the slogan.

### Changed

- Display type follows its container: `clamp(2.75rem, 0.5rem + 4.2cqi, 6.5rem)`, down from up to 8rem. PageHero is a container and keeps its headline to its first column at every width.
- Heading type is smaller: `clamp(1.75rem, 1rem + 2.6vw, 3.25rem)`, down from up to 6.5rem.
- Footer: the mark and name sit on the left; the slogan, now at title size, its action and the link lists run down the right. The name is set at body size.
- ContactRoutes: links at title size, not feature size, with medium inset, a closing hairline and at most 40rem wide.
- Cards in `.mk-card-grid` are all the same height, the tallest one's, inside a Reveal too, and a Card's foot sits at its bottom, so chips line up.

## 2.1.0 (15 Nov 2026)

### Added

- `tokens.json`, exported as `@ergulmehmet92/medkit/tokens.json`: every colour role resolved to hex in Forest and Paper, the font stacks, and type sizes in pixels, for code that can't read CSS, such as emails and video.

### Fixed

- Every component stylesheet now declares the kit's layer order first. A bundler that emitted a component's CSS before `tokens.css` put the components layer below `base`, so a host's base reset, such as Tailwind's preflight, overrode the kit's sizes and spacing.
- DataTable direction cells and an out-of-range TrackBar readout set their text in ink. The red and green moved to the arrow and the bar: as text they measured 3.6:1 on Paper, under the 4.5:1 that WCAG AA asks of text. The signed number and the readout still say the direction in words.

## 2.0.0 (15 Nov 2026)

A rebuild. MED·Kit becomes one design system for three products, a portfolio, a dashboard and a video studio, with one brand and two densities. Nothing from v1 carries over as code; some names carry over as concepts.

### The brand

- **Colour:** Forest, a dark green, is the default theme, with Paper as its light partner, written once per role with `light-dark()`. Honey is the one accent. Status colours (Live, Stale, Failed) report state and nothing else.
- **Type:** TeX Gyre Heros for reading, Share Tech Mono for labels.
- **Materials:** a living WebGL light behind everything; glass panels and cards; Lens for quiet controls; Eclipse for the one primary action. Posters use the Blaze light, built from the palette.
- **Density:** editorial for reading and analytical for working, set with `data-density` on any element. Density changes size and space, never colour.
- **Motion:** one scale of durations and easings, also exported as `motion.json` for Remotion. Every motion has a reduced-motion end state.

### Tokens

- DTCG 2025.10 sources in `tokens/`, with a resolver for scheme, density and contrast, built by Style Dictionary 5 into `dist/tokens/tokens.css`.
- Components read semantic roles only.
- `dist/medkit.css` bundles the tokens and every component's CSS for pages without React.

### Components

60 components, each with a spec, stories and tests, checked with axe in both themes and both densities.

- **Atoms:** Avatar, Badge, Button and IconButton, Chip, CountUp, DrawLine, Eyebrow, GridRails, Heading, Input, Link, LivingLight, Reveal, Rule, Select, StatusLamp, Textarea, Typewriter.
- **Molecules:** Card, ChartFrame, Field, Gauge, Metric, PullQuote, Sparkline, StatusPill, StepRelay, Tabs, ThemeSwitch, TrackBar.
- **Organisms:** charts (AreaChart, BarChart, Beeswarm, BulletChart, CandlestickChart, DonutChart, Heatmap and CalendarHeatmap, Histogram, LineChart, RidgelineChart, SankeyChart, ScatterChart, SlopeChart, Treemap, WaterfallChart), cards (CaseCard, EntryCard, MediaCard, PostCard), ContactRoutes, DataTable, Footer, Header, MetricRow, Panel, PosterHeadline, Section.
- **Templates:** EditorialPage and DashboardPage.

### Docs

A public Storybook with foundation pages for colour, type, density, materials, motion and data. Each component's page is its spec.

### Removed, and why

| v1 | Why | In v2 |
|---|---|---|
| The ink theme, rust and the domain accents (amber, steel) | Replaced by the new brand: Forest and Paper, with honey as the only accent | Colour roles |
| Inter | Replaced by TeX Gyre Heros and Share Tech Mono | Type |
| `styles.css` and the CSS token files | Hand-written tokens couldn't carry themes, densities and contrast together | DTCG tokens and `dist/tokens/tokens.css` |
| `_ds_bundle.js` and `_ds_manifest.json` | A browser global bundle that had fallen behind the source | The package's ES modules and `dist/medkit.css` |
| `guidelines/` specimen cards and the component `.card.html` files | Static pages that drifted from the code | Foundation docs and stories, read from the live tokens |
| `ui_kits/` (portfolio and studio) | Example pages in the old language | The EditorialPage and DashboardPage templates |
| `*.prompt.md` files beside components | Prompting notes for v1's generator | Specs beside each component |
| `_adherence.oxlintrc.json` | Lint rules for v1's class names | Tests that guard tokens, contrast and data-viz use |
| SectionLabel | Renamed by structure | Eyebrow |
| LiveBadge | A status shown as a badge | StatusPill, always with a word |
| VersionBadge | One badge kind among several | Badge, `tone="version"` |
| VideoCard | Named by purpose | MediaCard, for long-form and Shorts |
| IterationCard | Named by purpose | EntryCard, for the build log and iterations |
| StatTile | Not rebuilt yet | Panel with a value; a dedicated tile may return in a minor release |
| Button, Badge, Chip, Card, Avatar, IconButton, Input, Select, Tabs, Panel, TrackBar, StatusPill, PullQuote, PostCard, DataTable, LineChart, BarChart, DonutChart | Rebuilt from scratch for the new brand, with new APIs | Same names; see each spec |

### Upgrading from v1

There is no upgrade path: v2 shares no code with v1. Install v2, load `tokens.css` or `medkit.css`, set `data-theme` and `data-density`, and rebuild pages from the templates.

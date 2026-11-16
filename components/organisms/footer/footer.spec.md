# mk-footer

**Purpose:** The site's footer.
**Atomic level:** Organism. **Status:** Ready. Matches `Cards`.

Props: `mark` (the brand mark, passed still: `<MedMark still />`), `name`, `thesis` (the slogan), `action` (one Button), `groups` (`{ title, links }[]`), `smallPrint` (items left to right), `navLabel` ("Footer"). A `footer` landmark holding a named `nav` with a heading per group. From 48rem of its own width the mark and name sit on the left, at the header brand's size (`--mk-font-size-lead`), with the name in body size under the mark; the slogan in title size, its action and three link lists run down the right. Below 48rem it stacks, with two lists per row. The mark doesn't animate here: the header's mark already does. Links are underlined at 30% and solid on hover, with a 4px vertical pad for a larger target.

**Contains:** nothing itself; takes a MedMark, a Button, and often a version Badge in the small print. **Used in:** every page of the portfolio.

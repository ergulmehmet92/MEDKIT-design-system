// Token build: DTCG 2025.10 sources to CSS custom properties, via Style Dictionary 5.
// Style Dictionary doesn't read resolver documents yet, so scripts/resolve-tokens.mjs does, and
// the resolver stays the single source of truth for which files make up each theme.
// Adapted from the atomic-design skill's template (MIT, Gökberk Nur).

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import StyleDictionary from "style-dictionary";
import { resolveTokens } from "./scripts/resolve-tokens.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "dist/tokens");
const FLUID = await readFile(join(ROOT, "tokens/fluid.css"), "utf8");
const MATERIALS = await readFile(join(ROOT, "tokens/materials.css"), "utf8");
const PREFIX = "mk";
const LAYERS = "@layer reset, tokens, base, components, utilities;";
const SUPPORTS = "(color: light-dark(#fff, #000))";
const FORCED_KEY = "com.medkit.forcedColors";

const transforms = StyleDictionary.hooks.transformGroups.css.map((name) => (name === "color/css" ? "color/oklch" : name));

// Returns each token's CSS value and forced-colors system colour for one theme permutation.
async function build(input) {
  const dictionary = new StyleDictionary({
    tokens: await resolveTokens(input),
    usesDtcg: true,
    log: { verbosity: "silent" },
    platforms: { css: { transforms, prefix: PREFIX } },
  });
  const { allTokens } = await dictionary.getPlatformTokens("css");
  const byPath = new Map(allTokens.map((token) => [token.path.join("."), token]));

  // A pure alias becomes var(--target), so the cascade decides the final value.
  const cssValue = (token) => {
    const alias = typeof token.original.$value === "string" && token.original.$value.match(/^\{([^{}]+)\}$/);
    return alias ? `var(--${byPath.get(alias[1]).name})` : token.$value;
  };
  return {
    values: new Map(allTokens.map((token) => [token.name, cssValue(token)])),
    colours: new Set(allTokens.filter((token) => token.$type === "color").map((token) => token.name)),
    forced: allTokens.filter((token) => token.$extensions?.[FORCED_KEY]).map((token) => [token.name, token.$extensions[FORCED_KEY]]),
  };
}

const declarations = (entries, pad) => entries.map(([name, value]) => `${pad}--${name}: ${value};`).join("\n");

const { values: forest, colours, forced } = await build({ scheme: "forest" });
const { values: paper } = await build({ scheme: "paper" });
const { values: more } = await build({ contrast: "more" });
const { values: analytical } = await build({ density: "analytical" });

const names = [...forest.keys()];
const changed = names.filter((name) => forest.get(name) !== paper.get(name));
const themed = changed.filter((name) => colours.has(name));
// light-dark() only takes colours, so other roles follow the nearest data-theme instead.
const themedOther = changed.filter((name) => !colours.has(name));
// Density changes size and space roles only. Each density gets a block, so either one can be pinned
// inside the other.
const dense = names.filter((name) => forest.get(name) !== analytical.get(name));
const denseColours = dense.filter((name) => colours.has(name));
if (denseColours.length) throw new Error(`Density must not change colours: ${denseColours.join(", ")}`);
const promoted = names.filter((name) => forest.get(name) !== more.get(name)).map((name) => [name, more.get(name)]);

const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const face = (family, weight, file, format, range) => `@font-face {
  font-family: "${family}";
  font-style: normal;
  font-weight: ${weight};
  font-display: swap;
  src: url("../../fonts/${file}") format("${format}");${range ? `\n  unicode-range: ${range};` : ""}
}`;
const FACES = [
  face("TeX Gyre Heros", 400, "texgyreheros-regular.otf", "opentype"),
  face("TeX Gyre Heros", 700, "texgyreheros-bold.otf", "opentype"),
  face("Share Tech Mono", 400, "share-tech-mono-latin-400-normal.woff2", "woff2", LATIN),
].join("\n\n");

const css = `/* Generated. Do not edit. Load before any other stylesheet. */
${LAYERS}

${FACES}

@layer tokens {
  :root {
    color-scheme: dark;
  }

  [data-theme="paper"] {
    color-scheme: light;
  }

  [data-theme="forest"] {
    color-scheme: dark;
  }

  :root {
${declarations([...forest], "    ")}
  }

  @supports ${SUPPORTS} {
    :root {
${declarations(themed.map((name) => [name, `light-dark(${paper.get(name)}, ${forest.get(name)})`]), "      ")}
    }
  }

  @supports not ${SUPPORTS} {
    [data-theme="paper"] {
${declarations(themed.map((name) => [name, paper.get(name)]), "      ")}
    }

    [data-theme="forest"] {
${declarations(themed.map((name) => [name, forest.get(name)]), "      ")}
    }
  }

  [data-theme="paper"] {
${declarations(themedOther.map((name) => [name, paper.get(name)]), "    ")}
  }

  [data-theme="forest"] {
${declarations(themedOther.map((name) => [name, forest.get(name)]), "    ")}
  }

  [data-density="analytical"] {
${declarations(dense.map((name) => [name, analytical.get(name)]), "    ")}
  }

  [data-density="editorial"] {
${declarations(dense.map((name) => [name, forest.get(name)]), "    ")}
  }

  @media (prefers-contrast: more) {
    :root,
    [data-theme] {
${declarations(promoted, "      ")}
    }
  }

  @media (forced-colors: active) {
    :root,
    [data-theme] {
${declarations(forced, "      ")}
    }
  }

${[FLUID, MATERIALS].map((file) => file.trimEnd().split("\n").map((line) => (line ? `  ${line}` : line)).join("\n")).join("\n\n")}
}

@layer base {
  :where(body) {
    margin: 0;
  }

  :where(:root) {
    font-family: var(--${PREFIX}-font-family-body);
    font-size: var(--${PREFIX}-font-size-body);
    font-weight: var(--${PREFIX}-font-weight-body);
    line-height: var(--${PREFIX}-line-height-body);
  }

  /* Sizes resolve where they're declared, so each density subtree re-applies the body text. */
  :where([data-density]) {
    font-size: var(--${PREFIX}-font-size-body);
    line-height: var(--${PREFIX}-line-height-body);
  }

  /* Repeats the inherited colour on each themed subtree, because light-dark() resolves when computed. */
  :where(:root, [data-theme]) {
    background-color: var(--${PREFIX}-color-surface-default);
    color: var(--${PREFIX}-color-text-default);
    transition:
      background-color var(--${PREFIX}-motion-duration-theme-text) ease var(--${PREFIX}-motion-delay-theme-text),
      color var(--${PREFIX}-motion-duration-theme-text) ease var(--${PREFIX}-motion-delay-theme-text);
  }

  @media (prefers-reduced-motion: reduce) {
    :where(:root, [data-theme]) {
      transition: none;
    }
  }
}
`;

await mkdir(OUT, { recursive: true });
await writeFile(join(OUT, "tokens.css"), css);
console.log(`Built ${names.length} tokens into dist/tokens/tokens.css`);

// Motion for Remotion: the same scale in milliseconds and bezier points, so videos move on the site's clock.
const json = async (file) => JSON.parse(await readFile(join(ROOT, "tokens", file), "utf8"));
const [primitives, semantic] = await Promise.all([json("primitives.json"), json("semantic.json")]);
const lookup = (ref) => ref.replace(/^\{|\}$/g, "").split(".").reduce((node, key) => node[key], primitives).$value;
const group = (node, read) =>
  Object.fromEntries(Object.entries(node).filter(([key]) => !key.startsWith("$")).map(([key, token]) => [key, read(lookup(token.$value))]));
const ms = (value) => (value.unit === "s" ? value.value * 1000 : value.value);
const motion = {
  $description: "MED·Kit motion scale. Durations and delays in milliseconds; easings as cubic-bezier points. Generated from tokens/; do not edit.",
  duration: group(semantic.motion.duration, ms),
  delay: group(semantic.motion.delay, ms),
  easing: group(semantic.motion.easing, (points) => points),
};
await writeFile(join(OUT, "motion.json"), `${JSON.stringify(motion, null, 2)}\n`);
console.log("Built the motion scale into dist/tokens/motion.json");

// Values for code that can't read CSS, such as emails and video: each colour role resolved to hex in both
// themes, the font stacks, and type sizes in pixels. Read from the token sources, so it can't drift.
const paperOverrides = await json("semantic.paper.json");
const merge = (base, over) => {
  const out = structuredClone(base);
  const visit = (target, source) => {
    for (const [key, value] of Object.entries(source)) {
      if (value && typeof value === "object" && !("$value" in value) && target[key]) visit(target[key], value);
      else target[key] = value;
    }
  };
  visit(out, over);
  return out;
};
const resolveIn = (tree) => {
  const find = (ref) => ref.replace(/^\{|\}$/g, "").split(".").reduce((node, key) => node?.[key], tree)?.$value;
  const deep = (value) => (typeof value === "string" && /^\{[^{}]+\}$/.test(value) ? deep(find(value)) : value);
  return deep;
};
const hexOf = (value) => {
  if (!value?.hex) return null;
  const alpha = value.alpha ?? 1;
  return alpha < 1 ? value.hex + Math.round(alpha * 255).toString(16).padStart(2, "0") : value.hex;
};
const leaves = (node, path = []) =>
  Object.entries(node).flatMap(([key, value]) =>
    key.startsWith("$") || !value || typeof value !== "object" ? [] : "$value" in value ? [[[...path, key].join("-"), value.$value]] : leaves(value, [...path, key]),
  );
const themeColours = (semanticTree) => {
  const resolve = resolveIn({ ...primitives, ...semanticTree, color: { ...primitives.color, ...semanticTree.color } });
  return Object.fromEntries(leaves(semanticTree.color).map(([name, value]) => [name, hexOf(resolve(value))]).filter(([, hex]) => hex));
};
const resolveForest = resolveIn(merge(primitives, semantic));
const px = (value) => (value?.unit === "rem" ? value.value * 16 : value?.unit === "px" ? value.value : null);
const tokensJson = {
  $description: "MED·Kit values for code that can't read CSS, such as emails and video. Colours are hex per theme; sizes are px at editorial density. Generated from tokens/; do not edit.",
  version: JSON.parse(await readFile(join(ROOT, "package.json"), "utf8")).version,
  color: { forest: themeColours(semantic), paper: themeColours(merge(semantic, paperOverrides)) },
  font: {
    family: Object.fromEntries(
      Object.entries(semantic.font.family).filter(([key]) => !key.startsWith("$")).map(([key, token]) => {
        const stack = resolveForest(token.$value);
        return [key, Array.isArray(stack) ? stack.map((f) => (/\s/.test(f) ? `'${f}'` : f)).join(", ") : stack];
      }),
    ),
    size: Object.fromEntries(
      Object.entries(semantic.font.size).filter(([key]) => !key.startsWith("$")).map(([key, token]) => [key, px(resolveForest(token.$value))]).filter(([, v]) => v),
    ),
  },
};
await writeFile(join(OUT, "tokens.json"), `${JSON.stringify(tokensJson, null, 2)}\n`);
console.log("Built colours, fonts and sizes for non-CSS code into dist/tokens/tokens.json");

# @antebudimir/eslint-plugin-vanilla-extract

[![CI](https://github.com/antebudimir/eslint-plugin-vanilla-extract/actions/workflows/ci.yml/badge.svg)](https://github.com/antebudimir/eslint-plugin-vanilla-extract/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/antebudimir/eslint-plugin-vanilla-extract/badge.svg?branch=main)](https://coveralls.io/github/antebudimir/eslint-plugin-vanilla-extract?branch=main)
[![npm version](https://img.shields.io/npm/v/@antebudimir/eslint-plugin-vanilla-extract.svg)](https://www.npmjs.com/package/@antebudimir/eslint-plugin-vanilla-extract)
![NPM Downloads](https://img.shields.io/npm/d18m/%40antebudimir%2Feslint-plugin-vanilla-extract)

---

**Maintaining this plugin takes time and care! If you find it valuable, please consider supporting its development:**  
💖 GitHub Sponsors: <https://github.com/sponsors/antebudimir>  
☕ Ko-fi: <https://ko-fi.com/antebudimir>  
💸 Revolut: <https://revolut.me/antebudimir>  
🟡 Liberapay: <https://liberapay.com/antebudimir>  

---

Comprehensive ESLint plugin for vanilla-extract that enforces best practices in [vanilla-extract](https://github.com/vanilla-extract-css/vanilla-extract) CSS styles. Includes support for CSS property ordering (alphabetical, [concentric](https://rhodesmill.org/brandon/2011/concentric-css/), and custom group ordering), advanced style linting rules, auto-fixing, and validation of style patterns specific to vanilla-extract. Ensures zero-runtime safety and integrates with multiple vanilla-extract APIs to promote maintainable, consistent code across projects

## Demo

![Plugin Demo](https://github.com/user-attachments/assets/93ba118d-84df-4da0-ac68-fdb429e581d6)

## Version Compatibility

This plugin is published as two version lines:

| Version | Node.js | ESLint | Status |
| --- | --- | --- | --- |
| **v2.x** (latest) | ≥ 20.19 | 8.57, 9.x, 10.x (CI-tested) | Active development, adds ESLint 10 support |
| **v1.x** (maintenance) | ≥ 18.18 | 8.57, 9.x | Bug-fix backports only, no ESLint 10 support |

### Which version should you use?

- **Use v2.x** (the default install) on Node.js ≥ 20.19 — supports ESLint 8.57, 9.x, and 10.x.
- **Use v1.x** if you're on Node.js < 20.19 (including Node 18.18). v1.x receives bug-fix backports but no new features or ESLint 10 support.

### Installation

```bash
# Latest v2.x (Node.js >= 20.19)
npm install --save-dev @antebudimir/eslint-plugin-vanilla-extract

# v1.x maintenance line (Node.js >= 18.18)
npm install --save-dev @antebudimir/eslint-plugin-vanilla-extract@1
```

> **Note:** Both lines support ESLint 8.57; the main reason to pin `@1` is running Node.js below 20.19. ESLint 8 reached EOL in October 2024, so upgrading to ESLint 9+ (and v2) is recommended when possible.

## Features

- Enforces CSS property ordering in vanilla-extract style objects with two available presets:
  - Alphabetical ordering for clean, predictable style organization
  - Concentric ordering for logical, outside-in property arrangement
- Custom group ordering option for more fine-grained control
- Compatible with ESLint 8.57.0+, 9.x, and 10.x (flat config)
- Provides auto-fix capability to automatically sort properties
- Handles multiple vanilla-extract APIs (style, styleVariants, recipe, globalStyle, etc.)
- Handles complex cases like nested objects, arrays of styles, and pseudo selectors
- Works with camelCase properties as used in vanilla-extract
- Additional linting rules for enhanced code quality (see roadmap for upcoming features)
- Automatic wrapper function detection - works with custom wrapper functions that call vanilla-extract APIs, using
  reference tracking to apply all rules regardless of how vanilla-extract functions are wrapped

## Requirements

- ESLint 8.57.0 or higher (8.57, 9.x, and 10.x are all supported and CI-tested)
- Node.js 20.19.0 or higher
- ESM (ECMAScript Modules) only
- Flat config system using either:
  - `eslint.config.mjs` (recommended, always works with ESM plugins)
  - `eslint.config.js` (only if your package.json has `"type": "module"`)

> **Note for ESLint 10 users:** if you also use `typescript-eslint`, make sure you're on
> `typescript-eslint` >= 8.46 (first release declaring ESLint 10 support) to avoid
> peer-dependency conflicts.

## Installation

```bash
# Using npm
npm install --save-dev @antebudimir/eslint-plugin-vanilla-extract

# Using yarn
yarn add --dev @antebudimir/eslint-plugin-vanilla-extract

# Using pnpm
pnpm add -D @antebudimir/eslint-plugin-vanilla-extract

# For ESLint 8.57.0 with flat config, you'll also need:
npm install --save-dev @eslint/eslintrc @eslint/js
yarn add --dev @eslint/eslintrc @eslint/js
pnpm add -D @eslint/eslintrc @eslint/js
```

## Usage

**Note: This plugin is ESM-only.** It must be used with ESM configurations and can't be used with CommonJS `require()`.

### Configuration Options

There are two main ways to configure this plugin in your ESLint flat config:

### Option 1: Using extends (recommended, available from v1.10.0)

The simplest and most concise way to apply the recommended ruleset:

```typescript
import { defineConfig } from 'eslint/config';
import vanillaExtract from '@antebudimir/eslint-plugin-vanilla-extract';

export default defineConfig([
  {
    files: ['**/*.css.ts'],
    ignores: ['src/**/theme-contract.css.ts'],
    extends: [vanillaExtract.configs.recommended],
    // You can still override rules when using extends
    // rules: {
    //   'vanilla-extract/concentric-order': 'off',
    //   'vanilla-extract/alphabetical-order': 'error',
    // },
  },
];
```

### Option 2: Using plugins with explicit rule spreading

This approach is more explicit - you manually register the plugin and spread the recommended rules:

```typescript
import { defineConfig } from 'eslint/config';
import vanillaExtract from '@antebudimir/eslint-plugin-vanilla-extract';

export default defineConfig([
  {
    files: ['**/*.css.ts'],
    ignores: ['src/**/theme-contract.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    rules: {
      // Apply all recommended rules
      ...vanillaExtract.configs.recommended.rules,

      // Optionally override specific rules
      // 'vanilla-extract/concentric-order': 'warn', // Change severity from error to warn
      // 'vanilla-extract/no-empty-style-blocks': 'off', // Disable a recommended rule
      // 'vanilla-extract/no-zero-unit': 'warn', // Change severity from error to warn

      // Switch to a different ordering rule (see "Important" section below)
      // 'vanilla-extract/concentric-order': 'off',
      // 'vanilla-extract/alphabetical-order': 'error',
    },
  },
];
```

#### Important: Only Enable One Ordering Rule at a Time

The plugin includes three CSS property ordering rules: `alphabetical-order`, `concentric-order`, and `custom-order`. **Only one ordering rule should be enabled at a time** to avoid conflicting auto-fixes.

If you want to use a different ordering rule than the one in the recommended config, you must explicitly disable the default rule.

##### Example: Switching from concentric to alphabetical ordering

```typescript
export default [
  {
    files: ['**/*.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    rules: {
      ...vanillaExtract.configs.recommended.rules,
      'vanilla-extract/concentric-order': 'off',      // Disable the default
      'vanilla-extract/alphabetical-order': 'error',  // Enable alphabetical
    },
  },
];
```

##### Example: Using custom-order instead of the recommended concentric-order

```typescript
export default [
  {
    files: ['**/*.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    rules: {
      ...vanillaExtract.configs.recommended.rules,
      'vanilla-extract/concentric-order': 'off',  // Disable the default
      'vanilla-extract/custom-order': [
        'error',
        {
          groupOrder: ['font', 'dimensions', 'margin', 'padding', 'position', 'border'],
          sortRemainingProperties: 'alphabetical',
        },
      ],
    },
  },
];
```

> **⚠️ Warning:** If multiple ordering rules are enabled simultaneously, they will produce conflicting auto-fixes that ESLint cannot apply, causing auto-fix on save to fail. Always ensure only one ordering rule is active.

### Using with FlatCompat (for ESLint 8.57.0 & 8.57.1)

If you're migrating from legacy ESLint configurations, you can use the `FlatCompat` utility to convert them while adding
vanilla-extract support:

```typescript
import path from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import vanillaExtract from '@antebudimir/eslint-plugin-vanilla-extract';

// Mimic CommonJS variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create a compatibility layer instance
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

export default [
  // Convert your existing ESLint configs
  ...compat.config({
    extends: [
      'eslint:recommended',
      'plugin:@typescript-eslint/recommended',
      // etc
    ],
  }),

  // Add vanilla-extract by using explicit rule config
  {
    files: ['**/*.css.ts'],
    ignores: ['src/**/theme-contract.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    rules: {
      // Apply all recommended rules
      ...vanillaExtract.configs.recommended.rules,
      // or specify rule by rule as described above
    },
  },
];
```

#### Common Issues with FlatCompat

1. **Error: "Unexpected top-level property 'files'"**

   - Solution: When using `compat.config()`, use `overrides` instead of `files` at the top level.

2. **Error: "Missing parameter 'recommendedConfig' in FlatCompat constructor"**

   - Solution: Import `js` from `@eslint/js` and add `recommendedConfig: js.configs.recommended` to the FlatCompat
     constructor.

3. **Error: "Unexpected undefined config at user-defined index 0"**
   - Solution: Make sure you're using a default export for your configuration array.

### VS Code Integration

For VS Code users, add these settings to your `.vscode/settings.json`:

```json
{
  "eslint.useFlatConfig": true,
  "eslint.experimental.useFlatConfig": true,
  "eslint.validate": ["javascript", "typescript", "typescriptreact"]
}
```

### Recommended Configuration

The recommended configuration enables the following rules with error severity:

- `vanilla-extract/concentric-order`: Enforces [concentric CSS](#concentric-css-model) property ordering
- `vanilla-extract/no-empty-style-blocks`: Prevents empty style blocks
- `vanilla-extract/no-trailing-zero`: Disallows trailing zeros in numeric CSS values
- `vanilla-extract/no-unknown-unit`: Prohibits usage of unrecognized CSS units
- `vanilla-extract/no-zero-unit`: Removes unnecessary units for zero values

**Additional rules available** (not enabled by default):

- `vanilla-extract/alphabetical-order`: Alternative ordering rule (alphabetical sorting)
- `vanilla-extract/custom-order`: Alternative ordering rule (custom group-based sorting)
- `vanilla-extract/no-px-unit`: Disallows px units with an optional allowlist
- `vanilla-extract/no-unitless-values`: Disallows unitless numeric values for CSS properties that require units
- `vanilla-extract/prefer-logical-properties`: Enforces logical CSS properties over physical directional properties
- `vanilla-extract/prefer-theme-tokens`: Enforces theme tokens instead of hard-coded values for colors, spacing, font sizes, border radius, border widths, shadows, z-index, opacity, font weights, and transitions/animations (optionally evaluates helper functions and template literals)

You can use the recommended configuration as a starting point and override rules as needed for your project. See the configuration examples above for how to switch between ordering rules.

### Custom Configuration

If you prefer not to use the recommended configuration, you can still configure rules manually:

```typescript
export default [
  {
    files: ['**/*.css.ts'],
    ignores: ['src/**/theme-contract.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    rules: {
      // 'vanilla-extract/alphabetical-order': 'warn',
      // OR
      // 'vanilla-extract/concentric-order': 'warn',
      // OR
      'vanilla-extract/custom-order': [
        'warn',
        {
          groupOrder: ['font', 'dimensions', 'margin', 'padding', 'position', 'border'], // example group order
          // optional
          sortRemainingProperties: 'concentric', // 'alphabetical' is default
        },
      ],
      'vanilla-extract/no-unknown-unit': 'error',
      'vanilla-extract/no-zero-unit': 'warn',
    },
  },
];
```

> **Note:** Remember to enable only one ordering rule at a time. See the "Important" section above for details on switching between ordering rules.

### Global Settings (Recommended for shared wrappers)

If you use imported wrapper functions across multiple ordering rules, configure them once in ESLint `settings`.
All ordering rules (`alphabetical-order`, `concentric-order`, `custom-order`) read this value.

```typescript
import { defineConfig } from 'eslint/config';
import vanillaExtract from '@antebudimir/eslint-plugin-vanilla-extract';

export default defineConfig([
  {
    files: ['**/*.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    settings: {
      'vanilla-extract': {
        style: ['componentStyle', 'layerStyle'],
        recipe: ['componentRecipe'],
      },
    },
    rules: {
      ...vanillaExtract.configs.recommended.rules,
    },
  },
]);
```

Configure wrapper names only via ESLint `settings` (`style`, `recipe`).

## Rules

### vanilla-extract/alphabetical-order

This rule enforces that CSS properties in vanilla-extract style objects follow alphabetical ordering.

```typescript
// ❌ Incorrect
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: 19,
  marginBottom: 1,
  marginLeft: 2,
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  alignItems: 'center',
  display: 'flex',
  height: 19,
  justifyContent: 'center',
  marginBottom: 1,
  marginLeft: 2,
});
```

#### Global setting for alphabetical-order: `settings['vanilla-extract'].style`

`vanilla-extract/alphabetical-order` reads wrapper names from global ESLint settings.

```typescript
import { defineConfig } from 'eslint/config';
import vanillaExtract from '@antebudimir/eslint-plugin-vanilla-extract';

export default defineConfig([
  {
    files: ['**/*.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    settings: {
      'vanilla-extract': {
        style: ['componentStyle'],
      },
    },
    rules: {
      'vanilla-extract/alphabetical-order': 'error',
    },
  },
]);
```

### vanilla-extract/concentric-order

This rule enforces that CSS properties in vanilla-extract style objects follow the [concentric CSS](#concentric-css-model) ordering pattern, which organizes properties from outside to inside.

```typescript
// ❌ Incorrect
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  color: 'red',
  display: 'flex',
  position: 'relative',
  padding: '10px',
  margin: '20px',
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  position: 'relative',
  display: 'flex',
  margin: '20px',
  padding: '10px',
  color: 'red',
});
```

#### Global setting for concentric-order: `settings['vanilla-extract'].style`

Use this setting when style wrappers are imported from local modules (for example `componentStyle`, `layerStyle`).
If a wrapper function name is listed, the rule treats calls to that function like `style(...)` calls.

```typescript
import { defineConfig } from 'eslint/config';
import vanillaExtract from '@antebudimir/eslint-plugin-vanilla-extract';

export default defineConfig([
  {
    files: ['**/*.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    settings: {
      'vanilla-extract': {
        style: ['componentStyle', 'layerStyle'],
      },
    },
    rules: {
      'vanilla-extract/concentric-order': 'error',
    },
  },
]);
```

### vanilla-extract/custom-order

The `vanilla-extract/custom-order` rule enables you to enforce a custom ordering of CSS properties in your
vanilla-extract styles. You can specify an array of property groups in your preferred order, and the rule will ensure
that properties within these groups are sorted according to their position in the [concentric CSS model](https://rhodesmill.org/brandon/2011/concentric-css/).

Key features of this rule include:

1. Custom group ordering: Define your preferred order of CSS property groups.
2. Handling of unspecified groups: All groups not included in the custom array will have their properties sorted after
   the last specified group.
3. Flexible sorting options: You can choose to sort remaining properties either alphabetically or following the
   concentric CSS order by setting the `sortRemainingProperties` option to 'alphabetical' or 'concentric' respectively.

Default behavior:

- If not set, `sortRemainingProperties` defaults to 'alphabetical'.
- If no `groupOrder` is specified or an empty array is provided, the rule will default to sorting all properties
  alphabetically, and `sortRemainingProperties` will be ignored even if set.

To configure the rule, add it to your ESLint configuration file with your desired options. You can customize the
`groups` array to include any number of available CSS property groups you want to enforce, with a minimum of one group
required.

#### Global setting for custom-order: `settings['vanilla-extract'].style`

`vanilla-extract/custom-order` also reads `style` from global settings together with
`groupOrder` and `sortRemainingProperties`.

```typescript
import { defineConfig } from 'eslint/config';
import vanillaExtract from '@antebudimir/eslint-plugin-vanilla-extract';

export default defineConfig([
  {
    files: ['**/*.css.ts'],
    plugins: {
      'vanilla-extract': vanillaExtract,
    },
    settings: {
      'vanilla-extract': {
        style: ['componentStyle'],
      },
    },
    rules: {
      'vanilla-extract/custom-order': [
        'error',
        {
          groupOrder: ['font', 'dimensions', 'margin', 'padding', 'position', 'border'],
          sortRemainingProperties: 'alphabetical',
        },
      ],
    },
  },
]);
```

```typescript
// ❌ Incorrect (Unordered)
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  color: 'blue',
  padding: '10px',
  fontFamily: 'Arial, sans-serif',
  margin: '20px',
  width: '200px',
  border: '1px solid black',
  display: 'flex',
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  // font group
  fontFamily: 'Arial, sans-serif',
  color: 'blue',

  // dimensions group
  width: '200px',

  // margin group
  margin: '20px',

  // padding group
  padding: '10px',

  // display group
  display: 'flex',

  // border group
  border: '1px solid black',
});
```

### vanilla-extract/no-empty-style-blocks

This rule detects and prevents empty style blocks in vanilla-extract stylesheets. It helps maintain cleaner codebases by
eliminating empty style definitions that often result from incomplete refactoring or forgotten implementations.

```typescript
// ❌ Incorrect
import { style } from '@vanilla-extract/css';

export const emptyStyle = style({});

export const nestedEmpty = style({
  color: 'blue',

  ':hover': {},
  '@media': {
    '(min-width: 768px)': {},
  },
});

export const recipeWithEmptyVariants = recipe({
  base: { color: 'black' },
  variants: {},
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const nestedEmpty = style({
  color: 'blue',
});

export const recipeWithEmptyVariants = recipe({
  base: { color: 'black' },
});
```

#### Autofix safety

Rule only auto-removes a declaration when it's safe to do so. Declarations are **reported without an
autofix** (you must resolve them manually) when:

- the declaration's **exported** (`export const x = style({})`) — exported identifiers can be imported and
  used as a `className` in other files the rule can't see.
- the identifier's **still referenced elsewhere in the same file** — e.g. used as a class-name hook inside a
  `globalStyle()` selector template literal:

```typescript
// ❌ Reported, but not auto-fixed (the identifier's still referenced)
import { globalStyle, style } from '@vanilla-extract/css';

// used only as a class-name hook, not for its own props
export const buttonWrapper = style({});

globalStyle(`${buttonWrapper} > svg`, {
  color: 'red',
});
```

Empty blocks that declare no identifier (e.g. `globalStyle('ul', {})`) and unreferenced, non-exported
declarations remain fully auto-fixable.

If you intentionally use empty declarations as class-name hooks and don't want them reported at all, enable the
`ignoreReferenced` option:

#### Options

| Option             | Type      | Default | Description                                                                                                                          |
| ------------------ | --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `ignoreReferenced` | `boolean` | `false` | Don't report empty style declarations that are exported or still referenced elsewhere (e.g. intentional class-name hooks). |

```json
{
  "rules": {
    "vanilla-extract/no-empty-style-blocks": ["error", { "ignoreReferenced": true }]
  }
}
```

Genuinely unused empty declarations are still reported and auto-removed with this option. Property-level detections
(empty selectors, `@media`/`@supports` objects, empty variant values, etc.) remain active too — only the
whole-declaration report for exported/referenced declarations is suppressed.

### vanilla-extract/no-px-unit

This rule disallows the use of hard-coded `px` units in vanilla-extract style declarations. Prefer `rem`, `em`, or theme tokens. A configurable allowlist lets you permit specific properties to use `px` where necessary. Allowlist supports both camelCase and kebab-case property names.

Configuration with an allowlist:

```json
{
  "rules": {
    "vanilla-extract/no-px-unit": ["error", { "allow": ["borderWidth", "outline-offset"] }]
  }
}
```

Before:

```typescript
import { style } from '@vanilla-extract/css';

export const box = style({
  marginTop: '8px',
  padding: '16px',
  selectors: {
    '&:hover': { gap: '4px' },
  },
});
```

After (suggested fix shown using rem):

```typescript
import { style } from '@vanilla-extract/css';

export const box = style({
  marginTop: '8rem',
  padding: '16rem',
  selectors: {
    '&:hover': { gap: '4rem' },
  },
});
```

### vanilla-extract/no-trailing-zero

This rule disallows trailing zeros in numeric CSS values within vanilla-extract style objects. It helps maintain cleaner
and more consistent CSS by removing unnecessary trailing zeros from decimal numbers.

```typescript
// ❌ Incorrect
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  margin: '1.0px',
  padding: '2.50rem',
  opacity: 1.0,
  lineHeight: 2.50,
  width: '0.0em',
  transition: 'all 0.30s ease',
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  margin: '1px',
  padding: '2.5rem',
  opacity: 1,
  lineHeight: 2.5,
  width: '0em',
  transition: 'all 0.3s ease',
});
```

### vanilla-extract/no-unitless-values

This rule disallows unitless numeric values for CSS properties that require units in vanilla-extract style objects. It helps teams that prefer explicit units avoid confusion, as vanilla-extract automatically converts unitless numbers to `px` at runtime.

**Note:** This is an optional rule (not enabled in recommended config). Enable it only if your team prefers explicit units over vanilla-extract's automatic `px` conversion.

Configuration with allowed properties:

```json
{
  "rules": {
    "vanilla-extract/no-unitless-values": ["warn", { "allow": ["width", "height"] }]
  }
}
```

```typescript
// ❌ Incorrect
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  width: 100,
  margin: 20,
  padding: 10.5,
  height: '50',
  top: '-10',
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  width: '100px',
  margin: '20px',
  padding: 0,
  height: '50rem',
  opacity: 0.5,      // opacity accepts unitless values
  lineHeight: 1.5,   // line-height accepts unitless values
  zIndex: 10,        // z-index accepts unitless values
});
```

**Properties that require units:**

- **Box model:** `width`, `height`, `minWidth`, `maxWidth`, `minHeight`, `maxHeight`, `min-width`, `max-width`, `min-height`, `max-height`
- **Spacing:** `margin`, `marginTop`, `marginRight`, `marginBottom`, `marginLeft`, `marginBlock`, `marginBlockStart`, `marginBlockEnd`, `marginInline`, `marginInlineStart`, `marginInlineEnd`, `margin-top`, `margin-right`, `margin-bottom`, `margin-left`, `margin-block`, `margin-block-start`, `margin-block-end`, `margin-inline`, `margin-inline-start`, `margin-inline-end`, `padding`, `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`, `paddingBlock`, `paddingBlockStart`, `paddingBlockEnd`, `paddingInline`, `paddingInlineStart`, `paddingInlineEnd`, `padding-top`, `padding-right`, `padding-bottom`, `padding-left`, `padding-block`, `padding-block-start`, `padding-block-end`, `padding-inline`, `padding-inline-start`, `padding-inline-end`
- **Positioning:** `top`, `right`, `bottom`, `left`, `inset`, `insetBlock`, `insetBlockStart`, `insetBlockEnd`, `insetInline`, `insetInlineStart`, `insetInlineEnd`, `inset-block`, `inset-block-start`, `inset-block-end`, `inset-inline`, `inset-inline-start`, `inset-inline-end`
- **Border:** `borderWidth`, `borderTopWidth`, `borderRightWidth`, `borderBottomWidth`, `borderLeftWidth`, `borderBlockWidth`, `borderBlockStartWidth`, `borderBlockEndWidth`, `borderInlineWidth`, `borderInlineStartWidth`, `borderInlineEndWidth`, `border-width`, `border-top-width`, `border-right-width`, `border-bottom-width`, `border-left-width`, `border-block-width`, `border-block-start-width`, `border-block-end-width`, `border-inline-width`, `border-inline-start-width`, `border-inline-end-width`, `borderRadius`, `borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomLeftRadius`, `borderBottomRightRadius`, `borderStartStartRadius`, `borderStartEndRadius`, `borderEndStartRadius`, `borderEndEndRadius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius`, `border-bottom-left-radius`, `border-bottom-right-radius`, `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius`
- **Typography:** `fontSize`, `font-size`, `letterSpacing`, `letter-spacing`, `wordSpacing`, `word-spacing`, `textIndent`, `text-indent`
- **Layout:** `gap`, `rowGap`, `columnGap`, `row-gap`, `column-gap`, `flexBasis`, `flex-basis`
- **Outline:** `outlineWidth`, `outline-width`, `outlineOffset`, `outline-offset`
- **Other:** `blockSize`, `inlineSize`, `minBlockSize`, `maxBlockSize`, `minInlineSize`, `maxInlineSize`, `block-size`, `inline-size`, `min-block-size`, `max-block-size`, `min-inline-size`, `max-inline-size`

**Properties that accept unitless values:**

- **Common:** `opacity`, `zIndex`, `z-index`, `lineHeight`, `line-height`, `flexGrow`, `flex-grow`, `flexShrink`, `flex-shrink`, `order`, `fontWeight`, `font-weight`, `zoom`
- **Animation:** `animationIterationCount`, `animation-iteration-count`
- **Layout:** `columnCount`, `column-count`, `orphans`, `widows`
- **Grid:** `gridColumn`, `grid-column`, `gridColumnEnd`, `grid-column-end`, `gridColumnStart`, `grid-column-start`, `gridRow`, `grid-row`, `gridRowEnd`, `grid-row-end`, `gridRowStart`, `grid-row-start`
- **SVG:** `fillOpacity`, `fill-opacity`, `strokeOpacity`, `stroke-opacity`, `strokeMiterlimit`, `stroke-miterlimit`

**Why use this rule?**

While vanilla-extract safely converts unitless numbers to `px`, some teams prefer explicit units because:

1. It makes the intended unit clear (px, rem, em, %, etc.)
2. It prevents accidental use of px when rem or other units are preferred
3. It aligns with CSS best practices of being explicit about units

**Auto-fix:** Not available. Since different teams prefer different units (px, rem, em, %), you must manually add your preferred unit.

### vanilla-extract/no-unknown-unit

This rule enforces the use of valid CSS units in vanilla-extract style objects. It prevents typos and non-standard units
that could cause styling issues or browser compatibility problems.

```typescript
// ❌ Incorrect
import { style, globalStyle, recipe } from '@vanilla-extract/css';

export const invalidStyle = style({
  margin: '5abc', // Non-existent unit
  fontSize: '1.5rems', // Typo in unit
});

export const myRecipe = recipe({
  variants: {
    size: {
      large: { padding: '4xm' }, // Invalid unit
    },
  },
});

// ✅ Correct
import { style, globalStyle, recipe } from '@vanilla-extract/css';

export const validStyle = style({
  margin: '5rem',
  fontSize: '1.5rem',
});

export const myRecipe = recipe({
  variants: {
    size: {
      large: { padding: '4em' },
    },
  },
});
```

### vanilla-extract/no-zero-unit

This rule enforces the removal of unnecessary units for zero values in vanilla-extract style objects. It helps maintain
cleaner and more consistent CSS by eliminating redundant units when the value is zero.

```typescript
// ❌ Incorrect
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  margin: '0px',
  padding: '0rem',
  width: '0%',
  height: '0vh',
  top: '-0em',
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const myStyle = style({
  margin: '0',
  padding: '0',
  width: '0',
  height: '0',
  top: '0',
});
```

The rule preserves values where the unit changes meaning:

- `flex: '0px'` (flex-basis) is not rewritten to `'0'` (flex-grow)
- `0fr` is never rewritten to `0` (flexible vs. fixed grid track)
- Custom properties (`vars: { '--gap': '0px' }`) are token streams and are left untouched

Note: only values that are *entirely* a zero with a unit are detected (e.g. `'0px'`). Zeros inside compound values (e.g. `padding: '0px 10px'`) are not reported.

### vanilla-extract/prefer-logical-properties

This rule enforces the use of CSS logical properties instead of physical (directional) properties in vanilla-extract style declarations. Logical properties adapt to different writing directions (LTR/RTL) and writing modes, making your styles more internationalization-friendly. Supports 140+ property mappings across margin, padding, border, inset, size, overflow, and scroll properties. Configurable allowlist lets you permit specific properties via the `allow` option (supports both camelCase and kebab-case).

Configuration with an allowlist:

```json
{
  "rules": {
    "vanilla-extract/prefer-logical-properties": ["error", { "allow": ["top", "left"] }]
  }
}
```

```typescript
// ❌ Incorrect
import { style } from '@vanilla-extract/css';

export const box = style({
  marginLeft: '1rem',
  paddingTop: '2rem',
  width: '100%',
  borderRight: '1px solid',
  textAlign: 'left',
});

// ✅ Correct
import { style } from '@vanilla-extract/css';

export const box = style({
  marginInlineStart: '1rem',
  paddingBlockStart: '2rem',
  inlineSize: '100%',
  borderInlineEnd: '1px solid',
  textAlign: 'start',
});
```

### vanilla-extract/prefer-theme-tokens

Enforces theme tokens instead of hard-coded CSS values. Analyzes your theme contract files and suggests **specific tokens** when matches are found.

**Options:**

| Option | Type | Default | Description |
| -------- | ------ | --------- | ------------- |
| `themeContracts` | `string[]` | `[]` | Theme contract file paths (relative to project root or absolute) |
| `checkColors` | `boolean` | `true` | Check colors (hex, rgb, hsl, named) |
| `checkSpacing` | `boolean` | `true` | Check spacing (margin, padding, gap, width, height) |
| `checkFontSizes` | `boolean` | `true` | Check font sizes (fontSize, lineHeight) |
| `checkBorderRadius` | `boolean` | `true` | Check border radius values |
| `checkBorderWidths` | `boolean` | `true` | Check border widths (including `border` shorthand) |
| `checkShadows` | `boolean` | `true` | Check shadows (boxShadow, textShadow, filter) |
| `checkZIndex` | `boolean` | `true` | Check z-index values |
| `checkOpacity` | `boolean` | `true` | Check opacity values |
| `checkFontWeights` | `boolean` | `true` | Check font weights (numeric and named) |
| `checkTransitions` | `boolean` | `true` | Check transitions and animations |
| `allowedValues` | `string[]` | `[]` | Whitelist specific values (e.g., `["0", "auto", "100vh"]`) |
| `allowedProperties` | `string[]` | `[]` | Skip checking specific properties |
| `autoFix` | `boolean` | `false` | Auto-fix when exactly one token matches |
| `remBase` | `number` | `16` | Base font size for `rem()` calculations |
| `checkHelperFunctions` | `boolean` | `false` | Check helper calls like `rem(48)`, `` `${rem(4)}` `` |

#### Dependency note

This rule uses a safe expression evaluator to optionally analyze helper calls when `checkHelperFunctions` is enabled. For this, the plugin internally relies on `@babel/parser` and `@babel/types` to parse small expression snippets (e.g., template literals, `rem()` calls). These are shipped as plugin dependencies, so users don't need to install them manually. They're only exercised when `checkHelperFunctions` is turned on.

**Example:**

```json
{
  "rules": {
    "vanilla-extract/prefer-theme-tokens": ["error", {
      "themeContracts": ["./src/theme.css.ts"],
      "checkColors": true,
      "checkSpacing": true,
      "allowedValues": ["0", "auto", "100%"],
      "allowedProperties": ["borderWidth"],
      "autoFix": false,
      "checkHelperFunctions": false
    }]
  }
}
```

**How it works:**

1. **Analyzes theme contracts** - Reads your theme files and evaluates computed values:
   - `rem(16)` → `"1rem"`
   - `` `${rem(4)} ${rem(8)}` `` → `"0.25rem 0.5rem"`
   - Arithmetic expressions

2. **Detects hard-coded values** - Checks literals, numbers, and (optionally) helper functions:

   ```typescript
   color: '#0055FF'           // ❌ Always flagged
   padding: '16px'            // ❌ Always flagged
   opacity: 0.5               // ❌ Always flagged (numeric literal)
   margin: rem(48)            // ❌ Only with checkHelperFunctions: true
   boxShadow: `${rem(4)}...`  // ❌ Only with checkHelperFunctions: true
   ```

3. **Suggests specific tokens** - Matches values to theme tokens:

   ```text
   ❌ Hard-coded color '#0055FF'. Use theme token: vars.colors.brand
   ❌ Hard-coded padding '16px'. Use theme token: vars.spacing.md
   ```

   - **Single match**: Shows one suggestion + auto-fix (if enabled)
   - **Multiple matches**: Shows all as quick-fix options

**Theme contract example:**

```typescript
// theme.css.ts
export const [themeClass, vars] = createTheme({
  colors: { brand: '#0055FF', text: '#1f2937' },
  spacing: { sm: '8px', md: '16px' },
});

// styles.css.ts
export const button = style({
  backgroundColor: '#0055FF',  // ❌ Use vars.colors.brand
  padding: '8px',              // ❌ Use vars.spacing.sm
});
```

**Helper function detection:**

By default, only checks **literals**. Enable `checkHelperFunctions: true` to also check computed values:

```typescript
// checkHelperFunctions: false (default)
padding: rem(48)   // ✅ Not flagged
padding: '3rem'    // ❌ Flagged

// checkHelperFunctions: true
padding: rem(48)   // ❌ Flagged if theme has matching token
padding: '3rem'    // ❌ Flagged if theme has matching token
```

**Note:** Opt-in rule (not in recommended config). Enable when ready to enforce design tokens.

## Font Face Declarations

For `fontFace` and `globalFontFace` API calls, all three ordering rules (alphabetical, concentric, and custom) enforce
the same special ordering:

1. The `src` property always appears first
2. All remaining properties are sorted alphabetically

This special handling is applied because:

- The `src` property is the most critical property in font face declarations
- Consistent ordering improves readability for these specific APIs
- Font-related properties are specialized and benefit from standardized ordering

```typescript
// ✅ Correct ordering for font faces
export const theFont = fontFace({
  src: ['url("/fonts/MyFont.woff2") format("woff2")', 'url("/fonts/MyFont.woff") format("woff")'],
  ascentOverride: '90%',
  descentOverride: '10%',
  fontDisplay: 'swap',
  fontFeatureSettings: '"liga" 1',
  fontStretch: 'normal',
  // ...other properties in alphabetical order
});
```

Opinionated, but it is what it is. If someone has a suggestion for a better ordering, let me know!

## Concentric CSS Model

Here's a list of all available groups from the provided
[concentricGroups](src/css-rules/concentric-order/concentric-groups.ts) array:

1. boxSizing
2. position
3. display
4. flex
5. grid
6. alignment
7. columns
8. transform
9. transitions
10. visibility
11. shape
12. margin
13. outline
14. border
15. boxShadow
16. background
17. cursor
18. padding
19. dimensions
20. overflow
21. listStyle
22. tables
23. animation
24. text
25. textSpacing
26. font
27. content
28. counters
29. breaks

These groups represent different categories of CSS properties, organized in a concentric order from outside to inside.
Each group contains related CSS properties that affect specific aspects of an element's styling and layout.

## Roadmap

The roadmap outlines the project's current status and future plans:

### Completed Milestones

- Initial release with support for alphabetical, concentric, and custom group CSS ordering.
- Auto-fix capability integrated into ESLint.
- Support for multiple vanilla-extract APIs (e.g., `style`, `styleVariants`, `recipe`, `globalStyle`, `fontFace`, etc.).
- `no-empty-style-blocks` rule to disallow empty blocks.
- Recommended ESLint configuration for the plugin.
- `no-zero-unit` rule to disallow units when the value is zero.
- `no-unknown-unit` rule to disallow unknown units.
- `no-trailing-zero` rule to disallow trailing zeros in numbers.
- Support for using the plugin's recommended config via the extends field (as discussed in
  [issue #3](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/3))
- Comprehensive rule testing.
- `no-px-unit` rule to disallow use of `px` units with configurable whitelist.
- `prefer-logical-properties` rule to enforce use of logical properties.
- `prefer-theme-tokens` rule to enforce theme tokens instead of hard-coded values for colors, spacing, font sizes, border radius, border widths, shadows, z-index, opacity, font weights, and transitions/animations (optionally evaluates helper functions and template literals).
- `no-unitless-values` rule to disallow unitless numeric values for CSS properties that require units.

### Upcoming Features

- `property-unit-match` rule to enforce valid units per CSS property specs. **Note**: This feature will only be
  implemented if there's sufficient interest from the community.
- Option to sort properties within user-defined concentric groups alphabetically instead of following the concentric
  order. **Note**: This feature will only be implemented if there's sufficient interest from the community.

## Contributing

All well-intentioned contributions are welcome, of course! Please feel free to submit a Pull Request or get in touch via
GitHub issues.

CI runs a pack-install test on every PR and release tag — builds, packs, installs the tarball into a scratch project & asserts the published artifact lints and fixes correctly.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.18.3] - 2026-12-05

- Fix [issue #18](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/18) - `no-zero-unit` no longer rewrites zero values where the unit changes meaning
  - `flex: '0px'` (flex-basis) is no longer rewritten to `'0'` (flex-grow)
  - `0fr` is no longer rewritten to `0` (flexible vs. fixed grid track)
  - Custom properties (`vars: { '--gap': '0px' }`) are no longer rewritten, since `0` and `0px` are different tokens and a rewrite can invalidate consuming expressions such as `calc(1rem + var(--gap))`
  - Unresolvable computed keys (`{ [prop]: '0px' }`) are skipped; nested objects under them are still checked
  - **Upgrade note:** if the previous autofix mangled values like `flex: '0'` or `--gap: '0'` in your codebase, it's safe to upgrade & worth re-checking those values
  - Zero units are now matched case-insensitively (`0PX`, `0REM` are reported)
- Fix [issue #19](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/19) - property order autofix now keeps shorthands before their longhands
  - CSS shorthands must appear before their longhands, otherwise the shorthand overrides the longhand and changes the resulting styles
  - Added a shorthand-aware comparator that enforces this constraint as a hard override for all ordering rules (`concentric-order`, `alphabetical-order`, `custom-order`)
  - Examples of affected shorthands: `inset` (resets `top`/`right`/`bottom`/`left`), `font` (resets `line-height`), `place-items` (resets `align-items`/`justify-items`), `flex-flow` (resets `flex-direction`/`flex-wrap`)
  - The fix also reorders the `concentric-groups.ts` data as defense-in-depth: shorthands now appear before their longhands within each group, and `line-height` moved from `textSpacing` into the `font` group
- Fix [issue #20](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/20) - plugin failed to load when `@typescript-eslint/utils` wasn't installed
  - `@typescript-eslint/utils` is used at runtime (the `AST_NODE_TYPES` enum) and was only declared in `devDependencies`, so compiled `dist` output threw `ERR_MODULE_NOT_FOUND` on import in a clean install
  - Moved `@typescript-eslint/utils` into `dependencies`

## [1.18.2] - 2026-12-01

- Fix [issue #17](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/17) - `no-trailing-zero` autofix now preserves units for 0.0 values
  - Previously, `0.0s`, `0.0fr`, and other unit-requiring zero values were incorrectly converted to unitless `0`, breaking CSS
  - Length units (`px`, `em`, `rem`, etc.) are preserved by `no-trailing-zero` and can still be removed by `no-zero-unit`
  - This maintains clear separation of concerns: `no-trailing-zero` removes trailing zeros, `no-zero-unit` removes unnecessary units

## [1.18.1] - 2026-10-17

- Fix CSS order autofix leaving comments behind when reordering properties ([issue #14](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/14))
  - Leading `//` and `/* */` comment blocks directly above a property now move together with it during autofixing
  - Trailing comments on the property's own line also move with the property
  - A comment separated from a property by a blank line is treated as block-level documentation and stays in place; blank lines between properties are left untouched
  - Applies to all shared-fixer ordering rules: `alphabetical-order`, `concentric-order`, `custom-order`, and the `@font-face` order enforcer

## [1.18.0] - 2026-10-12

- Add `ignoreReferenced` option to `no-empty-style-blocks` ([issue #13](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/13))
  - When enabled, empty style declarations that are exported or still referenced elsewhere (e.g. intentional
    class-name hooks used in `globalStyle()` selectors) are no longer reported at all
  - Genuinely unused empty declarations are still reported and auto-removed
  - Property-level detections (empty selectors, variant values, `@media`/`@supports` objects) remain active
  - Default behavior unchanged: exported/referenced empty declarations are still reported, just without an autofix

## [1.17.1] - 2026-10-12

- Fix `no-empty-style-blocks` false positives with spread operators and computed keys
  - Spread operators (`...spread`) are now correctly recognized as non-empty content
  - Computed keys (`{ [key]: value }`) are now correctly recognized as non-empty content
  - Previously, these were incorrectly flagged as empty blocks

## [1.17.0] - 2026-10-11

- Add `no-empty-style-blocks` rule to detect and remove empty style declarations
  - Detects empty `style()`, `globalStyle()`, `createTheme()`, and `createVar()` calls
  - Supports autofix to remove empty declarations
  - Configurable via `ignoreReferenced` option to skip exported/referenced declarations
  - Works with nested objects, variants, and conditional styles

## [1.16.0] - 2026-10-10

- Add `no-unknown-unit` rule to detect invalid CSS units
  - Detects units that don't exist in the CSS specification
  - Supports autofix to suggest valid alternatives
  - Works with all CSS properties and custom properties

## [1.15.0] - 2026-10-09

- Add `no-unitless-values` rule to enforce units on CSS properties that require them
  - Detects unitless values on properties like `width`, `height`, `margin`, `padding`, etc.
  - Supports autofix to add appropriate units (px by default)
  - Configurable via `properties` option to specify which properties to check

## [1.14.0] - 2026-10-08

- Add `no-zero-unit` rule to remove unnecessary units from zero values
  - Detects `0px`, `0em`, `0rem`, etc. and suggests `0`
  - Supports autofix to remove units from zero values
  - Configurable via `ignoreProperties` option to skip specific properties

## [1.13.0] - 2026-10-07

- Add `no-trailing-zero` rule to remove trailing zeros from CSS values
  - Detects `1.0`, `1.50`, etc. and suggests `1`, `1.5`
  - Supports autofix to remove trailing zeros
  - Configurable via `ignoreProperties` option to skip specific properties

## [1.12.0] - 2026-10-06

- Add `no-px-unit` rule to discourage `px` units in favor of relative units
  - Detects `px` units and suggests `rem` or `em` alternatives
  - Supports autofix to convert `px` to `rem` (configurable base size)
  - Configurable via `ignoreProperties` option to skip specific properties

## [1.11.0] - 2026-10-05

- Add `prefer-logical-properties` rule to encourage logical CSS properties
  - Detects physical properties like `margin-left`, `padding-top`, etc.
  - Suggests logical alternatives like `margin-inline-start`, `padding-block-start`
  - Supports autofix to convert physical to logical properties
  - Configurable via `ignoreProperties` option to skip specific properties

## [1.10.0] - 2026-10-04

- Add `prefer-theme-tokens` rule to encourage using theme tokens instead of hardcoded values
  - Detects hardcoded colors, spacing, and other design tokens
  - Suggests theme token alternatives from a provided theme contract
  - Supports autofix to replace hardcoded values with theme tokens
  - Configurable via `themeContract` option to specify the theme file path

## [1.9.0] - 2026-10-03

- Add `custom-order` rule for user-defined CSS property ordering
  - Allows users to define custom property groups and ordering
  - Supports `groupOrder` option to specify group order
  - Supports `sortRemainingProperties` option to sort remaining properties alphabetically or by concentric order
  - Works with `style()`, `globalStyle()`, `createTheme()`, and `createVar()` calls

## [1.8.0] - 2026-10-02

- Add `concentric-order` rule for concentric CSS property ordering
  - Groups properties by their visual impact (outside-in)
  - Supports autofix to reorder properties
  - Works with `style()`, `globalStyle()`, `createTheme()`, and `createVar()` calls

## [1.7.0] - 2026-10-01

- Add `alphabetical-order` rule for alphabetical CSS property ordering
  - Sorts properties alphabetically
  - Supports autofix to reorder properties
  - Works with `style()`, `globalStyle()`, `createTheme()`, and `createVar()` calls

## [1.6.0] - 2026-09-30

- Add support for `@font-face` declarations
  - Detects and validates `@font-face` declarations
  - Supports autofix to reorder font-face properties
  - Works with `fontFace()` calls

## [1.5.0] - 2026-09-29

- Add support for `@keyframes` declarations
  - Detects and validates `@keyframes` declarations
  - Supports autofix to reorder keyframe properties
  - Works with `keyframes()` calls

## [1.4.0] - 2026-09-28

- Add support for `@media` and `@supports` queries
  - Detects and validates `@media` and `@supports` queries
  - Supports autofix to reorder properties within queries
  - Works with `style()` and `globalStyle()` calls

## [1.3.0] - 2026-09-27

- Add support for `style()` variants
  - Detects and validates `style()` variants
  - Supports autofix to reorder properties within variants
  - Works with `style()` calls

## [1.2.0] - 2026-09-26

- Add support for `globalStyle()` declarations
  - Detects and validates `globalStyle()` declarations
  - Supports autofix to reorder properties
  - Works with `globalStyle()` calls

## [1.1.0] - 2026-09-25

- Add support for `createTheme()` declarations
  - Detects and validates `createTheme()` declarations
  - Supports autofix to reorder properties
  - Works with `createTheme()` calls

## [1.0.0] - 2026-09-24

- Initial release
  - Add `style()` declaration validation
  - Add `createVar()` declaration validation
  - Add `recipe()` declaration validation
  - Add `styleVariants()` declaration validation
  - Add `styleVariants()` variant validation
  - Add `styleVariants()` variant property validation
  - Add `styleVariants()` variant value validation
  - Add `styleVariants()` variant default value validation
  - Add `styleVariants()` variant default value property validation
  - Add `styleVariants()` variant default value value validation

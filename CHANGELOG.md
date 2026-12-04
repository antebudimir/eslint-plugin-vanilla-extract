# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.4] - 2026-12-05

- Fix [issue #19](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/19) - property order autofix now keeps shorthands before their longhands
  - CSS shorthands must appear before their longhands, otherwise the shorthand overrides the longhand and changes the resulting styles
  - Added a shorthand-aware comparator that enforces this constraint as a hard override for all ordering rules (`concentric-order`, `alphabetical-order`, `custom-order`)
  - Examples of affected shorthands: `inset` (resets `top`/`right`/`bottom`/`left`), `font` (resets `line-height`), `place-items` (resets `align-items`/`justify-items`), `flex-flow` (resets `flex-direction`/`flex-wrap`)
  - The fix also reorders the `concentric-groups.ts` data as defense-in-depth: shorthands now appear before their longhands within each group, and `line-height` moved from `textSpacing` into the `font` group

## [2.0.3] - 2026-12-04

- Fix [issue #18](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/18) - `no-zero-unit` no longer rewrites zero values where the unit changes meaning
  - `flex: '0px'` (flex-basis) is no longer rewritten to `'0'` (flex-grow)
  - `0fr` is no longer rewritten to `0` (flexible vs. fixed grid track)
  - Custom properties (`vars: { '--gap': '0px' }`) are no longer rewritten, since `0` and `0px` are different tokens and a rewrite can invalidate consuming expressions such as `calc(1rem + var(--gap))`
  - Unresolvable computed keys (`{ [prop]: '0px' }`) are skipped; nested objects under them are still checked
  - **Upgrade note:** if the previous autofix mangled values like `flex: '0'` or `--gap: '0'` in your codebase, it's safe to upgrade & worth re-checking those values
  - Zero units are now matched case-insensitively (`0PX`, `0REM` are reported)

## [2.0.2] - 2026-12-02

- Fix [issue #20](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/20) - plugin failed to load when `@typescript-eslint/utils` wasn't installed
  - `@typescript-eslint/utils` is used at runtime (the `AST_NODE_TYPES` enum) and was only declared in `devDependencies`, so compiled `dist` output threw `ERR_MODULE_NOT_FOUND` on import in a clean install
  - Moved `@typescript-eslint/utils` into `dependencies`

## [2.0.1] - 2026-12-01

- Fix [issue #17](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/17) - `no-trailing-zero` autofix now preserves units for 0.0 values
  - Previously, `0.0s`, `0.0fr`, and other unit-requiring zero values were incorrectly converted to unitless `0`, breaking CSS
  - Length units (`px`, `em`, `rem`, etc.) are preserved by `no-trailing-zero` and can still be removed by `no-zero-unit`
  - This maintains clear separation of concerns: `no-trailing-zero` removes trailing zeros, `no-zero-unit` removes unnecessary units

## [2.0.0] - 2026-11-01

- Add ESLint 10 support (tested against 10.x via the full test suite, typecheck against v10 rule
  typings, a new CLI integration test, and an 8.57 / 9 / 10 compatibility matrix in CI)
  - Raise minimum Node.js engine to 20.19.0 (required by ESLint 10)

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

- Fix `no-empty-style-blocks` autofix removing empty `style({})` declarations that are still referenced elsewhere ([issue #13](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/13)).
  - Preserves empty styles used as class-name hooks, including references in `globalStyle()` selectors.
  - Prevents the autofix from leaving references to undefined identifiers.

## [1.17.0] - 2026-05-31

- Improve rule support for recipe base arrays by properly linting ComplexStyleRule[] values inside recipes. This ensures ordering rules now analyze and validate array-based base definitions instead of skipping them.
  - Fixes support for ComplexStyleRule arrays in recipe base.
  - Adds test coverage for array sorting in recipe base for both alphabetical and custom order rules.
- Improve wrapper detection by moving it into global settings and adding support for cross-module style and recipe wrappers. This helps ordering rules keep working when style or recipe helpers are wrapped and re-exported from other modules.
  - Supports cross-module wrapper detection for style and recipe utilities.
  - Expands test coverage for wrapped style and recipe usage across the ordering rules.

## [1.16.0] - 2025-12-01

- Add new rule `no-unitless-values` that disallows unitless numeric values for CSS properties that require units ([issue #6](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/6))
  - Flags both numeric literals (e.g., `width: 100`) and string literals with unitless numbers (e.g., `width: '100'`)
  - Allows zero values without units (valid CSS) and properties that accept unitless values (opacity, zIndex, lineHeight, etc.)
  - Configurable allowlist via `allow` option to exclude specific properties from checking
  - Optional rule (not included in recommended config) - teams can enable when they prefer explicit units over vanilla-extract's automatic px conversion

## [1.15.1] - 2025-11-22

- Fix [issue #7](https://github.com/antebudimir/eslint-plugin-vanilla-extract/issues/7) to prevent false positives for `sprinkles()`/`style()`/`recipe()` calls with non-empty object arguments while continuing to flag bare `({})` calls
- Add regression tests covering empty and non-empty call expressions in recipe base/variants to guard against future regressions

## [1.15.0] - 2025-11-14

- Add new rule `prefer-theme-tokens`that requires theme tokens instead of hard-coded values in vanilla-extract styles
  - Detects hard-coded values across colors, spacing, font sizes, border radius/widths, shadows, z-index, opacity, font weights, and transitions
  - Provides suggestions from configured theme contracts; optional auto-fix for unambiguous replacements
  - Supports nested objects, media queries, selectors, and (optionally) template literals/helper calls
  - Configurable via `themeContracts`, category toggles, `allowedValues`, `allowedProperties`, `autoFix`, `remBase`, `checkHelperFunctions` (see README for details)

## [1.14.0] - 2025-11-09

- Add new rule `prefer-logical-properties` that enforces logical CSS properties over physical directional properties
- Detects 140+ physical property mappings across margin, padding, border, inset, size, overflow, and scroll properties
- Supports value-based detection for `text-align`, `float`, `clear`, and `resize` properties
- Provides automatic fixes for all detected violations
- Preserves original formatting (camelCase/kebab-case and quote style)
- Configurable allowlist via `allow` option to skip specific properties
- Comprehensive test coverage

## [1.13.0] - 2025-11-04

- Add new rule `no-px-unit` that disallows `px` units in vanilla-extract styles with an allowlist option
- Provides fix suggestions for string literals and simple template literals (no expressions)

## [1.12.0] - 2025-10-22

- Add new rule `no-trailing-zero` that flags and fixes unnecessary trailing zeros in numeric values
- Handles various CSS units, negative numbers, and decimal values
- Preserves non-trailing zeros in numbers like 11.01rem and 2.05em
- Includes comprehensive test coverage for edge cases

## [1.11.1] - 2025-10-15

- Improve README structure and clarity
  - Add "Important: Only Enable One Ordering Rule at a Time" section after configuration options
  - Clarify that both `extends` and `plugins` approaches support rule customization
  - Update "Recommended Configuration" section to list all 6 available rules (4 enabled by default, 2 alternatives)
  - Add clear examples for switching between ordering rules
- Add warning about conflicting auto-fixes when multiple ordering rules are enabled simultaneously
- Clarify that users must explicitly disable the default ordering rule when switching to a different one

## [1.11.0] - 2025-06-25

- add reference tracking for wrapper functions in vanilla-extract style objects
- implement ReferenceTracker class for detecting vanilla-extract imports
- add createReferenceBasedNodeVisitors for automatic function detection
- support wrapper functions with parameter mapping enable all lint rules to work with custom wrapper functions

## [1.10.0] - 2025-04-19

- confirm compatibility with ESLint 8.57.0
- add support for ESLint v9 extends field in flat config
- maintain backward compatibility with existing usage patterns
- update [README.md](README.md#usage) with configuration examples for both ESLint 8 and ESLint 9

## [1.9.0] - 2025-04-16

- add new rule `no-unknown-unit` that disallows unknown or invalid CSS units in vanilla-extract style objects.
  - Reports any usage of unrecognized units in property values
  - Handles all vanilla-extract APIs, including style, recipe, fontFace, and keyframes
  - Ignores valid units in special contexts (e.g., CSS functions, custom properties)
  - Supports nested objects, media queries, and pseudo-selectors
  - No autofix is provided because replacing or removing unknown units may result in unintended or invalid CSS; manual
    developer review is required

## [1.8.0] - 2025-04-12

- add new rule `no-zero-unit` that enforces unitless zero values in vanilla-extract style objects
  - Automatically removes unnecessary units from zero values (e.g., '0px' → '0')
  - Handles both positive and negative zero values
  - Preserves units where required (time properties, CSS functions)
  - Works with all vanilla-extract APIs including style, recipe, fontFace, and keyframes
  - Supports nested objects, media queries, and pseudo-selectors

## [1.7.0] - 2025-04-07

- add a recommended configuration preset that enables concentric-order and no-empty-style-blocks rules with error
  severity.
  - Fix plugin configuration structure to work properly
  - Set concentric-order and no-empty-style-blocks as recommended rules
  - Use error severity for recommended rules to enforce best practices
  - Maintain backward compatibility with existing implementations

## [1.6.0] - 2025-04-06

- add new rule `no-empty-style-blocks` that detects and disallows empty style objects in vanilla-extract style functions
  - Identifies empty objects in style, styleVariants, recipe, globalStyle and other API functions
  - Handles nested empty selectors, media queries, and conditional styles
  - Provides auto-fix capability to remove unnecessary empty blocks
  - Special handling for recipe objects with empty base and variants

## [1.5.3] - 2025-03-12

- Add bug and feature request templates

## [1.5.2] - 2025-03-12

- Add CODEOWNERS file to enforce code review requirements

## [1.5.1] - 2025-03-12

- Update project dependencies to latest versions

## [1.5.0] - 2025-03-12

- Fix handling of missing groupOrder configuration
- Refactor negative conditions to positive ones with optional chaining
- Add comprehensive tests to achieve total coverage

## [1.4.7] - 2025-03-10

- Exclude test directories from published package

## [1.4.6] - 2025-03-10

- Add demo gif to README

## [1.4.5] - 2025-03-10

- Add GitHub Actions workflow for linting and testing

## [1.4.4] - 2025-03-10

- Improve GitHub Actions workflow for release creation

## [1.4.3] - 2025-03-10

- Add coverage for shared utility functions

## [1.4.2] - 2025-03-09

- Add GitHub Action to create releases from tags

## [1.4.1] - 2025-03-09

- Add comprehensive test suite for CSS ordering rules

## [1.4.0] - 2025-03-08

- Implement special ordering for fontFace APIs

## [1.3.1] - 2025-03-07

- Update milestones

## [1.3.0] - 2025-03-06

- Add script for versioning updates

## [1.2.0] - 2025-03-05

- Add support for linting keyframes and globalKeyframes

## [1.1.2] - 2025-03-05

- add .npmignore to exclude development files from npm package

## [1.1.1] - 2025-03-05

- Improve packaging and TypeScript configuration

## [1.1.0] - 2025-03-04

- Lower minimum Node.js version to 18.18.0

## [1.0.2] - 2025-03-04

- Add npm version badge and link to vanilla-extract

## [1.0.1] - 2025-03-04

- Add sample CSS file for linting demo during development

## [1.0.0] - 2025-03-04

- Initialize project with complete codebase

import type { Rule } from 'eslint';
import { TSESTree } from '@typescript-eslint/utils';

// Zero values whose unit's redundant.
// `fr` is intentionally absent: `0fr` (flexible track) and `0` (fixed track) are never interchangeable, so stripping the unit would change meaning.
const ZERO_VALUE_WITH_UNIT_REGEX = /^-?0(px|em|rem|%|vh|vw|vmin|vmax|ex|ch|cm|mm|in|pt|pc|Q)$/i;

// Props where a unit zero and unitless zero parse differently. In the flex shorthand `0px` sets flex-basis while `0` sets flex-grow.
const MEANING_CHANGING_ZERO_PROPERTIES = new Set(['flex']);

const getPropertyName = (property: TSESTree.Property): string | null => {
  // String literal keys are resolvable whether written as 'margin' or ['margin']
  if (property.key.type === 'Literal' && typeof property.key.value === 'string') {
    return property.key.value;
  }
  // non-computed identifier (margin) resolves to its name. a computed one (`[prop]`) is unresolvable without evaluating the expression.
  if (!property.computed && property.key.type === 'Identifier') {
    return property.key.name;
  }
  return null;
};

/**
 * Recursively processes a style object, reporting and fixing instances of zero values with units.
 *
 * Values are only rewritten when the unit is provably redundant for the given property:
 * custom properties (`--*`) and unresolvable computed keys are left untouched, and the
 * `flex` shorthand keeps its unit because `0px` (flex-basis) and `0` (flex-grow) differ.
 *
 * @param ruleContext The ESLint rule context.
 * @param node The ObjectExpression node representing the style object to be processed.
 */
export const processZeroUnitInStyleObject = (ruleContext: Rule.RuleContext, node: TSESTree.ObjectExpression): void => {
  node.properties.forEach((property) => {
    if (property.type !== 'Property') {
      return;
    }

    const propertyName = getPropertyName(property);

    // Custom props (`vars: { '--gap': '0px' }`, `globalStyle(':root', …)`) hold raw token streams: `0` and `0px` are different tokens & rewrite can invalidate consuming expressions such as calc(1rem + var(--gap)).
    // propertyName === null means an unresolvable computed key — unknown context
    if (propertyName === null || propertyName.startsWith('--')) {
      if (property.value.type === 'ObjectExpression') {
        processZeroUnitInStyleObject(ruleContext, property.value);
      }
      return;
    }

    // Process direct string literal values
    if (
      property.value.type === 'Literal' &&
      typeof property.value.value === 'string' &&
      ZERO_VALUE_WITH_UNIT_REGEX.test(property.value.value) &&
      !MEANING_CHANGING_ZERO_PROPERTIES.has(propertyName)
    ) {
      ruleContext.report({
        node: property.value,
        messageId: 'noZeroUnit',
        fix: (fixer) => fixer.replaceText(property.value, "'0'"),
      });
    }

    // Process nested objects (selectors, media queries, etc.)
    if (property.value.type === 'ObjectExpression') {
      processZeroUnitInStyleObject(ruleContext, property.value);
    }
  });
};

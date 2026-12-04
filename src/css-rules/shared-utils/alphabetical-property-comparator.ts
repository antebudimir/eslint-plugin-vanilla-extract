import { createShorthandAwareComparator } from './compare-shorthand-aware.js';
import { getPropertyNameForSorting } from './property-separator.js';
import type { TSESTree } from '@typescript-eslint/utils';

/**
 * Compares two CSS properties alphabetically.
 * @param firstProperty The first property to compare.
 * @param secondProperty The second property to compare.
 * @returns A number indicating the relative order of the properties (-1, 0, or 1).
 */
const comparePropertiesAlphabeticallyBase = (
  firstProperty: TSESTree.Property,
  secondProperty: TSESTree.Property,
): number => {
  const firstName = getPropertyNameForSorting(firstProperty);
  const secondName = getPropertyNameForSorting(secondProperty);

  // Special handling for 'src' property - it should always come first (relates to font face APIs only)
  if (firstName === 'src') {
    return -1;
  }
  if (secondName === 'src') {
    return 1;
  }

  return firstName.localeCompare(secondName);
};

/**
 * Shorthand-aware comparator that enforces the shorthand constraint as a hard override.
 * Shorthands must always appear before their longhands, regardless of alphabetical order.
 */
export const comparePropertiesAlphabetically = createShorthandAwareComparator(
  comparePropertiesAlphabeticallyBase,
  getPropertyNameForSorting,
);

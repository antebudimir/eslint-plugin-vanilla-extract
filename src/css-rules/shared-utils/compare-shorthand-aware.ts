import { compareShorthandRelationship } from './shorthand-map.js';

/**
 * Creates a comparator function that enforces the shorthand constraint as a hard override.
 *
 * The returned comparator checks if one property is a shorthand of the other before
 * applying the existing ordering logic. If a shorthand relationship exists, the shorthand
 * always comes first regardless of the existing comparator's result.
 *
 * @param existingComparator - The original comparator function to fall back to
 * @param getName - A function that extracts the property name from the item being compared
 * @returns A new comparator function that respects shorthand ordering
 *
 * @example
 * const originalComparator = (a, b) => a.priority - b.priority;
 * const shorthandAwareComparator = createShorthandAwareComparator(
 *   originalComparator,
 *   (item) => item.name
 * );
 *
 * // Now shorthandAwareComparator will always place shorthands before their longhands,
 * // falling back to priority comparison when there's no shorthand relationship.
 */
export function createShorthandAwareComparator<T>(
  existingComparator: (a: T, b: T) => number,
  getName: (item: T) => string,
): (a: T, b: T) => number {
  return (a: T, b: T) => {
    const shorthandResult = compareShorthandRelationship(getName(a), getName(b));
    if (shorthandResult !== 0) {
      return shorthandResult;
    }
    return existingComparator(a, b);
  };
}

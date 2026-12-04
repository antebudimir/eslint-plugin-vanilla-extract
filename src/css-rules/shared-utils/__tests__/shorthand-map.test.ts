import { describe, it, expect } from 'vitest';
import { createShorthandAwareComparator } from '../compare-shorthand-aware.js';
import { compareShorthandRelationship, SHORTHAND_TO_LONGHANDS } from '../shorthand-map.js';

describe('shorthand-map', () => {
  describe('compareShorthandRelationship', () => {
    // Scenario 1: Direct shorthand→longhand
    it('should return -1 when first is a shorthand of second (inset → top)', () => {
      expect(compareShorthandRelationship('inset', 'top')).toBe(-1);
    });

    // Scenario 2: Reverse (longhand→shorthand)
    it('should return 1 when second is a shorthand of first (top → inset)', () => {
      expect(compareShorthandRelationship('top', 'inset')).toBe(1);
    });

    // Scenario 3: No relationship
    it('should return 0 when there is no shorthand relationship (margin vs padding)', () => {
      expect(compareShorthandRelationship('margin', 'padding')).toBe(0);
    });

    // Scenario 4: Nested shorthand (transitive)
    it('should return -1 for nested shorthand (border → borderTopWidth)', () => {
      expect(compareShorthandRelationship('border', 'borderTopWidth')).toBe(-1);
    });

    // Scenario 5: Cross-group (the reported bug)
    it('should return -1 for cross-group shorthand (font → lineHeight)', () => {
      expect(compareShorthandRelationship('font', 'lineHeight')).toBe(-1);
    });

    // Scenario 6: Both are shorthands, unrelated
    it('should return 0 when both are shorthands but unrelated (margin vs padding)', () => {
      expect(compareShorthandRelationship('margin', 'padding')).toBe(0);
    });

    // Scenario 7: Same property
    it('should return 0 when comparing the same property', () => {
      expect(compareShorthandRelationship('font', 'font')).toBe(0);
    });

    // Scenario 8: Alphabetical inversion (reported bug)
    it('should return 1 when second is a shorthand of first (alignItems → placeItems)', () => {
      expect(compareShorthandRelationship('alignItems', 'placeItems')).toBe(1);
    });

    // Scenario 9: Both shorthand and longhand
    it('should return -1 when first is a shorthand of second (borderTop → borderTopWidth)', () => {
      expect(compareShorthandRelationship('borderTop', 'borderTopWidth')).toBe(-1);
    });

    // Additional edge cases
    it('should handle flexFlow → flexDirection', () => {
      expect(compareShorthandRelationship('flexFlow', 'flexDirection')).toBe(-1);
    });

    it('should handle placeItems → alignItems', () => {
      expect(compareShorthandRelationship('placeItems', 'alignItems')).toBe(-1);
    });

    it('should handle gap → rowGap', () => {
      expect(compareShorthandRelationship('gap', 'rowGap')).toBe(-1);
    });

    it('should handle border → borderWidth', () => {
      expect(compareShorthandRelationship('border', 'borderWidth')).toBe(-1);
    });

    it('should handle padding → paddingTop', () => {
      expect(compareShorthandRelationship('padding', 'paddingTop')).toBe(-1);
    });

    it('should handle margin → marginTop', () => {
      expect(compareShorthandRelationship('margin', 'marginTop')).toBe(-1);
    });

    it('should handle animation → animationDuration', () => {
      expect(compareShorthandRelationship('animation', 'animationDuration')).toBe(-1);
    });

    it('should handle transition → transitionDuration', () => {
      expect(compareShorthandRelationship('transition', 'transitionDuration')).toBe(-1);
    });

    it('should handle listStyle → listStyleType', () => {
      expect(compareShorthandRelationship('listStyle', 'listStyleType')).toBe(-1);
    });

    it('should handle outline → outlineWidth', () => {
      expect(compareShorthandRelationship('outline', 'outlineWidth')).toBe(-1);
    });

    it('should handle textDecoration → textDecorationColor', () => {
      expect(compareShorthandRelationship('textDecoration', 'textDecorationColor')).toBe(-1);
    });

    it('should handle background → backgroundColor', () => {
      expect(compareShorthandRelationship('background', 'backgroundColor')).toBe(-1);
    });

    it('should handle overflow → overflowX', () => {
      expect(compareShorthandRelationship('overflow', 'overflowX')).toBe(-1);
    });

    it('should handle grid → gridTemplate', () => {
      expect(compareShorthandRelationship('grid', 'gridTemplate')).toBe(-1);
    });

    it('should handle gridArea → gridRowStart', () => {
      expect(compareShorthandRelationship('gridArea', 'gridRowStart')).toBe(-1);
    });

    it('should handle columns → columnCount', () => {
      expect(compareShorthandRelationship('columns', 'columnCount')).toBe(-1);
    });

    it('should handle columnRule → columnRuleWidth', () => {
      expect(compareShorthandRelationship('columnRule', 'columnRuleWidth')).toBe(-1);
    });

    it('should handle insetBlock → insetBlockStart', () => {
      expect(compareShorthandRelationship('insetBlock', 'insetBlockStart')).toBe(-1);
    });

    it('should handle insetInline → insetInlineStart', () => {
      expect(compareShorthandRelationship('insetInline', 'insetInlineStart')).toBe(-1);
    });

    it('should handle marginBlock → marginBlockStart', () => {
      expect(compareShorthandRelationship('marginBlock', 'marginBlockStart')).toBe(-1);
    });

    it('should handle marginInline → marginInlineStart', () => {
      expect(compareShorthandRelationship('marginInline', 'marginInlineStart')).toBe(-1);
    });

    it('should handle paddingBlock → paddingBlockStart', () => {
      expect(compareShorthandRelationship('paddingBlock', 'paddingBlockStart')).toBe(-1);
    });

    it('should handle paddingInline → paddingInlineStart', () => {
      expect(compareShorthandRelationship('paddingInline', 'paddingInlineStart')).toBe(-1);
    });

    it('should handle borderBlock → borderBlockStart', () => {
      expect(compareShorthandRelationship('borderBlock', 'borderBlockStart')).toBe(-1);
    });

    it('should handle borderInline → borderInlineStart', () => {
      expect(compareShorthandRelationship('borderInline', 'borderInlineStart')).toBe(-1);
    });

    it('should handle scrollMargin → scrollMarginTop', () => {
      expect(compareShorthandRelationship('scrollMargin', 'scrollMarginTop')).toBe(-1);
    });

    it('should handle scrollPadding → scrollPaddingTop', () => {
      expect(compareShorthandRelationship('scrollPadding', 'scrollPaddingTop')).toBe(-1);
    });

    it('should handle overscrollBehavior → overscrollBehaviorX', () => {
      expect(compareShorthandRelationship('overscrollBehavior', 'overscrollBehaviorX')).toBe(-1);
    });

    it('should handle placeContent → alignContent', () => {
      expect(compareShorthandRelationship('placeContent', 'alignContent')).toBe(-1);
    });

    it('should handle placeSelf → alignSelf', () => {
      expect(compareShorthandRelationship('placeSelf', 'alignSelf')).toBe(-1);
    });

    it('should handle fontVariant → fontVariantLigatures', () => {
      expect(compareShorthandRelationship('fontVariant', 'fontVariantLigatures')).toBe(-1);
    });
  });

  describe('SHORTHAND_TO_LONGHANDS map', () => {
    it('should contain all expected shorthands', () => {
      const expectedShorthands = [
        'inset',
        'insetBlock',
        'insetInline',
        'flex',
        'flexFlow',
        'grid',
        'gridArea',
        'gridTemplate',
        'gridRow',
        'gridColumn',
        'placeContent',
        'placeItems',
        'placeSelf',
        'gap',
        'columns',
        'columnRule',
        'transition',
        'margin',
        'marginBlock',
        'marginInline',
        'outline',
        'border',
        'borderTop',
        'borderRight',
        'borderBottom',
        'borderLeft',
        'borderWidth',
        'borderStyle',
        'borderColor',
        'borderRadius',
        'borderImage',
        'borderBlock',
        'borderInline',
        'background',
        'padding',
        'paddingBlock',
        'paddingInline',
        'overflow',
        'overscrollBehavior',
        'scrollMargin',
        'scrollPadding',
        'listStyle',
        'animation',
        'textDecoration',
        'font',
        'fontVariant',
      ];

      expectedShorthands.forEach((shorthand) => {
        expect(SHORTHAND_TO_LONGHANDS.has(shorthand)).toBe(true);
      });
    });

    it('should have non-empty longhand sets for all shorthands', () => {
      SHORTHAND_TO_LONGHANDS.forEach((longhands) => {
        expect(longhands.size).toBeGreaterThan(0);
      });
    });

    it('should include lineHeight in font longhands', () => {
      const fontLonghands = SHORTHAND_TO_LONGHANDS.get('font');
      expect(fontLonghands).toBeDefined();
      expect(fontLonghands?.has('lineHeight')).toBe(true);
    });

    it('should include top, right, bottom, left in inset longhands', () => {
      const insetLonghands = SHORTHAND_TO_LONGHANDS.get('inset');
      expect(insetLonghands).toBeDefined();
      expect(insetLonghands?.has('top')).toBe(true);
      expect(insetLonghands?.has('right')).toBe(true);
      expect(insetLonghands?.has('bottom')).toBe(true);
      expect(insetLonghands?.has('left')).toBe(true);
    });

    it('should include alignItems and justifyItems in placeItems longhands', () => {
      const placeItemsLonghands = SHORTHAND_TO_LONGHANDS.get('placeItems');
      expect(placeItemsLonghands).toBeDefined();
      expect(placeItemsLonghands?.has('alignItems')).toBe(true);
      expect(placeItemsLonghands?.has('justifyItems')).toBe(true);
    });

    it('should include flexDirection and flexWrap in flexFlow longhands', () => {
      const flexFlowLonghands = SHORTHAND_TO_LONGHANDS.get('flexFlow');
      expect(flexFlowLonghands).toBeDefined();
      expect(flexFlowLonghands?.has('flexDirection')).toBe(true);
      expect(flexFlowLonghands?.has('flexWrap')).toBe(true);
    });
  });

  describe('createShorthandAwareComparator', () => {
    it('should return shorthand result when there is a shorthand relationship', () => {
      const mockComparator = () => 0;
      const getName = (item: { name: string }) => item.name;
      const shorthandAwareComparator = createShorthandAwareComparator(mockComparator, getName);

      // inset is a shorthand of top, so inset should come first
      expect(shorthandAwareComparator({ name: 'inset' }, { name: 'top' })).toBe(-1);
      expect(shorthandAwareComparator({ name: 'top' }, { name: 'inset' })).toBe(1);
    });

    it('should fall through to existing comparator when there is no shorthand relationship', () => {
      const mockComparator = (a: { priority: number }, b: { priority: number }) => a.priority - b.priority;
      const getName = () => 'dummy';
      const shorthandAwareComparator = createShorthandAwareComparator(mockComparator, getName);

      // No shorthand relationship, so fall through to priority comparison
      expect(shorthandAwareComparator({ priority: 1 }, { priority: 2 })).toBe(-1);
      expect(shorthandAwareComparator({ priority: 2 }, { priority: 1 })).toBe(1);
      expect(shorthandAwareComparator({ priority: 1 }, { priority: 1 })).toBe(0);
    });

    it('should prioritize shorthand constraint over existing comparator', () => {
      const mockComparator = () => 1; // Always returns 1
      const getName = (item: { name: string }) => item.name;
      const shorthandAwareComparator = createShorthandAwareComparator(mockComparator, getName);

      // Even though mockComparator returns 1, shorthand constraint should override
      expect(shorthandAwareComparator({ name: 'inset' }, { name: 'top' })).toBe(-1);
    });

    it('should work with complex objects', () => {
      interface Property {
        name: string;
        priority: number;
      }

      const mockComparator = (a: Property, b: Property) => a.priority - b.priority;
      const getName = (item: Property) => item.name;
      const shorthandAwareComparator = createShorthandAwareComparator(mockComparator, getName);

      // Shorthand constraint takes precedence
      expect(shorthandAwareComparator({ name: 'font', priority: 10 }, { name: 'lineHeight', priority: 1 })).toBe(-1);

      // No shorthand relationship, fall through to priority
      expect(shorthandAwareComparator({ name: 'margin', priority: 1 }, { name: 'padding', priority: 2 })).toBe(-1);
    });

    it('should handle multiple shorthand relationships in a sort', () => {
      interface Property {
        name: string;
        priority: number;
      }

      const mockComparator = (a: Property, b: Property) => a.priority - b.priority;
      const getName = (item: Property) => item.name;
      const shorthandAwareComparator = createShorthandAwareComparator(mockComparator, getName);

      const properties = [
        { name: 'top', priority: 1 },
        { name: 'inset', priority: 2 },
        { name: 'right', priority: 3 },
        { name: 'bottom', priority: 4 },
        { name: 'left', priority: 5 },
      ];

      const sorted = [...properties].sort(shorthandAwareComparator);

      // inset should come first (shorthand), then the longhands in priority order
      expect(sorted[0]?.name).toBe('inset');
      expect(sorted[1]?.name).toBe('top');
      expect(sorted[2]?.name).toBe('right');
      expect(sorted[3]?.name).toBe('bottom');
      expect(sorted[4]?.name).toBe('left');
    });
  });
});

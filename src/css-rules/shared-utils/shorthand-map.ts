/**
 * CSS shorthands MUST appear before their longhands.
 *
 * If a shorthand appears after a longhand, it overrides the longhand,
 * changing the resulting styles. This is a hard constraint that
 * overrides all other ordering rules (group, alphabetical, custom).
 *
 * Example:
 *   { top: 10, inset: 0 }  → inset overrides top, top is ignored
 *   { inset: 0, top: 10 }  → top applies after inset, both take effect
 *
 * This map defines all CSS shorthand properties and their longhand equivalents.
 * All property names are in camelCase to match vanilla-extract's property naming.
 */

/**
 * Map of shorthand property names to the set of longhand properties they reset.
 *
 * @example
 * SHORTHAND_TO_LONGHANDS.get('inset') // Set { 'top', 'right', 'bottom', 'left' }
 */
export const SHORTHAND_TO_LONGHANDS = new Map<string, Set<string>>([
  // Position shorthands
  ['inset', new Set(['top', 'right', 'bottom', 'left'])],
  ['insetBlock', new Set(['insetBlockStart', 'insetBlockEnd'])],
  ['insetInline', new Set(['insetInlineStart', 'insetInlineEnd'])],

  // Flex shorthands
  ['flex', new Set(['flexBasis', 'flexDirection', 'flexGrow', 'flexShrink', 'flexWrap'])],
  ['flexFlow', new Set(['flexDirection', 'flexWrap'])],

  // Grid shorthands
  [
    'grid',
    new Set([
      'gridArea',
      'gridTemplate',
      'gridTemplateAreas',
      'gridTemplateRows',
      'gridTemplateColumns',
      'gridRow',
      'gridRowStart',
      'gridRowEnd',
      'gridColumn',
      'gridColumnStart',
      'gridColumnEnd',
      'gridAutoRows',
      'gridAutoColumns',
      'gridAutoFlow',
      'gridGap',
      'gridRowGap',
      'gridColumnGap',
    ]),
  ],
  ['gridArea', new Set(['gridRowStart', 'gridColumnStart', 'gridRowEnd', 'gridColumnEnd'])],
  ['gridTemplate', new Set(['gridTemplateRows', 'gridTemplateColumns', 'gridTemplateAreas'])],
  ['gridRow', new Set(['gridRowStart', 'gridRowEnd'])],
  ['gridColumn', new Set(['gridColumnStart', 'gridColumnEnd'])],

  // Alignment shorthands
  ['placeContent', new Set(['alignContent', 'justifyContent'])],
  ['placeItems', new Set(['alignItems', 'justifyItems'])],
  ['placeSelf', new Set(['alignSelf', 'justifySelf'])],
  ['gap', new Set(['rowGap', 'columnGap'])],

  // Columns shorthands
  [
    'columns',
    new Set([
      'columnFill',
      'columnRule',
      'columnRuleWidth',
      'columnRuleStyle',
      'columnRuleColor',
      'columnSpan',
      'columnCount',
      'columnWidth',
    ]),
  ],
  ['columnRule', new Set(['columnRuleWidth', 'columnRuleStyle', 'columnRuleColor'])],

  // Transition shorthand
  [
    'transition',
    new Set([
      'transitionDelay',
      'transitionDuration',
      'transitionProperty',
      'transitionTimingFunction',
      'transitionBehavior',
    ]),
  ],

  // Margin shorthands
  [
    'margin',
    new Set([
      'marginTop',
      'marginRight',
      'marginBottom',
      'marginLeft',
      'marginBlock',
      'marginBlockStart',
      'marginBlockEnd',
      'marginInline',
      'marginInlineStart',
      'marginInlineEnd',
      'marginTrim',
    ]),
  ],
  ['marginBlock', new Set(['marginBlockStart', 'marginBlockEnd'])],
  ['marginInline', new Set(['marginInlineStart', 'marginInlineEnd'])],

  // Outline shorthand
  ['outline', new Set(['outlineOffset', 'outlineWidth', 'outlineStyle', 'outlineColor'])],

  // Border shorthands
  [
    'border',
    new Set([
      'borderTop',
      'borderRight',
      'borderBottom',
      'borderLeft',
      'borderWidth',
      'borderTopWidth',
      'borderRightWidth',
      'borderBottomWidth',
      'borderLeftWidth',
      'borderStyle',
      'borderTopStyle',
      'borderRightStyle',
      'borderBottomStyle',
      'borderLeftStyle',
      'borderRadius',
      'borderTopLeftRadius',
      'borderTopRightRadius',
      'borderBottomLeftRadius',
      'borderBottomRightRadius',
      'borderStartStartRadius',
      'borderStartEndRadius',
      'borderEndStartRadius',
      'borderEndEndRadius',
      'borderColor',
      'borderTopColor',
      'borderRightColor',
      'borderBottomColor',
      'borderLeftColor',
      'borderImage',
      'borderImageSource',
      'borderImageWidth',
      'borderImageOutset',
      'borderImageRepeat',
      'borderImageSlice',
      'borderBlock',
      'borderBlockStart',
      'borderBlockEnd',
      'borderBlockWidth',
      'borderBlockStyle',
      'borderBlockColor',
      'borderInline',
      'borderInlineStart',
      'borderInlineEnd',
      'borderInlineWidth',
      'borderInlineStyle',
      'borderInlineColor',
    ]),
  ],
  ['borderTop', new Set(['borderTopWidth', 'borderTopStyle', 'borderTopColor'])],
  ['borderRight', new Set(['borderRightWidth', 'borderRightStyle', 'borderRightColor'])],
  ['borderBottom', new Set(['borderBottomWidth', 'borderBottomStyle', 'borderBottomColor'])],
  ['borderLeft', new Set(['borderLeftWidth', 'borderLeftStyle', 'borderLeftColor'])],
  ['borderWidth', new Set(['borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth'])],
  ['borderStyle', new Set(['borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle'])],
  ['borderColor', new Set(['borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor'])],
  [
    'borderRadius',
    new Set([
      'borderTopLeftRadius',
      'borderTopRightRadius',
      'borderBottomLeftRadius',
      'borderBottomRightRadius',
      'borderStartStartRadius',
      'borderStartEndRadius',
      'borderEndStartRadius',
      'borderEndEndRadius',
    ]),
  ],
  [
    'borderImage',
    new Set(['borderImageSource', 'borderImageWidth', 'borderImageOutset', 'borderImageRepeat', 'borderImageSlice']),
  ],
  [
    'borderBlock',
    new Set(['borderBlockStart', 'borderBlockEnd', 'borderBlockWidth', 'borderBlockStyle', 'borderBlockColor']),
  ],
  ['borderBlockStart', new Set(['borderBlockWidth', 'borderBlockStyle', 'borderBlockColor'])],
  ['borderBlockEnd', new Set(['borderBlockWidth', 'borderBlockStyle', 'borderBlockColor'])],
  [
    'borderInline',
    new Set(['borderInlineStart', 'borderInlineEnd', 'borderInlineWidth', 'borderInlineStyle', 'borderInlineColor']),
  ],
  ['borderInlineStart', new Set(['borderInlineWidth', 'borderInlineStyle', 'borderInlineColor'])],
  ['borderInlineEnd', new Set(['borderInlineWidth', 'borderInlineStyle', 'borderInlineColor'])],

  // Background shorthand
  [
    'background',
    new Set([
      'backgroundAttachment',
      'backgroundClip',
      'backgroundColor',
      'backgroundImage',
      'backgroundOrigin',
      'backgroundPosition',
      'backgroundRepeat',
      'backgroundSize',
      'backgroundBlendMode',
    ]),
  ],

  // Padding shorthands
  [
    'padding',
    new Set([
      'paddingTop',
      'paddingRight',
      'paddingBottom',
      'paddingLeft',
      'paddingBlock',
      'paddingBlockStart',
      'paddingBlockEnd',
      'paddingInline',
      'paddingInlineStart',
      'paddingInlineEnd',
    ]),
  ],
  ['paddingBlock', new Set(['paddingBlockStart', 'paddingBlockEnd'])],
  ['paddingInline', new Set(['paddingInlineStart', 'paddingInlineEnd'])],

  // Overflow shorthand
  [
    'overflow',
    new Set([
      'overflowX',
      'overflowY',
      'overflowBlock',
      'overflowInline',
      'overflowClipMargin',
      'overflowAnchor',
      'overflowWrap',
    ]),
  ],
  ['overscrollBehavior', new Set(['overscrollBehaviorX', 'overscrollBehaviorY'])],

  // Scroll shorthands
  [
    'scrollMargin',
    new Set([
      'scrollMarginTop',
      'scrollMarginRight',
      'scrollMarginBottom',
      'scrollMarginLeft',
      'scrollMarginBlock',
      'scrollMarginBlockStart',
      'scrollMarginBlockEnd',
      'scrollMarginInline',
      'scrollMarginInlineStart',
      'scrollMarginInlineEnd',
    ]),
  ],
  ['scrollMarginBlock', new Set(['scrollMarginBlockStart', 'scrollMarginBlockEnd'])],
  ['scrollMarginInline', new Set(['scrollMarginInlineStart', 'scrollMarginInlineEnd'])],
  [
    'scrollPadding',
    new Set([
      'scrollPaddingTop',
      'scrollPaddingRight',
      'scrollPaddingBottom',
      'scrollPaddingLeft',
      'scrollPaddingBlock',
      'scrollPaddingBlockStart',
      'scrollPaddingBlockEnd',
      'scrollPaddingInline',
      'scrollPaddingInlineStart',
      'scrollPaddingInlineEnd',
    ]),
  ],
  ['scrollPaddingBlock', new Set(['scrollPaddingBlockStart', 'scrollPaddingBlockEnd'])],
  ['scrollPaddingInline', new Set(['scrollPaddingInlineStart', 'scrollPaddingInlineEnd'])],

  // List style shorthand
  ['listStyle', new Set(['listStyleType', 'listStylePosition', 'listStyleImage'])],

  // Animation shorthand
  [
    'animation',
    new Set([
      'animationName',
      'animationDuration',
      'animationTimingFunction',
      'animationDelay',
      'animationIterationCount',
      'animationDirection',
      'animationFillMode',
      'animationPlayState',
    ]),
  ],

  // Text decoration shorthand
  [
    'textDecoration',
    new Set([
      'textDecorationColor',
      'textDecorationLine',
      'textDecorationStyle',
      'textDecorationThickness',
      'textDecorationSkipInk',
    ]),
  ],

  // Font shorthand
  [
    'font',
    new Set([
      'fontFamily',
      'fontSize',
      'fontSizeAdjust',
      'fontStretch',
      'fontWeight',
      'fontSmoothing',
      'osxFontSmoothing',
      'fontVariant',
      'fontStyle',
      'fontFeatureSettings',
      'fontKerning',
      'fontOpticalSizing',
      'lineHeight',
    ]),
  ],
  [
    'fontVariant',
    new Set([
      'fontVariantLigatures',
      'fontVariantCaps',
      'fontVariantNumeric',
      'fontVariantEastAsian',
      'fontVariantAlternates',
    ]),
  ],
]);

/**
 * Compares two CSS properties to determine if one is a shorthand of the other.
 *
 * Returns:
 *   - -1 if `first` is a shorthand of `second` (first should come first)
 *   -  1 if `second` is a shorthand of `first` (second should come first)
 *   -  0 if there is no direct shorthand relationship (fall through to other ordering logic)
 *
 * @param first - The first property name (camelCase)
 * @param second - The second property name (camelCase)
 * @returns -1, 0, or 1 indicating the relative order
 *
 * @example
 * compareShorthandRelationship('inset', 'top')    // -1 (inset is shorthand of top)
 * compareShorthandRelationship('top', 'inset')    // 1  (inset is shorthand of top)
 * compareShorthandRelationship('margin', 'padding') // 0 (no relationship)
 */
export function compareShorthandRelationship(first: string, second: string): -1 | 0 | 1 {
  const longhandsOfFirst = SHORTHAND_TO_LONGHANDS.get(first);
  if (longhandsOfFirst?.has(second)) {
    return -1; // first is a shorthand of second → first goes first
  }

  const longhandsOfSecond = SHORTHAND_TO_LONGHANDS.get(second);
  if (longhandsOfSecond?.has(first)) {
    return 1; // second is a shorthand of first → second goes first
  }

  return 0; // no direct relationship → fall through to existing logic
}

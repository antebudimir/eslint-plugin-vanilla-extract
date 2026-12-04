import tsParser from '@typescript-eslint/parser';
import { run } from 'eslint-vitest-rule-tester';
import concentricOrderRule from '../rule-definition.js';

run({
  name: 'vanilla-extract/concentric-order/style',
  rule: concentricOrderRule,
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
  },
  valid: [
    // Basic style object with concentric ordering
    `
      import { style } from '@vanilla-extract/css';
      
      const myStyle = style({
        boxSizing: 'border-box',
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        alignItems: 'center',
        transform: 'none',
        opacity: 1,
        margin: '1rem',
        border: '1px solid black',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        backgroundColor: 'red',
        padding: '2rem',
        width: '10rem',
        height: '10rem',
        color: 'blue',
        fontSize: '16rem'
      });
    `,

    // Style with nested selectors
    `
      import { style } from '@vanilla-extract/css';
      
      const myStyle = style({
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'red',
        color: 'blue',
        
        selectors: {
          '&:hover': {
            position: 'relative',
            opacity: 0.8,
            backgroundColor: 'blue',
            color: 'white'
          }
        }
      });
    `,
  ],
  invalid: [
    // Basic style object with incorrect ordering
    {
      code: `
        import { style } from '@vanilla-extract/css';
        const myStyle = style({
          color: 'blue',
          width: '10rem',
          display: 'flex',
          backgroundColor: 'red',
          margin: '1rem',
          position: 'relative'
        });
      `,
      errors: [{ messageId: 'incorrectOrder' }],
      output: `
        import { style } from '@vanilla-extract/css';
        const myStyle = style({
          position: 'relative',
          display: 'flex',
          margin: '1rem',
          backgroundColor: 'red',
          width: '10rem',
          color: 'blue'
        });
      `,
    },

    // Style with nested selectors having incorrect ordering
    {
      code: `
        import { style } from '@vanilla-extract/css';
        const myStyle = style({
          color: 'blue',
          display: 'flex',
          backgroundColor: 'red',
          position: 'relative',

          selectors: {
            '&:hover': {
              color: 'white',
              position: 'relative',
              backgroundColor: 'blue'
            }
          }
        });
      `,
      errors: [{ messageId: 'incorrectOrder' }, { messageId: 'incorrectOrder' }],
      output: `
        import { style } from '@vanilla-extract/css';
        const myStyle = style({
          position: 'relative',
          display: 'flex',
          backgroundColor: 'red',
          color: 'blue',

          selectors: {
            '&:hover': {
              position: 'relative',
              backgroundColor: 'blue',
              color: 'white'
            }
          }
        });
      `,
    },

    // Regression test for issue #19: shorthand must come before longhand
    // inset is a shorthand of top, right, bottom, left
    {
      code: `
        import { style } from '@vanilla-extract/css';
        export const a = style({ top: 10, inset: 0 });
      `,
      errors: [{ messageId: 'incorrectOrder' }],
      output: `
        import { style } from '@vanilla-extract/css';
        export const a = style({ inset: 0, top: 10 });
      `,
    },

    // flexFlow is a shorthand of flexDirection and flexWrap
    {
      code: `
        import { style } from '@vanilla-extract/css';
        export const b = style({ flexDirection: 'row', flexWrap: 'wrap', flexFlow: 'row wrap' });
      `,
      errors: [{ messageId: 'incorrectOrder' }],
      output: `
        import { style } from '@vanilla-extract/css';
        export const b = style({ flexFlow: 'row wrap', flexDirection: 'row', flexWrap: 'wrap' });
      `,
    },

    // placeItems is a shorthand of alignItems and justifyItems
    {
      code: `
        import { style } from '@vanilla-extract/css';
        export const c = style({ alignItems: 'start', placeItems: 'center' });
      `,
      errors: [{ messageId: 'incorrectOrder' }],
      output: `
        import { style } from '@vanilla-extract/css';
        export const c = style({ placeItems: 'center', alignItems: 'start' });
      `,
    },

    // font is a shorthand that includes lineHeight
    {
      code: `
        import { style } from '@vanilla-extract/css';
        export const d = style({ lineHeight: 2, font: '12px Arial' });
      `,
      errors: [{ messageId: 'incorrectOrder' }],
      output: `
        import { style } from '@vanilla-extract/css';
        export const d = style({ font: '12px Arial', lineHeight: 2 });
      `,
    },
  ],
});

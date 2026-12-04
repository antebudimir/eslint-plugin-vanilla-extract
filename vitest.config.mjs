import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    pool: 'threads',
    poolOptions: {
      threads: {
        maxThreads: 4,
        minThreads: 1,
      },
    },
    testTimeout: 10000,
    hookTimeout: 10000,
    coverage: {
      provider: 'v8',
      reporter: ['html', 'json', 'lcov', 'text'],
      reportsDirectory: './coverage/vitest-reports',
      include: ['src/css-rules/**/*.ts'],
      exclude: ['src/**/*.css.ts', 'src/**/*index.ts', 'src/**/*types.ts'],
    },
    reporters: [
      'default',
      ['json', { outputFile: './coverage/vitest-results/vitest-results.json' }],
      ['junit', { outputFile: './coverage/vitest-results/vitest-results.xml' }],
    ],
    environment: 'node',
    include: ['src/**/*.test.ts'],
    globals: true,
  },
});

#!/usr/bin/env node
// Pack-install test: builds, packs, and installs the published artifact into a scratch project, then asserts the plugin lints and fixes correctly. This catches the v2.0.3 bug class where dist/ was stale relative to src/ and the published tarball didn't match the test suite.

// Temp dirs are created with mkdtempSync, which returns the actual unique path (prefix + random suffix) — always use the return value as the cwd.
import { execSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');

// Constants co-located with the config to prevent drift
const RULE_ID = 'vanilla-extract/no-zero-unit';
const MESSAGE_ID = 'noZeroUnit';

// Smoke fixture: 5 fixable zero-unit violations, 4 protected lines
const SMOKE_FIXTURE = `import { style } from '@vanilla-extract/css';

export const a = style({
  flex: '0px',
  gridTemplateRows: '0fr',
  gridAutoRows: '0fr',
  vars: { '--gap': '0px' },
  margin: '0px',
  flexBasis: '0px',
  flexGrow: '0px',
  padding: '0PX',
});

const prop = 'margin';
export const b = style({
  [prop]: { marginTop: '0px' },
});
`;

// Expected post-fix snapshot: 5 values rewritten to '0', 4 protected lines unchanged
const EXPECTED_POST_FIX = `import { style } from '@vanilla-extract/css';

export const a = style({
  flex: '0px',
  gridTemplateRows: '0fr',
  gridAutoRows: '0fr',
  vars: { '--gap': '0px' },
  margin: '0',
  flexBasis: '0',
  flexGrow: '0',
  padding: '0',
});

const prop = 'margin';
export const b = style({
  [prop]: { marginTop: '0' },
});
`;

// Expected line numbers for the 5 warnings (1-indexed, matching ESLint output). Derived from actual --format json output: margin:8, flexBasis:9, flexGrow:10, padding:11, nested marginTop:16
const EXPECTED_LINES = new Set([8, 9, 10, 11, 16]);

// ESLint flat config for the scratch project
const ESLINT_CONFIG = `export default [
  {
    files: ['*.ts'],
    plugins: { 'vanilla-extract': (await import('@antebudimir/eslint-plugin-vanilla-extract')).default },
    rules: {
      '${RULE_ID}': 'warn',
    },
  },
];
`;

// Temp dirs (cwd-relative for cross-platform compatibility). Created lazily with mkdtempSync, which returns the actual unique path (prefix + random suffix).
let packDir;
let scratchDir;

try {
  console.log('=== Pack-install test ===\n');

  // Helper: run command using execSync with shell (works in CI)
  const runCommand = (cmd, options = {}) => {
    return execSync(cmd, { ...options, shell: true });
  };

  // Step 1: Clean build (never reuse cached dist)
  console.log('Step 1: Clean build...');
  const distPath = join(repoRoot, 'dist');
  if (existsSync(distPath)) {
    rmSync(distPath, { recursive: true, force: true });
  }
  runCommand('pnpm run build', { cwd: repoRoot, stdio: 'inherit' });
  console.log('Build complete.\n');

  // Step 2: Stale-dist trap (grep for the i flag on the compiled regex)
  console.log('Step 2: Stale-dist check...');
  const compiledProcessor = join(repoRoot, 'dist/css-rules/no-zero-unit/zero-unit-processor.js');
  const compiledContent = readFileSync(compiledProcessor, 'utf-8');
  if (!compiledContent.match(/ZERO_VALUE_WITH_UNIT_REGEX\s*=\s*\/.*\/i/)) {
    console.error('FAIL: compiled regex lost the i flag — check src/css-rules/no-zero-unit/zero-unit-processor.ts');
    process.exit(1);
  }
  console.log('Stale-dist check passed.\n');

  // Step 3: Pack the artifact
  console.log('Step 3: Pack artifact...');
  packDir = mkdtempSync(join(repoRoot, '.tmp-pack-'));
  runCommand(`pnpm pack --pack-destination ${packDir}`, { cwd: repoRoot, stdio: 'inherit' });
  const tarballs = readdirSync(packDir).filter((f) => f.endsWith('.tgz'));
  if (tarballs.length !== 1) {
    console.error(`FAIL: expected exactly one tarball, got ${tarballs.length}`);
    process.exit(1);
  }
  const tarballPath = join(packDir, tarballs[0]);
  console.log(`Packed: ${tarballs[0]}\n`);

  // Step 4: Assert tarball filename contains version from package.json
  console.log('Step 4: Version check...');
  const packageJson = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf-8'));
  const version = packageJson.version;
  if (!tarballs[0].includes(version)) {
    console.error(`FAIL: tarball filename ${tarballs[0]} does not contain version ${version}`);
    process.exit(1);
  }
  console.log('Version check passed.\n');

  // Step 5: Create scratch project
  console.log('Step 5: Create scratch project...');
  scratchDir = mkdtempSync(join(repoRoot, 'tmp-scratch-'));
  runCommand('npm init -y', { cwd: scratchDir, stdio: 'inherit' });
  runCommand(`npm install ${tarballPath} eslint@8.57.1 @vanilla-extract/css @typescript-eslint/parser`, {
    cwd: scratchDir,
    stdio: 'inherit',
  });
  console.log('Scratch project ready.\n');

  // Step 6: Write config and fixture
  console.log('Step 6: Write config and fixture...');
  writeFileSync(join(scratchDir, 'eslint.config.mjs'), ESLINT_CONFIG);
  writeFileSync(join(scratchDir, 'smoke.ts'), SMOKE_FIXTURE);
  console.log('Config and fixture written.\n');

  // Step 7: Pre-fix assertion (exactly 5 warnings on the expected lines)
  console.log('Step 7: Pre-fix assertion...');
  const preFixOutput = runCommand('npx eslint smoke.ts --format json', {
    cwd: scratchDir,
    encoding: 'utf-8',
  });
  const preFixResult = JSON.parse(preFixOutput);
  if (preFixResult.length !== 1) {
    console.error(`FAIL: expected 1 file result, got ${preFixResult.length}`);
    process.exit(1);
  }
  const messages = preFixResult[0].messages;
  if (messages.length !== 5) {
    console.error(`FAIL: expected exactly 5 warnings, got ${messages.length}`);
    console.error(JSON.stringify(messages, null, 2));
    process.exit(1);
  }
  const reportedLines = new Set();
  for (const msg of messages) {
    if (msg.ruleId !== RULE_ID) {
      console.error(`FAIL: unexpected ruleId ${msg.ruleId}, expected ${RULE_ID}`);
      process.exit(1);
    }
    if (msg.messageId !== MESSAGE_ID) {
      console.error(`FAIL: unexpected messageId ${msg.messageId}, expected ${MESSAGE_ID}`);
      process.exit(1);
    }
    reportedLines.add(msg.line);
  }
  if (reportedLines.size !== EXPECTED_LINES.size || ![...reportedLines].every((l) => EXPECTED_LINES.has(l))) {
    console.error(
      `FAIL: reported lines ${[...reportedLines].sort()} do not match expected ${[...EXPECTED_LINES].sort()}`,
    );
    process.exit(1);
  }
  console.log('Pre-fix assertion passed (5 warnings on expected lines).\n');

  // Step 8: Post-fix assertion (byte-equality check)
  console.log('Step 8: Post-fix assertion...');
  runCommand('npx eslint smoke.ts --fix', { cwd: scratchDir, stdio: 'inherit' });
  const postFixContent = readFileSync(join(scratchDir, 'smoke.ts'), 'utf-8');
  if (postFixContent !== EXPECTED_POST_FIX) {
    console.error('FAIL: post-fix content does not match expected snapshot');
    console.error('Expected:');
    console.error(EXPECTED_POST_FIX);
    console.error('Got:');
    console.error(postFixContent);
    process.exit(1);
  }
  console.log('Post-fix assertion passed.\n');

  console.log('=== Pack-install test PASSED ✅ ===');
} finally {
  // Cleanup temp dirs
  if (packDir && existsSync(packDir)) {
    rmSync(packDir, { recursive: true, force: true });
  }
  if (scratchDir && existsSync(scratchDir)) {
    rmSync(scratchDir, { recursive: true, force: true });
  }
}

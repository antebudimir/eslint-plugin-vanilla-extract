#!/usr/bin/env node
// Regression guard for issue #20: ensures all packages imported at runtime from dist/ are declared in "dependencies" or "peerDependencies". Dev deps are never installed for consumers, so misdeclaring them causes ERR_MODULE_NOT_FOUND on plugin load.

// Statically scans dist/**/*.js for bare module specifiers in static/dynamic imports.
// Type-only imports are erased by tsc, so anything found here is a real runtime requirement.
// Usage: pnpm build && node scripts/check-runtime-deps.mjs
import { readFile, readdir } from 'node:fs/promises';
import { builtinModules } from 'node:module';
import path from 'node:path';
import process from 'node:process';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');

/**
 * Extracts bare module specifiers from ESM source text.
 * @param {string} source
 * @returns {string[]}
 */
const extractSpecifiers = (source) => {
  const specifiers = [];
  // static: import x from 'a'; import { x } from 'a'; import * as x from 'a'
  // static: export { x } from 'a'; export * from 'a'
  const staticRe = /(?:^|[\s;])(?:import|export)\s+(?:[^'"]*?\sfrom\s*)?['"]([^'"]+)['"]/g;
  // dynamic: import('a')
  const dynamicRe = /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
  for (const re of [staticRe, dynamicRe]) {
    let match;
    while ((match = re.exec(source)) !== null) {
      const specifier = match[1];
      if (specifier) specifiers.push(specifier);
    }
  }
  // side-effect imports: import 'a';
  const bareSideEffectRe = /(?:^|[\s;])import\s*['"]([^'"]+)['"]/g;
  let match;
  while ((match = bareSideEffectRe.exec(source)) !== null) {
    if (match[1]) specifiers.push(match[1]);
  }
  return specifiers;
};

/**
 * Returns the installable package name for a specifier (handles @scope/name).
 * @param {string} specifier
 * @returns {string}
 */
const packageNameFrom = (specifier) => {
  const parts = specifier.split('/');
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
};

/**
 * Recursively collects .js files under a directory
 * @param {string} dir
 * @returns {Promise<string[]>}
 */
const collectJsFiles = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Tests are excluded from the published package (see "files" in package.json) and only import dev deps, so they're not a runtime concern.
      if (entry.name === '__tests__' || entry.name === '_tests_') continue;
      files.push(...(await collectJsFiles(full)));
    } else if (entry.name.endsWith('.js') || entry.name.endsWith('.mjs')) {
      files.push(full);
    }
  }
  return files;
};

const main = async () => {
  const pkgRaw = await readFile(path.join(ROOT, 'package.json'), 'utf8');
  const pkg = JSON.parse(pkgRaw);

  const declared = new Set([
    ...Object.keys(pkg.dependencies ?? {}),
    // Peer deps are satisfied by the consumer (e.g. eslint for an ESLint plugin), so importing them at runtime is legitimate.
    ...Object.keys(pkg.peerDependencies ?? {}),
  ]);
  const devOnly = new Set(Object.keys(pkg.devDependencies ?? {}));
  const builtins = new Set(builtinModules.flatMap((m) => [m, `node:${m}`]));

  let distFiles;
  try {
    distFiles = await collectJsFiles(DIST);
  } catch {
    console.error(`FAIL: dist not found at ${DIST}. Run "pnpm build" first.`);
    process.exit(1);
  }

  if (distFiles.length === 0) {
    console.error(`FAIL: no built .js files found in ${DIST}. Run "pnpm build" first.`);
    process.exit(1);
  }

  /** @type {Map<string, Set<string>>} package name -> files importing it */
  const undeclared = new Map();
  /** @type {Map<string, Set<string>>} package name -> files importing it */
  const devDependencyImports = new Map();

  for (const file of distFiles) {
    const source = await readFile(file, 'utf8');
    for (const specifier of extractSpecifiers(source)) {
      const isRelative = specifier.startsWith('.') || path.isAbsolute(specifier);
      if (isRelative || builtins.has(specifier)) continue;

      const name = packageNameFrom(specifier);
      const relFile = path.relative(ROOT, file);

      if (!declared.has(name)) {
        const target = devOnly.has(name) ? devDependencyImports : undeclared;
        if (!target.has(name)) target.set(name, new Set());
        target.get(name).add(relFile);
      }
    }
  }

  if (undeclared.size === 0 && devDependencyImports.size === 0) {
    console.log(`Runtime dependency check passed ✔ (${distFiles.length} built files scanned)`);
    return;
  }

  console.error('FAIL: the built output imports packages that are not runtime dependencies.\n');

  if (devDependencyImports.size > 0) {
    console.error('These are declared in devDependencies only, so consumers will get ERR_MODULE_NOT_FOUND:');
    for (const [name, files] of devDependencyImports) {
      console.error(`  - ${name}  (imported by ${files.size} file(s), e.g. ${[...files][0]})`);
    }
    console.error('\n  Fix: move the package to "dependencies" in package.json.\n');
  }

  if (undeclared.size > 0) {
    console.error('These are not declared in dependencies or peerDependencies at all:');
    for (const [name, files] of undeclared) {
      console.error(`  - ${name}  (imported by ${files.size} file(s), e.g. ${[...files][0]})`);
    }
    console.error('');
  }

  process.exit(1);
};

await main();

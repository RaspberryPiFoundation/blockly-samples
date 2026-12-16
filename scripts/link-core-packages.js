#!/usr/bin/env node
/**
 * @license
 * Copyright 2026 Raspberry Pi Foundation
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @fileoverview Replaces the npm-installed copies of `blockly` and
 * `@blockly/*` in this repo's node_modules with symlinks to the packages in a
 * local checkout of the Blockly monorepo, so that examples (and the GitHub
 * Pages deploy) use the core and plugin builds from that checkout's branch
 * instead of whatever version is pinned in package-lock.json.
 *
 * Usage: node scripts/link-core-packages.js <path/to/blockly>
 * The path to the Blockly monorepo checkout is required; a relative path is
 * resolved from the current working directory. Build the monorepo first.
 * Note that a later `npm install` will undo the links.
 */

const fs = require('fs');
const path = require('path');

const samplesRoot = path.resolve(__dirname, '..');

if (!process.argv[2]) {
  console.error(
    'Usage: node scripts/link-core-packages.js <path/to/blockly>\n' +
      'Pass the path to a checkout of the Blockly monorepo.',
  );
  process.exit(1);
}
const coreRoot = path.resolve(process.argv[2]);

// Check that the path really is the Blockly monorepo before changing anything.
const corePackageJson = path.join(
  coreRoot,
  'packages',
  'blockly',
  'package.json',
);
if (
  !fs.existsSync(corePackageJson) ||
  JSON.parse(fs.readFileSync(corePackageJson, 'utf8')).name !== 'blockly' ||
  !fs.existsSync(path.join(coreRoot, 'packages', 'plugins'))
) {
  console.error(
    `${coreRoot} does not look like a checkout of the Blockly monorepo ` +
      '(expected packages/blockly and packages/plugins).',
  );
  process.exit(1);
}

/**
 * Map each package name in the monorepo to the directory to link to.
 * Blockly is published from packages/blockly/dist, so link to that (it has
 * the type declarations at its root). Plugins reach Blockly through
 * packages/blockly, whose exports point at the same files in dist, so bundles
 * still contain a single copy of Blockly.
 * @returns {Map<string, string>} Package name to absolute directory.
 */
function getCorePackages() {
  const packages = new Map();
  const coreDir = path.join(coreRoot, 'packages', 'blockly');
  const pluginsDir = path.join(coreRoot, 'packages', 'plugins');
  const pluginDirs = fs
    .readdirSync(pluginsDir, {withFileTypes: true})
    .filter((d) => d.isDirectory())
    .map((d) => path.join(pluginsDir, d.name));
  const dirs = [coreDir, ...pluginDirs];
  for (const dir of dirs) {
    const pkgPath = path.join(dir, 'package.json');
    if (!fs.existsSync(pkgPath)) continue;
    const {name} = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    if (name === 'blockly') {
      packages.set(name, path.join(dir, 'dist'));
    } else if (name.startsWith('@blockly/')) {
      packages.set(name, dir);
    }
  }
  return packages;
}

/**
 * Find node_modules folders at the repo root and in each workspace.
 * @returns {Array<string>} Absolute paths of node_modules folders.
 */
function getNodeModulesDirs() {
  const dirs = [path.join(samplesRoot, 'node_modules')];
  const examplesDir = path.join(samplesRoot, 'examples');
  for (const d of fs.readdirSync(examplesDir, {withFileTypes: true})) {
    if (!d.isDirectory()) continue;
    dirs.push(path.join(examplesDir, d.name, 'node_modules'));
  }
  return dirs.filter((d) => fs.existsSync(d));
}

const corePackages = getCorePackages();
const linked = [];
for (const nodeModules of getNodeModulesDirs()) {
  for (const [name, target] of corePackages) {
    const installed = path.join(nodeModules, name);
    // Only replace packages that npm actually installed here.
    if (!fs.existsSync(installed)) continue;
    fs.rmSync(installed, {recursive: true, force: true});
    fs.mkdirSync(path.dirname(installed), {recursive: true});
    fs.symlinkSync(target, installed, 'dir');
    linked.push(path.relative(samplesRoot, installed));
  }
}

if (!fs.existsSync(path.join(coreRoot, 'packages', 'blockly', 'dist'))) {
  console.warn(
    `Warning: ${coreRoot}/packages/blockly/dist does not exist. ` +
      'Build the Blockly monorepo before deploying.',
  );
}
console.log(`Linked ${linked.length} packages to ${coreRoot}:`);
for (const l of linked) console.log(`  ${l}`);

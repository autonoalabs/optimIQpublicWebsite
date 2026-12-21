#!/usr/bin/env node
/**
 * Sync the canonical root `db/` folder into both application folders so
 * `public-website/db/` and `member-portal/db/` stay byte-for-byte identical.
 *
 * Usage:
 *   node scripts/sync-db.mjs          # Mirror root db/ into both folders
 *   node scripts/sync-db.mjs --check  # Verify parity without modifying files (exit 1 on drift)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const sourceDir = path.join(repoRoot, 'db');
const targets = [
  { name: 'public-website/db', dir: path.join(repoRoot, 'public-website', 'db') },
  { name: 'member-portal/db', dir: path.join(repoRoot, 'member-portal', 'db') },
];

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const unknownArgs = args.filter((arg) => arg !== '--check');
if (unknownArgs.length > 0) {
  console.error(`Unknown argument(s): ${unknownArgs.join(', ')}`);
  console.error('Usage: node scripts/sync-db.mjs [--check]');
  process.exit(1);
}

/**
 * Recursively collects relative POSIX paths of all files under `dir`.
 * Returns an empty Map if `dir` does not exist.
 */
function collectFiles(dir, baseDir = dir, result = new Map()) {
  if (!fs.existsSync(dir)) return result;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, baseDir, result);
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, fullPath).split(path.sep).join('/');
      result.set(rel, fullPath);
    } else {
      throw new Error(`Unsupported file type in db directory: ${fullPath}`);
    }
  }
  return result;
}

/**
 * Removes empty subdirectories inside `dir` (never removes `dir` itself).
 */
function pruneEmptyDirs(dir, isRoot = true) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      pruneEmptyDirs(path.join(dir, entry.name), false);
    }
  }
  if (!isRoot && fs.readdirSync(dir).length === 0) {
    fs.rmdirSync(dir);
  }
}

if (!fs.existsSync(sourceDir) || !fs.statSync(sourceDir).isDirectory()) {
  console.error(`Error: Canonical database directory not found: ${sourceDir}`);
  process.exit(1);
}

const sourceFiles = collectFiles(sourceDir);
if (sourceFiles.size === 0) {
  console.error(`Error: Canonical database directory is empty: ${sourceDir}`);
  process.exit(1);
}

let hasDrift = false;

for (const target of targets) {
  const targetFiles = collectFiles(target.dir);
  const missingOrModified = [];
  const extra = [];

  for (const [rel, srcFullPath] of sourceFiles) {
    const dstFullPath = targetFiles.get(rel);
    if (!dstFullPath) {
      missingOrModified.push({ rel, srcFullPath, reason: 'missing' });
      continue;
    }
    const srcBuf = fs.readFileSync(srcFullPath);
    const dstBuf = fs.readFileSync(dstFullPath);
    if (!srcBuf.equals(dstBuf)) {
      missingOrModified.push({ rel, srcFullPath, reason: 'modified' });
    }
  }

  for (const [rel, dstFullPath] of targetFiles) {
    if (!sourceFiles.has(rel)) {
      extra.push({ rel, dstFullPath });
    }
  }

  if (checkOnly) {
    if (missingOrModified.length === 0 && extra.length === 0) {
      console.log(`[ok] ${target.name} matches db/ (${sourceFiles.size} file(s))`);
    } else {
      hasDrift = true;
      console.error(`[drift] ${target.name} is out of sync with db/:`);
      for (const item of missingOrModified) {
        console.error(`  - ${item.reason}: ${item.rel}`);
      }
      for (const item of extra) {
        console.error(`  - extra: ${item.rel}`);
      }
    }
    continue;
  }

  fs.mkdirSync(target.dir, { recursive: true });
  let writtenCount = 0;
  let removedCount = 0;

  for (const item of missingOrModified) {
    const dstFullPath = path.join(target.dir, ...item.rel.split('/'));
    fs.mkdirSync(path.dirname(dstFullPath), { recursive: true });
    fs.copyFileSync(item.srcFullPath, dstFullPath);
    writtenCount += 1;
    console.log(`[${item.reason === 'missing' ? 'copied' : 'updated'}] ${target.name}/${item.rel}`);
  }

  for (const item of extra) {
    fs.unlinkSync(item.dstFullPath);
    removedCount += 1;
    console.log(`[removed] ${target.name}/${item.rel}`);
  }

  pruneEmptyDirs(target.dir);

  if (writtenCount === 0 && removedCount === 0) {
    console.log(`[unchanged] ${target.name} (${sourceFiles.size} file(s))`);
  } else {
    console.log(
      `[synced] ${target.name} (${writtenCount} written, ${removedCount} removed, ${sourceFiles.size} total)`
    );
  }
}

if (checkOnly && hasDrift) {
  console.error('\nRun "npm run sync:db" from the repository root to resync db replicas.');
  process.exit(1);
}

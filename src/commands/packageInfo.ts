import * as fs from 'fs';
import * as path from 'path';
import { readJson } from '../utils/readJson';

interface PackageJson {
  name?: string;
  version?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

/**
 * Reads `<target>/package.json` and prints a human-readable summary:
 * name, version, scripts, dependencies, devDependencies.
 */
export function packageInfo(target: string): void {
  const root = path.resolve(target);
  const pkgPath = path.join(root, 'package.json');

  if (!fs.existsSync(pkgPath)) {
    console.error(`Error: package.json not found at ${pkgPath}`);
    process.exit(1);
  }

  const pkg = readJson<PackageJson>(pkgPath);
  if (!pkg) {
    console.error(
      `Error: could not parse ${pkgPath} — file is unreadable or invalid JSON.`,
    );
    process.exit(1);
  }

  console.log(`Package info: ${pkgPath}`);
  console.log('');
  console.log(`  Name:    ${pkg.name ?? '(not set)'}`);
  console.log(`  Version: ${pkg.version ?? '(not set)'}`);

  printSection('Scripts', pkg.scripts);
  printSection('Dependencies', pkg.dependencies);
  printSection('DevDependencies', pkg.devDependencies);
}

function printSection(
  title: string,
  entries: Record<string, string> | undefined,
): void {
  console.log('');
  console.log(`  ${title}:`);
  if (!entries || Object.keys(entries).length === 0) {
    console.log('    (none)');
    return;
  }
  const keys = Object.keys(entries);
  const pad = Math.min(Math.max(...keys.map((k) => k.length)), 24);
  for (const key of keys) {
    console.log(`    ${key.padEnd(pad)}  ${entries[key]}`);
  }
}

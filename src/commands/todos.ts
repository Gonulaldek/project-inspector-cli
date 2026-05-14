import * as fs from 'fs';
import * as path from 'path';
import { walkSync } from '../utils/fileWalker';

const TODO_REGEX = /\b(TODO|FIXME)\b.*/;
const SCAN_EXTS = new Set(['.ts', '.js', '.jsx', '.tsx', '.html', '.css']);

/**
 * Scans source files under `target` for lines containing TODO or FIXME.
 * Prints results as `<relative/path>:<line>  <matched text>`.
 *
 * Skipped: node_modules, dist, build, .git (handled by walkSync).
 * Scanned extensions: .ts .js .jsx .tsx .html .css
 */
export function todos(target: string): void {
  const root = path.resolve(target);

  if (!fs.existsSync(root)) {
    console.error(`Error: path does not exist: ${root}`);
    process.exit(1);
  }
  if (!fs.statSync(root).isDirectory()) {
    console.error(`Error: not a directory: ${root}`);
    process.exit(1);
  }

  const { files } = walkSync(root);

  console.log(`Scanning for TODO/FIXME in: ${root}`);
  console.log('');

  let total = 0;

  for (const file of files) {
    if (!SCAN_EXTS.has(path.extname(file))) continue;

    let content: string;
    try {
      content = fs.readFileSync(file, 'utf8');
    } catch {
      continue;
    }

    const lines = content.split('\n');
    const relPath = path.relative(root, file);

    lines.forEach((line, index) => {
      const match = line.match(TODO_REGEX);
      if (match) {
        total++;
        console.log(`  ${relPath}:${index + 1}  ${match[0].trim()}`);
      }
    });
  }

  console.log('');
  if (total === 0) {
    console.log('No TODO/FIXME comments found.');
  } else {
    console.log(`Total: ${total} TODO/FIXME comment${total === 1 ? '' : 's'}`);
  }
}

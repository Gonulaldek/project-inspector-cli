import * as fs from 'fs';
import * as path from 'path';
import { walkSync } from '../utils/fileWalker';

const TODO_REGEX = /\b(TODO|FIXME)\b/;
const SCAN_EXTS = new Set(['.ts', '.js', '.jsx', '.tsx', '.html', '.css']);

/**
 * Prints a high-level summary of a project folder:
 *   - file and folder counts (excluding node_modules, dist, build, .git)
 *   - whether package.json exists
 *   - whether a src/ folder exists
 *   - total TODO/FIXME occurrences across source files
 */
export function inspect(target: string): void {
  const root = path.resolve(target);

  if (!fs.existsSync(root)) {
    console.error(`Error: path does not exist: ${root}`);
    process.exit(1);
  }
  if (!fs.statSync(root).isDirectory()) {
    console.error(`Error: not a directory: ${root}`);
    process.exit(1);
  }

  const { files, dirs } = walkSync(root);

  const hasPackageJson = fs.existsSync(path.join(root, 'package.json'));
  const srcPath = path.join(root, 'src');
  const hasSrc =
    fs.existsSync(srcPath) && fs.statSync(srcPath).isDirectory();

  let todoCount = 0;
  for (const file of files) {
    if (!SCAN_EXTS.has(path.extname(file))) continue;
    try {
      const content = fs.readFileSync(file, 'utf8');
      for (const line of content.split('\n')) {
        if (TODO_REGEX.test(line)) todoCount++;
      }
    } catch {
      // unreadable file, skip
    }
  }

  console.log(`Inspecting: ${root}`);
  console.log('');
  console.log(`  Files:           ${files.length}`);
  console.log(`  Folders:         ${dirs.length}`);
  console.log(`  package.json:    ${hasPackageJson ? 'yes' : 'no'}`);
  console.log(`  src/ folder:     ${hasSrc ? 'yes' : 'no'}`);
  console.log(`  TODO/FIXME:      ${todoCount}`);
  console.log('');
  console.log(
    '(node_modules, dist, build and .git are excluded from all counts.)',
  );
}

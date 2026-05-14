import * as fs from 'fs';
import * as path from 'path';

/**
 * Directories ignored during the walk.
 * These are excluded from both file and folder counts.
 */
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.git']);

export interface WalkResult {
  files: string[];
  dirs: string[];
}

/**
 * Recursively walks `root` and returns all file and directory paths,
 * skipping SKIP_DIRS. Symlinks are not followed.
 * Unreadable directories (permission errors) are silently skipped.
 */
export function walkSync(root: string): WalkResult {
  const files: string[] = [];
  const dirs: string[] = [];

  function walk(dir: string): void {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        dirs.push(fullPath);
        walk(fullPath);
      } else if (entry.isFile()) {
        files.push(fullPath);
      }
    }
  }

  walk(root);
  return { files, dirs };
}

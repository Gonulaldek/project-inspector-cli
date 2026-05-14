import * as fs from 'fs';

/**
 * Reads and parses a JSON file from disk.
 * Returns null if the file is missing or invalid JSON.
 */
export function readJson<T = unknown>(filePath: string): T | null {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content) as T;
  } catch {
    return null;
  }
}

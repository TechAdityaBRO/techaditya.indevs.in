import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const ignored = new Set(['.git', '.github', 'node_modules', '.lighthouseci']);
const htmlFiles = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) htmlFiles.push(full);
  }
}
await walk(root);

let failed = false;
for (const file of htmlFiles) {
  const source = await readFile(file, 'utf8');
  const relative = path.relative(root, file);
  for (const match of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\bsrc\s*=/.test(match[1])) continue;
    try { new Function(match[2]); }
    catch (error) {
      failed = true;
      console.error(`JavaScript syntax error in ${relative}: ${error.message}`);
    }
  }

  for (const match of source.matchAll(/\bhref\s*=\s*["']([^"'#?]+)(?:[?#][^"']*)?["']/gi)) {
    const href = match[1];
    if (/^(?:[a-z]+:)?\/\//i.test(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('data:')) continue;
    let target;
    try { target = decodeURIComponent(href); } catch { target = href; }
    const resolved = target.startsWith('/')
      ? path.join(root, target.replace(/^\/+/, ''))
      : path.resolve(path.dirname(file), target);
    try {
      const info = await stat(resolved);
      if (!info.isFile() && !info.isDirectory()) throw new Error('not a file or directory');
    } catch {
      failed = true;
      console.error(`Broken local link in ${relative}: ${href}`);
    }
  }
}
console.log(`Checked ${htmlFiles.length} HTML files for inline JavaScript syntax and local link targets.`);
if (failed) process.exit(1);

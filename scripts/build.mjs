// Rebuilds the book part of index.html from book/chapters/*.md.
// Book part = from '<section class="hero">' up to the footer. Everything else is left byte-identical.
// Chapter files: a 3-line front matter (title only), then the chapter's HTML exactly as it appears in the page.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const START = '<section class="hero">';
const END = '<footer style="max-width:640px';
const out = process.argv[2] || join(root, 'index.html');
const src = process.argv[3] || join(root, 'index.html');

const dir = join(root, 'book', 'chapters');
const body = readdirSync(dir).filter(f => /^\d+-.*\.md$/.test(f)).sort()
  .map(f => readFileSync(join(dir, f), 'utf8').replace(/^---\ntitle: [^\n]*\n---\n/, ''))
  .join('');

const html = readFileSync(src, 'utf8');
const a = html.indexOf(START), b = html.indexOf(END);
if (a < 0 || b < a || html.indexOf(START, a + 1) >= 0 || html.indexOf(END, b + 1) >= 0) {
  console.error('Anchors not found exactly once; nothing written.'); process.exit(1);
}
writeFileSync(out, html.slice(0, a) + body + html.slice(b));
console.log(`index.html rebuilt from ${readdirSync(dir).length} chapter files -> ${out}`);

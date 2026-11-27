// Compares visible text of the original index.html (git HEAD) with the rebuilt one (working tree, or a path given).
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ref = process.argv[3] || 'HEAD';
const orig = execSync(`git -C "${root}" show ${ref}:index.html`, { maxBuffer: 1 << 28 }).toString();
const rebuilt = readFileSync(process.argv[2] || join(root, 'index.html'), 'utf8');
const dec = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const text = h => dec(h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const A = text(orig), B = text(rebuilt);
if (A === B) { console.log(`IDENTICAL (${A.split(' ').length} words)`); process.exit(0); }
let i = 0; while (A[i] === B[i]) i++;
console.log(`DIFFERENT at char ${i}\norig:    ${A.slice(i, i + 200)}\nrebuilt: ${B.slice(i, i + 200)}`); process.exit(1);

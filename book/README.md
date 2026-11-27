# The book text
The text of "One Promise" lives here, one file per part, in `chapters/` (00 title page and timeline, 01 to 09 the acts).
Edit a chapter file: a 3-line title header, then the page's HTML. Keep the `id="..."` on each paragraph; the audio highlight uses them.
Words are in plain `<p class="prose">` lines, with `<em>` for italics.
Rebuild the page: `node scripts/build.mjs`. Prove no words moved: `node scripts/check-text.mjs` (prints IDENTICAL).
Only the part from the title page to the footer is rebuilt; the player, audio, styles and scripts in index.html are never touched.

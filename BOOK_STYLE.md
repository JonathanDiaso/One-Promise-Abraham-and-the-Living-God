Status: LEANING (Dec 5, 2026): written from the live code; Jonathan locks it
limit: 100 lines

# One Promise style sheet

This book exists only as one web page, `index.html` (`CLAUDE.md:7`, `README.md:3-4`). There is no print interior, no EPUB and no cover file in the repo: print and e-book items below read `?` and stay open. Everything described is the on-screen reading page. A value not found is written `?`.

## Page
- **Trim size:** print ? (not found in `CLAUDE.md`, `README.md`, `book/README.md`, `scripts/`). E-book ? (none built). Screen: one centered column, `.page` max width 920px, 24px side padding (`index.html:168`).
- **Paper and cover:** ? (not found in `CLAUDE.md`, `README.md`, `docs/`). A picture exists, `Abraham Stars.jpeg`, in the repo root; its use as a cover is not stated.
- **Margins, running head, page number:** ? (no print layout). On screen a fixed act pill and audio player take the bottom of the page; body gets 112px bottom padding, 152px on a phone (`index.html:644-645`).

## Type (fonts come from Google Fonts, `index.html:105`)
- **Body:** Cormorant Garamond 300 to 600 and italic, `.prose` size clamp 1.15rem, 2vw, 1.32rem; leading 1.9; paragraph gap 28px (`index.html:174`); body line height 1.75 (`:125`). Phone `.prose` 1.12rem (`index.html:416`). Alignment: left (no justify found). Hyphenation: ? (not found in the style block).
- **Display and headings:** Cormorant SC weight 300. Book title h1 clamp 2.8rem, 9vw, 6.5rem, tracked 0.04em (`:162`). Act title clamp 2rem, 5.5vw, 3.6rem, centered (`:171`). Closing verse and question leads also Cormorant SC (`.closing-verse`, `.question-lead`).
- **Labels:** Cinzel 400 to 700, small (0.52 to 0.75rem), wide tracking 0.15 to 0.4em, for "ACT ONE", callout titles, scripture references (`:170`, `:178`).
- **Case:** act labels upper-case ("ACT ONE", "BEFORE WE EMBARK"); act titles in small caps.
- **Verse numbers:** ? (none found in `index.html` style rules; Scripture is quoted without verse numbers).
- **Scripture quotes:** a block `.scripture`: 3px left rule in the act's color, padding 24px 32px, text 1.08rem italic white at leading 1.75, a faint large opening quote mark, reference in Cinzel 0.6rem under it (`index.html:176-179`). Inline italics `<em>` take the act color (`:175`). 78 `.scripture` blocks in the page. Phone: padding 18px 20px (`:413`).
- **Footnotes and captions:** inline source marks `.ref` in Cinzel 0.56rem in the act color (`:191`); picture captions `.doc-img-caption` Cinzel 0.52rem, centered, dim (`:211`).

## Structure
- **Chapter opener ("act"):** nine parts, one file each in `book/chapters/` (`00-opening.md` title page and timeline, then `01-the-spirit.md` to `09-the-unfinished-story.md`, `book/README.md:2`). An act opens with a centered label, a centered title, an italic intro with a left rule in the act color (`:173`), then the first paragraph with a large drop initial, 4.2em in Cormorant SC in the act color (`.act-opener::first-letter`, `:397`). Act header padding 100px top (48px phone). New page: no (one scroll). Epigraph: the italic `.act-intro` plays this part.
- **Dividers:** a hairline fading in and out with a small tracked label between (`.divider`, `:192-194`).
- **Plates and pictures:** `.doc-img`, full width up to 860px, 4px radius, max height 580px, captioned (`:209`, `:458`); pairs stack on a phone (`:451`). Resolution and credits: ? (not found in `index.html` style rules or `docs/`).
- **Other parts:** callouts, spirit notes, summary grids, timelines, a pillars table and religion cards, each in the act's color (`.callout`, `.sum9-*`, `.tab3-*`, `.eth4-*`, `.geo5-*`, `.frac6-*`, `.pil7-*`, `.rel8-*`).
- **Front matter:** hero with the title "One Promise" and the Shema line, then the timeline; the full title is "One Promise: Abraham, the Living God, and the Story That Never Ended" (`CLAUDE.md:1`). Copyright page, dedication, preface: ?.
- **Back matter:** a closing verse, a prayer and a final message close the last act (`.closing-verse`, `.prayer-label`, `.final-msg`). Notes, index, about the author, order form: ? (none found).
- **Behaviors the page owns:** audio read-along with 510 text-sync cues, English and Spanish, nine act audio files, search, focus mode (`README.md:3`, `:36-40`). Every paragraph keeps its `id` for the audio highlight (`book/README.md:4`). `<em>` is the only italics tag in prose (`book/README.md:5`).

## Colors (`index.html:106-122`)
- **Ground:** `--bg` `#02030a`, then `#060810`, `#090c14`, `#0d1018`. **Text:** `#f0f0f8`, mid `#b8bcd4`, dim `#6a6e8a`.
- **Gold:** `#c9a84c`, light `#e8d090`, dim `#8a6420`.
- **Each act has its own color** (`--cN`): Prologue and Act V blue `#4a90d9`; I and VIII gold `#c9a84c`; II orange `#e07b3a`; III red `#c0392b`; IV purple `#9b59b6`; VI teal `#1abc9c`; VII blue `#2980b9`. Act IX: ? (no `--cIX` found; `data-num` rules run 0 to VIII at `index.html:422-430`). Sand `#d4a853`, spirit blue `#85bef0`.
- Act titles are a gradient from the act color through white and back (`:171`).
- Print: ? (no spot-color or black-only rule).

## Web edition
The page is the web edition. `sw.js` caches it and must have its version bumped when assets change (`CLAUDE.md:11`). The sister model is `~/Panim/Panim-site/` (`docs/NEXT-ROUND.md:4`).

## LOCKED
- Nothing is locked. The one standing rule: never change the book's wording without his yes (`CLAUDE.md:15`); the audio and its marks ship together (`README.md:last rule`). Everything else is OPEN until he approves.

## Loved (protected)
- ? (not found in `CLAUDE.md`, `README.md`, `docs/`: no list of lines or looks he loves is written for this book). To add the day he names them.
- Kept regardless: every `*.bak` file (`CLAUDE.md:12`); the book's wording.

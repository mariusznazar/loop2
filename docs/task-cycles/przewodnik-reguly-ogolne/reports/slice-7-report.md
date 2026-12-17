# Slice 7 report — the screen Siedziba

**Status:** done with concerns (concerns: the reasons I wrote where the old text gave none, and the new general rule; both below).

**Commits:** `19b48dca` (on base `3fd31ba2`).

**Files changed:** `guidelines/styleguide-browser-view.md` — 51 added, 286 removed.

## What was done

- The sections „The picture band of Siedziba”, „The section „Drużyna” of Siedziba” and „The section „Skrzynka” of Siedziba” (old lines 2619–2898) are removed. In their place, one section `### The screen Siedziba` stands right after the last further rule and before „The screen Mapy”. It has *Decision* (48 decisions: the union of the three old lists plus D-507, which holds „Zatrzymaj”; D-447, D-502, D-503, D-217 and the general D-39, D-40, D-44 among them), *Invariant* `none`, *Good* and *Bad* each in one line, one paragraph with the screen's files and what to look for in each, and a list of 25 rules with a reason each. The description (what is seen, what it is built from, states with messages) is gone.
- New general rule `### A block over the screen closes where the click lands`, placed after „Menu bar, the menu „Konto” and the list of programs” and before „Section headings, group headings and cards” (so the screens' sections still follow the last further rule). It takes: a click or touch outside a block that has no layer under it closes it and works where it landed; where focus goes after closing. Reason it is general: „The screen Postać” already held the same sentence for the explanation of the plaque („zamyka je i działa tam, gdzie trafiło”), the menu „Konto” holds it in its own rule, and the section of Siedziba held it for the plaque, the details of an item and the window „Autorzy grafiki”.
- References inside the file changed to the new names: „Main button, secondary action and tab” (two places, now „The screen Siedziba”) and „The screen Postać” (the plaque, now „States of shared controls, The screen Siedziba i A block over the screen closes where the click lands”; the Postać sentence about the click outside the explanation was removed, since the general rule now holds it).

## Rules dropped because a decision or a general rule states them

| Dropped rule (old section) | Stated in |
|---|---|
| Camp: full content width, 96 px / twice the pixels, under the row of warnings and over the title, polana in full light, fire always burning and independent of the game state, characters at the camp only in order of creation as many whole as fit, phone: cropped around the fire and never scaled, „Drużyna” lists all, no text/control/click, hidden from readers, still under reduced motion (band) | D-389 |
| Camp moves from CSS at the scene's beat, no loop of drawing (band) | D-389, D-316 |
| Page sentence stands above the band (band) | D-286 |
| Camp names and numbers from the game's data, sizes written in styles from TypeScript (band) | rule „No value in place of a design token” (camp geometry paragraph) |
| Title „Siedziba” in the title size in `text-strong`, no bar; link „Autorzy grafiki” last (band) | rule „Section headings, group headings and cards” (title size); D-502; D-275 |
| Camp brings no new role (band, tab, chest) | rule „Each role in its meaning” |
| Tab in the section card, no section heading in the tab; name of the tab is the heading (Drużyna, Skrzynka) | rule „Section headings, group headings and cards”; D-287 |
| Report row: one row above the tabs, danger/positive sentence, „Skrzynka jest pełna.” in `warning`, one plain „Zamknij” (Drużyna) | D-246; rule „Main button, secondary action and tab” (plain button) |
| Tabs under the row, both layouts, one section at a time; counters „1 postać / 2 postacie / 5 postaci” and „{sztuki} / {pojemność}” in `text-label` (Drużyna) | D-276, D-502, D-184 |
| Each entering opens „Drużyna” (Drużyna) | D-502 (what an entering is: kept, see rule 2 of the list) |
| Plaque at the top of the tab once for the team, none in cards; empty-team sentence (Drużyna) | D-217, D-502, D-51 (the sentence is a message: description) |
| Plaque look: pill, `highlight` background, `control-border` frame, `danger` at zero uses, „ⓘ” skipped by readers, no change under the pointer and while open, `aria-expanded`, no `accent` frame, 48 px in the phone layout (Drużyna) | rule „States of shared controls” (the explanation button), D-217, D-44, D-40, D-499; rule „Main button, secondary action and tab” (48 px) |
| Explanation closes with a second click, a click outside and Escape, no „✕”; sentence about death in `danger`; shadow none, `accent` frame (Drużyna) | D-217; rule „Contrast of every pair” (no shadow); D-499 |
| Cards in order of creation, closed „+ nowa postać” after them (Drużyna) | D-54, D-502 |
| Card: radius, padding, rows (description); green frame and dot while on a map, in a loop or in a manual run, the dot in `text-secondary` at the camp, frame takes no colour from the text (Drużyna) | D-447, D-42; rule „A line at a text takes the colour of that text” |
| Portrait: field 56 px on `panel` in `divider`, same part of the frame, scale 1.3125, still, not moving, no archetype icon, name in `text-strong`, „pokolenie {n}” in `text-secondary` (Drużyna) | D-446, D-445, D-218, D-40; rule „A name typed by the player breaks in its row” |
| Line of what the character does, „Zatrzymaj” under it, „Pętla zatrzymana …” (Drużyna) | D-447, D-244, D-245, D-507 |
| Focus after „Zatrzymaj” on the card stays on the link of the card (Drużyna) | rule „Focus does not fall to the page” (its *Good* names this case) |
| Absence-report lines in the card, no name before the line, danger/`text`, „Odbierz” in `positive` (Drużyna) | D-246, D-44 (button in `positive`) |
| Bottom button by state: „Wybierz mapę →” main button at the height of a plain button, „Podejrzyj wyprawę” plain, none in a loop (Drużyna) | D-447, D-330, D-274, D-280; rule „Main button, secondary action and tab” |
| Card is a whole link named by the name, „Zatrzymaj” and „Odbierz” separate controls (Drużyna) | D-280 (the mechanism and the focus are kept, rule 8 of the list) |
| „+ nowa postać” is the dashed button of the shared control, its look (Drużyna) | D-502, D-44; rule „States of shared controls” (the dashed button); rule „Main button, secondary action and tab” |
| Phone: no scroll to the side, no text over its frame, every control holds the touch target, the layout is not checked by a test (Drużyna, Skrzynka) | rules „Nothing scrolls to the side in the phone layout …”, „Everything is done by touch …”, „A change is checked in both layouts” |
| Fill of the bar of the chest in `accent`, counter under the tab name, not above the bar (Skrzynka) | D-184, D-499 |
| Tiles: square, icon, count in the corner, one tile for a counted item, one for each piece, order of the game's data and of arrival, two equal pieces are two tiles (Skrzynka) | D-503, D-475, D-474 |
| Tile is a shared control (item tile), never an own `<button>` of Siedziba, look `highlight` / `control-border`, no change under the pointer, frame in `accent` while details stand open, not `selected` (Skrzynka) | D-44, D-40, D-499; rules „States of shared controls” (item tile) and „The kitchen-sink page” |
| Details: over the screen on `panel` in an `accent` frame, no shadow, no dimming under the sheet; a window beside the tile / a sheet from the bottom; closes with „✕”, a click outside and Escape; „✕” size and place (Skrzynka) | D-503, D-40, D-499; rule „Contrast of every pair” (no shadow, no dimming); rule „Main button, secondary action and tab” („✕” of blocks over the screen) |
| Details content: icon, name, „w skrzynce: {n}” also for a piece, description, origin, base values as Wiedza gives them (Skrzynka) | D-503, D-416, D-487, D-471 |
| Link „Autorzy grafiki”: last thing of the screen, secondary action of the second kind, opens the credits in a window over the screen; the section on the login card stays; touch target of a lone link (Skrzynka) | D-27, D-275, D-502; rule „Everything is done by touch …” (a link that stands alone) |
| Empty chest: „Skrzynka jest pusta.” (Skrzynka) | D-184 |
| Instances stand separately only here and in the pick on Postać (Skrzynka) | D-475 |
| Sizes, paddings, radii, 11 px of the count, 40 px icon, 300 px / 400 px widths and the like (all three) | description; the code holds them (tokens, `headquarters.css`, `over-screen.css`, `item-details.css`, `credits.css`) |
| Texts of the messages and sentences (title sentence „Tu wraca drużyna: …”, „Drużyna nie ma jeszcze postaci.”, „Wpisz imię postaci.”, „Skrzynka jest pusta.”, the sentence of the explanation) | description of states with messages; the code holds them; the sentence of the title is also named by D-502 as „one sentence … that says what the place is” |

## Rule that moved to the general rules (item 4)

- „click or touch outside a block over the screen closes it and works where it landed” and the focus after closing: held by Siedziba (plaque, item details, window of credits), by „The screen Postać” (explanation of the plaque) and by the menu „Konto” rule → now `### A block over the screen closes where the click lands`. The rule of the menu „Konto” itself was not touched (it states the same for the menu in its own words); the new rule names it.

## Rules removed outright

None. Every rule of the three sections is either on the list, in the new general rule, or dropped as stated elsewhere (table above) or as description. No rule was removed for length.

## Rules for the project's notes

None: no rule that concerns something the rebuild of tasks 4-7 leaves unchanged was removed.

## Reasons I wrote where the old text gave none

The old text had a reason for the rules on the departure from the mockup (card, tile grid), the layer under the sheet, the focus after „Zamknij”, the files, the picture of the explanation's text. For these rules of the list the reason is mine; please check them in the review: no flash of the camp (D-42, 2.3.1); grid columns and equal heights; bottom button pressed down; the explanation's text and clock; the open tile „+ nowa postać” and its empty-team case (D-51); the bar of the chest without a minimum width; the empty grid end; the `title` read by readers; the position of the details window; the sheet's motion and 80 % height; the details following the chest.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 70 errors; none names `guidelines/styleguide-browser-view.md` (`rg -n 'guidelines/|styleguide'` over its output finds nothing). The errors are of the form „the quotation stands in no binding sentence of `D-44`/`D-40`/…” in `tests/view/*.mjs`, the `decision:` lines that the split of D-39, D-40 and D-44 left to a later slice; I did not run it on the base to compare, since none lies in my file.
- `rg -n '^### ' guidelines/styleguide-browser-view.md` — exit 0: „The screen Siedziba” at line 1422, after „Section headings, group headings and cards” (1368) and before „The screen Mapy” (1458); no heading „The picture band of Siedziba” or „The section …”.
- Not run: the full gate, by the handoff. No product code or test changed; no walk through the product (the handoff says none is needed).

## Own-work check

Requirement most likely not met: „A rule a decision or a general rule already states does not stay; a rule another screen's section holds as well moves to the general rules” (frozen task, item 4) and „Siedziba is a finished screen: no rule of its list is removed for length”. Check: I went through every bullet and paragraph of the three old sections against `index.md` of the decisions (57 entries read) and against the general rules read in full, and wrote each result in the table above; then searched the file for the phrases of the moved rule (`gdzie trafiło`, `gdzie padło`, `warstwa bez wyglądu`, `wspólną częścią`, `prefers-reduced-motion`). Shown: the click-outside sentence stood in Postać, Siedziba and the menu rule (moved); the layer under the sheet stands on Siedziba only (stays on its list); no other rule stood in two sections.

## Other places that state what changed

Searched: the old names of the three sections, `The section „Drużyna” of Siedziba`, `The section „Skrzynka” of Siedziba`, `The picture band of Siedziba`, with any whitespace between words, over the files git lists outside `.the-way`.
- Changed in my file: `guidelines/styleguide-browser-view.md` „Main button, secondary action and tab” (two references) and „The screen Postać” (the plaque).
- Named, outside my *Change*, each still saying the old name (the comments cite a rule that no longer exists under that name; slice 9 or the orchestrator's step for references, task item 9):
  - `src/browser/headquarters.css:239` — „styleguide rule "The section „Drużyna” of Siedziba"”
  - `src/browser/credits.css:58` — „styleguide rule "The section „Skrzynka” of Siedziba"”
  - `src/browser/over-screen.css:3` — „… and "The section „Skrzynka” of …” (the line continues on the next line; same rule name)
  - `tests/view/headquarters-screen.test.mjs:1745` — „"The section „Drużyna” of Siedziba")”
- The phrase „picture band of Siedziba” elsewhere (`src/`, `tests/`, `foundations/`, `.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md`) is prose about the picture, not a reference to the rule, and is left.
- The rule „Menu bar, the menu „Konto” and the list of programs” still states the click outside the menu in its own words; it duplicates the new rule for the menu. Not changed (outside the slice's goal); the duplicate is a known one.
- The rule „Sections of screens” (line 777 area) has the text and *Good* of the old kind („Sekcja Siedziby mówi, co na niej stoi, z czego jest zbudowana i jakie ma stany z komunikatami”) — it is slice 6's text and now states the opposite of the turned Siedziba section; named for the orchestrator.

## Unread material

- `guidelines/testing.md` and `guidelines/coding.md` named in *Read*: not read; the slice changes one guideline file of prose, no product code and no test, so neither applies.
- `foundations/decisions.md:11765-11813` (D-502, D-503): read whole through the decision index (`--decision D-502 --decision D-503`), not the file lines.
- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md`: read whole, not only the lines named.
- `guidelines/styleguide-browser-view.md:1-1401`: read whole.

## Searches not found or unclear

- „Powód” for the grid columns 260–320 px: the old text and the decisions give none; I wrote the reason of a layout dimension (D-43), and for the height of the cards the reason that the bottom buttons stand level. Not found: why 260 and 320.
- `decision_index.py` takes one `--decision` per ID (a list after one flag fails with „unrecognized arguments”); the handoff's `--decision <ID> …` reads as a list. A one-line mismatch of the handoff.

## Choices

- Added D-507 to the screen's *Decision* (it is the decision of „Zatrzymaj”, which the card carries out); the way rejected: leave it out, as the three old lists did; cost if wrong: one number too many in a list.
- The new general rule carries both the click outside and the focus after closing; the way rejected: only the click outside (the sentence Postać held). Cost if wrong: a general rule slightly wider than what a second screen held; the focus part rests on the menu „Konto” rule, the Siedziba section and the rule „Focus does not fall to the page”.
- „Wiersz raportu”, `title` of tile, the camp's flash and the dot hidden from readers stay on the list, though they are small: no decision states them, and Siedziba is finished.

## Working copies

Made: `.runs\executor-7\` (the decision index, the two text files and a script that assembled the file). Removed before return.

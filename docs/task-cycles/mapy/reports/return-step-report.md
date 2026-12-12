# Report — the return step (`make-change`, return step of a planned change), task `mapy`

**Status:** done with concerns

Worktree `the worktree of the task`, branch `task/mapy`, from `d91c1b1e` to `48f7fffe`. The pin of `.the-way` (`c81d2fa3`) equals the gitlink. No file of the trust boundary changed. Method: `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/skill/return_step.md`, `.the-way/task-cycle/skill/foundation_step.md`, read whole; for the entries, `.the-way/elements/decisions/template.md` (its fields, *Rejected* and "Relations and precedence") and `.the-way/elements/glossary/template.md` ("Which words take an entry").

## Commits

| Commit | What |
|---|---|
| `d6005c51` | `foundations/decisions.md`: D-504, D-505, the `tests:` clauses of D-325, D-327, D-329, D-331 and D-149, D-463, D-500, D-58; the quotation of D-504 in `tests/view/send-card.test.mjs` and the six of D-463 in `tests/view/judging-cache-gear.test.mjs` |
| `48f7fffe` | Comments and test titles that named the old screen; the two comments of `src/browser/maps-screen.css` on the hold; the comment of the greyed tile in `src/browser/styles.css` back over its own rule |

Files changed (`git diff --numstat d91c1b1e..HEAD`, added / removed): `foundations/decisions.md` 11/13, `src/browser/maps-screen.css` 9/6, `src/browser/sim/data/maps.ts` 1/1, `src/browser/sim/judging-record.ts` 2/2, `src/browser/styles.css` 8/8, `src/browser/view/end-window.tsx` 1/1, `src/browser/view/maps-entry.ts` 1/1, `src/browser/view/run-entry.ts` 1/1, `src/browser/view/run-screen.tsx` 1/1, `src/browser/view/team-lines.ts` 3/3, `tests/sim/judging-record.test.mjs` 1/1, `tests/sim/map-card.test.mjs` 1/1, `tests/view/end-window-game.test.mjs` 2/2, `tests/view/headquarters-screen.test.mjs` 1/1, `tests/view/hint-frame.test.mjs` 3/3, `tests/view/hints-maps-screen.test.mjs` 1/1, `tests/view/judging-cache-gear.test.mjs` 6/6, `tests/view/judging-lines.test.mjs` 1/1, `tests/view/send-card.test.mjs` 1/1, `tests/view/state-store.test.mjs` 3/3. In all 20 files, 58 lines added, 57 removed. No behaviour changed: code files take comments only, `styles.css` moves one rule with its comment.

## Where each settlement went

Each row of *Settlements to record* was written by the foundation step (agents A–D) or by the fixes; I compared each with the code and the log at the head and found each in its place.

| Row | Place |
|---|---|
| 1 | D-271, its paragraph on the pictures of the regions (agent D, `d5615f71`) |
| 2 | D-331, the sentence on where a strip opens and stays (agent A, `b5d70313`) |
| 3 | `guidelines/styleguide-browser-view.md`, rule „The screen Mapy” (the picture at twice its pixels, 1344 × 200 px, tiled, under a dark layer, both layouts) |
| 4, 5, 18 | D-329 (agent A, `5f9e7ac0`) |
| 6 | D-287 (agent B, `d0c7e94c`) |
| 7 | D-504, a new entry, `the cycle's` (agent A), bounded in time by the human's decision on B2 (`1aedc104`, `d91c1b1e`) |
| 8, 9, 17 | D-325 (agent A, `232466a0`) |
| 10 | D-327 (agent A, `b5d70313`) |
| 11, 16 | D-505, a new entry, `the cycle's` (agent A) |
| 12 | D-149 (agent A, `232466a0`) |
| 13 | `guidelines/styleguide-browser-view.md`, rule „The screen Mapy” (the dimming of a tile and of a strip of padlocks by roles and a darker picture, no opacity) |
| 14 | tied to the existing D-40: its binding sentence (`highlight` always for a thing set apart on its card, `control-border` for what is clicked) and its *complies* example naming the tile of the card „Wyślij na wyprawę” on `highlight` at rest and under the pointer; no second entry (agent D) |
| 15 | D-217 (agent B, `ff3f69e1`) |

The return step's own search found no further row, projected entry, environment fact, glossary word (the words of the change — strip of a region, circle, padlock, tile, card „Wyślij na wyprawę” — read as a reader of the field reads them, and „page of a map” has its entry) or choice binding after the merge that the foundation lacks; it writes no new entry.

## Entries I corrected

1. **D-504** — `the cycle's` (row 7, with the human's decision on B2).
   - Binding, first sentence: „stays held in the window while the page scrolls, whatever the height of the left column” now reads „stays held in the window while the page scrolls on from the moment the page has scrolled it to the top of the window, whatever the height of the left column”, so that a quotation of that sentence alone carries the bound the third sentence gives. The quotation at `tests/view/send-card.test.mjs:2906` follows it. 256 words in the paragraph.
   - *Rejected*: adds the way c of the question the human answered, „a lower picture of the region or more compact tiles, so that the card starts higher — a departure from the mockup of the screen and a picture of the region smaller than on the strips, while in the window of the measurement above the upper part of the card still reaches below the window at the opening from a fourth character on, so that the bound of this decision is needed all the same”. The human chose way a among a, b and c, so c is a way the human weighed; its cost is the one the question named (`reports/fix-whole-report.md`, B2, way c).
   - EN: in the computer layout the card stands at the opening in the flow of the page under the picture of the region and is held in the window, its upper part whole and its result scrolling in its own area, from the moment the page has scrolled it to the top of the window; a page whose scroll ends earlier never holds it, and it stands whole in the window at the end of the scroll.
   - PL: w układzie komputera karta przy otwarciu stoi w przepływie strony pod obrazem krainy, a od chwili, gdy strona przewinęła ją do górnej krawędzi okna, jest w oknie przytrzymana z całą górną częścią i wynikiem oceny przewijanym we własnym obszarze; na stronie, która przewija się krócej, nie jest przytrzymana i na końcu przewijania stoi w oknie w całości.
2. **D-505** — `the cycle's` (rows 11, 16). Its *Verification* was a pair only, kept until the tests of Slices 17–18 held the sentences. Every part of the pair is now held: `tests/view/send-card.test.mjs:364` and `tests/view/shared-controls.test.mjs:2684` (roles, darkened picture, `highlight`, no opacity, under the pointer too), `tests/view/send-lines.test.mjs:126` and `tests/view/send-card.test.mjs:394` (the four lines word for word, so „Na wyprawie: …” and the minute of a loop fail them; „wskrzeszenia 0 z {c}” in `text-disabled`). The pair is removed and a clause `tests:` names what they hold. The pair the foundation step kept for the description (`reports/foundation-a-report.md`, „Pairs of examples added”) is gone from the entry.
   - EN / PL: unchanged meaning — the tile of a character that takes no pick is dimmed by roles with a darkened picture and no opacity, and its line names the state cut down to the map before the resurrections. / Kafelek postaci, której nie da się wybrać, jest przygaszony przez role z przyciemnionym obrazem, bez przezroczystości, a jego linia nazywa stan skrócony do mapy przed liczbą wskrzeszeń.
3. **The `tests:` clauses of D-325, D-327, D-329, D-331 and D-149** — `projected` with their rows (D-325 rows 8, 9, 17; D-327 row 10; D-329 rows 4, 5, 18; D-331 row 2; D-149 row 12). Agent A's concern 4 left the sentences of the rows out of the clauses until their lines `decision:` stood; they stand now, and each clause names what its tests hold:
   - D-325: the row of „Co daje” with the line of facts and the numbers of its resource (`catalog-lines.test.mjs:234`, `map-catalog.test.mjs:464`); the circle the search does not find mixed with `panel` at the share of the token file, no opacity, still opening its page (`region-strips.test.mjs:701`); the page opened at the top of the window, „← Mapy” back where the player left it, the screen entered from another opening at the top (`maps-scroll.test.mjs:154`, `:212`).
   - D-327: „Cel” over the pair and „Odbiera” under it in the left column, the card in the right column (`map-page.test.mjs:533`).
   - D-329: the pick passing on (`send-card.test.mjs:494`), no dot before the line of a tile (`send-lines.test.mjs:156`), the card with no pick and its inactive „Wejdź →” (`send-card.test.mjs:2808`).
   - D-331: else at the last solved map, else at the start, on entering from another screen, and standing where left across the page and the tabs (`region-strips.test.mjs:958`, `:1022`, `maps-scroll.test.mjs:94`).
   - D-149: the strip of padlocks dimmed by a darker layer on its picture alone, padlocks and conditions in full colour, no opacity (`region-strips.test.mjs:641`, `strip-lines.test.mjs:289`).
   - EN / PL: the meanings stand as the foundation step gave them (`reports/foundation-a-report.md`); the clauses only say which parts the tests hold. / Znaczenia bez zmiany; klauzule mówią tylko, które części trzymają testy.
4. **D-463** — `the cycle's` (a correction no row carries; meaning unchanged). The binding sentence „the judging stands beside the list „Program:”” reads „Program”, the label of the card's list since this change (task *To do* 10, D-440's heading); the six quotations in `tests/view/judging-cache-gear.test.mjs` follow.
   - EN: the judging stands beside the list „Program” of the card only while the count of the player's acts it holds equals that of its character. PL: ocena stoi obok listy „Program” karty tylko dopóki liczba czynności gracza, którą trzyma, równa się liczbie jej postaci.
5. **D-500** — `the cycle's` (a correction of *Verification* only). Its clause `tests:` named „the row of the solved maps of the catalog” among the rows starting with a collapser; the change removed that row (the screen Mapy has no collapser, rule „States of shared controls”, line 485). The clause no longer names it. No test quoted it.
   - EN / PL: every fold of the browser view is the collapser; meaning unchanged. / Każde zwijanie w widoku przeglądarki to zwijak; znaczenie bez zmiany.
6. **D-58** — `the cycle's` (a correction of *Verification* only): „the card of a map read it” reads „the page of a map read it”.
   - EN / PL: the body cools by the ambient temperature of the map; meaning unchanged. / Ciało stygnie według temperatury otoczenia mapy; znaczenie bez zmiany.

No pair of examples was added; none needs quoting under an entry. The pair of D-505 that the foundation step added is removed, since tests now hold its sentences.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the entries) | 0 | 0 errors |
| the same, after all edits | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 128 info |
| `npx prettier --check` on the 18 changed `.ts`, `.tsx`, `.mjs`, `.css` files | 0 | all formatted |
| `npx eslint` on the changed `.ts`, `.tsx`, `.mjs` files | 0 | |
| `node scripts/build.mjs` | 0 | |
| `node scripts/test-node-file.mjs <f>` for `tests/sim/judging-record`, `tests/sim/map-card`, `tests/view/end-window-game`, `headquarters-screen`, `hint-frame`, `hints-maps-screen`, `judging-cache-gear`, `judging-lines`, `send-card` (62 pass), `state-store`, `send-lines`, `maps-screen`, `map-page`, `end-window-lines`, `shared-controls` (152 pass) | 0 each | 0 fail; 14:33:22–14:34:03 |
| `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` | 0 | OK |

Not run: the full gate (`npm test` with no file argument, CI), held back by the handoff and by `make-change` section 3. No command ran longer than 15 minutes.

## Own-work check

- **The requirement most likely missed:** that no place still states as today what the human's decision on B2 bounded (the hold without its bound) or what the change renamed (the card's list „Program:”).
- **The check:** `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U -e 'held\s+in\s+the\s+window\s+while\s+the\s+page\s+scrolls' -e 'przytrzyman\w*\s+w\s+oknie'`, and the same for `Program:”`, after the commits.
- **What it showed:** the hold without its bound stands only in D-329's binding sentence (`foundations/decisions.md:11581`) and in its seven quotations, which D-504 now narrows by name („here this decision prevails over D-329”), and in `guidelines/styleguide-browser-view.md:1000`, which says only that no layout test checks the card held in the window. „Program:” stands only for the list of the program panel (D-168, D-174, D-324, `program-panel.*`, `end-question`, `rule-editor`, `account-screen.test.mjs:5012`), another control.

## Reaches beyond the dispatch

- D-58 (`foundations/decisions.md:6592`), D-500 (`:5722`), D-40's binding sentences and D-466's binding sentences: found by my search, read whole (D-40's binding part), for the places below.
- `.the-way/elements/decisions/template.md` lines 1–140 and 249–266, and `.the-way/elements/glossary/template.md` lines 40–62: for the fields, *Rejected*, the relations and the glossary rule.
- `reports/foundation-d-report.md` lines 1–60: for the place of row 14.

## Working copies

`.runs/return-step` held the lists of changed decisions, their *Verification* fields, the quotations of D-325, D-327, D-329, D-331, D-149, D-463, D-504 and D-505, the extracted sections of the reports, the outputs of the checks and the two commit messages. Removed by its full path after this report; nothing of it is kept in `reports/`, since the commands and results above stand on their own. `dist/` is the build's own output.

## Other places that state what changed

- **Searched**, over the files git lists outside `.the-way`, with `rg -U` and `\s+` between words: `Kto\s+idzie`, `card\s+of\s+(a|the|each|every)\s+(open\s+)?map\b`, `kar(ta|cie|ty|tę)\s+mapy`, `Dokąd`, `Wybierz\s+mapę\s+z\s+listy`, `maps-choose`, `wybierz\s+postać`, `Leży\s+tu`, `maps-who`, `maps-card-`, `map-card\.tsx`, `row\s+of\s+the\s+solved\s+maps`, `Wejdź”\s+at`, `MapCard`, `card\s+of\s+the\s+(opened\s+)?map`, `Program:”`, the fold of solved maps (`zwijak` near Mapy, `solved\s+maps\s+of\s+the\s+catalog`), and the hold (above). Also the `decision:` lines of D-325, D-327, D-329, D-331, D-149, D-463, D-504 and D-505 against their clauses `tests:`.
- **Changed:**
  - `foundations/decisions.md`: D-58 (*Verification*), D-500 (*Verification*), D-463 (binding), D-504, D-505 and the five clauses above.
  - `src/browser/sim/data/maps.ts:80` (the card's „Żąda” → „Cel” of the page), `src/browser/view/run-entry.ts:152`, `src/browser/view/end-window.tsx:47`, `src/browser/view/run-screen.tsx:75` (the card of the map → the page), `src/browser/sim/judging-record.ts:22`, `:144`, `src/browser/view/maps-entry.ts:25`, `src/browser/view/team-lines.ts:30`, `:37` (the card's list „Program”).
  - `src/browser/maps-screen.css:300` and `:530` (the hold with its bound, D-504); `src/browser/styles.css:1127-1142` (the comment of the greyed tile back over its rule).
  - Tests: `tests/sim/map-card.test.mjs:1`, `tests/view/state-store.test.mjs:452-454` (comment and title), `tests/view/end-window-game.test.mjs:938-939` (comment and title), `tests/view/hints-maps-screen.test.mjs:155` (a precondition's message), `tests/sim/judging-record.test.mjs:1`, `tests/view/judging-lines.test.mjs:2`, `tests/view/headquarters-screen.test.mjs:2699`, `tests/view/hint-frame.test.mjs:163`.
- **Found and left, as they stand:**
  - D-466's „within the groups each of its views makes and after the place each view gives the solved maps” (`foundations/decisions.md:6452`): the approved projected wording; a tab is a view, the groups are the regions and the resources, and „Co daje” still puts the solved maps first in a group (`src/browser/view/catalog-lines.ts:278`), so it states nothing false; two tests quote it.
  - D-439 does not name D-506: the template writes a relation in the entry that depends on the other (`.the-way/elements/decisions/template.md:256-257`), and D-506 names D-439 as `narrows`.
  - D-504's *Relations* `derives from D-329 · narrows D-329`: both types hold by their definitions (it serves D-329's card and goes against its unbounded hold in a narrower area); kept.
  - D-329's binding „held in the window while the page scrolls”: seven quotations run through it, and D-504 prevails over it by name (the fix of `d91c1b1e`).
  - The *Rationale* of D-274 and D-499 („Wejdź” on the card of a map), the *Rejected* of D-327 and D-329, and the table of withdrawn numbers: records of why, which stay.
  - `tests/view/maps-screen.test.mjs:5`, `tests/view/send-card.test.mjs:9`: they say the bar „Wejdź — wybierz postać” was replaced; true as written. `tests/view/maps-screen.test.mjs:95-181`, `tests/view/map-catalog.test.mjs:183-186`: they assert the old sentence and the view „Dokąd” are gone.
  - D-39's *complies* „the text and the frame of the button „Zakończ” in `danger`” (agent B's concern 3): the frame is held by a test of D-279, no test of D-39 holds it, so the rule of the return step does not take it from D-39's pair.

## Defects left uncorrected

- **Class names of the old screen:** `maps-who-mark`, `maps-who-mark-note` (`src/browser/view/judging-result.tsx:47`, `:53`, `src/browser/maps-screen.css:727-735`, selectors in `tests/view/send-card.test.mjs`, `maps-record.test.mjs`, `judging-cache-gear.test.mjs:355`, `judging-cache-page.test.mjs:81`) and `maps-card-warning` (`src/browser/view/map-catalog.tsx:90`, `src/browser/maps-screen.css:504`, `tests/view/map-catalog.test.mjs:518`). They are identifiers, not statements; renaming them changes code and test selectors in some ten places, beyond a correction of what a file states.
- **The file name `tests/sim/map-card.test.mjs`** carries the old card's name; its head comment now names the page.
- **Over-long comment lines that stood before:** `src/browser/kitchen-sink/control-samples.tsx:615`, `:619`, `:621` and the head of `src/browser/maps-screen.css` (named by the fix of the whole change).
- **D-40 names no role of the padlock** (`divider`, `text-label`) and its `selected` sentence lacks the picked tile, since its binding sentences stand at 600 words (agent D's concerns 1 and 2); D-149 and D-329 carry them. Task 6, which writes D-40 whole, meets it.
- **D-330's *Rationale*** says „the tutorial leads from the team to that button”; not checked against hint 0 (agent B's concern 5). Task 6 brings the tutorial.

## Unread material

- `task.md`: read lines 1–105, 231–260 and 593–639; not lines 106–230 (the rest of *Questions to settle*) nor 260–592 (*Decisions in play*), whose entries I read in the log at the head instead.
- `plan.md`: not read.
- The diff `d88545cf..d91c1b1e`: not read whole; read through the reports, the changed entries' *Verification* fields, the quotations, and targeted reads of the code the searches found.
- `guidelines/testing.md`: lines 1–20 and 129–156 only. `guidelines/coding.md`: whole. `guidelines/coding-browser-module.md`: headings only. `guidelines/styleguide-browser-view.md`: the lines the searches found (485, 998–1001, 1149, 1372, 1406–1478 in part); not whole, though I changed comments of two files of `browser-view` (`AGENTS.md` asks to read it whole before such a change). `src/browser/AGENTS.md`: whole.
- The decisions element's `SKILL.md`, `read.md` and `decide_entry.md`: not read; I followed `template.md` in the parts named above for corrections of existing entries.
- The reports: `fix-whole-report.md`, `review-whole-fix-report.md`, `decision-b2-report.md`, `review-decision-b2-report.md`, `review-decision-b2-fix-report.md` whole; `foundation-a-report.md` lines 1–126; `foundation-d-report.md` lines 1–60 and its concerns; of the others, their sections *Other places*, *Defects left uncorrected* and the concerns. `review-whole-report.md`: not read beyond what the fix and its review quote of it.

## Searches not found or unclear

- `return_step.md` asks to compare the part map of the touched parts with the code; I made no comparison of my own beyond executor 11's (`foundations/part_map.md` claims the new files by its globs), and this step adds no file.
- Whether a pair a projected entry carries must lose a part a test of the same entry holds, as for an entry the cycle writes: I applied the rule only to D-505 and D-504, the pairs the cycle added; the projected pairs (D-39, D-325's none, D-327, D-329, D-331) I left as approved.
- **Mismatch with the method:** none; the handoff and `make-change` agree that the full gate does not run here.

## Choices

- D-463's label in its binding sentence, rather than leaving it to a later change: the change renamed the list, and six quotations followed in the same commit; rejected way: leave „Program:” (the log names a label the screen no longer shows); cost if wrong: one word and six quotations back.
- D-504's first sentence bounded, rather than left to the third: one quotation follows; rejected way: leave it (a quotation of the first sentence alone states the unbounded hold); cost if wrong: one clause back.
- D-504's way c added to *Rejected*, against the earlier agent's reading that only way b is named by the human's statement: the human answered a question that offered a, b and c.

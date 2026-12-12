PASS 48f7fffec3ec267773547b90c2f79ba8fc7a6e55

# Review — the return step (`review-change`), task `mapy`

Range `d91c1b1e..48f7fffe` (two commits, `d6005c51`, `48f7fffe`), worktree `the worktree of the task`, branch `task/mapy`. `git rev-parse HEAD` = `48f7fffec3ec267773547b90c2f79ba8fc7a6e55`, the head given. `.the-way` at `c81d2fa3`, equal to the gitlink. Read-only: nothing changed, nothing committed.

Trust boundary: the range touches none of `assets/sprites/**`, `assets/icons/**`, `screen-address.ts`, `judging-cache.ts` (`git diff --stat`: `foundations/decisions.md`, comments of eight source files, comments, titles and quotations of ten test files). `src/browser/sim/judging-record.ts` and `tests/view/judging-cache-gear.test.mjs` change comments and quotations only. No irreversible operation.

Counts: blocking 0, Minor 3, out of scope 0.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1 — `tests/view/hint-frame.test.mjs:162-163`: the rewritten comment states as today a placement of hint 1 that the change removed.**
The return step rewrote „as the lines above the list „Program:” stand before hint 1 laid upward over them” into „as the tiles above the list „Program” of the card stand before hint 1 laid upward over them”. On the card „Wyślij na wyprawę” hint 1 is not laid upward over the tiles: its place lies on the top edge of the list „Program” and is laid down from there. `tests/view/hints-maps-screen.test.mjs:198-200` calls the upward placement „the earlier rule, which lays the frame upward over the tiles and the heading of the card”, and `:217-221` asserts `bottom` is not `100%`, „not laid upward over the lines above the list”. So the new comment names a current example of the case the test guards (a control before the frame in the page and under its box) that does not exist on the screen. WAY-420 asks the return step to correct such places; here it corrected the label and kept, now with the card's tiles named, the false part. Why it matters: a reader of the test, or an agent that changes the hint's place, takes the comment for a description of the screen Mapy. Minor: a comment of a test; the test's assertions and the behaviour are right. Fix: drop the example, or name the general case `src/browser/view/controls/react-hint.tsx:5-7` gives („those before the stack in the page, which a frame laid upward lies over”) without naming the card. The same file's message at `tests/view/hints-maps-screen.test.mjs:220` still says „the lines above the list” where tiles stand; it states nothing false (the frame is not laid over them), a wording to align at the same time.

**M2 — `foundations/decisions.md:11551` (D-327, clause `tests:`): the added clause attributes to tests the placement „in the computer layout”, which no test holds.**
The return step added „in the computer layout „Cel” over the pair „Teren” and „Co tu jest” and „Odbiera” under the pair in the left column, and the card „Wyślij na wyprawę” in the right column”. The test it names, `tests/view/map-page.test.mjs:533`, mounts the page with no stylesheet and asserts the grouping in the document: the children of `.map-page-columns` are `.map-page-main` and `.map-page-side`, `.map-page-main` holds „Cel”, the pair, „Odbiera” in that order, and the card stands in `.map-page-side`. Nothing in the tests reads `grid-template-columns` of `.map-page-columns` (`src/browser/maps-screen.css:290-293`): `git grep` of `map-side-column-width|map-page-main|map-page-side` in `tests/` finds only that test and two checks in `send-card.test.mjs` (`:848` the card inside `.map-page-side`, `:2930` its `align-self`). A stylesheet that stacked the two columns would pass the test. The same *Verification* goes on „For the roles of the marks and the two layouts, an agent compares a change with the part no test holds”, so the computer layout still falls to the agent and no part is left unchecked (no WAY-419 case); but the two sentences of the field now disagree on who holds the computer layout. Minor: the entry's binding content agrees with the code; the clause is broader than its test. Fix: „the page grouping „Cel”, the pair „Teren” and „Co tu jest” and „Odbiera” under it in the column of the parts and the card „Wyślij na wyprawę” in the column of the card, in this order in the document”, leaving the layouts to the agent's comparison.

**M3 — `tests/view/send-card.test.mjs:2899`: a comment that states the hold of D-504 without its bound, which the author's own-work check says no longer stands.**
„D-504: in the computer layout the card is held in the window and never taller than it, …” keeps the unbounded hold that the human's decision of 2026-12-12 (way a) bounded and that this range corrected in D-504's first sentence and in both comments of `src/browser/maps-screen.css`. The comment does go on to say that the test holds only what the stylesheet declares, so it reads mostly as a description of `position: sticky`; still, the author's report („Own-work check”) says the hold without its bound stands only in D-329, its quotations and the styleguide line 1000, and its regex (`held\s+in\s+the\s+window\s+while\s+the\s+page\s+scrolls`) cannot find this wording. Minor: a test comment, the test's declarations and the decision are right. Fix: „the card held in the window from the moment the page has scrolled it to the top of the window, and never taller than it”.

## What I verified and found right

- **D-504** first sentence (`foundations/decisions.md:11808`) now carries the bound the human chose (way a): „stays held in the window while the page scrolls on from the moment the page has scrolled it to the top of the window”. Its quotation at `tests/view/send-card.test.mjs:2906` matches; `foundation_check.py` reports 0 errors. The new *Rejected* clause, way c, matches its source: `reports/fix-whole-report.md:76-79` (a lower picture or more compact tiles, „holds for three characters and not for four”, a departure from mockup M and a smaller picture than on the strips), and the human answered a question that offered a, b and c.
- **The comments of `src/browser/maps-screen.css:300-306` and `:531-540`** match the rules under them (`.map-page-side { align-self: stretch }`, `.card.send-card { position: sticky; top: var(--space-m); max-height: calc(100vh - 2 * var(--space-m)); overflow-y: auto }`) and D-504.
- **`src/browser/styles.css`**: only the comment of the picked tile and its rule moved above the comment of the greyed tile; no other rule lies between the old and new places, so the cascade is unchanged, and the picked rule's `:not(.greyed)` keeps it off the greyed rules anyway.
- **D-505**: the pair was removed and a clause `tests:` written. Each part of the removed pair is held: the dimming by roles, the darkened picture, `highlight`, no opacity, under the pointer (`tests/view/send-card.test.mjs:364`, `tests/view/shared-controls.test.mjs:2684`); the lines word for word, which fails „Na wyprawie: …” and a minute of a loop (`tests/view/send-card.test.mjs:394`, with `waitingRun` a paused run, `:113`); „wskrzeszenia 0 z {c}” in `text-disabled` with no `danger` part (`tests/view/send-lines.test.mjs:126`, `tests/view/send-card.test.mjs:340-357`). Return-step rule on pairs followed.
- **The clauses `tests:` of D-325, D-329, D-331, D-149**: each part they add is held by the test named: D-325 `catalog-lines.test.mjs:234`, `map-catalog.test.mjs:464`, `region-strips.test.mjs:701`, `maps-scroll.test.mjs:153`, `:211`; D-329 `send-card.test.mjs:494`, `send-lines.test.mjs:156`, and for the card with no pick `send-card.test.mjs:201`, `:230` beside `:2808` (the bar); D-331 `region-strips.test.mjs:957`, `:1021`, `maps-scroll.test.mjs:93`; D-149 `region-strips.test.mjs:641`, `strip-lines.test.mjs:289`. The rows these entries carry (*Settlements to record* 2, 4, 5, 8, 9, 10, 12, 17, 18) agree with the clauses.
- **D-463**: the card's list label is „Program” (`src/browser/view/send-card.tsx:203`) and D-440's heading says „Program”; the six quotations follow. „Program:” stands elsewhere only for the program panel's list (D-168 and its files), another control.
- **D-500**: the catalog has no collapser (`git grep -i collapser` over the catalog's view files finds none), so dropping „the row of the solved maps of the catalog” matches the code. **D-58**: „the page of a map” is the place that reads the ambient temperature today („Teren”, D-327).
- **`src/browser/view/team-lines.ts:30-38`**: `programPositions` has one caller, `src/browser/view/send-card.tsx:193`, so „the card's list „Program”” is true. The other comments and titles changed (`maps.ts`, `run-entry.ts`, `end-window.tsx`, `run-screen.tsx`, `judging-record.ts`, `maps-entry.ts`, the test files) name the page of a map and the list „Program” correctly.
- **Placement of the settlements** (author's table): I checked rows 4, 5, 7, 8, 9, 10, 11, 12, 16, 17, 18 against the entries at the head; each stands where the table says. Rows 11 and 16 stand in D-505, which derives from D-329, where the task's column says „sentence of D-329”; that placement came from the foundation step before this range and earlier reviews of the cycle, and is not judged here.
- **Repeat of the author's search** for places that still state what changed: `card of (a|the|each|every) (open(ed)? )?map` outside `.the-way` finds only *Rationale*, *Rejected* and the withdrawn-numbers table of `decisions.md` (records, which stay); `Program:”` finds only the program panel; the hold (`held in the window|przytrzyman… w oknie|stays in the window|in the window while the page scrolls`) finds D-329's binding sentence and its quotations (narrowed by D-504 by name), the styleguide line 1000 (which names the check, not the behaviour), the head comments of `maps-screen.test.mjs:4` and `send-card.test.mjs:8` (noun phrases naming the area of tests) and `send-card.test.mjs:2899` (M3).

## Declined to judge

- The placement of rows 11 and 16 of *Settlements to record* in a new entry D-505 rather than in D-329's sentence — made by the foundation step and reviewed before this range; outside the return step's commits.
- D-504's „whatever the height of the left column” beside its bound for a short left column — wording present before this range (`1aedc104`, `d91c1b1e`) and reviewed in `review-decision-b2-*`; this range only bounds the first sentence.
- The leftover class names `maps-who-mark`, `maps-card-warning` and the file name `tests/sim/map-card.test.mjs`, named by the author as left — identifiers, not statements of what holds; renaming is a code change beyond the return step.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (quotations of the changed entries match) |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 128 info |
| Build | `node scripts/build.mjs` | 0 | — |
| Focused tests | `node scripts/test-node-file.mjs <f>` for `tests/view/send-card` (62 pass), `judging-cache-gear` (12), `hint-frame` (14), `state-store` (17), `end-window-game` (27), `headquarters-screen` (66), `hints-maps-screen` (8), `judging-lines` (12), `tests/sim/map-card` (11), `tests/sim/judging-record` (16), `tests/view/shared-controls` (152) | 0 each | 0 fail; 14:40:22–14:41:10 |
| Manual | reading of each test named by the new clauses `tests:` against the clause (above) and of the CSS under the changed comments | — | M1, M2, M3 |

Not run: the full suite (`npm test`), which the method leaves to the cycle's own run before the request and the handoff holds back. No command ran longer than 15 minutes. The tests ran in the reviewed worktree, since they changed no tracked file; the build rewrote `dist/`, the build's own ignored output.

## Reaches beyond the dispatch

- `task.md` lines 593–639 (*Decisions in play*, the part on decisions unchanged, and *Settlements to record*): to judge the placement of the rows. The rest of `task.md` was not read (see below).
- `reports/fix-whole-report.md` lines 55–89 and a search of `decision-b2-report.md`, `review-decision-b2-report.md`, `review-decision-b2-fix-report.md`, `fix-whole-b2-measure.txt` for way c: to check the source of D-504's new *Rejected* clause.
- D-325, D-327, D-505, D-440 headings and fields by search in `foundations/decisions.md`: to compare the changed clauses with their binding sentences.
- `tests/view/hints-maps-screen.test.mjs:140-225`, `src/browser/view/controls/react-hint.tsx:1-16`: for M1.

## Working copies

`.runs/review-return` held the outputs of the foundation check, the instruction check, the build and the focused tests. Removed by its full path after this report; nothing of it is needed in `reports/`, since each finding cites file and line. A stray list of tracked files I wrote by mistake at `.runs/review-return-files.txt of the main checkout` was removed at once by its full path.

## Unread material

- `task.md`: read lines 593–639 only; *Description*, *To do*, *Questions to settle* and the projected entries of *Decisions in play* (lines 1–592) not read; I judged the entries at the head of the log instead, and the handoff named *Decisions in play* and *Settlements to record*.
- `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/review/SKILL.md`: read whole. `task-cycle/change/SKILL.md` section 1 (which the method names for repeating the search): not read; I repeated the author's search by old value and by the distinctive words of the hold.
- Guideline files (`guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`): not read; the handoff named none, and the range changes comments, test titles and the foundation only, with no rule of code or styling changed.

## Searches not found or unclear

- `rg` called through `xargs` returned nothing in Git Bash (likely not on the PATH there); I repeated every search with `git grep`, which found the known positives (`foundations/decisions.md:5719`, D-329's quotations), so the empty `rg` results are not read as „none”.
- No test reads the columns of `.map-page-columns` from the stylesheet (M2): searched `map-side-column-width|map-page-main|map-page-side` in `tests/`.

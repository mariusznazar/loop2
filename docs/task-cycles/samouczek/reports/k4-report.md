# K4 — the return step of the task „samouczek” after correction 1 — report

**Status:** done with concerns. The concerns: (1) the placement of the frame of a step (under, above, stuck, beside), the zones it keeps clear and when a step scrolls the page stand only in the code and its tests, held under D-501 and D-482; I judged them rules of the look, whose place is the styleguide, which stands 2 tokens under its limit, so nothing was written (see *Choices*); (2) the defect K2 left — hints brought back while the first map run still waits in its tutorial pause keep the mark, so a reload puts the window on that map run — stays, and the new sentence of D-519 is worded so that it does not make that lawful.

## Commits and files

Base `e2f56cc2`, branch `task/samouczek`, nothing pushed.

- `c6f47198` docs: :card_file_box: the decisions of the tutorial name the tests that hold their sentences and keep a pair of examples only for what no test holds, D-519 says that the saved game keeps the mark … and D-528 no longer says the open menu „Konto” lies under the step
- `0b3ed271` test: :white_check_mark: the tests of the mark of a map run begun in the pause of the tutorial and of the reload of the first map run quote the sentences of D-519 that they hold

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 33 | 53 |
| `tests/sim/saved-game.test.mjs` | 1 | 1 |
| `tests/sim/tutorial.test.mjs` | 3 | 0 |
| `tests/view/tutorial-paths.test.mjs` | 2 | 0 |

Files changed outside what the assignment lists: the three test files (only `// decision:` lines, so that the tests that hold the new sentences of D-519 quote them).

## Checks (command → exit code)

- `python -B .the-way/elements/common/foundation_check.py` (no `--skip-test-citations`) → 0, "0 errors": before the edits, after the edits, and on the final head `0b3ed271`. It listed no line naming D-517.
- `npm test -- tests/sim/tutorial.test.mjs` → 0 (23 pass)
- `npm test -- tests/view/tutorial-paths.test.mjs` → 0
- `npm test -- tests/sim/saved-game.test.mjs` → 0 (75 pass)
- `npm test -- tests/quality/test_function_and_file_size.py` → 0 (the test files grew by comment lines)
- `npx prettier --check` and `npx eslint` on the three test files → 0, 0
- `python -B .the-way/instruction-files/check_instructions.py` → 0, "0 error, 0 warn, 128 info"
- Not run: the full gate (`npm test` with no file), as the handoff says; nothing but the cycle runs it before the merge. `tests/invariants/test_browser_view_token_values.py`, `screen-focus` and `account-screen`: my change touches no product code, only the decision log and comment lines of three tests. No guideline changed, so the four browser-view guideline files keep 126 998 tokens.
- No check ran longer than 15 minutes.

## Per item of the assignment

### 1. Foundation compared with the code

- **(a) D-528 *Verification*, complies, „with the menu „Konto” still open under it”** — no longer true (the menu stands over the dimming, clear of the frame). Corrected by step 2 rather than by K1's wording: every sentence of D-528 is held by tests (`tests/view/tutorial-band-chill.test.mjs`, `tests/view/tutorial-tracker.test.mjs`, `tests/view/tutorial-menu-wait.test.mjs`, `tests/view/tutorial-paths.test.mjs`, `tests/view/tutorial-skills-window.test.mjs`), so its pair is gone and the clause `tests:` says „the step of a discovery standing at once, with the menu „Konto” still open”. That „Wyloguj” stays in reach under a later step is D-482's „everything on the screen stays in reach”, held by `tests/view/tutorial-step.test.mjs` „a step of a later moment keeps its frame off the open menu „Konto”, which stands over the dimming”, which D-482's clause now names.
- **(b) K2's mark.** Read D-482, D-519, D-206, D-212 whole and K2's list.
  - D-482, third paragraph („… those of the first map run at the next map run the player starts”): now true after a reload as well; no change.
  - D-519: changed. New second paragraph, quoted in *Return step* below; one sentence added to its *Rationale*. D-519 now has 178 words of binding sentences (limit 600; counted with `wc -w` over its two paragraphs), so no split was needed.
  - D-206: still true. The shape of version 23 changed without a raise under the stated exception for a version no server holds (`guidelines/coding-saved-game.md`); D-206 says what a version does, not when it is raised. No change.
  - D-212: still true, and the reason the mark is needed; D-519's new paragraph cites it. No change.
- **(c) The step control after correction 1 and fix A** (frame beside the element, keep-clear zones with the open menu and the open pick of an action, no scroll for a later step unless its element is wholly out of the window or its frame has no place). Compared with D-482, D-501, D-525, D-528, D-529: no decision states the side of the frame, its zones or when the step scrolls. D-501 says the step „stands beside” its element, which a frame at its side keeps; D-529 speaks only of the player's scrolling; D-482's later step leaves everything in reach, which the menu over the dimming keeps. No mismatch; see *Choices* for why nothing was written for them.
- **(d) The window's heading in capitals with letter spacing, title 22 px, numbered points** (`99872793`). D-499 („as the small heading of a window of the tutorial” in `accent`; example „Nowe · Umiejętności”) stays true: the text is the same, the capitals come from the stylesheet. D-482 and D-274 say nothing of size or case. The styleguide states no size, case or spacing of the window (searched `tutorial-window`, `letter-spacing`, `22 px`, `wielkie litery`, `font-size-`). No mismatch.
- **The rest of the named entries** — D-40, D-42, D-44, D-272, D-274, D-275, D-322, D-329, D-334, D-440, D-442, D-447, D-499 (part), D-501, D-513, the invariant `rule-state-from-pick`, the glossary terms „hint of the tutorial”, „step of the tutorial”, „secondary action”, and the part map of `browser-view` and `simulation`: read for what correction 1 touched (the place of the frame, the menu „Konto”, the open pick, the reload mark). None states the old behaviour. The part map claims the new test file `tests/view/tutorial-step-place.test.mjs` by `tests/view/**`.

### 2. Clauses `tests:`

Found by `git grep "decision: D-<n> \""` over the tests; each quotation read, and each test judged by its name and the lines around its quotation.

- **D-482**: clause `tests:` written for all four paragraphs. The pair is kept only for its third sentence of the first paragraph (what a text says and its correction in the same change) and for screens that would write their own words: no test can hold these. Removed from the pair: the steps of Siedziba one after another with their number, „Dalej” and „Pomiń”; the rule of the first step written with no unsaved change; the step of a chill; a step in the flow of the page; a control reached under a step; „Pauza” out of reach; a hint counted though it never stood; a brought-back hint only at the first occurrence.
- **D-518**: clause `tests:` for all three paragraphs; pair removed whole (invariant `rule-state-from-pick` stays).
- **D-519**: clause `tests:` for both paragraphs; pair removed whole. The new paragraph is held by the cases of `tests/sim/tutorial.test.mjs` (the start marks only the map run it begins paused; „Wznów” takes the mark off and „Pauza” does not put it back; a game minute passed and „Restart” leave it off), `tests/sim/saved-game.test.mjs` (the mark comes back from the saved game), `tests/view/tutorial-paths.test.mjs` (a first map run reloaded under its window gets the window, a map run begun running does not; a later map run paused at once and reloaded gets nothing). I added their `// decision: D-519` lines; the line in `saved-game.test.mjs` that quoted the first sentence of D-519 now quotes the new one, which that case checks.
- **D-520, D-521, D-522, D-523, D-524, D-525, D-526, D-527, D-528, D-529**: clause `tests:` written; pair removed whole — every sentence has a test that quotes it from its start and checks it.
- **D-530**: clause `tests:` written (the name only as `{imię}`, the words the texts left out because of a sex). Pair kept for a word changing with a sex that the test's list does not name: complies „Tu postać działa sama”, violates „Tu {imię} działa sama” (both kept word for word from the pair before).
- **D-42**: no test quotes it at all (`git grep "D-42 \""`: none). Its new paragraph („What lies dimmed under a step or a window of the tutorial (D-482) keeps no threshold …”) has no test, and no invariant holds it, so its pair stays as it was. Its *Verification* had no „tests: TODO” left to replace.
- **Also within step 2, decisions the change wrote whose pairs tests hold in part**:
  - D-501: clause `tests:` gains the step (modal dialog at a first visit, region „Podpowiedź” at a later moment, lit element in a hole of the dimming, beside it in the window, off its element and its zones) and the window (17 test lines quote its first paragraph). Its pair, which speaks of the screens building on the controls, stays.
  - D-274: „the button that goes on in a step of the tutorial the main button” moved from the pair into `tests:` (`tests/view/tutorial-step.test.mjs`); „Pokaż umiejętności” stays in the pair, no D-274 test holds it.
  - D-275: the skip of a step as the secondary action beside the main button moved into `tests:` (same test); „Pomiń samouczek” drawn as a plain framed button stays among the violations, for the window, which no D-275 test holds.
  - D-272: `tests:` gains „the picture of a window of the tutorial standing at its top” (`tests/view/shared-controls.test.mjs`); the pair keeps what the picture shows.
  - D-40 and D-499: no change; D-40's clause already names the block of a hint, and no D-499 test holds a part of the tutorial.

### 3. Other places that state what changed

See the section of that name below.

### 4. *Return step* (as the record gives it)

- **Foundation compared with code:** D-528's example said the open menu „Konto” lies under the step — corrected (pair removed, the part held by tests). D-519 said nothing of the reload after K2's mark — corrected (new paragraph). Every other named entry matched.
- **Decisions written or changed:**
  - D-519 — `the cycle's` (a paragraph and a sentence of *Rationale* that its projected entry does not give, and its clause `tests:`, which the projected entry left `TODO`). Meaning (EN): a map run the player's start began in the tutorial's pause carries a mark the saved game keeps until „Wznów” or a game minute takes it out of that pause, and after a reload only a map run that goes on with that mark gets the window and the steps of the first map run. Meaning (PL): wyprawa, którą start gracza zaczął w pauzie samouczka, niesie znacznik zapisywany w zapisie gry, póki „Wznów” albo minuta gry nie wyprowadzi jej z tej pauzy, a po przeładowaniu okno i kroki pierwszej wyprawy dostaje tylko trwająca wyprawa z tym znacznikiem. The added binding paragraph, word for word: „A map run that the player's start began in the pause of the first paragraph carries a mark of it, which the saved game keeps, until „Wznów” or a game minute passed takes it out of that pause. After a reload of the page, the window and the steps of the first map run (D-482) stand on a map run that goes on only while it carries that mark, so a map run that comes back paused from the saved game (D-212) without it gets neither.” Source of the meaning: remark 5 (a) of `reports/correction-1-remarks.md`, „fix it now — the save is already at version 23 in this request and not released, so the field that tells the first map run apart costs no second version”. *Rejected* kept as it was: it names the way not chosen for the first paragraph; no source names ways weighed for the new one.
  - D-482 — `the cycle's` for its clause `tests:` only, which the projected entry left `TODO`; binding sentences unchanged. Pair kept word for word, as the description should quote under the entry: complies „a step on Mapy that says to click a map to open its page; a change that adds a source of warmth correcting in the same change the step of the chill that says what warms”; violates „the words of a step written in the code of a screen; a change that makes a sentence of the tutorial untrue and leaves it”.
  - D-518 — `the cycle's` for its clause `tests:` only (projected entry left it `TODO`); no pair.
  - D-520 (row 1, 18), D-521 (row 2), D-522 (row 16), D-523 (rows 3, 4), D-524 (row 5), D-525 (row 6), D-526 (row 9), D-527 (rows 8, 23), D-528 (rows 13, 17), D-529 (rows 20, 21, 22): *Verification* only — clause `tests:` written, pair removed. D-530 (row 12): clause `tests:` written, pair cut to the part no test holds (quoted above). Their binding sentences, meanings and marks stay as the foundation step gave them.
  - D-501, D-274, D-275, D-272: *Verification* only (clause `tests:` extended, pair items held by tests removed), binding sentences unchanged.
- **Invariants:** none.
- **Environment facts:** none.
- **Glossary terms:** none (the mark is said in plain words; no term is used against its entry).
- **Part-map changes:** none.
- **Projected entries written whole or in part:** D-482, D-518, D-519 — the field `tests:` their projected entries left `TODO`, now written; D-42 — no test exists, its pair kept.
- **Rows of *Settlements to record* written:** none new; no row the foundation step missed was found.

## Choices (way rejected, cost if wrong)

- **The placement of the frame, its zones and the scroll of a step written nowhere but the code and its tests.** By the questions of the decisions template they are rules of the look of the product (question 2), whose place is the styleguide, section „Hints of the tutorial”, as row 14 went there; where the place is not the log no entry is written. Rejected: a new decision `the cycle's` for them — a decision is for a choice with a real cost, and the tests already stop a change (`tests/view/tutorial-step.test.mjs`, `tests/view/tutorial-step-place.test.mjs`, `tests/view/tutorial-campfire-editing.test.mjs`, quoted under D-501 and D-482). Rejected: a line in the styleguide — the four files stand at 126 998 of 127 000 tokens and any word needs an equal cut first, which is a maintenance of the styleguide, not of this step. Cost if wrong: the next task that builds on the hints (Wiedza) learns the order „under, above, stuck, beside” only from the code.
- **D-528's example corrected by removing the pair, not by K1's wording.** The template keeps a pair only for a part no test holds, and tests hold all of D-528. Cost: none known; the reach of „Wyloguj” is held under D-482.
- **The mark as a paragraph of D-519, not a new decision.** It cannot change without the pause of D-519, so it is a part of another question that the entry answers (template, „Binding sentences”), and it fits within the limits.
- **„only while it carries that mark”** — a necessary condition, not a sufficient one, so that D-482's „next map run the player starts” still rules the case K2 left (hints brought back while the first map run waits in its tutorial pause), which stays a defect against D-482 rather than becoming lawful.
- **D-501, D-274, D-275, D-272 handled under step 2.** The handoff's list for step 2 names D-482, D-518 to D-530 and D-42; the rule of step 2 covers every decision the change wrote whose pair a test holds in part, and these four carry pairs of tutorial parts that tests quote.

## Own-work check

- **Requirement most likely unmet:** every `tests:` clause I wrote names only what a test that quotes the decision checks — a clause that claims too much would hide an unheld part from the review.
- **Check:** for each clause, the list of test locations and names per decision (`git grep -n "decision: D-<n> \""` with the nearest `test(` line), read against each part of the clause; spot reads of `tests/sim/hints.test.mjs` 518–553 (D-530), `tests/view/tutorial-step.test.mjs` 440–470 (D-274, D-275), `tests/view/shared-controls.test.mjs` 3600–3640 (D-272), `tests/view/tutorial-paths.test.mjs` 300–445 and `tests/sim/tutorial.test.mjs` 88–145 (D-519).
- **What it showed:** two parts I had first counted as held were not, and they stay in the pairs: D-530's words that change with a sex beyond the test's list, and D-275's „Pomiń samouczek” of the window. D-482's screens writing their own words are no part a test of the data catches; kept in its pair.
- The foundation check compares every quotation with the binding sentences and passed; it does not judge whether a test checks what it quotes, which I judged by name and the lines read.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/SKILL.md`, `skill/read.md` and `elements/decisions/template.md`, whole — the handoff names the decisions' skill; the template gives the form of `tests:` and of a pair.
- `guidelines/testing.md` lines 1–155 and `guidelines/coding-saved-game.md` lines 105–135 — the product's `AGENTS.md` asks for the testing guideline before changing tests; the saved-game passage for D-206.
- `guidelines/styleguide-browser-view.md` lines 105–144, 255–270, 650–660, 792–800, 1244–1252, 1370–1378, 1515–1544 — for item 1 (d) and the search.
- `.the-way/task-cycle/remarks_check.py`, its docstring, for the form of this report.
- `.runs/task-cycles/samouczek/task-frozen.md`: the outline and the rows of *Settlements to record* (lines 353–383), for item 1 (c).
- Code: `src/browser/view/tutorial-tracker.ts` around `leftByReload`, `src/browser/sim/types.ts`, `src/browser/sim/tutorial.ts`, `src/browser/sim/game.ts` around the mark — to word D-519's paragraph.

## Working copies

- `.runs/k4/` held the log of the saved-game test run. Removed before return.
- `.runs/k4-err.txt`, a stray log of two test runs made directly under `.runs/` by mistake. Removed at once.

## Other places that state what changed

- Searched (`git ls-files -z -- ':!.the-way' ':!.runs' | xargs -0 rg -n -U -i`):
  - the reload and the mark: `pausedForTutorial`, `paused\s+for\s+the\s+tutorial`, `paused\s+&&\s+minute`, `minute\s+0\s+(and|&&)\s+paused`, `left\s+by\s+a\s+reload`, `after\s+a\s+reload`, `przeładowa`
  - the place of the frame and the menu: `middle\s+of\s+the\s+window`, `under\s+or\s+above`, `under\s+its\s+element`, `above\s+its\s+element`, `pod\s+elementem`, `nad\s+elementem`, `the\s+menu\s+„Konto”\s+(still\s+)?open\s+under`, `every\s+hint\s+waits`, `wait(s)?\s+for\s+the\s+menu\s+„Konto”`
  - the window's look: `tutorial-window`, `letter-spacing`, `22 ?px`, `uppercase`, `wielkie litery`, `font-size-` in the styleguide and `src/browser/tokens.css`
  - in the guidelines: `hint`, `podpowied`, `samouczk` in `guidelines/coding-saved-game.md`, `coding-simulation-module.md`, `coding-browser-module.md`, `testing.md`, and `samouczk|tutorial` in `guidelines/styleguide-browser-view.md`
- Found and changed: `foundations/decisions.md`, D-528 *Verification* (the menu „under it”, by the removal of the pair); D-519 (the reload). Nothing else.
- Found and left, each true today:
  - `src/browser/view/controls/react-tutorial-step.tsx` 20, 88, 165–171, 216, 511 and the case names of `tests/view/tutorial-step.test.mjs` and `tests/view/tutorial-step-place.test.mjs` — K1's, they state the order with the side.
  - `tests/view/tutorial-step.test.mjs:764` „when it stands, the step scrolls its element to the middle of the window once …” — the step it draws is one of a first visit, which still scrolls to the middle where its element fits.
  - `src/browser/sim/types.ts:525–530`, `src/browser/view/tutorial-tracker.ts:248–262`, `src/browser/sim/game.ts:640`, the comments of `tests/sim/saved-game.test.mjs` and `tests/sim/tutorial.test.mjs` — K2's, they state the mark as D-519 now does.
  - `.claude/skills/loop2-play/SKILL.md:101` and its copy in `.agents/` „After a reload the same map run comes back paused” — true (D-212).
  - `guidelines/styleguide-browser-view.md:1521` *Good* „Krok … który stoi pod swoim elementem” — a step under its element is still good, the first place tried; not changed (no word may be added there, and nothing in it is false).
  - `guidelines/styleguide-browser-view.md:259–267` (the frame of a block over the screen, the menu „Konto” among them; the dimming without threshold) — true: the menu over the dimming is no dimmed part.
  - `guidelines/testing.md:174`, the trust-boundary row of `src/browser/sim/saved-game.ts` — K2 left it on purpose; the row names the case that holds the new refusals.
- Repeated code: none taken over (no code changed).

## Defects left uncorrected

- `src/browser/view/tutorial-tracker.ts` `restore()` with `src/browser/sim/hints.ts` `restoreHints`: hints brought back while the first map run still waits in its tutorial pause keep the mark, so a reload puts the window „Jak myśli {imię}” back on that map run, against D-482's „those of the first map run at the next map run the player starts”. K2 named it; it was so before correction 1. D-519's new paragraph is a necessary condition only, so it does not make this lawful.
- The placement rules of the step stand in no guideline (see *Choices*); this is a gap, not a false statement.

## Unread material

- `foundations/decisions.md`: D-482, D-518 to D-530, D-40, D-42, D-44 (binding and *Verification*), D-501, D-206, D-212, D-272, D-274, D-275, D-499 read whole or in their binding sentences and *Verification*; D-322, D-329, D-334, D-440, D-442, D-447, D-513 read only in the sentences that name the tutorial, the first map run, a hint or the pause (a filtered print), not whole; their *Rationale* and *Rejected* not read.
- `foundations/glossary.md`: the three terms of the tutorial read whole; `foundations/invariants.md`: `rule-state-from-pick` read whole.
- `foundations/part_map.md`: lines 1–67 (`browser-view`, `simulation`).
- `reports/review-whole-report.md`: lines 58–97 (Minor 1–16 and the gaps judged); the rest not.
- `reports/review-whole-fix-report.md`: only the lines a search for Minor 1, Minor 12, N1, N2 and the return step found.
- `reports/fix-a-report.md`: only the lines a search for the styleguide, decisions and guidelines found (45–55, 135, 183, 198–226, 253, 293–297).
- `reports/k1-report.md`, `reports/k2-report.md`, `reports/correction-1-remarks.md`: whole.
- The tests quoted for the clauses `tests:` were judged by their names and the lines around their quotations, not read whole, except the passages listed under *Own-work check*.
- `guidelines/testing.md` read in part (lines 1–155) and `guidelines/coding.md` not read: my change to tests is comment lines only.

## Searches not found or unclear

- The handoff asks that the „tests: TODO” of the projected D-42 become real, but D-42 in the log carries no „tests: TODO” and no test quotes D-42 at all; nothing could be named, and its pair stays.
- The handoff's step 2 names D-482, D-518 to D-530 and D-42, while its rule covers every decision the change wrote with a pair a test holds in part; whether D-501, D-274, D-275 and D-272 were meant to be in it is unclear, and I treated them by the rule.

## Addendum — Minor 3 of the review of correction 1 (D-442)

- Read D-442 whole and `tests/sim/tutorial.test.mjs` „the step raises the content revision of the program by one and no other program's” (lines 255–282). Its line `decision: D-442` quotes the first binding sentence of D-442 from its beginning, and the test checks the part about the rule the step of the first rule of the tutorial writes: the program the rule goes into rises by one (3 → 4), and the other program stays as it was (7).
- D-442 *Verification*: the clause `tests:` now reads „… and after the rule the game writes at the first chill and the rule the step of the first rule of the tutorial writes, each in that program alone”. The tutorial part is gone from the pair. The pair keeps only what the server does with the content revision, which no test holds: complies „a save the server accepts leaving the content revision of each program as the browser wrote it”, violates „the server raising it at an accepted save”. Binding sentences unchanged. No test line added, since the line already stood.
- Commit `08a813e7` docs: :card_file_box: D-442 names the test that holds the raise of the content revision by the rule the step of the first rule of the tutorial writes, and keeps a pair of examples only for what the server does with the content revision. Changed `foundations/decisions.md` only. Not pushed.
- `python -B .the-way/elements/common/foundation_check.py` → 0 („0 errors”)
- `npm test -- tests/sim/tutorial.test.mjs` → 0 (23 pass, 0 fail)

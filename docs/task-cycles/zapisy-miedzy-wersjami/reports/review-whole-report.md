FAIL 450e7852a7233dcdc25a7ce926d14220e01816a5

# Review of the whole change `32172129..450e7852`

Blocking: 3 (1 Critical, 2 Important). Minor: 15. Out of scope: 0.

The carrying of versions 24 and 25, the restore and the server side hold up under the walk and a fuzz of 26 501 mutated documents. The reset of a part of the game does not.

## Critical

### 1. A reset with „Mapy” or „Postacie” during a map run writes a save the game refuses, and the next load destroys the game the player was promised back

- **Place:** `src/browser/sim/reset-scope.ts`, the returned state of `resetByScope`. When the outings end it sets `run: null` and `paused: false`, but keeps `state.realMsCarry` always and `state.discovery` unless „Odkrycia” is ticked. The load refuses exactly that: `src/browser/sim/saved-game.ts:1767`, `if (!run && (paused || discovery !== null || realMsCarry !== 0)) refuse();`. `end()` in `game.ts:472-490` clears both.
- **Reach:** ordinary play. `realMsCarry` is the part of a second since the last game minute, so it is seldom 0 in a run that is going on, and `discovery` is held whenever the game stopped at a discovery. A run played with `send`, `setPaused` and `passRealTime` and stopped at its first discovery gave a refused save for „Mapy”, „Postacie” and „Mapy” + „Programy”. Scopes with „Postacie” (also through „Odkrycia”) fail the same way when the carry is not 0. „Skrzynka”, „Programy” and the two together keep the run and load; „Wszystko” is a new game.
- **What the player gets (walked in the real game):** a run in progress with changed copy and a loop, reset with „Mapy”.
  1. After the reset the previous save held the old game (run on Las, loop, „Skraj lasu” solved). Correct.
  2. After one reload the game showed „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.”, which is false.
  3. The save that follows a refused load is marked, so the server moved the reset game into the previous save. The game from before the reset was gone from both places, though the window had said „da się ją z niego przywrócić”. No restore can bring it back.
- **Fields at fault:** the reset state is refused; with `discovery: null` and `realMsCarry: 0` it loads. Either field alone is enough for the refusal.
- **Why the tests miss it:** `outings()` in `tests/sim/reset-scope.test.mjs` starts its run and passes no time, so the carry is 0 and no discovery is held. „every combination of the five fields…” therefore passes. Over the repository's own `tests/sim/saved-game-documents.mjs`, 52 of 217 resets are refused, all on the two documents with a run going on.
- **Fix:** clear both fields wherever the outings end, and run the 31 combinations over a run with a carry and over one with a discovery.
- **Evidence:** `reports/review-whole-reset-probe.mjs` (output under *Checks*); the walk under *Checks*.
- **Unmet:** acceptance criterion 2 of the task („Każda kombinacja pól … daje grę, którą ścisłe wczytanie przyjmuje”) and To do 10.
- Contradiction: yes — D-402 (the present game "goes to the place of the previous save, from which it can be restored") and D-544 ("a restore takes the reset back").
- Slice: 23 (3e8ac6d9).

## Important

### 2. The window „Zacznij od nowa” says two false things before a destructive confirmation

- **Place:** `src/browser/view/start-anew-lines.ts`, `startAnewConsequences`.
- **a.** `if (copyUnsaved && scope.programs)` does not ask whether the run ends. With „Programy” alone, or with „Skrzynka”, the window says „Niezapisane zmiany z wyprawy przepadną razem z programami.” They do not: the run goes on with its copy unchanged (probe: copy content identical for every document with a run; walk: run and copy still there after the reset). The line of the field in the same window says the opposite, „Trwająca wyprawa i pętle idą dalej ze swoją kopią programu.”
- **b.** `else if (scope.maps && !scope.chest)` does not ask about „Postacie”. With „Mapy” + „Postacie” the window says „Co nie zmieści się w skrzynce, przepadnie.”, so the player expects the rest in the chest. `resetByScope` skips the closing there and the whole backpack goes. The window warns of less than is lost.
- **Tests:** `tests/view/start-anew-window.test.mjs` checks the „Programy” line only with „Mapy” ticked as well, and has no case of „Mapy” + „Postacie” for the chest line.
- **Fix:** line a only where `maps` or `characters` is ticked too; line b only without `characters`.
- Contradiction: yes — D-402 („Programy” leaves "the map run and the loops going on with their copies"; "with „Mapy” alone what does not fit in the chest is [lost]") and D-546 (the copy goes with „Programy” in a reset with „Mapy” or „Postacie”).
- Slice: 28 (11df392f).

### 3. What does not fit in the chest at a reset of „Mapy” is computed and then dropped without a word

- **Place:** `src/browser/view/page-swap-acts.ts`, `resetPart`: `const { state, keptName } = resetByScope(...)`. `lost` is never read, and `partResetSentence` has no place for it.
- **Why it matters:** D-546 says "what does not fit is lost and named" and that „Mapy” of a reset "closes the map run and the loops in the same way". The window warns in general beforehand, but the player never learns what went. Probe: a chest of 55 berries and 9 sticks in the backpack gives `lost {"stick":4}`; the sentence after the reset is only „Poprzednia gra czeka jako poprzedni zapis.”
- **Fix:** name the lost things in that sentence, or, if the warning is meant to be enough, change D-546. That second way is a decision for the human.
- Contradiction: yes — D-546.
- Slice: 26 (42b304a9).

## Minor

All within the task. "Carried over" marks a finding of a slice review that I kept at Minor.

1. `start-anew-lines.ts`, line of „Mapy”: leaves out the task's „więc pierwsze przejście znów daje wprawę” (To do 9).
2. `src/browser/view/condition-edits.ts:366`: where the whole condition is an element that no longer works, „+ warunek” and „+ nawias” do nothing and say nothing (probe: `addedPart` gives `null`). Replacing or deleting the element works.
3. `src/browser/sim/carried-outings.ts`: a run whose end cannot be read names as lost gear its character still wears. Damaged documents only. Carried over (18, no. 2).
4. `src/browser/view/page-swap-acts.ts:117`: `refused()` ends the session without letting the held game go on. Carried over (26, M1).
5. Stale comments: `programs-entry.ts:39` ("the screen draws no control for it"; it does), `programs-entry.ts:230` (entering Programy "asks about the previous save"; nothing asks any more), `program-list.tsx:38` (a missing `reset` hides "none of the saved game's controls"; the restore has its own option), `tests/sim/program-closed-lists.test.mjs:201-202` (a translation of `strikeWithStick` that is gone).
6. D-547's example reads „Wytwórz — tłuk”; the game writes „Wytwórz — Tłuk”, as a rule reads today. The rule of the entry agrees with the code, so no reader is misled about behaviour. The same lower case stands near `foundations/decisions.md:11531` and in the task. Carried over (12, M6), still to correct in the return step.
7. Left without a use: `CarriedPrograms.withGone` (the composition works the names out again) and `CarriedRun.mapId`. `rule-sentence.ts` re-exports `goneWords` for four importers.
8. Structure, below the size threshold: `carried-save.ts` is new with 807 lines and a long `carriedGame`; `database.ts` stands at 799 of 800 counted lines; `page-swap-acts.ts` has overlong lines in its header comment.
9. `guidelines/coding.md`, `coding-saved-game.md`, `testing.md` and the styleguide carry re-padded tables that hide the real edits; in `coding-saved-game.md` the paragraph „Dokument w teście wolno przepisać…” has slid into item 5 of a list.
10. The chronicle and the end window write „nie działa w tej wersji: …” without the warning colour the rule panel gives it (left by slice 7). The words are there, so nothing is lost.
11. A character with no readable name or archetype is named „nieczytelny przedmiot” (`carried-team.ts`, `UNREADABLE`). Carried over (16, M-3).
12. `carried-programs.ts`: two nameless broken programs are both reported as „Program 2”, a name a kept program can bear; and a crafted list of 60 000 broken entries took 31 s in that review. It costs only the owner of the save. Carried over (12, M3 and M4), not measured again.
13. Tests that would not notice a break, carried over and not re-run one by one: a settled end settled twice and further mutation gaps (18, no. 3 and 4); closing one of two notices, and a carried game after a conflict (22, no. 1 and 2); the game removed while the previous save is fetched (30, no. 3); the reader's branches of 12 M1 and M2, 16 M-1 and M-4; `closeSentence` repeating the registry's selector (22, no. 4). Slice 20 leaves trip positions, waiting practice and renames in the full documents uncovered.
14. Missing `decision:` lines for D-399 and D-441. Carried over (30, no. 1).
15. `tests/sim/carried-fields.test.mjs` took about 115 s in review 18. My own run of it was not timed separately.

Closed since their reviews: 11 no. 1, 26 M2, the blocking findings of 12, 16 and 17, 17 no. 3 (the composition does not use the raw pile), and 30 no. 2 (the wiring in `app.ts` worked in my walk). Slice 31's report says the server writes version 24; it writes 26, so its "previous save of version 24" case was not what it claims. I walked that case and it holds.

## The task, item by item

- To do 1–8, 11, 12: done. To do 9: findings 2 and 3, Minor 1. To do 10: the restore is done; finding 1 breaks "every reset can be taken back".
- Acceptance criteria 1, 3, 4, 5: met by tests I ran. Criterion 2: **not met** (finding 1).
- Settlements: carried in D-206, D-213, D-399, D-400, D-402, D-441 and D-544 to D-549. The code departs from D-402, D-544 and D-546 as the findings give.
- Changed invariants with no citing file changed, to name in the request: `trip-run-end`, `understanding-order`.
- Slices with no review of their own: findings in 23 and 28 as above; Minor points from 7, 8, 20, 29 and 31; in the others I found nothing blocking. For the slices I judged mainly from the final code and the executor's stated concerns, not commit by commit.

## Declined to judge

- Unsaved changes of the copy kept as a new program (Q15), the notice standing until closed, lost practice of an outing not named: settled by rulings.
- Two refused loads in a row replacing the previous save: accepted in D-399. Finding 1 is about the reset causing such a refusal.
- `balance/*.mjs` reading trip plans directly: reference programs hold no gone elements.
- `closeRun` settling an unsettled death straight into the chest, where gear that does not fit might go unnamed: I did not establish whether it can be reached.

## Checks

| Check | Result |
|---|---|
| `npm run build`, `npm run typecheck` | the last lines showed no error; exit codes hidden by a pipe |
| `npm test -- tests/sim/reset-scope.test.mjs` | exit 0 |
| `npm test -- tests/view/start-anew-window.test.mjs` | exit 0 |
| `npm test -- tests/view/page-reset-scope.test.mjs` | exit 0 |
| `npm test -- tests/sim/carried-save.test.mjs` | exit 0 |
| `npm test -- tests/sim/carried-fields.test.mjs` | exit 0 |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0 |
| `npm test -- tests/sim/former-names.test.mjs` | exit 0 |
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors, two listed invariants |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 |
| `python -B .the-way/task-cycle/change_file_sizes.py 32172129 450e7852` | exit 0, 159 files |
| Fuzz of `carriedSave`, 60 s, 1 to 5 mutations of a document each | 26 501 carried, none threw; every fifth result (5 300) put through the load, none refused |
| All 31 scopes over the 7 full documents, load, character, send, load | 217 resets, 52 refused (finding 1). In 3 cases on „headquarters with a loop” the only character was in its loop, so no sending was tried |
| `node reports/review-whole-reset-probe.mjs` | `lost {"stick":4}`; the reset state with a carry does not load, with both fields cleared it does; a discovery alone is refused too |

**Walk** (`npm run local`, Playwright CLI, computer layout; states built by the game's functions, sent by the save request):

| Case | Seen |
|---|---|
| Reset „Mapy” with run, changed copy and loop | copy kept as „Program (z wyprawy)”, old game in the previous save |
| The same, reloaded | false damage notice, old game lost (finding 1) |
| The same, restored without a reload, then reloaded | run, copy and loop back, and still there after the reload |
| Reset „Programy” with run, changed copy and loop, reloaded | run and loop go on; before it the window claimed the changes would be lost (finding 2) |
| Stored save of version 24, reloaded twice | carried, right notice once, original in the previous save |
| Stored save of version 23 | new game with its sentence, original in the previous save |
| Previous save of version 24 restored | carried under the notice, the two games swapped |
| Previous save of version 23 restored | nothing changed, „Ta wersja gry nie umie wczytać poprzedniego zapisu.” |

For the version cases I set only the version number in the throwaway database of that local start, since the server rightly refuses to take an older version. The game inside had today's shape; the true older shapes are covered by the documents of the tests.

Not run: the whole gate (the handoff forbids it); StrykerJS on the whole change (left out by me; slices 11, 12 and 16 have results, 17 none); the phone layout and touch; the size test at the base commit; a `progression` measurement (no curve, price or healing changed).

No check ran longer than 15 minutes. One batch of nine test files passed 2 minutes and went on in the background; one of my probes met its rebuild of `dist` and was run again after it ended.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`: to walk the cases left open.
- Direct writes of the version number into the database of my own local start: the only way to store an older save.

## Working copies

`.runs/review-whole/` (probes and logs) and `.playwright-cli/` were removed. No worktree was made. The browser and the local start were ended. `dist/` was rebuilt and `.runs/local-start/` holds the database of my start until the next one; both are ignored by git. Kept: `reports/review-whole-reset-probe.mjs`.

## Unread material

Of the 19 decisions listed in full in the index of the section "Saving the game state and the previous save", I read 12 whole: D-207, D-209, D-210, D-211, D-399, D-400, D-402, D-544, D-545, D-546, D-548, D-549.

- Read in part, bearing on the change: D-204 and D-206 (all but some lines of their field lists), D-96 and D-213 (outside that section; the same), D-547 (outside it; the rule, examples and rationale). D-441, outside it, was read whole.
- Not read: D-203, D-205, D-208, D-212, D-386 beyond their index lines. The 433 decisions the index lists by heading alone were not gone through question by question.
- Guideline files not read whole: `coding.md`, `coding-saved-game.md`, `coding-simulation-module.md`, `coding-browser-module.md`, `coding-content-data.md`, `testing.md`, `styleguide-browser-view.md`. Of these I read the change's edits and some passages. The comparison with each guideline rule is therefore incomplete.
- `plan.md`: only the parts the handoff carries. Reports of executors other than 31, and the foundation reports: their status, choices and concerns. Test files: those of the reset, the carried versions, fields and former names; the others in part or by their diff.
- The stylesheets: the first part of the diff.

## Searches not found or unclear

- Whether an unsettled death with a full chest can lose gear unnamed at the closing: unclear, see *Declined to judge*.

---

# Appended: review of the fix (whole text also in `review-whole-fix-report.md`)

FAIL c3c2f8e2550c5013a6cded0d48cf3da29fe5e070

# Review of the fix, `450e7852..c3c2f8e2` (a032b6f3, c3c2f8e2)

All three blocking findings are fixed. The fix of the third brings one new Important finding, so the review fails.

## New in the fix

### Important — the sentence that names lost things is green, has no button to close it and is gone after one change of screen

- **Place:** `src/browser/view/page-swap-acts.ts`, `showReset`: `pendingNotice = { text: sentence, role: "positive" }`. Since a032b6f3 that text can end with „Przepadło: …” (`partResetSentence` in `previous-save-lines.ts`).
- **What is wrong:** D-286 says a sentence that says what the player has lost "stands instead above every screen, through each change of screen, until the player closes it with a button of its own", and its rationale says "the kind of the sentence, not a list of texts, decides it". The task changed this entry itself. The role `positive` means „To działa, jest w porządku” (`guidelines/styleguide-browser-view.md:35`), while the same „Przepadło” sentence in the notice of a carried game stands as a loss until closed.
- **Seen in the real game:** after a reset of „Mapy”, „… Przepadło: patyk × 4.” stood in `rgb(0, 188, 125)`, the value of `positive`, with no „Zamknij”. After one change of screen it was gone, and nothing else names the loss.
- **Why it matters:** a loss is shown as a success, and a player who clicks on at once never reads it.
- **Fix:** hand the loss over as a notice of the kind the carried game uses, apart from the sentence that the previous game waits; that one may stay as it is. With nothing lost, nothing changes.
- **Note:** my own proposal in the first review was to name the things "in that sentence". It overlooked D-286; the author followed it.
- Contradiction: yes — D-286.
- Slice: none; it comes from the fix (a032b6f3).

### Minor

- `trip-editor.ts` and `trip-plan.tsx` import from `../sim/gone-parts.js` in two separate lines each.
- D-402 speaks of "one sentence above it"; the author names it for the return step. How it is worded depends on the fix above.

## Blocking findings of the first review

1. **Reset during a map run — fixed.** `resetByScope` clears `discovery` and `realMsCarry` wherever the outings end.
   - My probe now prints `as made loads: true` and `discovery alone … true`.
   - 279 resets (31 scopes over the 7 full documents and over two runs really played, one stopped at its first discovery and one with a carry of 437): none refused, against 52 of 217 before. 276 of them went on to send a character, and those saves load too.
   - In the real game: reset during a run, then a reload. No damage notice, and the game from before the reset still in the previous save. A restore then brought the run and the loop back.
   - The new test has a moment with a carry and one with a discovery, so it would fail without the fix.
2. **False lines of the window — fixed.** For all 31 scopes the lines on the copy and on the chest agree with what the reset does.
3. **Lost things not named — fixed** as far as naming goes (seen: „Przepadło: patyk × 4.”); how it is shown is the new finding above. Naming nothing with „Skrzynka” ticked is right, since the whole backpack goes and the window says so.

## Minor findings of the first review

| No. | Verdict |
|---|---|
| 1, 2, 3, 4, 5, 7, 11, 14 | fixed |
| 6 | remains, for the return step as the handoff gives |
| 8 | the header is fixed; the sizes remain, below the threshold, which I accept |
| 9 | the paragraph is fixed; the re-padded tables remain, which I accept, as the formatter makes them |
| 10 | withdrawn: the styleguide asks for the colour in the rule row and the group header only |
| 12 | remains, damaged or crafted documents only |
| 13 | partly fixed; the author lists what is left |
| 15 | remains |

The two changed expectations are right: 10 sticks in place of 11, since the one in the hand is not lost, and `namesWithGone` in place of the removed field.

## Checks

| Check | Result |
|---|---|
| `npm run build`, `npm run typecheck` | exit 0 |
| `npm test --` each of: `reset-scope`, `carried-outings`, `carried-programs`, `carried-team` (sim); `start-anew-window`, `page-reset-scope`, `page-restore`, `page-carried-save`, `gone-part-editing` (view); `test_function_and_file_size.py` | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node reports/review-whole-reset-probe.mjs` | exit 0, as above |
| Scratch probe of the scopes and the window's lines | as above |
| Walk: reset „Mapy” in a run with changed copy and loop, change of screen, reload, restore | as above |

Not run: the whole gate, StrykerJS, the phone layout. No check ran longer than 15 minutes.

**Declined to judge:** none.
**Reaches beyond the dispatch:** D-286 and the role table of the styleguide, for the new finding.
**Working copies:** `.runs/review-whole/` and `.playwright-cli/` removed. The browser and the local start were ended.
**Unread material:** the end of the test diff of c3c2f8e2 (`page-reset-scope`, `page-restore`): run, not read whole. `review-whole-findings.md` past its first finding, which carries my own report's findings.
**Searches not found or unclear:** none.

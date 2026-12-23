# Fix of the findings of the review of the whole change

**Status:** done

**Commits** (reviewed head 450e7852):
- a032b6f3 — the three blocking findings (8 files, +147 -17).
- c3c2f8e2 — the Minor findings, revertible alone (it is the head).
- Both together: 27 files, +417 -69.

## Blocking findings

1. **A reset made mid-run is refused by the load — fixed.** `sim/reset-scope.ts` clears `discovery` and `realMsCarry` wherever the outings end. The 31 combinations now run over three moments: a whole minute, a carried part of a second (437 ms through `passRealTime`) and a stop at a discovery (written by hand, as the reviewer's probe does). The probe `review-whole-reset-probe.mjs` now prints `as made loads: true`.
2. **Two false sentences in the window — fixed.** `view/start-anew-lines.ts`: the "copy goes with the programs" line only with „Mapy” or „Postacie”; the "does not fit in the chest" line only without „Postacie”. New case in `start-anew-window.test.mjs`.
3. **Lost things not named — fixed; D-546 unchanged.** The sentence after a partial reset ends with „Przepadło: patyk × 4.”, made by `lostSentence` in `view/carried-notice.ts`, which the carrying notice now uses too. `resetByScope` returns no `lost` with „Skrzynka” ticked, since the chest is emptied anyway and naming only the overflow would be half the truth.

## Minor findings

1. Fixed: the „Mapy” line says „więc pierwsze przejście znów daje wprawę”.
2. Fixed: a condition gone as a whole draws no „+ warunek” / „+ nawias”. The other way, wrapping it into a list, was rejected: `withPartAppended` refuses it on purpose and a test holds that.
3. Fixed: `heldNames` names no gear the character wears in the same slot. **Changed test:** `carried-save.test.mjs` "a run whose end cannot be read…" pinned 11 sticks, now 10; cause: the stick in the hand is not lost (D-546, D-206).
4. Fixed: `view.goOn()` before `expire()` in `page-swap-acts.ts`.
5. Fixed: the four stale comments.
6. Left as the handoff gives: the return step corrects D-547's example.
7. Fixed: `withGone` and `CarriedRun.mapId` (with `mapOf`) removed; `rule-sentence.ts` no longer re-exports `goneWords`, its four importers take it from `sim/gone-parts.js`. **Changed tests:** `carried-programs.test.mjs` asserts `namesWithGone(carried.programs)` in place of `withGone`; `carried-outings.test.mjs` lost its `mapId` assertion; cause: the fields had no use.
8. Partly: the header comment of `page-swap-acts.ts` rewrapped. Left: `carried-save.ts`, `carriedGame` and `database.ts` pass the size check (`npm test -- tests/quality/test_function_and_file_size.py`, OK), so splitting them is a risk with no gain to the change.
9. Partly: the paragraph in `coding-saved-game.md` is back outside the list. Left: the re-padded tables; `npx prettier --check` passes on the file, and padding by hand would be undone by the next format.
10. **Contested, left.** The styleguide asks `warning` (`rule-gone`) for this text in the rule row and the group header only (`guidelines/styleguide-browser-view.md:1529`). Chronicle and end window carry the words; colouring one reason there would be a new look that no rule asks for.
11. Fixed: the character reads „postać bez czytelnej nazwy”.
12. **Left.** Only a damaged or crafted document reaches it. Numbering nameless lost programs apart touches the naming of kept ones, and `freeName` over 60 000 entries would add to the 31 s that review measured, not take from it (by reading, not measured). The spec names a lost program "under the name it would have had".
13. **Partly.** Tests added for: a settled death or completion not settled again; a kept last used program, counters above the numbers in use, `outingEnded` of a manual run alone; 12 M1 (stored gone action, two gone trip names, removed condition with a target, program without a gone part, a fault of the code passing through) and M2 (a refusing check); 16 M-1 in part (gone gear item, unread resurrection count) and M-3; „Zamknij” taking the notice alone; the game gone while the previous save is fetched. These cover code that was already right, so they were not seen failing, and no mutation run was made.
    Left: 18-4 the `at < seen` and `ownerPlace` mutants; 16 M-1 the piece kind mismatch, the skill under a gone key, `judgingResets` and `changedSlots`; 16 M-4 (the marker's wording); 22 no. 2 (carried game after a conflict) and no. 4 (the selector of `closeSentence`, a change of structure); slice 20's trip positions, waiting practice and renames in the full documents. Each needs a new fixture or a probe by mutation, far more than the finding's harm.
14. Fixed: `decision:` lines of D-399 and D-441 on the restore case.
15. **Left.** The sweep took 164 s in the full run and the whole Node run 171 s. Shortening it means cutting what the `saved-game-reader` sweep covers; not a change to make inside a fix.

## Checks

- Before the blocking fix: `node --test` on `reset-scope`, `start-anew-window`, `page-reset-scope` — 22 tests, 4 fail, each on the new assertion. After: with `carried-notice` and `previous-save`, 53 pass.
- Before the Minor source changes: the new or changed cases of findings 1, 2, 3 (both), 4 and 11 failed on their assertions. The case of finding 4 is red without `goOn()`.
- `npm run build` — exit 0.
- `node --test "tests/**/*.test.mjs"` once — exit 0, 5881 pass, 0 fail (5862 before; 19 cases added).
- `npm run typecheck` — exit 0 (after the last source change).
- `npx eslint` and `npx prettier` on the changed files — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors. It lists `trip-run-end` (invariants.md:987) and `understanding-order` (:1187) for the request to name: sentences the change altered with no citing file changed.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn.
- Not run: the Python tests other than the size test (`npm test` whole is the cycle's), StrykerJS, a browser walk (not asked of a fix), a `progression` measurement (no balance change).

**Own-work check.** Requirement: every reset the window offers gives a game the strict load takes. Check: the 31 scopes over the three moments — pass. Not covered: a discovery reached by real play inside this test (the reviewer's run did that; the state here is written by hand).

## For the return step

- D-402 says a partial reset puts "one sentence above it saying that the previous game waits"; with a loss there is now a second sentence, „Przepadło: …”, as D-546 asks. One clause in D-402 would settle it.

## Other places that state what changed

- Searched: `partResetSentence`, `lostSentence`, „Przepadło”, „Przepadnie”, the window's lines, `withGone`, `mapId`, `goneWords`, `strikeWithStick` in `src`, `tests`, `guidelines`, `foundations`. Changed: the importers and tests named above. Named only: D-402 above.
- Repeats: the „Przepadło” sentence, merged into `lostSentence`.

**Defects left uncorrected:** none met beside the findings.
**Unread material:** `R/spec.md` read at its head and by search for the passages of the findings; `guidelines/styleguide-browser-view.md` read by search, at the rules on the gone element and on „+ warunek” / „+ nawias”.
**Searches not found or unclear:** none.
**Reaches beyond the dispatch:** D-310 and D-547 (findings 2, 6, 10); the reports of reviews 12, 16, 18, 22, 26 and 30 (the carried-over findings); `.the-way/task-cycle/change/fix.md`.
**Working copies:** none made; the edit scripts and the test log under `.runs/` are removed.

## Extra round: the Important finding of the review of the fix

**Fixed.** After a reset of a part, what does not fit into the chest („Przepadło: …”) stands as a
notice of its own, of the kind of a carried game's notice (role `carried`), in the loss colour, with
„Zamknij”, through changes of screen (D-286). The sentence about the previous game is unchanged and
stays `positive`. With nothing lost, nothing changes. Cause: D-286, which the first fix overlooked.

- `previous-save-lines.ts`: `partResetSentence(keptName)` and `partResetLoss(lost)`.
- `page-swap-acts.ts`, `resetPart`: the loss travels as the `notice` of the game it shows.
- Comments that list the sentences of a loss: `page-sentences.tsx`, `page-game-acts.ts`.
- Tests: a new one in `page-carried-save.test.mjs` on the real page (both sentences, a change of
  screen, „Zamknij”); `page-reset-scope.test.mjs` expects the two apart (its harness now hands on
  `start.notice`, as the page does), and its title says so.

Test first, sources of c3c2f8e2 with the new tests: `node --test tests/view/page-carried-save.test.mjs
tests/view/page-reset-scope.test.mjs` exit 1, 11 pass, 2 fail, both on the loss standing inside the
sentence about the previous game.

Real game (local start, made-up account with the privilege, composed state with a full chest and
4 sticks in a map run): after a reset of „Mapy” the sentence about the previous game in
rgb(0, 188, 125) and „Przepadło: patyk × 4.” in rgb(254, 154, 0) with „Zamknij”; on Siedziba the loss
alone; „Zamknij” takes it away; no sideways scroll at 1280 px; no `uncaught` line in the console. The
phone layout was not checked. Screenshot, not pushed to the screenshots repository:
`the screenshot of the loss notice on a computer`. Browser closed, local start stopped, `.playwright-cli/` removed.

Checks: `npm run build` 0; `node --test "tests/**/*.test.mjs"` 0, 5882 pass, 0 fail; `npm run
typecheck` 0; prettier and eslint on the changed files 0; `foundation_check.py` 0, 0 errors, the same
two entries listed to name in the request. After the full run only the title of one test changed; its
file passed again.

Seen, not changed: a step or window of the tutorial holds the page's sentences out of reach until it
is passed, „Zamknij” of a loss included; this is how the notice of a carried game behaves too.

Left behind: copies of three source files in the session scratchpad
(`the session's scratch directory`); a guard hook
refuses their deletion by an agent.

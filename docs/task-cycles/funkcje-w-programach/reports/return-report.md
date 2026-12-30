# Report: the return step

**Status:** done

**Commits** (on a283e651c, not pushed): `ebd17e4a7` docs, `973915da7` test.

## What was corrected

- The review's Minor: the comments in `src/browser/view/rule-panel.tsx` and `rule-editing.tsx` now say "the button back of the bar"; the comment over `DOCUMENT` in `tests/sim/saved-game-fixture.mjs` says what the document holds, with no list by version.
- D-96: the change had altered its sentence, and *Verification* still described its tests (`tests:`). The description is removed, the unchecked parts are named, and the pair is cut to them.
- A repeat nobody had merged (named by the executor of Slice 9): `wired` and `button`, identical in `tests/view/function-make.test.mjs` and `function-editing.test.mjs`, now stand in the new `tests/view/function-panel.mjs`.
- Lines `decision:` added at tests that already check a part (D-93, D-293, D-296, D-310, D-386, D-1140, D-1146, D-292, D-1147). One value added to an existing test, `inUse(7, 9)`, a rule the copy does not hold, so that the D-386 sentence is held for the fight's turn and the rule starts too.

## Where each choice and answer went

| Item | Place | Written now |
|---|---|---|
| Choice 1, numbers in the lines of a folded row | D-1147, new sentence; the entry answers the question and D-292 would otherwise be contradicted | yes |
| Choice 2, „Używają jej” for one, two, more users | product code (`usersSentence`, `function-editing.tsx`, with its comment), held by `function-editing.test.mjs` | no, already there |
| Choice 3, amber rule inside an unfolded function | D-527 | no, already there |
| Choice 4, form-only check of composed numbers | D-386 | sentence already there; `decision:` lines added |
| Choice 5, names unique on the list, not in a copy | D-386 | the same |
| Choice 6, „funkcja {nazwa}” in „Przepadło” | D-96 names a function; the text is product code (`carried-notice.ts`), held by `carried-notice.test.mjs` | no |
| Answers 1-4 | D-1143, D-292, D-281, D-1144 | no |
| Answer 5, row with nothing whose condition holds | D-1147, new sentence | yes |
| Answer 6, where the plaques stand | D-1147, new sentence | yes |
| Answer 7, reasons a button stands off | product code (`rule-editing.tsx`), all six held by `function-make.test.mjs` | no |
| Answer 8, „używa jej 1 program” | product code (`function-list.tsx`), held by `function-list.test.mjs` | no |
| Answer 9, triangle button | `guidelines/styleguide-browser-view.md`, one rule with its reason | yes |

Rows of *Settlements to record* and projected entries the foundation step missed: none found. Environment facts and glossary words: none (the change rests on no outside source; no new word in a meaning of its own). Part map: unchanged, `foundation_check.py` shows 0 errors with the new test helper claimed. Invariants: none written; `program-rule-pick` and `streak-program-change` do not speak of functions and state nothing the change made false.

## For the request: D-1147 (`the cycle's`)

- EN: Where the condition of the use holds but no rule of the function has a holding condition, the folded row looks like a rule whose condition does not hold; its lines number a rule by its place in the function; the plaques stand on the folded row, unfolded on the rule.
- PL: Gdy warunek użycia jest spełniony, ale żadna reguła funkcji nie ma spełnionego warunku, zwinięty wiersz wygląda jak reguła z niespełnionym warunkiem; jego linie podają numer reguły w funkcji; plakietki stoją na zwiniętym wierszu, a po rozwinięciu przy regule.
- *Relations* gains `narrows D-292 · narrows D-334 · narrows D-335`; *Rejected* gains "for the row with nothing to hold, the numbers in its lines and its plaques, what was weighed is unknown".

Pairs written anew, word for word:

- D-1147: complies: "a rule with a function folded after the map run ended, until „Restart” or „Zakończ”"; violates: "the rules of the function standing unfolded on that screen with no act of the player".
- D-293: complies: "the time of its action in the row of each unfolded rule of a function"; violates: "a rule of a function with no time in its row".
- D-93: complies: "a saved program on Programy showing no count beside its rules"; violates: "„Wykonano 0×” beside each rule of a saved program".

## Parts and their checks

Each binding sentence the task writes or alters. "inv" is an invariant; a file name is a test with a line `decision:`.

| Part | Check |
|---|---|
| D-23, D-126: a function's rules in the order of choice, passed over alike | `program-functions.test.mjs` |
| D-40: `plate-function` stands for a use alone | unchecked |
| D-90: functions hold rules too | `function-acts.test.mjs` |
| D-92, D-93: a firing and the sum per use; zeroing at a change of the condition | `program-functions.test.mjs`, `function-rows.test.mjs`, `function-copy.test.mjs` |
| D-96: a lost function is named | `carried-functions.test.mjs`, `carried-notice.test.mjs` |
| D-131: a change of a function resets the streak, a save outside does not | `function-acts.test.mjs`, `function-copy.test.mjs` |
| D-164: copy takes functions; save, lost fix, entry version | `program-functions.test.mjs`, `function-copy.test.mjs`, `function-editing.test.mjs` |
| D-164: a switch drops a change of a function | unchecked |
| D-165: the number of a function | unchecked |
| D-166, D-281: the list „Funkcje” and the address | `function-list.test.mjs` |
| D-169, D-171, D-172: name, unsaved change, the line of a changed function | `function-acts.test.mjs`, `function-list.test.mjs`, `function-copy.test.mjs` |
| D-206, D-546: functions carried and kept | `carried-functions.test.mjs` |
| D-290: the group „Funkcje” | `function-make.test.mjs` |
| D-291: one icon | `icons.test.mjs` |
| D-292: numbers; one chronicle entry | `function-rows.test.mjs`, `program-functions-reading.test.mjs`, `function-make.test.mjs` |
| D-293: no time at a use / time at each rule of a function | `function-rows.test.mjs` / unchecked |
| D-296: „Zrób z tego funkcję” in the group editing | `function-make.test.mjs` |
| D-308, D-334, D-335: signs, „Teraz”, „Potem” of an inner rule | `function-rows.test.mjs`, `function-words.test.mjs` |
| D-309: signs of a function in the minutes of an attack | unchecked |
| D-310: reason of a folded row; none while a rule is under way | `program-functions-reading.test.mjs`, `function-rows.test.mjs` |
| D-386: numbers of rules no longer held; two names in a copy | `saved-game-functions.test.mjs` |
| D-439, D-440, D-442: judgings and content revision | `program-functions-reading.test.mjs`, `function-acts.test.mjs` |
| D-527: an amber rule inside an unfolded function | `function-words.test.mjs` |
| D-547: a lost function | `carried-functions.test.mjs` |
| D-990: an edit putting in a function with a resource the map lacks | unchecked |
| D-991, D-992, D-1140, D-1146: kinds, camp lists, what a function is | `program-functions.test.mjs`, `function-acts.test.mjs`, `function-list.test.mjs`, `function-make.test.mjs` |
| D-1141: a use acts as the rules in its place, remembering nothing | inv `program-functions-as-rules` |
| D-1141: everything that reads rules reads a function's | `program-functions-reading.test.mjs`, `program-functions.test.mjs`, `function-save-lines.test.mjs` |
| D-1142 to D-1145, D-1148, D-1150 | `function-acts`, `function-copy`, `function-make`, `function-list`, `function-editing`, `function-save-lines`, `carried-functions` tests |
| D-1147: folded row, unfolding, bar and mark, numbers, plaques, what the row holds | `function-rows.test.mjs`, `program-functions-reading.test.mjs` |
| D-1147: the folded row on the screen after the end of a map run | unchecked |
| D-1149: visible from the start of the game | unchecked |

## Checks

- `heavy.py -- npm run build`: exit 0.
- `heavy.py -- node --test --test-concurrency=2` on `function-rows`, `function-make`, `function-editing`, `carried-notice` (view) and `function-copy`, `program-functions`, `saved-game-functions`, `saved-game`, `carried-functions` (sim): exit 0, 220 of 220.
- `foundation_check.py` on the head: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- `test_styleguide_length.py`, `test_function_and_file_size.py`: OK. ESLint on the changed code and tests, `prettier --check src tests`: clean.
- The text of two *Verification* fields was rewrapped after the test run; only `foundation_check.py` and `check_instructions.py` read it again.
- Not run: the full gate, `tests/browser`, `tests/invariants`, the rest of `tests/`. Nothing pushed, so no GitHub run of this head.

**Own-work check.** Requirement most at risk: a line `decision:` claiming more than its test checks. Each added line was set against the test under it by reading. Two are partial and the rest of their sentence is named or held elsewhere: the first sentence of D-1147 (run screen only) and D-93 at `function-copy.test.mjs` (the zeroing; the sum is held in `function-rows.test.mjs`). No added line was probed by breaking code.

**Walk:** not this agent's; no behaviour changed.

## Other places that state what changed

- Searched „← Program” in the two files of the finding: changed. `styleguide-browser-view.md` already named the unfolding button beside the mark; the new rule stands after it.
- Named, not merged: the inner number „{n}.{at}” is composed in `ruleLabel` (`now-lines.ts`), `unfiredRules` (`end-window-lines.ts`) and `functionPlaces` (`chronicle-entries.ts`), one template line each.

## Not written

Smaller choices of the executors stay as the cycle's choices: the order of functions in the pick (order of making), „Funkcja” for a group with a blank name, one chronicle entry per changed rule, the end window naming the unfired rules of a use one by one.

## The rest

- **Reaches:** the change skill's template for decisions and `record-decision`; reports of the change as listed in the handoff.
- **Unread material:** `foundations/decisions.md` entries were read by their diffs, sentences and *Verification* fields, not all whole; the Slice reviews of 3, 6, 10, 13, 14 were not opened (the whole-change review carries their findings); `guidelines/testing.md` and the styleguide were read only at the passages searched; `task-cycle/skill/foundation_step.md`, `return_step.md`, `coding.md` whole.
- **Searches not found or unclear:** none.
- **Working copies:** `.runs/return/` (scripts and logs), removed.

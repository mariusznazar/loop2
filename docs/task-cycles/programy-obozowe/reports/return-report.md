# Return step report: camp programs (`programy-obozowe`)

**Status:** `done`. Compared at `6a2ed802`; one commit, `77a273e2`, not pushed:

- `foundations/decisions.md` +6/-23
- `tests/sim/camp-programs.test.mjs` +10/-1
- `tests/sim/carried-outings.test.mjs` +1/-0
- `tests/sim/carried-versions.test.mjs` +1/-0
- `tests/sim/kept-copy.test.mjs` +3/-3
- `tests/sim/reset-scope.test.mjs` +1/-0
- `tests/view/start-anew-window.test.mjs` +1/-0

No product code changed.

## Entries compared, and what no longer matched

Compared: the entries the change wrote or changed (D-164, D-165, D-166, D-167, D-169, D-170, D-171, D-180, D-182, D-206, D-243, D-384, D-402, D-446, D-991, D-992, the glossary's „program” and „camp program”), the task's *Decisions in play* (the same, with D-118), and those the search by the names of the change found: D-93, D-124, D-173, D-174, D-280, D-281, D-289, D-290, D-329, D-376, D-439, D-442, D-447, D-486, D-544, D-546, D-810, D-988; the invariants whose text speaks of programs; the parts `simulation`, `browser-view` and the guideline tables of new files.

Corrected:

- **D-546** said that no character's *pick* moves to a program kept from a closed map run. The pick is gone, so the sentence now reads „it is assigned to no character”. Its *Verification* still described its tests; the description went, and four tests got the lines `decision:` they lacked.
- **D-447**: the change altered how a test finds the button of the header card, so the description of its tests went. The place of the button in either layout, which that description claimed and jsdom cannot see, is named as unchecked.
- **D-992**: *Relations* gains „narrows D-988”, since a condition of a camp program suggests only the camp's actions. *Verification* read `none`, though parts are held by nothing; it names them now.
- **D-991**: *Verification* read `none`; it names the part about work at the camp.
- `tests/sim/camp-programs.test.mjs`: the test of the save cited „Carried are…” of D-206, which speaks of the reader. The line moved to the test of the carrying, and the save test cites D-165.

Everything else matched.

## What was written

- **Decisions:** D-546, D-447, D-991, D-992, as above.
- **Invariants:** none. No rule the task, a decision or the human sets lacks a place.
- **Environment facts:** none. The change rests on no source outside the product.
- **Glossary terms:** none new. „Map program” is told by the entry „camp program” and by D-991.
- **Part-map changes:** none. The patterns of the map take in every new file.
- **Projected entries:** none. „What does a character at the camp do, and what stops its work?” stays with its own task, as this task says.
- **Choices that bind after the merge:** none beyond the entries above.

| Entry | Mark | Meaning | Po polsku |
|---|---|---|---|
| D-546 | `the cycle's` | A program kept from a closed map run is assigned to nobody. | Program zachowany z zamkniętej wyprawy nie jest przypisany żadnej postaci. |
| D-992 | rows 3 and 4; the group „Skrzynka” and the inactive „+ reguła” `the cycle's` | The meaning did not change in this step. | Znaczenie w tym kroku się nie zmieniło. |
| D-991 | row 1 | The meaning did not change in this step. | Znaczenie w tym kroku się nie zmieniło. |
| D-447 | no mark: only its *Verification* changed | | |

No pair of examples was added. The pair of D-546 was there before.

## Settlements to record

| Row | Place |
|---|---|
| 1 | D-991 |
| 2 | D-170 |
| 3 | D-992 |
| 4 | D-992 |
| 5 | D-167 |
| 6 | D-167 |
| 7 | glossary, „camp program” |

**Parts and their checks:**

| Part | Held by |
|---|---|
| D-164: a character enters with the map program assigned to it; switches only to a map program | tests: `sim/copy`, `sim/flow`, `sim/camp-programs` |
| D-165: both assignments name a program by its number | tests: `sim/copy`, `sim/camp-programs` |
| D-166: the sentence above a camp program at all times; only map programs on the list of a map run | test: `view/camp-programs` |
| D-167: the button after the first discovery; the last map program stays; no camp program needed; the ready rule, changed or deleted; empty without a discovery and later too | tests: `sim/camp-programs`, `view/camp-programs`; the deletion by an assertion added in this step |
| D-169: „Obóz”, „Obóz 2” | test: `sim/camp-programs` |
| D-170: two assignments, in a map run and in a loop; one map assignment in two places; „bez programu”; start, loop, switch, save as new; the fallback | tests: `sim/camp-programs`, `sim/program-list`, `sim/copy`, `sim/copy-actions`, `sim/loop`, `view/camp-programs`, `view/send-card` |
| D-171: the new program becomes the assigned one | tests: `sim/copy-actions`, `view/end-question` |
| D-180, D-182: a trip plan at a map program alone | tests: `sim/camp-programs`, `view/camp-programs`, `view/trip-plan` |
| D-206: kinds and assignments carried; the picked before the last used; one empty map program | tests: `sim/carried-versions`, `sim/camp-programs`; invariants `save-version`, `saved-game-reader` |
| D-243: the loop's program becomes the assigned one | test: `sim/loop` |
| D-384: the first map program on the screen of a map run | test: `view/camp-programs`; the program after „Otwarte: {mapa} →” unchecked, as before |
| D-402: one empty map program | tests: `sim/camp-programs`, `sim/reset-scope` |
| D-446: both lists at the bottom of the card, the sentence under the second | test: `view/camp-programs`; their layout unchecked, named |
| D-546: assigned to no character | test: `sim/carried-versions`; the changes of a run that ended in a death unchecked, named |
| D-991: one list, the mark, the kind kept, the kinds not mixed | tests: `sim/camp-programs`, `view/camp-programs`; the work at the camp unchecked, named |
| D-992: the closed lists, the picks, „+ reguła”, the suggestions, the name, the group and the numbers | tests: `sim/camp-programs`, `view/camp-programs`; the lowest numbers by assertions added in this step |
| D-992: every thing that needs no furnace and none that needs one; what the stock and the campfire condition read | unchecked, named |

No invariant was taken away.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test …` on `sim/camp-programs`, `sim/reset-scope`, `sim/carried-outings`, `sim/carried-versions`, `sim/kept-copy`, `view/start-anew-window` | 0 | 117 pass, 0 fail |
| `sim/camp-programs` with the lowest number of the campfire condition broken in `dist/` | 1 | one test failed, the one for it; restored: 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npx eslint tests/sim tests/view`, `npx prettier --check` on the changed tests | 0 | clean |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |

Not run: the full gate (forbidden by the handoff). The assertion about deleting the ready rule was not seen failing.

**Other places that state what changed:** searched `src`, `tests`, `guidelines`, `.claude/skills` and `foundations` for the old field names, the pick of a program and the program last used. Changed: D-546 and its three quotations in `tests/sim/kept-copy.test.mjs`. Named only: `carried-save.ts` and the frozen documents, which name the old fields because they read them.

**Reach beyond the step:** three small assertions in `tests/sim/camp-programs.test.mjs`, in place of naming those parts as unchecked.

**For the merge with the furnace task:** D-992 now says that nothing checks the furnace part. The task that merges second must write that check and take the words out of its *Verification*.

**Unread material:** none. **Searches not found or unclear:** the mark that a thing needs a furnace is not in the data at this base.

**Working copies:** `.runs/author/` (scripts), removed.

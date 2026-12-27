# Report of the fix after the review of the whole change

**Status:** done

**Head:** `0a71ef73`, two commits over `b99fa2c3`:

- `87c5a165` test: the findings of the review
- `0a71ef73` fix: the added point

## 1. The findings (`87c5a165`)

| Finding | What was done | How it was shown |
|---|---|---|
| 1 (Important): no test holds that a copy and its original are apart | New test in `tests/view/program-copy.test.mjs`: „a change of a copied group or rule leaves the original as it is, and a change of the original leaves the copy”. It copies a group, edits the copy, then the original, then copies one rule and edits that copy, reading both sides each time, with a `decision:` line of D-987. The comment that claimed more than its test checks is corrected | the reviewer's M4 now fails this test; M1 fails it too |
| 2 (Important): two parts of the last sentence of D-306 unheld | New test in `tests/view/action-suggestion.test.mjs`: „the action the rule holds starts from the thing of the condition too, and so does an action clicked after another thing was picked” | the reviewer's M2 and M3 each fail this test |
| 3 (Minor): long lines | wrapped in `src/browser/sim/programs.ts` and in both copies of the play skill, which stay identical | `cmp` of the copies, exit 0 |

The code was right, so the new tests passed on it at once. Their failing runs are those of the reviewer's mutations, run from a copy of the scripts on these two files alone: baseline exit 0 (20 pass), M1, M2, M3 and M4 exit 1.

| File | + | - |
|---|---|---|
| tests/view/program-copy.test.mjs | 44 | 1 |
| tests/view/action-suggestion.test.mjs | 24 | 0 |
| src/browser/sim/programs.ts | 3 | 2 |
| .claude/skills/loop2-play/SKILL.md, .agents/skills/loop2-play/SKILL.md | 4 each | 4 each |

## 2. The added point (`0a71ef73`)

**Trust boundary touched:** `src/browser/sim/program-check.ts`, and no other. `carried-programs.ts` and `saved-game.ts` are unchanged.

**Cause.** `checkProgram` reads the whole copy at each edit against the resources of the run's map. A program written for another map holds a resource the map lacks, so every edit threw `ProgramCheckError`, whichever place it changed.

**The failing run before the fix.** `node --test tests/sim/absent-resource-edit.test.mjs`: exit 1, „an edit of a copy that holds a resource the map lacks is kept, and the rule with it stays as it was” failed with `program: resource ore is not a resource of the map`. The second test of that file, on what stays refused, passed before the fix and after it.

**The fix.** The check of an edit takes a resource outside the map only in a condition or an action of the same kind in which the program before the edit names that resource already. This is the way D-376 settles for a number that a condition of the same kind holds.

- **Kept now:** a group or a rule added, rules moved, another rule deleted, the other half of the rule changed, the number beside the resource changed, its condition put into a bracket, the rule copied.
- **Still refused:** an absent resource the program does not hold, one it holds in a part of another kind („Odłup — Ruda” held, „Idź — Ruda” brought in), and a name that is no resource.
- **Loading of a saved game:** unchanged. `checkStoredProgram` reads against the resources of every map, as before.

**A copy that doubles the resource passes, settled from approved sources.** D-987 says that the copy holds what the original holds. The one exception, D-547, is an element the game no longer has. A resource absent from one map is not such an element: it lies on other maps, and D-289 has a rule that holds a value outside what may be picked shown and changeable. No new game rule was needed.

**What the check cannot tell apart.** It does not know a copying from a rule written by hand, so an edit that writes the same absent resource by hand into a second action of the same kind passes too. The editor does not offer it, since that cell stands greyed (D-289). Counting each occurrence, as for gone elements, would refuse the copying.

**Foundation:** no entry changed. I found none that states that an edit is refused for a resource the map lacks.

**Other tests.** `tests/view/program-copy.test.mjs` copies a rule with ore on the screen of a map run and then adds a group. `tests/browser/screen-acts.test.mjs` had to build a program without such rules to get past this error; that helper (`runExploring`) is gone, and the test now copies a group in a real browser on a program that holds ore. I checked that it still fails without the stylesheet rule it guards: header at 13 px, tabs end at 52 px.

| File | + | - |
|---|---|---|
| src/browser/sim/program-check.ts | 47 | 14 |
| tests/sim/absent-resource-edit.test.mjs (new) | 115 | 0 |
| tests/view/program-copy.test.mjs | 23 | 0 |
| tests/browser/screen-acts.test.mjs | 1 | 22 |

## Checks, on the content of `0a71ef73`

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm run build` | 0 | |
| `npx eslint` on the changed code and test files | 0 | |
| `npx prettier` on the changed code and test files | 0 | |
| `node --test tests/sim/*.test.mjs tests/view/*.test.mjs tests/balance/*.test.mjs` | 0 | 7720 pass, 0 fail |
| `node --test tests/browser/*.test.mjs` | 0 | 45 pass, 0 fail |
| `python -B -m unittest discover` for function_and_file_size, simulation_isolation, simulation_type_check | 0 each | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

**Not run:** the full gate, by the handoff; CI runs it. No walk with cases, since this is the fix of a review's findings; the browser test above covers the path of the added point.

## The rest

- **Correction of `author-report.md`:** its section "An error outside the task's scope" describes the error corrected here, so it no longer holds.
- **Reaches beyond the dispatch:** none.
- **Defects left uncorrected:** none.
- **Other places that state what changed:** searched the decisions, the invariants and the tests for the refusal by the resources of the map. Found only the comment of the helper removed from `tests/browser/screen-acts.test.mjs`.
- **Unread material:** `review-whole-report.md`, which the handoff allowed and did not require. Of `review-whole-probe.test.mjs` I read the two probes the findings name.
- **Searches not found or unclear:** none.
- **Working copies:** `.runs/author/` in the worktree (scripts, outputs, a copy of one stylesheet put back after the check), removed.

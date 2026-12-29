PASS 5b53584cd0c530ab095bc95321dd942484dfbb3a

Review of the fix, range `2522ec93d..5b53584cd`. New blocking: 0. Remaining: 0 of 6. New Minor: 1. Out of scope: 1.

## The six findings

1. **Import beside an argument that names no file: fixed.** All four guards ask `existsSync` first. The new invariant test passes on the head, and with the old guard put back in `kitchen-sink.mjs` it fails for that script alone, with ENOENT. A run through a linked directory still works (its test passes), and an unknown argument is still refused with 2 by all four.
2. **Which guard a new command takes: fixed.** `guidelines/coding-node-script.md` names the guard of `scripts/build.mjs`, not the exemplar's, and the test's list to join.
3. **History in a comment and a name: fixed.** `GUARDED_BY_REAL_PATH`, with a comment on what the scripts have in common; the old name stands nowhere.
4. **`do not copy` with no reason: fixed.** Four of the five are `copy`. `kitchen-sink.mjs` keeps the mark with its reason: `openInBrowser` drops the error of a failed launch, which I read in the code. `drawings.mjs`, beyond the finding, holds the same function and gets the same mark; that is right, since otherwise the table would contradict its own paragraph.
5. **Decision lines of `archetypes.test.mjs`: fixed.** Both are gone; the assertions stay.
6. **Limit of the `check-map` test: fixed.** 120 s for that test alone. Its cost in time stays, as the command has no smaller data.

## The split of the gate (5b53584cd, not in the findings)

**Holds.** Each of the 649 Node files and 85 Python files stands in exactly one part. I ran the fixer's model again on its saved times. Jobs in seconds, parts 1 to 4:

| Times taken | 7 shares (before) | 10 shares (now) |
|---|---|---|
| mean of two runs | 499, 509, 457, **632** | 526, **529**, 520, **529** |
| run 52573259825 | 544, 537, 477, **622** | **575**, 555, 552, 514 |
| run 52570330065 | 449, 479, 433, **640** | 473, 495, 488, **541** |

The longest part is shorter on each run, by 47 and 99 s. This is computed, not measured: only the run of the request shows it. I did not derive the saved times from the CI logs again. The comment over `PARTS` stays true.

## The merge of main (2522ec93d)

**The two sides hold together**, but for the Minor finding below. The changed tests of this branch that I ran, listed below, pass on the merged head, as do the size rule, the scope of the source tools and the quality checks. All 65 files the integration recipe names still exist, both copies of the two skills are equal, and the foundation and instruction checks give 0 errors and 0 warnings. Main's new rule of cooling and its new icons contradict no entry this branch changed.

## New findings

### Minor

1. **A test file main brought stands in the wrong recipe** (from the merge, in neither fix commit; within point 16 of the task). `tests/view/game-icon.test.mjs`, the test "one module of the view draws the icons of the game…", reads every `.ts` and `.tsx` source under `src/browser/view/` and asserts on its text. `guidelines/testing.md:497` calls checking the files of the repository themselves integration work, as in `tests/sim/rules.test.mjs`, but the file is missing from the integration *Files* list (line 510), so the unit recipe claims it. No check fails; an author who follows the list is misled. Mend: add the file to that list.

### Out of scope

- `openInBrowser` in `scripts/kitchen-sink.mjs` and `scripts/drawings.mjs` drops a launch error. The comment in the former says "A launch that fails is no error", while the guideline now calls it a break of *Recording a failure*. The code is older than this task; one of the two should give way in a later change.

**Declined to judge:** the changes of main themselves (cooling, icons), reviewed in their own requests, their mutation testing included. The commands that keep the plain guard and do nothing through a link: named in the guideline, older than this change.

## Checks

| Command | Result |
|---|---|
| `foundation_check.py`; `check_instructions.py` | 0; 0 errors, 0 warnings |
| `npm ci` in the copy | 0 |
| `npm test -- <file>`: test_node_script_rules (4), test_gate_parts (7), test_function_and_file_size (2), test_source_tool_scope (4), test_quality_invariants (8), threads (13) | 0 each |
| `node --test <file>`: archetypes, carried-team, carried-programs, body-row-motion, character-screen, character-gear, condition-window, end-window-game, page-saved-game, page-carried-save, rule-panel-descriptions, rule-pick-view, send-card, tutorial-campfire-editing, game-icon | 0 each |
| `carried-save.test.mjs`, only the tests this change adds or alters | 0 |
| test_node_script_rules with the old guard in `kitchen-sink.mjs` | 1, as it should |
| Files of the four parts complete and distinct, by script over `scripts/test.py` | holds |
| `reports/fix-table.py`, and the same model on the split of 7 shares | the table above |

Not run: `npm test` whole (forbidden here; CI is the gate), Linux, times on GitHub, `rule-editing-place.test.mjs` and the old sweep of `carried-save.test.mjs` on the merged head, `test_local_start_access.py` (the fixer reports 0). No check took longer than 15 minutes.

**Changed invariant test:** `tests/invariants/test_node_script_rules.py`.

**Reaches beyond the dispatch:** `.the-way/product-guidelines/coding/kinds.md` and `template.md` (meaning of the marks), `guidelines/coding.md` *Recording a failure*, `scripts/drawings.mjs`, `tests/view/game-icon.test.mjs`, the invariant node-script-rules.

**Working copies:** `.runs/review-fix/`, with a worktree `wt` of 5b53584cd, a script and logs. Removed, and `git worktree prune` run.

**Unread material:** main's own diff (416 files) read only as its list of files and its changes to the guidelines, invariants and README; its decisions only by heading.

**Searches not found or unclear:** the branch moved to 933e406cf during this review. That commit changes one line of `guidelines/testing.md`, outside the range I was given, so the `PASS` above holds for 5b53584cd. I read its diff: it adds `tests/view/game-icon.test.mjs` to the integration list with the reason, which mends the new Minor finding. My tests ran in a copy of 5b53584cd.

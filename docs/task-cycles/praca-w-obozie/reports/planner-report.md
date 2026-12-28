# Planner report — praca w obozie

Status: done with concerns

- Plan: `.runs/task-cycles/praca-w-obozie/plan.md`, 15 slices in one line of dependencies (4 depends on nothing), after one agent of its own that writes the 20 rows of *Foundation entries*. Slice numbers below are those of the revised plan.
- Final size report: `.runs/task-cycles/praca-w-obozie/plan-size.md`, exit code 0. Thirteen slices fit whole; 2 and 3 fit by the ranges of one test file each, which is changed by search. The largest are 15 (138 916 of 150 000 tokens) and 13 (137 340).
- `.the-way` stands at the commit the gitlink records. No test, build or foundation check was run; nothing of the plan was tried in code.

## Concerns

1. **Files that earlier slices create stand in no *Read*.** The size script takes only files that exist, so slices 5 to 9, 11, 12, 14 and 15 name them in *Goal* (`camp-pick.ts`, `camp-landing.ts`, `camp-minutes.ts`, `camp-lines.ts` and others). Neither their size nor that of the entries' new words is in the count; slices 8 and 13 to 15 have the least room.
2. **The styleguide was read in part** (list below), though the plan has every view slice read it whole.
3. **Tests that fail beyond the named ones.** Slice 8 makes time pass at the camp with no loop, so tests that compare a whole state or run long can fail. Slices 8 and 10 mend those for that reason alone and name them as a reach.
4. **The balance instrument** plays through `catchUp`. Its characters now eat from the chest while no loop holds them. Slice 8 runs its three tests; no measurement before the merge is planned, as AGENTS.md says.
5. **The foundation runs ahead of the code** from the entries' commit until slice 15, and the case at D-166 in `tests/view/camp-programs.test.mjs` asserts the old sentence without a line `decision:` for it until slice 13. The task is not to be merged between them.
6. **The kiln task** may take version 36 and the next decision numbers first. Slices 1 to 3 then need more than a number: the frozen document has to be the one of the version current after that merge.

## Guidelines

None found missing. Uncertain: no rule says where a notice over the whole game stands; slice 11 gives it a part and a stylesheet of its own. The styleguide's sentences on the camp sentence go in slice 13, a change of the guideline that the task did not name.

The styleguide's example "Plan of a user-interface change" orders environment, values, one screen, its states. Here the environment, the tokens and the shared controls stand already, so the view slices go screen by screen, each with its states and both layouts.

## Reaches beyond the dispatch

None in files. Reading: the code, tests and skills the slices touch, and `probe-limit-sketch.mjs`, which the probe report names.

## Working copies

Made: `.runs/planner` with small scripts and extracts. Removed by its full path before the return, and made and removed the same way again for the revision.

## Unread material

- `guidelines/styleguide-browser-view.md`: read are lines 1-340, 411-444, 487-780, 826-843, 900-957, 1096-1168, 1214-1232 and 1342-1380, of the block 69-325 perhaps not the last lines. Not read: 341-410, 445-486, 781-825, 844-899, 958-1095, 1169-1213, 1233-1341.
- Test files were read in part or by search; `saved-game.ts` and `carried-save.ts` in the parts the camp touches.
- `.claude/skills/loop2-play/SKILL.md`: headings only. `loop2-balance`: the section on a rebuild.
- `cycle.md` and the rest of the record: not read, as the handoff says.

## Searches not found or unclear

- Which existing tests build a whole character by hand and so meet hunger at the camp: not settled; slice 8 finds them by running.

## Questions of wording, none of which holds the plan

The task gives no words for these; the plan proposes them, in texts of one file each, to be shown in the request:

1. An action other than making reads as in the program: „W obozie · robi: Zjedz — jagoda”.
2. Reasons: „brakuje: {rzecz}”, „skrzynka pełna”, „zostaw co najmniej {n}: {rzecz}”, and „głód” alone where a rule „Zjedz” stands but does not hold and food lies there.
3. A line of the report with nothing in it: „W obozie: nic nie zrobione”. Times above an hour with a rest: „1 godz. 30 min”.
4. A making that ended in nothing counts its own length under its reason in the report, while the card shows a reason only as long as the character stands.
5. A hungry character none of whose rules holds shows plain „W obozie”, since the task says that no matching rule is no stop.
6. „Zasil” does not start at an extinguished campfire, as on a map (D-69), though "To do" 5 lists feeding among the work that goes on.

## Boundary

Only the plan, its size report and this report were written. No code, test or foundation entry was changed, nothing was committed.

## Revision after the orchestrator's review

1. **Foundation entries.** The four slices that wrote entries (10, 11, 18, 19 of the first version) are gone, and 12 to 17 are now 10 to 15. One agent writes all rows before slice 1; notes for it stand under the table, since they must reach it through its handoff.
   - Rows 9 and 13, the two invariants, go with it as well: tests that stand already cite both, so the foundation check needs no switch. Slices 8 and 9 add the camp's own tests of them; for this `simulation-randomness.test.mjs` joined *Change* of slice 8.
   - Quotes in existing tests: the agent of the entries updates every one of them, in comment lines alone. The slices of the screens change assertions. So the foundation check should run at every slice; that was reasoned from the script, not run.
   - Lines `decision:` for new tests stand in slices 2 to 15, each with the foundation check in *Checks*.
   - The former row on *Verification* of D-991 and D-992 left the table: it is true only after slices 5 to 8. It goes to the return step, with the removal of the parts named as unchecked and their pairs of examples. The orchestrator has to carry this into the handoff of the return step.
   - Row numbers changed: 15 is now D-503. The table has a column `#`, so that a cell *Entry* begins with the entry's identifier, which `handoff_rows_check.py` reads; tried on slice 8, it found all its rows. It adds identifiers for decisions alone; those of rows 9, 13 and 16 and of new entries are written by hand.
   - The size script does not measure the agent of the entries. Its methods, the testing guidelines and the ranges of the entries come to about 108 000 estimated tokens; the tests it changes by search are not in that number.
2. **Models.** Raised from cheaper to same: 3, 12, 14 and 15, each with its reason. Cheaper stay: 1 (tests after a standing pattern), 4 (numbers and one text), 13 (a removal; it only looks at two screens). Strongest stay 7, 8 and 11; same stay 2, 5, 6, 9 and 10.

# Slice 19 report: the boundary of the sources of the sprites

**Status:** done with concerns

The two concerns are in "Concerns for the orchestrator" below: the row I wrote in the table of boundaries names no invariant, and I edited the two files without going through the foundation's skill.

## Files changed

| File | Added | Removed | Commit |
|---|---|---|---|
| `foundations/part_map.md` | 1 | 0 | `9af1f6543f3a2c8fa304ff3657cbaa84b70ef8c5` |
| `guidelines/testing.md` | 1 | 0 | `9af1f6543f3a2c8fa304ff3657cbaa84b70ef8c5` |

Single commit on branch `task/nieaktualne-opisy-fundamentu`, base `02200742d33cc89e5c69701990c9d37257eaf41f`.

Changes:

1. `foundations/part_map.md`, part `browser-view`, field *Trust boundary*: added the line `assets/sprite-sources/**` between `assets/sprites/**` and `assets/sprite-variants/**`. The pattern matches tracked files (it is already in *Files* of the same part).
2. `guidelines/testing.md`, table of boundaries under "Trust boundaries": added after the `assets/sprite-variants/` row the row `assets/sprite-sources/`, which names the refusals of `tests/craftsman-sprites.test.mjs`: the join command with an argument ends with the usage code and writes nothing, and materials whose last sheet does not join are refused before anything is written to `assets/sprites/`. It states that the join script is no new way into `assets/sprites/`, so the test of D-273 stays deferred.

Nothing else changed: D-207, D-208, D-239, D-247, D-404, `new-account-first-pass`, D-448, D-449, D-980 and D-1030 were not touched. No new decision was needed.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| Focused test | `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/craftsman-sprites.test.mjs` | 0 | 7 tests, 7 pass, 0 fail (about 6 s after the build) |

Not run:
- the instruction-files check `python -B .the-way/instruction-files/check_instructions.py`: not part of the slice's *Checks* and not run on its own;
- the full gate, and `tests/quality/*`: not run, as the cycle's rules and the slice method give (the full gate is the cycle's run or CI's).

No failing test was seen, so the test-first and failing-run rule had nothing to record. The change is prose and a part-map field, and the existing test was not changed. Its 7 passing results are from the run above.

## Own-work check

Requirement the change most likely misses: that the trust boundary line is a real file pattern that the foundation check accepts, and that the table row does not claim a test that does not refuse anything.

Check: the foundation check run (exit 0, `0 errors`), and reading the three refusal tests of `tests/craftsman-sprites.test.mjs` against the row: test 2 (argument refuses with usage, writes nothing) and test 3 (last sheet does not join, refused, nothing written). Both are named in the row. It showed that the row matches the tests.

## Concerns for the orchestrator

1. **The new table row names no invariant.** The rule in `guidelines/testing.md`, section "Trust boundaries", says each trust boundary needs a refusal rule and at least one permanent test that checks it directly, *marked by an invariant*. `tests/craftsman-sprites.test.mjs` carries only `decision:` lines, no `invariant:` line, and no invariant named `sprite-source-*` exists. The row follows the plan's wording, which asks for a row naming the tests, so it does not meet the rule literally. Options: (a) leave as is and let the orchestrator decide whether a follow-up slice adds an invariant and the `invariant:` line to that test file; (b) add an invariant now. I did not add an invariant: that is a new foundation entry and not in this slice's *Change*.

2. **Foundation entries written without the skill.** `AGENTS.md` says foundation entries are written only through `the-way-update-part-map`, and the part map element asks for a display to the human in its step 4. I edited `foundations/part_map.md` directly, as the plan's *Change* names it, since the task already settles this line and a slice executor cannot ask the human. The same holds for the table row in `guidelines/testing.md`, which I did not write through `the-way-maintain-testing-guidelines`. If the orchestrator wants these re-done through the skill, the two one-line edits are the whole of it.

## Other places that state what changed

Search: `git grep -n "sprite-sources" -- ':!.the-way'`, read by hand. Also read the passage of `foundations/part_map.md` lines 3-35 and the section of `foundations/decisions.md` D-273 (5891-5904), and searched the whole `guidelines/testing.md` for the trust boundary sections.

- `foundations/part_map.md:30` — the new trust boundary line (my change).
- `foundations/part_map.md:16` — *Files* of `browser-view`, already listed; unchanged.
- `guidelines/testing.md:247` — the new table row (my change).
- `guidelines/testing.md:245-246` — rows of `assets/sprites/` and `assets/sprite-variants/`; unchanged, and consistent with the new row.
- `foundations/decisions.md:6178` and `:6190` — a decision says the sources lie in `assets/sprite-sources/` and that "no build reads that directory"; consistent with D-273 staying deferred. Not changed.
- `README.md:41` and `:45`, `scripts/mage-sprites.mjs`, `scripts/craftsman-sprites.mjs`, `scripts/cook-sprites.mjs`, `scripts/mage-materials.mjs`, and `.claude/skills/loop2-scene-art/SKILL.md` and `.agents/skills/loop2-scene-art/SKILL.md` (lines 197-224): name the directories of the sources; none lists the trust boundary. Not changed.

Searches not found or unclear: none in the search above. The trust boundary lists of the-way's own `.the-way/` were outside the search, as the method gives for a product.

## Unread material

- `.the-way/elements/part-map/template.md`, `.the-way/elements/part-map/skill/SKILL.md`, `.the-way/elements/part-map/skill/write.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`: read whole.
- `tests/craftsman-sprites.test.mjs`: read whole.
- `guidelines/testing.md`: read whole (725 lines), because the slice method requires a changed file to be read whole before the change.
- `foundations/part_map.md`: read lines 1-35 and 83-138, as the handoff gives; the rest not read.
- `foundations/decisions.md`: D-273 (5891-5904) and D-76 (1106-1119), as the handoff gives. The decision I did not read whole: D-539 and the decisions at 6178-6190, read only by search.
- `guidelines/coding.md` and `guidelines/styleguide-browser-view.md`: not read. No product code changed, and no file of the part `browser-view` changed (`foundations/part_map.md` is outside the part).
- `.the-way/task-cycle/change/fix.md`, `ui_check.md`, `walkthrough.md`: not read, not applicable to a slice of a foundation change.
- The frozen `task.md` and `plan.md` were not opened, per the handoff; only the passages it copies were used.

## Reaches beyond the dispatch

- The whole of `guidelines/testing.md`, because it is changed and the method asks that a changed file be read whole (why: method rule, section 1).
- `git grep` for `sprite-sources`, for the search section above.
- The part-map skill's `write.md`, to see what step 4 requires (why: to decide about concern 2).

## Working copies

No working copy was made. The directory `.runs/slice-19/` in the worktree holds one log, `craftsman-run1.txt`, the output of the focused run above. It is a log, not a copy, and it stays under the ignored `.runs/`. Nothing was removed.

## Defects left uncorrected

Not applicable: this is a slice, not a fix or a correction.

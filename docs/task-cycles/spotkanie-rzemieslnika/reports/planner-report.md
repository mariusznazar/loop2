# Planner report — Spotkanie rzemieślnika

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/spotkanie-rzemieslnika/plan.md`, 26 slices: 1 to 25 and 3b
- **Size report:** `.runs/task-cycles/spotkanie-rzemieslnika/plan-size.md`, the last run: exit code 0, every slice fits, nine of them by the ranges of one file
- **Commits:** none

## Checks

- `slice_size.py` on the plan: exit code 0.
- `private_paths_check.py` on the plan: nothing listed.
- `handoff_rows_check.py` on the plan read as a handoff: it finds the rows of *Settlements to record* through the table *Foundation entries* for every slice that carries one, with no warning of a missing row. It lists them as lacking their lines, which only a handoff holds.
- A script of my own: no two slices change the same file without one depending on the other.
- Not run: the gate, any `progression` measurement, the Python tests, and any slice's checks.

## What the plan rests on

- **No move of simulation code, so no pair of identical full `progression` measurements.** The largest simulation file the change adds to stands at 705 lines of code of 800 and gains about 5. No measurement stands anywhere in the plan. If a slice passes the threshold all the same, a slice of a move is needed, with one measurement before it and one after it; the orchestrator runs both after the start signal of the human's advisor.
- **Decision 8 of the spec.** The Goal of slice 3 says: no `git add` of any body strip, in any commit. The slice for a later answer „a” is described under *Choices* and not planned.
- **A trial of the shape.** In a working copy I gave the Understanding its sixth list, added the craftsman to the data and raised the version to 25 (`reports/planner-probe-1.py`), then added the fields of the map run, the meeting, the text of the band and the plaques (`reports/planner-probe-2.py`, run after the first). I ran the Node tests of `tests/sim`, `tests/view` and `tests/balance` with `node --test`. At the base all 5186 passed. The first step failed 22 test files of the simulation and 2 of the view; the second failed 8 more of the view. No balance test failed. The lists of files in slices 6 to 11 come from these runs. The two scripts are throwaway code, no pattern for the slices; they run from the root of a working copy.
- **A trial of the scripts.** Importing `measure-passwords.mjs`, `restore-trial.mjs`, `static-files.mjs`, `test.py`, `docker_gate.py` and `audit_dependencies.py` ended with code 0, printed nothing and changed no tracked file. I did not import or run the files the task calls `do not copy`.

## Concerns

1. Slice 22 reads 373 677 of 375 000 characters, and slices 3, 4, 13 and 24 read over 360 000. The coding guidelines and the styleguide alone take about 280 000 of a view slice. A passage the orchestrator adds to *Read* can push such a slice over the limit.
2. Slice 3 is drawing by hand, judged by eye. Nothing but the bounds, the colours and the comparison pictures can check its look.
3. Slices 10 to 22 build on each other in one line, partly only because they change the same file of decisions. They cannot run side by side.
4. Slice 4 does not name D-27 and D-291 in *Read*, to stay in the limit; slice 3b reads both, and the tests slice 4 changes quote D-27.

## Guidelines found missing or uncertain

- The table „Files of this kind” in `guidelines/coding-browser-module.md` lacks many files of the view, and the file itself says a file added after the last audit has no line. So no slice adds lines for the new view files.
- `guidelines/styleguide-browser-view.md` has no rule for a figure on the scene that is neither the character nor a creature, nor for a choice of an archetype in the tile „+ nowa postać”. Slices 23 and 24 write them.
- The rules of the script kinds are missing, as the task says; slice 1 writes them.

## Order of the slices and the styleguide's example

The example „Plan of a user-interface change” was read. The plan follows it where the player sees the change, state first and picture after it, and departs from it in two things: the foundation text, the sprites and the preparation of tests come first, because later slices rest on them; and the walk of a craftsman on the other screens stands at the end, because the product can show none of it before a craftsman can be created.

## Reaches beyond the handoff

- `.the-way/task-cycle/handoff_rows_check.py`, `private_paths_check.py`, `remarks_check.py`, their opening descriptions — to give the plan and this report the form these scripts read.
- `.the-way/product-guidelines/coding/template.md`, `kinds.md` and the skills that write foundation entries, sizes and headings — to name them in *Read* and count them.
- `.claude/skills/loop2-play/SKILL.md` and `loop2-scene-art/SKILL.md`, headings and the opening of the first — to name the ranges a walking slice needs.
- The pack's directory named in the task and the accepted trial's directory in the main checkout, listed only — to see that they exist.
- Code and tests of the parts the change touches, by search and by ranges — to name files, sizes and failing tests.

## Working copies

- `.runs/planner/proto`, a detached worktree at the base, held the trial of the shape and of the scripts. Removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/planner`, the helper scripts, the logs and the generator of the plan. Removed whole. The two trial scripts are kept beside this report.

**Unread material:** none of what the handoff names was left unread; code and test files were read in part, by search and range.

**Searches not found or unclear:**

- The spec's decision 8 gives code 2 with a `usage:` line „for a bad call” and does not say whether a directory without the strips is one. The plan takes it as a bad call, since an unknown argument would otherwise read as a missing directory and break the second rule of the kind `node-script`.
- A pattern of the part map that matches no tracked file is an error of the foundation check, so the pattern `assets/sprite-sources/**` comes with the first files, in slice 3, and not with the script.
- The task does not say which archetype the reason „robi to {archetyp}” names where several learn the action. No such action exists in this change; the plan takes the first in the order of the data.

**Open questions:** none.

# Revision 1 — the foundation entries go to an agent of their own

Asked by the coordinator, after step 9 of the cycle's skill. Where this section differs from the text above, this section holds.

- **Status:** done with concerns
- **Plan:** the same file, now 25 slices: 1 to 4, 3b and 6 to 25. Slice 5 held entries alone and is gone; the other slices keep their numbers.
- **Size report:** the same file, run again: exit code 0, every slice fits, eight of them by the ranges of one file. The largest are slice 24 with 149 190 estimated tokens of 150 000 and slice 22 with 147 218.
- **Commits:** none

## What changed

- The table *Foundation entries* has a column *Written by*, and under it stand the rows the foundation agent writes, the rows it does not with the reason, and notes for it.
- The foundation agent writes the rows 1 to 8, 15 to 24, 26 to 34 and 36 to 38. Slices keep 9 and 39 (patterns of the part map that need a tracked file), 13 and 14 (they need the icon picked), the guideline sentence of 17, and the rows of data and code: 10, 11, 12, 25 and 35.
- The old part-map row of `build-tools` is split: the description and *Depends on* stay in row 8, the files are the new row 39.
- The entries are out of the slices' *Change* and Goals. An entry that exists and is reworded stands in *Read* by its range at the base, with „changed by Foundation entries, row n”; a new one stands by its row alone.
- The dependencies that stood only because slices shared the log are gone. A script of mine found no two slices that change one file without one depending on the other.
- Only slice 5 became needless. Slices 1 and 2 would fit together now, but they hold two goals and the script needs its kind's file first, so they stay apart.

## Concerns added or changed

1. The foundation agent's reading is measured nowhere: about forty entries, some long, in most parts of the log. The orchestrator weighs it before the dispatch. If it is too much for one agent, a division that holds is rows 1 to 8, then 15, 16, 36 and 37, then the rest.
2. Rewording a decision breaks the lines `decision:` of tests that quote the old sentence, and the foundation check then fails. The notes give that work to the foundation agent, quotations alone. This makes it touch test files, in the range of slice 1.
3. Pairs of examples that hold a decision before its test exists stay in the log, so that no slice changes it again. The foundation step marks such a lasting pair `the cycle's`, so the request shows it to the human.
4. Ranges of `foundations/` files in *Read* are those of the base. They move once the foundation agent has written; the identifier beside each is its address.
5. Concern 3 above holds no more in full: slices 13, 14 to 15, 16 to 17 and 19 no longer wait for each other. The cycle makes the slices one after another all the same.

## Reaches of the revision

- `.the-way/task-cycle/skill/SKILL.md`, the planned route, and `foundation_step.md` whole — to give the split the cycle's form.
- `.the-way/elements/common/foundation_check.py`, its opening description — to see which entries pass before the code, and what a changed sentence does to quotations.
- The lines `decision:` of the tests, by search — to see that changed decisions are quoted.

**Working copies:** `.runs/planner` held the script of the revision and a copy of the earlier plan; removed. No worktree was made.

**Unread material:** none.

**Searches not found or unclear:** none

**Open questions:** none.

PASS 55eea95864dea304cd467bcef5090e1169df6c05

# Review of the merge of origin/main into task/mechanizm-zamowien

Range: the merge commit 55eea958, parents 31365f90 (task) and 7a970dd2 (main), merge base bf4a94ca.
The two sides hold together. No blocking finding.

## Findings

- **Critical:** none
- **Important:** none
- **Minor:** none

## What was compared

- **The resolution.** `git show --remerge-diff 55eea958` changes two files alone, `foundations/decisions.md` (D-469) and `guidelines/coding-simulation-module.md`. D-469 keeps the task's *Relations* and holds main's list of tests with the task's sentence on the cords. The task's pair of examples went because main's tests now hold that part (the flint, the marks of sharpening and patching), so no part of a binding sentence lost its evidence (WAY-419). The table of modules holds `made-here.ts` and `mending.ts` once each.
- **The decision log.** A script compared every decision of the merge with its two parents and the base. Each decision changed on one side stands as that side wrote it; D-469 is the only one both sides changed. None is lost: 547 at the base and on the task's branch, 557 on main and in the merge.
- **The save.** Main changed neither `saved-game.ts` nor `types.ts` after the base, and neither an item, an action nor a slot was added or removed there. So version 27 on main has the shape of `DOCUMENT_OF_27`, and 28 is the next free version. No literal of an old version is left in main's new tests; `tests/browser/` reads the version from the built code.
- **The simulation.** Main's changes there after the base are icons, comments, a hint, the split of a type of branch effects, `encounterTurns`, which only reads the state, and the naming of an unknown tree when a game is carried. None touches the landing of an action, the pieces or the counts. The flint is a kind an order may ask for; its use keeps the mark, which `made-here-kept.test.mjs` holds.
- **The view.** Main adds no reader of a map's solving condition. `scene-picture.ts` reads the streak alone, so an order changes nothing in the scene. The kept game after an ended session (D-661) goes through the saved document, which carries the marks and counts.

## Entries main brought in that bear on the parts the change touches (WAY-150)

- **Layout of the screens:** D-396, D-75, D-81, D-88, D-691. They bear most, since the task changes the header of a map run and the page of a map. D-396 now names "the layout of a screen in a state other than the measured ones included" as what an agent compares, and the styleguide asks the review to read the measure in the other states of a changed screen. No map of the data is an order, so the permanent browser tests do not show one. I measured that state myself (Checks). The merge report does not list D-396.
- **Content in data:** D-18. Its new sentence is about movements in the scene; the task adds none.
- **Making and wear:** D-121, D-443, D-451, D-455, D-472, D-560, D-561, D-562, D-563. In D-121, D-451, D-455, D-472, D-561, D-562 and D-563 the change after the base is in *Verification*, not in the rule. The task's code agrees with them.
- **Scene and drawings:** D-316, D-600, D-601, D-640, D-710, D-711, D-720. The task adds no picture, movement, action or resource, so they ask nothing of it.
- **Gate:** D-405, D-690. The browser tests are a step of the full gate.
- **Invariants:** `application-build-drawings`, `drawings-server-access`, `sprite-file-content`, `sprite-credits`, `scene-picture-coverage`. None reaches a file of the task.
- **AGENTS.md:** D-562 joins the changes that need a full `progression` measurement. The task changes nothing on that list.

A changed invariant test in the range: main's (`test_application_build_drawings.py`, `test_application_build_output.py`, `test_cross_part_imports.py`, `test_node_script_rules.py`, `test_sprite_file_content.py`). The merge itself changes none.

## Declined to judge

- The content of main's own changes (drawings page, figures, reset, message limits): reviewed in their own cycles; only their meeting with the task was judged.
- The task's change as such: reviewed whole before the merge.

## Checks

Run in a worktree of 55eea958, one run at a time, at most 3 test processes.

| Check | Result |
|---|---|
| `node --test --test-concurrency=1 tests/browser/screen-layout.test.mjs` | exit 0, 23 passed |
| `node --test --test-concurrency=1 tests/browser/screen-acts.test.mjs tests/browser/lost-answer.test.mjs` | exit 0, 9 passed |
| `node --test --test-concurrency=3` on `tests/balance/pieces`, `tests/sim/`: `made-here*`, `order-*`, `kept-out-items`, `carried-*`, `saved-game*`, `flint`, `mending`, `encounter-turns`, `data`; `tests/view/`: `order-*`, `entry-warnings`, `reset-unknown`, `drawings-list`; `tests/drawings-server` | exit 0, 593 passed, 211 s |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0 errors |
| `npm run build` in the copy | exit 0 |

**Probe: an order measured in the browser.** The first map got an order for a kit of three clothes, an entry cap of 1 and a list of five items that do not go in; the program's take list named one of them. After `npm run build`, `node --test --test-concurrency=1 --test-name-pattern="^(run|map|maps|headquarters|program) fits|probe|pick of an action" tests/browser/screen-layout.test.mjs` gave exit 0, 14 passed. The run, map, Mapy, Siedziba and program screens fit both layouts, and both warnings, the bar of the kit and the three bars of „Cel” were drawn. In that run the measure of the open menu „⋯” was taken but not asserted.

I then asserted it. The computer layout passed. The phone layout reported one line: the row „Potem” takes touch over 96 x 42 px, 48 x 48 asked. This is not graded as a finding: the same row in the same state passed with the menu closed, so what cuts its area is the open menu, which by design lies over what stands below it. That cause is inferred from the two results; I did not read which element covers the row. The measure named no text of the menu over its frame.

The changes of the probe, in its asserted form: `reports/merge-review-order-layout-probe.diff`.

Not run:

- the full gate, `progression`, StrykerJS: excluded by the handoff.
- the four container invariant tests, the rest of `tests/balance/` and the rest of the top-level `tests/*.test.mjs`: left to CI, to keep the load low. The merge report did not run them either, so CI is their first run on the merged tree.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: the 18 decisions the task changed and those main changed that bear on the touched parts, to compare the two sides.
- the diffs of main in `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `coding-browser-module.md`, `coding-content-data.md`, `coding-simulation-module.md`, `foundations/invariants.md`: new rules that could reach the task's files.
- `tests/browser/` and part of `phone-measure.js`: main's new measure of the screens the task changes.

## Working copies

- `.runs/review-merge/copy`: worktree of 55eea958 with a junction to `node_modules`. Junction and worktree removed, `git worktree prune` run.
- `.runs/review-merge/`: extracts of the diffs. Removed.

`.the-way` was not populated in the copy, since no check run there needs it.

## Unread material

- `task.md`: not opened. The spec was read whole.
- The guideline files: only main's changes to them were read, not each file whole.
- D-73, D-85, D-405, D-417, D-690, D-223, D-157 and the scene decisions D-600 to D-720: known from the list of what main changed, from the merge report or from the guidelines, not read whole. D-18, D-81, D-88, D-121, D-477, D-479 and D-691 were read without all of their *Rationale* or *Rejected*; of D-396, D-451, D-455, D-472, D-561, D-562 and D-563 only main's changes were read.
- Main's changes to the scene, drawings, server and scripts: seen as a list of files, not read.

## Searches not found or unclear

none

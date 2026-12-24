# Report — planner, task krajobrazy-map

Status: done with concerns

## Fourth round — the plan after the third merge of main (f9ae2102, read at 771f0e71)

- Ranges of Slices 19 to 26 refreshed from `merge-3-report.md` and checked against their headings; the sections of Slices 1 to 18 are unchanged. No slice was split: every one from 19 on fits, 25b the tightest.
- Every note in the Goals stays. Added from the merge report: what main brought to the styleguide and stays (22a), the movements in the skill (22b), a craftsman's fire in Martwa strefa (23), the rows of described movements (25a, 25b). `main.js` before the change is measured from `main` at 7a970dd2 (21).
- The concern on D-271 in Slices 19 and 20 holds: named by its row, it does not count in the size.
- Reach: `merge-3-report.md`. Unread: the diffs of the merge. No test was run, no working copy made. Open questions: none.

## Third round — the plan after the second merge of main (head 5002e816)

- Plan and size report rewritten from Slice 16 on; the sections of Slices 1 to 15 are unchanged. 12 slices were left, 13 are now: 25 became 25a and 25b.
- **25a** gives the drawings page its word of warmth, mends its two failing tests and removes `SCENE_TINT`. It rests on Slice 14 alone, so it can be made before Slice 16 if the red tests are to go early. **25b** gives the page the landscapes' light and weather. The orchestrator's note on `drawings-page.test.mjs`, „wymagana” and `SCENE_TINT` moved whole to 25a.
- **Room.** Slices 16 to 20 change `README.md` by its lines 31-32: about 361 300 characters of 375 000, so some 13 700 characters are left for what the drawing slices add. 25b holds 368 800, and by ranges of the test of the drawings list less. 21, 22a, 22b, 23, 24, 25a and 26 have more than 24 000.
- All ranges of foundation, skill, styleguide and tokens were found again by heading and checked, those of `tokens.css` for the cold layer and the specks too, which the merge report does not list. Slices 16 to 20 read the new table of props in `merge-2-report.md` and only the notes of `merge-report.md`; the herb, not the mushroom, stands on the ravine's ice.
- `main.js` before the change is measured from `main` at 72ebd332 (Slice 21).
- **Concern, as before:** D-271 is named by its row in Slices 16 to 20 and does not count in the size; it holds about 18 000 characters, so with it they would stand about 1 to 2 % over the limit.
- Reaches: `merge-2-report.md` and `merge-report.md`. Unread: the diffs of the merge. No test was run. Working copy `.runs/planner/` (the old plan, the script of the edit), removed. Open questions: none.

## Second round — the plan after the merge of main (head f701107e)

- Plan and size report rewritten from Slice 12 on: `.runs/task-cycles/krajobrazy-map/plan.md`, `.runs/task-cycles/krajobrazy-map/plan-size.md`. The sections of Slices 1 to 11 are unchanged; the size script still reports some of them as too large, since it measures them at today's sizes, and they are made.
- 17 slices are left, two more than before: 12 became 12a and 12b, 22 became 22a and 22b. Every one fits. Slices 13, 14 and 25 fit without a split.
- The notes the orchestrator added to the Goals stay: the comment of `stage.ts`, the passage of `coding-browser-module.md` and the band of plain sky in 12b; the comments on one still picture of the forest in 22a (stylesheet, component) and 22b (`loop2-play`).
- **How room was made.** 12a gives the drawings page one function of `scene-timeline.ts` that builds what the stage is shown, so Slice 13 no longer reads or changes `drawing-unit.ts`. `scene.ts` left Slice 14, and Slice 15, which changes it anyway, removes `SCENE_TINT`. README in Slices 16 to 20, tokens in 12b and 14, and the test of the drawings list in 25 are changed by ranges. Slices 16 to 20 read the two parts of the scene-art skill they need and the passage of the merge report on the places of the props.
- **Failing tests between slices now:** `tests/view/scene-host.test.mjs` from 13 to 14 and `tests/view/drawings-unit.test.mjs` from 13 to 25. 12a mends the latter for the weather's time.
- **Concern: entries named by row count nothing in the size.** D-271 is long (about 18 000 characters). In Slices 16 to 20 it is named only as Foundation entries, row 12; with it counted they would read about 379 000 characters, some 1 % over the limit. The script passes them; an agent that needs only its binding paragraphs stays under.
- **Concern: ranges of files that earlier slices change will move again**, `tokens.css` after 14, `README.md` and the tests of `scene-picture`. The plan says to find passages by name.
- `main.js` before the change is measured from `main` at 1e83181b (Slice 21), as the branch now holds that commit.
- Foundation check: from here on without `--skip-test-citations`; run on f701107e it gives 13 errors, as the merge report says, all quotations of the tint of D-316, which Slices 13 and 14 mend.
- Reaches: `merge-report.md` (named by the message), sizes and headings of the changed files, `drawing-unit.ts` and its test by search. Unread: the merge's diffs. No test was run.
- Working copy: `.runs/planner/`, a copy of the plan before the change and the script that edited it; removed.
- Open questions: none.

The first round follows as it was written; where it names Slices 12, 13, 22 or 25 or the branch of the drawings page, this section holds.

## First round

- Plan: `.runs/task-cycles/krajobrazy-map/plan.md`, 26 slices, 22 rows of foundation entries.
- Size report: `.runs/task-cycles/krajobrazy-map/plan-size.md`. All 26 slices fit, ten of them by ranges of one named file (Slices 2, 6, 8, 11, 12, 13, 14, 15, 23 and 26).
- No code, test or foundation entry was written. No open design choice and no reserved choice was found: the spec settles the shape of the data, and the change needs no library, service or store.

## What the orchestrator should know before the first dispatch

1. **The branch of the drawings page.** Slices 12, 13, 24 and 25 rest on files the base lacks: `src/browser/drawings/drawing-unit.ts`, the page and its tests, `assets/sprite-variants/README.md`, `scripts/drawing-variants.mjs` with its test. They count as nothing in the size report. Merge that branch into the base first, then run the size script again. By today's sizes on that branch `drawing-unit.ts` adds about 15 300 characters, which leaves Slices 12 and 13 at about 372 500 and 369 500 of 375 000. Slice 12 is close: if it goes over, drop the passage of the flash check from its *Read* first. All line ranges of the foundation, the part map and the guidelines shift with that merge and with the foundation step, so they need finding again by heading. Slice 3 also needs `src/browser/drawings/drawing-unit.ts` in its *Change* if the unit then reads a landscape by its fields.
2. **Quotations.** The foundation step rewords sentences that tests quote. The plan says which slice mends which. The first run of the foundation check after that step names any other; each goes to the slice that changes its file.
3. **Failing tests between slices.** `tests/view/scene-host.test.mjs` fails from Slice 13 to 14, `tests/view/drawings-unit.test.mjs` from Slice 12 to 25.
4. **Dependencies are not installed** in the worktree: `node_modules` is missing and `npm run build` fails for it. The product's install step has to run before Slice 1.
5. **For the request:** the table of hours and weathers again, the growth of `main.js` measured (Slice 21), the first frost before and after (Slice 15), the landscapes that cannot hold seven places of props or none (Slices 10 and 21), the kind at equal scale and the readability of each night (Slice 26).
6. **Faster work.** The slices are made one after another by the method. The floor of the count is the size rule: `guidelines/testing.md` (about 183 000 characters) and `guidelines/styleguide-browser-view.md` (about 209 000) do not fit one agent together.

## Guidelines missing or uncertain

- The two guideline files above cannot both be read whole by one slice of the view that changes its look and its tests. The plan gives one of them to each such slice, and Slice 11 the styleguide's two sections on tokens as ranges. This departs from "each guideline file whole" and stands under *Choices*. Slices 5, 7, 8, 12, 13, 14, 15, 23 and 25 change view code without the styleguide; the repository's rule asks to read it before such a change. The orchestrator accepts this or puts the needed passages of its section "The screen of a map run" (about 11 000 characters) in the handoff where they fit.
- `guidelines/coding-browser-module.md` and `guidelines/testing.md` list single files by name; the plan adds the new files in the slices that make them.

## Order of slices and the styleguide's example

The example of the styleguide goes: libraries, values in their source, one screen, its states. No library is added. The plan departs in one point: the data and the drawing of a layout, with the ravine as its proof, come before the tokens of light and weather, because the spec names the layouts the largest cost and asks for that proof first. From there it follows: tokens, then the scene, then its states (pause, moments, reduced motion).

## Reaches beyond the dispatch

- `.the-way/task-cycle/slice_size.py`, `.the-way/product-guidelines/reading.md`, `.the-way/project-level/technology/reserved_choices.md` and the head of `foundation_check.py`: how sizes, readings, reserved choices and quotations are judged.
- The plan of the cycle scena-na-three-js from git history (`6c6b35e6`): form and choices of a sister plan.
- The branch `task/strona-przegladu-rysunkow` and its worktree with its plan, read only: which files it brings and what they read of the stage.
- The skills loop2-play and loop2-balance, in parts, and README: commands and ranges to name.
- D-425 (limits of file size) and D-418 (place of screenshots).
- Code and tests of the scene, the data, the drawings list and the build.

## Working copies

`.runs/planner/` held a copy of the sister plan, the script that wrote the plan and a size output. It was removed. No worktree was made, nothing else in the repository was changed.

## Checks run

- Size script: 26 of 26 fit.
- Foundation check with `--skip-test-citations` on the base: 0 errors.
- Every range named in *Read* was printed beside its heading and agrees; each table of dependent slices agrees with *Depends on*.
- Not run: any test. One build and two tests were tried and failed for the missing `node_modules`.

**Unread material:**

- `guidelines/testing.md`: read in part — its start, levels, recipes, "Not tested on purpose" and list of files; not the rules between lines 45 and 417 and the examples.
- `guidelines/styleguide-browser-view.md`: read in part — "No value in place of a design token", "Every value with its source", "The screen of a map run", "The list of accounts", "Examples" and "Where in code", some lines cut; the other sections by heading alone.
- `guidelines/coding-browser-module.md`: its table of modules only by search.

**Searches not found or unclear:**

- `node_modules` in the worktree: missing.
- Whether the drawings branch will still change what its unit asks of the stage: its work is not finished.
- Which quotations the foundation step will break is judged from the projected wordings; the exact list comes from the check after that step.

**Open questions:** none that stop the work. One choice for the orchestrator, with the proposed answer: does each view slice read one of the two large guidelines (proposed: yes, as the plan gives, with the passages of the styleguide's map-run section added to a handoff where they fit)?

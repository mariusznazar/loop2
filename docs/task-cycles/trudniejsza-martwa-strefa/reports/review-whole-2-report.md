PASS b0966fa4739c2625b415485a418d78a90d338720

Review of the whole change, `e5d4158aa10cbf4f1b4b0a549092997295917ec5..b0966fa4`, three commits, no plan (blocking findings: none, so no slice to name).

## Critical

None.

## Important

None.

## Minor

1. **`src/browser/sim/data/maps.ts:753-757, 790-794, 807-811` with the header of a map run (`src/browser/run-screen.css:236`): at the smallest computer page area, 1280 x 720, a pause drops „Zakończ” of Martwa strefa to a second line.** Within the task (its *Context* asks to look at the layout of the three bars). These are the first maps with three bars. The header grows from 40 to 88 px while paused and returns to 40 px on „Wznów”, so the whole screen below jumps by 48 px at each pause and resume, a pause at a discovery included. With the character „Agent” it happens on III alone, with a nine-letter name on I, II and III; with „Ala” on none, and never while the run goes on. Nothing is cut, covered or out of reach, and the same wrap already stands on maps of `main` with that longer name (Zbocze — rumowisko, its II, Zbocze — przełęcz II, Las — wilczy trop II). So it is an older limit of the header that this change makes more frequent, not broken behaviour. A mend belongs to the header's styles, for all maps. Evidence: `review-whole-2-header-probe.mjs` beside this report, results under *Checks*.
2. **`tests/sim/saved-game-suppression.test.mjs:161-179`, function `ready`.** Its comment says it gives a game with the program and the mage of `SKILLS` and `more`, but for `program === BANDAGING` it now also replaces the chest's pieces and puts a club and a hide shield on the mage. The outfit hangs on the identity of one constant and the comment of the function does not say so; a second program that needs the outfit would silently go without. Within the task. An explicit argument, or a sentence in the comment, is enough.
3. **`tests/view/map-lines.test.mjs:560`.** The extended comment was not wrapped again: one line of about 145 characters among lines of about 100. Within the task, style only.

## Declined to judge

- The trial with poultices is 12.0 (II) and 25.4 (III) points easier than chosen: the task (point 10, question 7) leaves the decision to Mariusz. The figures are right; see *Checks*.
- `deadZoneClubAndBandages`, whose comment says it is set against the programs without the club and bandages on Martwa strefa, no longer solves that map (it holds two bandages at most): the task keeps it on the list and puts programs of other purposes out of scope.
- The link „Wróć do niego i je zakończ…” inside a sentence on the phone page of a map: not touched by the change.

## The task, point by point

- 1, 2, 3: met. Goals 6 / 7 / 8, streaks, attacks, wolves, resources and the mark of ore unchanged against the base; the rungs take `keepsOut` from the opener. In my probe a list naming all four things and berries, with all in the chest, lets in the berries alone, on each of the three maps; three bandages in the pockets give 0 toward the goal. No action moves a bandage from a pocket to the backpack: „Załóż” takes the first empty pocket and is refused with full ones (D-458).
- 4: the six sentences equal the task's, character for character in reading.
- 5: the two programs equal `dzGoal6` and `dzGoal9` of the trial diff in rules, thresholds, list, branches and gear, differ from each other by the one number alone, and stand last in all four lists. Only the group names „Łup” and „Głód” got their Polish letters.
- 6, 7: met; both copies of the balance skill are identical, the reason of the narrowed rule stands in it, and the counts 57 became 59. My repeated search for the old count, the rule's words and the names of the three maps found no place left behind.
- 8: base and change tables differ only in the rows of the three maps (and the count of manual runs of their stock, 30 to 26); all 39 maps pass D-438, D-448 and D-488. Las — jar II and III, Las — wataha II and III unchanged. The margins against the opener did not fall: Martwa strefa 97 to 76, II 47 to 76, III 165 to 170 map runs, that is, none by half and none under 20.
- 9: no best result is over the choice by more than 10 points, so the numbers rightly stay 6 / 7 / 8, and b0966fa4 restores II and III whole, sentences and comments included.
- 10: made, named a trial, changes nothing.
- Points 8 and 10 also ask for the tables in the description of the request, which does not exist yet; the material is ready in the author's report.
- *Settlements to record* 1, 2 (comments in `maps.ts`) and 3 (the skill): recorded.

Foundation: D-136, D-187, D-427, D-438, D-448, D-449, D-455, D-464, D-466 and D-488, which the author had not read whole, were read whole here; the change agrees with each. No decision or invariant is changed. No reserved choice, no trust boundary, no irreversible operation. No code made to pass a test. The changed expectations of the tests come from the new data (D-187, D-188, D-327) and weaken nothing: the counts and equalities stay.

**The author's own-work check** names points 2 and 5, the weakest places, and its checks would catch them unmet. **The walk** agrees with the change; its unchecked cases carry reasons. Its guess on the wrap, that a running map run fits, is confirmed.

**Structure.** Lines before and after: `maps.ts` 860 to 881, `reference-programs.mjs` 2115 to 2205, `saved-game-suppression.test.mjs` 568 to 624, `map-lines.test.mjs` 680 to 684, `map-page.test.mjs` 572 to 574, each skill copy 796 to 799. The test of the rule of size passes on the head, so it was not run on the base. The two programs share one function; no code was left without a user.

## Parts neither checked nor named

none (the range alters no binding sentence)

## Checks the product gives this review

- Mutation testing (`guidelines/testing.md`, „Mutation testing”): not run; in `src/` only data without logic changed, for which the rule allows leaving it out, and no test was weakened or moved.
- Return conditions of deliberately untested categories (D-89): compared. The header's wrap is a matter of layout, seen in a browser; it is no defect that calls for a new permanent browser scenario.
- Source of each expected value in the changed tests: compared, holds.

## Checks

Run in a worktree of the head, unless noted.

- `npm ci`, `npm run build`: passed (their output read; the exit codes were hidden by a pipe).
- `node --test --test-concurrency=6` on `saved-game-suppression`, `dead-zone-program`, `data`, `trip-plan` (tests/sim), `map-lines`, `map-page`, `catalog-lines` (tests/view) and `agreement` (tests/balance): exit 0, 163 pass, 0 fail.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npm test -- tests/quality/test_quality_invariants.py`: first exit 1, solely because of my own unformatted probe file in the working copy; after its removal 8 tests, OK.
- `node balance/cli.mjs progression --maps deadZone,deadZone2,deadZone3 --jobs 6 --saved <main checkout>/.runs/pomiary/saved`: exit 0; 84.6 / 70.2 / 52.8 %, every condition yes. All results were taken from the saved ones with the fingerprint of this code, none counted anew.
- The author's `author-trial.mjs` run again: exit 0 in about 1 minute, output identical to `author-trial-678.txt`. It plays the 500 seeds of each row anew, so its control rows also confirm 84.6 / 70.2 / 52.8 % independently of the saved shares; the practice comes from the saved results.
- Probe of the data and of `sendTake`, `solvingRequirements` and the two programs: results under points 1 to 5.
- Header probe in Chromium, 1280 x 720, every map with two requirements or more, clock and counts set to those of minute 300, names „Ala”, „Agent”, „Magdalena”, with and without 15 px for a scrollbar: exit 0, results in finding 1. To repeat it: put the file into `tests/browser/` as `*.test.mjs`, build, run with `node --test`.
- In the reviewed worktree: `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn; `python -B .the-way/elements/common/foundation_check.py`: exit 0; `.the-way/task-cycle/change_file_sizes.py`: numbers above.

Not run: the full `npm test` and `progression --full` (the handoff forbids both); a whole measurement of all 39 maps counted anew (the author's tables were compared instead).

Checks over 15 minutes: none of mine.

## Reaches beyond the dispatch

- `<main checkout>/.runs/project-refinement/martwa-strefa-proby/reference-programs.diff`: the trial programs the task names, to compare point 5.
- D-311, and the opening parts of D-456, D-457 and D-458: the header's layout and whether a bandage can leave a pocket.
- `.claude/skills/loop2-play/SKILL.md`, in part, and the author's desktop screenshot: to judge the wrap.

## Working copies

`.runs/review-whole-2/`, with a git worktree of the head in `head/`, probes and outputs: removed, `git worktree prune` run. Kept beside this report: `review-whole-2-header-probe.mjs`.

## Unread material

Of the 81 decisions my index lists in full, 12 were read whole: D-136, D-187, D-327, D-386, D-427, D-438, D-448, D-449, D-455, D-464, D-466, D-488. The binding sentences of the rest, and the questions of the 466 listed by heading alone, were read in the index. Decisions that bear on the change and were read only in their opening part: D-311, D-456, D-457, D-458; D-133, D-144 and D-188 only as the index gives them.

Guideline files read whole: `coding.md`, `coding-content-data.md`, `coding-balance-instrument.md`, `testing.md`. Not read whole: `styleguide-browser-view.md` (searched for the header; the change touches no file of the look) and `coding-browser-module.md` (of `browser-view` only two tests change). Invariants: `trip-transfer`, `trip-plan-progress`, `streak-program-change` and `save-version` opened, the rest of the touched parts by name. The balance skill and `reference-programs.mjs` were read in the ranges the change reaches.

## Searches not found or unclear

- none

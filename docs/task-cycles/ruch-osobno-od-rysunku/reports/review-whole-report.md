PASS b97a905c57e1bf94c422288800cf7be9f18605d4

Review of the whole change, `git diff 1e83181b...b97a905c`, 53 files.

## Critical

None.

## Important

None.

## Minor

1. **The line of the feet in the test comes from the figure under test.** `tests/view/scene-figure.test.mjs:718`, the case "one description moves the mage, the craftsman and the figure of six parts…": the expected row is `figure.frame.height - 1 - figure.sink`. With the craftsman's `sink` set to 3 in a copy of the built data (`src/browser/sim/data/figures.ts`, the figure `craftsman`), every case of `tests/view/scene-*.test.mjs` and of `icons.test.mjs` still passes, though the craftsman would stand three pixels off the line of its own sheets in a described movement. The same change to the mage is caught by one case of `scene-described-movement.test.mjs` ("the figure of layers stands in the order of the things where the sheet does"). The data are right today (`sink: 0` for both). Row 63 written in the test for the two characters closes it. (Finding 1 of the review of slice 4; still so after slice 16.)

2. **A name the browser cannot ask for passes the guard of the command.** `scripts/drawings.mjs`, `checkPicturesOfData`: the name is compared with the file as text, so a picture of the page or of the game whose name holds `#`, `?` or `%` passes, while the page, asking for that text as an address, gets another file or none. No file of today has such a name, and the page says that the drawings cannot be shown, so nothing passes in silence. (Finding 2 of the review of slice 10.)

3. **The guard of the command never sees the picture of the trial.** `scripts/drawings.mjs`, `writeDrawings`: the guard checks `drawingsList(GAME_DRAWINGS, [])`, while `TRIAL` joins the data only in `src/browser/drawings/drawings-page.tsx:225`. A wrong name of the trial's picture is built with exit 0. The case "the trial's row stands at both characters…" of `tests/view/drawings-page.test.mjs` does catch it, so the gate is not blind, and the trial goes away with the first real movement. (Finding 1 of the review of slice 13.)

4. **The two lists of what to remove with the trial leave out its code in `movement-rows.ts`.** The comment at `src/browser/drawings/drawings-page.tsx:222-224` names the argument, `trial-movement.ts`, `trial-thing.png` and the copying of the picture; it leaves out the type `Trial`, `TRIAL_ID`, `trialOf` and the field `trial` in `src/browser/drawings/movement-rows.ts`, and the tests. The section on the drawings page in `.claude/skills/loop2-scene-art/SKILL.md` and in its copy under `.agents/` (lines 286-291) names the tests and leaves out the same code. An agent who follows either list leaves code with no user. (Finding 2 of the review of slice 13.)

5. **The root instructions do not send the author of a movement to the skill.** `AGENTS.md:21`: "Before adding or changing a picture or an effect of the scene, read `.claude/skills/loop2-scene-art/SKILL.md`". The skill now also says how a movement is described, and a movement is data and not a picture, so an agent of the next tasks is not told to read it. The agent of slice 14 was right to leave the file as it is: an agent's word is no leave to edit an instruction file. The human's word is needed.

6. **The *Verification* of D-710, D-711 and D-317 does not say that tests hold their sentences.** `foundations/decisions.md`: D-710 and D-711 say only "an agent compares a change with the decision", and D-317 leaves "the image a movement stands on" to an agent, while `scene-described-movement`, `scene-figure`, `scene-stage-figure` and `mage-sprites` hold those sentences with their `decision:` lines. Every sentence has its pair of examples, so none is unguarded. The foundation report leaves this to the return step.

7. **The part map does not name the pictures of the page's own directory as a trust boundary.** `foundations/part_map.md`, `browser-view`, *Trust boundary*, lists `assets/sprites/**` and `assets/sprite-variants/**` but not `src/browser/drawings/*.png`, where slice 13 put `trial-thing.png`. The refusal exists and is tested (`sprite-file-content`), and `guidelines/testing.md` names it in the row of `assets/sprites/`, so only the map is behind. If the directory stays empty after the trial goes, the entry may not be worth writing.

The other findings of the slice reviews: finding 3 of the review of slice 13 (the comment on the mage's points) is gone with the data that slice 16 wrote anew; findings 1-3 of the review of slice 3 (`mage-arms.png`, `mage-bodies.png`) are without object, since slice 16 removed those pictures; the remaining Minor of the review of slice 10 (a folder named `.png`) is settled by the merge a95edac8.

## Out of scope

1. **A name cut at `#` in the other copies of the build** (outside the task, older than it): `scripts/static-files.mjs:14`, `:21`, `:30` for stylesheets, fonts and icons, and `scripts/kitchen-sink.mjs:59-60` resolve the name of a file as an address, so `a.svg#.svg` is checked or listed as one file and copied as another. `assets/icons/` and `assets/fonts/` are trust boundaries, so it is worth a task of its own. This change repaired only the copy of the sprites.

## Against the task

- **To do and the settlements.** Movements, kinds of doings, plays, figures and things stand in the data; the scene has one place that picks the movement (`chooseMovement`) and no condition for one action. The four settlements stand in D-710, in a sentence of D-18, in one of D-317 and in one of D-271, and the code does what each says.
- **Criterion 1, the game looks as before.** Slice 9 and slice 16 compared the pictures pixel by pixel; I did not repeat it. By reading: `PLAYS` gives „Zbierz” and „Obchód” the bend sheet and nothing a described movement; the character of one sheet goes through `setCard` as before; `doingOf` and `propSide` give what `bending` and `bendFacing` gave. The cases of today's scene kept their expected values; the calls of `mage.bending` and `mage.bendFacing` read the same facts by the new functions.
- **Criterion 2, the trial movement.** The page shows it at both characters, both facings and both sizes, tested; the screenshots are the author's.
- **Criterion 3, the list of actions.** `parts-coverage.mjs` run on the head: 26 actions, 0 problems, so the merges of `main` added none that the list lacks.
- **Merges without a review.** a95edac8: the rows of `guidelines/testing.md` of both sides are kept, and the refusal of a folder named `.png` from `main` is folded into `checkPictureFiles` together with the reading of subfolders. b97a905c: README, D-271, the order D-710, D-711, D-720, `propSide` over the props of all resources, and the tests over all of them. No side lost anything.
- **Slices without a review of their own** (parts, foundation, 1, 2, 5, 6, 7, 8, 9, 11, 12, 14, 15): no blocking finding. The walks left to slices 3, 4, 10, 13 and 16 stand in their reports, each case with a verdict or a reason.
- **Structure.** No function and no file is over the threshold on the head, so nothing was pushed over it and no code was moved for it. The largest file that grew is `src/browser/view/scene-timeline.ts`, 674 to 732 lines with comments and blank lines (limit 800 without them); it has little room left for the next tasks. No code without a user besides what the trial and the next tasks use by the plan.
- **Changed invariant tests:** `tests/invariants/test_application_build_drawings.py` (five cases added) and `tests/invariants/test_sprite_file_content.py` (two cases added). No assertion of either was removed or weakened.
- No reserved choice is taken; no screenshot is among the commits.

## Declined to judge

- Pictures of the scene before and after on a real graphics card: I opened no browser, since no finding needed it. Slices 9 and 16 hold the comparison.
- Whether the hand-made arms and bodies of the craftsman please the human: D-415 leaves that to after the merge.
- A walk begun a second time within one doing plays a once-only movement of the way counted from the start of the doing: the spec says so and no data of today do it.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | 0: 0 error, 0 warn, 139 info |
| `python -B .the-way/elements/common/foundation_check.py` | 0: 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 1e83181b b97a905c` | 0 |
| `npm test -- tests/view/scene-figure.test.mjs` (builds the game) | 0, 30 pass |
| `node --test --test-concurrency=2` on `tests/view/scene-*`, `tests/view/drawings-*`, `icons`, `character-screen`, `mage-sprites`, `craftsman-sprites`, `drawings-server` | 0, 672 pass |
| `node --test --test-concurrency=2` on `tests/sim/content-identifiers.test.mjs`, `icons`, `tests/view/scene-*` | 0, 496 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0, 6 tests |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0, 14 tests, 137 s |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0, 6 tests |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0, 11 tests |
| `npm test -- tests/invariants/test_browser_view_token_values.py`, `test_browser_view_focus_outline.py` | 0, 0 |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0, its one marked expected failure |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0, 2 tests |
| `npm run typecheck` | 0 |
| `npx eslint --max-warnings 0` and `npx prettier --check` on the changed `.ts`, `.tsx`, `.mjs` files | 0, 0 |
| `node .runs/task-cycles/ruch-osobno-od-rysunku/reports/parts-coverage.mjs` | 0, 26 actions, 0 problems |
| `sink: 3` for the mage, then for the craftsman, in a copy of the built game, with the scene tests run on it | mage: one case fails for it; craftsman: none does (finding 1). Other failures of that copy came from files it lacked |

One command of mine named a helper file, `tests/invariants/loop2_invariant_support.py`, and was refused with exit 2: no test failed there.

Not run: the full gate (CI runs it, by the handoff); Ruff and its formatter on the two changed Python tests, since `.runs/quality-venv` does not exist in this worktree; the size test on the base, since on the head it names nothing to compare; StrykerJS, since the change of `simulation` is data and types with no logic, the case in which `guidelines/testing.md` allows leaving it out; a browser; Linux. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

None beyond my own selection of the foundation and the guidelines.

## Working copies

`.runs/review-whole/`, with a copy of the built game and its tests in `probe/`: removed. The runs of `npm test -- <file>` rebuilt `dist/` of the worktree, which git ignores.

## Unread material

Read whole of the decisions of my index (109 listed in full): 28 — D-18, D-28, D-87, D-271, D-273, D-316, D-317, D-318, D-319, D-349, D-364, D-365, D-415, D-425, D-532, D-539, D-540, D-550, D-552, D-553, D-554, D-555, D-600, D-601, D-640, D-710, D-711, D-720. The end of D-316's *Rejected* and that of D-271 are among them. Of the others I read the answer in the index, not the rationale; those that touch the change by their answer alone: D-04, D-320, D-322, D-43, D-314, D-315. The index entries after D-322 were read in the log where named above, the rest of them not.

Guidelines read whole: `coding.md`, `coding-content-data.md`, `coding-node-script.md`, `coding-python-script.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`.

Not read whole: `guidelines/styleguide-browser-view.md`. Read: from the start through the first part of "Every value with its source", "The kitchen-sink page", "The drawings page", "Sections of screens", "A stylesheet of its own…", "A change is checked in both layouts", "A picture of a character…", "The style of the mage and of the wolf", "The screen of a map run", "The list of accounts", "Examples". Not read: the end of "Every value with its source"; the rules on layouts, touch targets, buttons and tabs, menu, headings, bars, focus, the program editor and the tutorial; the screens Siedziba, Postać, Mapy, Programy and Wiedza. The change alters no stylesheet, no control and none of those screens.

Of the reviews of slices 10 and 13 I read the whole; of the changed skill, both copies by their diff.

## Searches not found or unclear

- `node --test` and the Python tests for the invariant `content-identifiers`: the test is a Node file under `tests/sim/`, not under `tests/invariants/` where I looked first.

## Review of the fix

PASS a78a7668491b140e538706cfe33ede49e5021042

Range: b97a905c57e1bf94c422288800cf7be9f18605d4..a78a7668491b140e538706cfe33ede49e5021042, one commit, 7 files, read whole. Blocking: 0. New Minor: 1. Out of scope: 0.

### The findings of the first review

- 1, fixed: `tests/view/scene-figure.test.mjs` writes the expected row of the feet out for each figure. The craftsman's `sink` changed from 0 to 3 in a copy of the built game, which passed before, now fails the case with `60 !== 63`.
- 2, fixed: `checkPicturesOfData` in `scripts/drawings.mjs` stops the command at an address that holds `#`, `?` or `%`. A new case tries `#` and `%`; `?` cannot stand in a file name on Windows and has no case.
- 3, fixed: the guard reads the trial movement of the page along with the drawings of the game; a new case covers it.
- 4, fixed: both copies of the skill, which are identical, and the comment of `drawings-page.tsx` name every place the removal of the trial touches. Their words on the copying are the new finding below.
- 5 and 6, remain: left by the handoff of the fix.
- 7, fixed: `foundations/part_map.md` names `src/browser/drawings/*.png` in the trust boundary of `browser-view`.

### New finding

- Minor, `.claude/skills/loop2-scene-art/SKILL.md:292`, the same line of the `.agents` copy, and the comment of `src/browser/drawings/drawings-page.tsx`: the list says that removing the trial removes "the copying of its picture" from `scripts/drawings.mjs`. No such copying exists on its own: `copyOwnPictures` copies every picture of the directory, and `test_a_picture_of_the_page_is_copied_to_the_address_the_list_can_name` in `tests/invariants/test_application_build_drawings.py` rests on it. The agent that follows the list either looks for code that is not there or removes the general mechanism and breaks that test. The wording is older than the fix, whose report names the defect and leaves it. Repair: say that the copying and its test stay, or decide that both go with the last picture of the page.

### Changed invariant test

`tests/invariants/test_application_build_drawings.py`: two cases added; no assertion removed or weakened.

### Checks, run in a copy of a78a7668

- `npm test -- tests/invariants/test_application_build_drawings.py`: 16 pass, exit 0, 282 s.
- `npm run build`, which checks the types of all three configurations: exit 0.
- `node --test` on `scene-figure`, the `drawings-*` tests and `drawings-server`: 113 pass, exit 0.
- The mutation above: 29 pass, 1 fail, as expected.
- `prettier --check` and `eslint --max-warnings 0` on the three changed script, page and test files; `ruff check` and `ruff format --check` on the changed Python test; `cmp` of the two skill copies: exit 0.
- `foundation_check.py`: 0 errors, exit 0. `check_instructions.py`: 0 errors, 87 warnings, exit 0; on b97a905c it gives the same warnings, so the fix adds none.
- A bare `tsc --noEmit -p .` ended with exit 1, since the repository has no `tsconfig.json` at its root: a wrong command of mine, not a failure of the types.

Not run: the full gate (CI runs it, by the handoff); `tests/invariants/test_node_script_rules.py` on this commit; a browser, since no finding needs one; Linux.

### Reaches beyond the dispatch

One, by my mistake. A command I started in the background before its copy existed ran in the shared worktree itself: `npm test -- tests/invariants/test_node_script_rules.py`, on the tree with the merge in progress. I stopped it within minutes and used no result of it. It wrote `abd.txt` and `nsr.txt` to `.runs/worktrees/`, both removed. The only files outside `node_modules` found changed since then were those of the merge conflict, and I found no process of mine left. It took memory and processor time from the agent that merges.

### Working copies

`.runs/review-whole/`, with worktrees of a78a7668 and b97a905c and a copy for the mutation: removed, the links to `node_modules` first; the real `node_modules` still has its 274 entries.

### Unread material

None of the range.

### Searches not found or unclear

None.

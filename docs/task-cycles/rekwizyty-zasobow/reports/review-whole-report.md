PASS 0b1891f1dff602c0e6ce5d2e0b276c00363037c6

# Review of the whole change — rekwizyty-zasobow

Range reviewed: `706b2019..a95b5b4d` (`fc01967f`, `47ebf78c`, `a95b5b4d`). The worktree stands on the merge `0b1891f1`, as the handoff says, and the checks ran on that commit.

No blocking finding. Three Minor findings, all within the task. No out-of-scope finding.

## Critical

none

## Important

none

## Minor

1. **`tests/view/scene-props.test.mjs:19` — a comment of a test points to a document outside the foundation.** It reads "The limits of the task that gave each resource a prop". `guidelines/testing.md`, "Where the expected value comes from", says a comment of a test points to no document outside the foundation. A later reader cannot open the task, so the comment does not tell why 122 and 136 are limits. The numbers themselves are right to stand here: the row 1 of *Settlements to record* sends the places to data with a test. The comment can give the reasons instead: the frost is 16 pixels deep (D-372), the bush stands on 122, the mage on 136, and a new map is a change of data alone (D-18). Evidence: the line, and the guideline. Within the task.

2. **`src/browser/sim/data/scene.ts:321-323` — the comment of `SCENE_PROPS` says a little more than is so.** It says the mage gathering the mushroom or the herb "covers neither". In the frames of the bend the mage hides up to 10 % of the mushroom's pixels and up to 13 % of the herb's. The test of the same data even asks that the figure reach the prop it gathers from. "Hides neither whole", or "hides little of either", would be true. The behaviour is right; only the sentence is off. Evidence: `reports/review-whole-figures.mjs`, run on the built game. Within the task.

3. **`tests/view/icons.test.mjs:712` — a comment line was not wrapped again after the edit.** The line runs from "for none but of a project" to "(lpc-wolf-licence," at about 170 characters, while its neighbours are wrapped near 100. Prettier does not wrap comments, so no check says it. Within the task.

## The task, point by point

| Point | Verdict |
|---|---|
| To do 1, four drawings | Met. Four still PNG files of 17 or 18 and 16 pixels width. The fibre, the herb and the moss differ in shape. No light or shadow is drawn in. The contrast numbers and the picture under dust exist. I looked at the image of all four at both sizes. The drawings are a commit of their own, `fc01967f`. Whether the path was sent to the day's advisor is not visible in the commits and I did not check it. |
| To do 2, the props of the map's resources alone | Met: `sceneDrawing` takes them from `MAPS[run.mapId].resources`, and a test compares every map. |
| To do 3, the places | Met. All limits hold in the data and each has a test; the breaks I made were caught. The present three props were not moved, and the exemption for fibre and stone was not used. |
| To do 4, walking and facing | Met for all seven resources, „Zbierz” and „Obchód”. |
| To do 5, the icon and the dust | Met. The case "under the mage's feet" is gone from code, data, tests and foundation. |
| To do 6, the tests | Met. See the breaks below. |
| To do 7, the texts | Met: point 2 of `README.md`, the table in `icons.test.mjs`, both copies of `loop2-scene-art`, which are identical. |
| To do 8, the foundation | Met. D-316, D-318, D-364, D-365, D-366, D-271, D-415, D-720, `scene-picture-coverage` and `sprite-credits` say what the code does. The narrowings, to the four things in D-271 and to resources in the invariant, are the parts the task gives this change. D-415 says truthfully that the human has not confirmed its new sentence. |
| Settlement 1 | Met: data in `SCENE_PROPS`, held by `scene-props.test.mjs`. |
| Acceptance criteria | The author's walk covers them, with the name of the graphics card and 20 desktop and 8 phone states in `author-probe/`. I looked at five of the pushed screenshots, and they agree with the report. The criterion on landscapes depends on task 3, which is not merged. |

Changed tests of an invariant: `sprite-credits` in `tests/view/icons.test.mjs`, which now knows "The game's own drawings". The task's point 7 asks for it, and the check of each pack's credit is not weaker. The other changed expectations each follow from a point of the task.

No reserved choice is taken. No screenshot is among the commits. No code exists to make a test pass.

## The author's own-work check and walk

The requirement the author named, a gathered thing not hidden whole, is the right weak place, and the check would catch it broken. The judgement that the change alters what a user sees is right, and the cases follow from the task. Each case left out has a reason or is named as not looked at.

## The structure of the code

No function or file passed a threshold: the size test passes on the base and on the head. `scene.ts` grew from 393 to 419 lines, `scene-gathering.ts` fell from 148 to 130 and `scene-actions.ts` from 49 to 46. `PROPS` and `SCENE_EFFECTS.feet` are gone with their last users. I found no code left without a user, no name that stopped being true and no repeated code.

## The merge `0b1891f1`

The two sides hold together on what this change touches. They changed no file in common after `706b2019`. The merged tree builds and its types check. The drawings page builds and takes the four new files. Its list takes the props from `SCENE_PROPS`, so it shows them by itself.

One thing stays for the branch of the drawings page: the foundation check still ends with 2 errors, `application-build-drawings` and `drawings-server-access`, also after the merge. They are not of this change, but `npm test` will stop on them.

## Declined to judge

- The character gathering fibre hides the moss almost whole (98 to 100 %), gathering stone hides 57 to 69 % of the sticks, and standing at the fire hides 81 to 89 % of the stone. The task bars only hiding the thing being gathered and hiding by the waiting character; the author's report names the first two and the comment in the data the third.
- The two errors of the foundation check: they come from the other branch.
- The author's one opening of a browser below the memory limit: a matter of the cycle, not of the change.
- The commits of the drawings page: another task.

## Checks I ran

| Check | Exit code | Result |
|---|---|---|
| `npm run build`, `npm run typecheck` on a copy of the head | not read on its own | both printed no error; the tests below ran on that build |
| `node --test --test-concurrency=3` on `tests/view/scene-*`, `stage-*`, `icons`, `drawings-*`, `tests/drawing-variants`, `tests/forest-scene`, `tests/png-check` | 0 | 472 pass, 0 fail, 18 s |
| `npm run drawings -- --build-only` on the head | 0 | the four new files are in its output |
| `reports/review-whole-mutants.mjs <copy>`: twelve breaks of `SCENE_PROPS`, one at a time, against six files of scene tests | 0 | all 12 caught: each of the seven props faced the wrong way, a repeated picture, an overlap with the sticks and with the bush, a prop in the frost, a prop nearer than 136 |
| The same six files with nothing broken, as the control | 0 | 171 pass, so the breaks and not the setup turned them red |
| `reports/review-whole-figures.mjs <worktree>`: what each figure hides of each prop | 0 | the percentages above |
| `test_function_and_file_size` on base and head | OK on both | |
| `test_loop2_scene_art_skill`, `test_cross_part_imports` on the head | OK | 7 and 11 tests |
| ESLint and Prettier on the changed `.ts` files and tests | 0 | ESLint read two of the changed test files, Prettier all of them |
| `change_file_sizes.py 706b2019 a95b5b4d` | not read | table used above |
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | 0 | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` in the reviewed worktree | 1 | the 2 known errors, no other |
| Search for the old statements ("has no prop", "under the mage's feet", "four packs", sticks, moss, fibre) in the tracked text and code | read by eye | no place left that says the old thing |

Not run:

- `npm test`: the handoff forbids it.
- `test_loop2_container_sprites`: needs a Docker image, too heavy for the memory limit. It reads the whole directory, so the new files are in its set, but that the container serves them is unverified here.
- `test_application_build_output`: not repeated; the author's run passed.
- StrykerJS: the change of `simulation` is data without logic, which the testing guidelines let pass.
- The browser: no finding needed it.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- The screenshots repository, five images of the author's commit `a3afa82b`: to judge the look without opening a browser.
- `src/browser/drawings/drawings-list.ts`, `scripts/drawing-variants.mjs` and `src/browser/view/stage-light.ts`, in part: the other readers of `SCENE_PROPS`.
- The diff of `a95b5b4d..0b1891f1`: for the question about the merge.

## Working copies

All stood in `.runs/review-whole/`: the worktrees `head/` and `base/`, the index of decisions, the downloaded screenshots and logs. The whole directory was removed and `git worktree prune` run. Kept in `reports/`: `review-whole-mutants.mjs` and `review-whole-figures.mjs`.

## Unread material

Of the 57 decisions the index of my selection lists in full, I read 13 whole: D-271, D-316, D-317, D-318, D-319, D-320, D-349, D-364, D-365, D-366, D-415, D-540 and D-720 (D-349 is listed there by heading; D-415 and D-720 read in the diff). The rest I read by their binding sentences.

- D-322, D-367 and D-373, whose sentences the altered tests cite: binding sentences only for D-322 and D-367, and for D-373 only its question and what the tests quote. The change alters none of them.
- The questions of the decisions outside my sections: read to D-463; the last ones of the list, on gear, pieces, items and the tutorial, not read.
- `guidelines/styleguide-browser-view.md`: not read whole. Read: its headings, every line naming the scene, a sprite or a picture, the section on the screen of a map run, and the examples.
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md` and `guidelines/coding-browser-module.md`: read whole, with the padding of tables squeezed.
- The invariants of the touched parts: read those on sprites, the scene and content identifiers, not every one whose *Part* names `browser-view` or `simulation`.

## Searches not found or unclear

- The handoff gives the range up to `a95b5b4d`, while the worktree stands on `0b1891f1`; the handoff explains it, so I asked nothing. The first line names the commit the checks ran on.
- The glossary holds no entry for "prop"; no sentence is read wrongly for lack of it.

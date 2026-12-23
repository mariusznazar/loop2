# Report — plan

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/ruch-osobno-od-rysunku/plan.md`, 14 slices
- **Size report:** `.runs/task-cycles/ruch-osobno-od-rysunku/plan-size.md`: every slice fits, Slice 6 by ranges of `tests/view/scene-picture.test.mjs`, exit code 0
- **Open design choice:** none found. **Reserved choice:** none; nothing new is installed.

## Concerns

1. **The styleguide does not go whole to the view slices.** `guidelines/testing.md` (about 183 000 characters) and `guidelines/styleguide-browser-view.md` (about 209 000) together pass the reading limit of a slice before any code. Slices that change the scene or its drawings get the one section on the scene; Slice 14 reads the file whole. This departs from "each guideline file whole", and the root `AGENTS.md` still tells an agent to read the styleguide before it changes a file of `browser-view`, so the handoffs should say that the section is meant. Cost if wrong: a slice misses a rule, found at the review of the whole change.
2. **Slices 10 to 14 wait for the merge of task 2.** The page, its server and the widened checks of its builds are not on this branch. Names of files there (`drawings-page.tsx`, `drawings-page.test.mjs`, `drawings-server.test.mjs`) are taken from task 2's plan; after the merge the sizes and line ranges of these slices are to be measured again.
3. **The size script does not count files that earlier slices create.** Slices 3 to 14 also read some of `movements.ts`, `figures.ts`, `scene-movement.ts`, `scene-figure.ts`, `movement-rows.ts`, `drawings-page.tsx`. Their *Goal* names them; add them to *Read* when the handoff is written. The least room is in Slice 5 (145 445 tokens of 150 000), then Slices 4, 3 and 7. If Slice 5 passes the limit then, D-550 can go, since Foundation entries, row 6 carries its change.
4. **D-271 is quoted by a test.** `tests/craftsman-sprites.test.mjs:135` quotes the sentence that Foundation entries, row 5 changes. The plan gives the quotation, a comment, to the agent of the decisions.
5. **Slice 9 needs the graphics card and 6 GB of free memory**, and so does the walk of Slice 13. A merge of main that changes the scene after Slice 9 calls for the comparison once more.
6. **If task 4 merges first**, Slice 3 stops and reports, and the plan changes there.

## Order and the styleguide's example

The example asks for values first, then one screen, then its states. The plan follows its sense: the data and the pure modules, the pictures, the scene, and last the page that shows the result. No design token and no library is added.

## Guidelines missing or uncertain

- The two files of concern 1 cannot both be read whole within one slice. About 115 000 characters of `guidelines/testing.md` are the spaces and dashes that pad its tables.
- The part map does not name `src/browser/drawings/**` as a trust boundary, though the page's command will check a picture there. Slice 10 is marked as a risk for `scripts/drawings.mjs`; no change of the map is planned.

## Reaches beyond the dispatch

- Task 2's `plan.md` in `.runs/worktrees/strona-przegladu-rysunkow/` and its git log: which files and checks its unmade slices bring.
- `plan-size.md` of four neighbouring cycles, and the lines of their plans that name the two large guideline files: how they fit the limit.
- `guidelines/coding-node-script.md`: Slice 10 changes scripts.
- `.claude/skills/loop2-scene-art/SKILL.md`: Slices 3, 4 and 14.
- D-550, D-552, D-425 and D-601, and the invariants `application-build-drawings`, `drawings-server-access`, `sprite-file-content`, `sprite-credits`, `function-and-file-size`: they hold what the slices touch.
- `.the-way/product-guidelines/reading.md`, `.the-way/task-cycle/change/slice.md` and passages of `.the-way/task-cycle/skill/`: what a slice's agent gets and who writes the entries.

## Working copies

`.runs/planner/` held the script that wrote the plan and a condensed copy of the styleguide; removed. No worktree or clone was made.

## Unread material

- `guidelines/testing.md`: the rules, the recipes and what is not tested were read; the sections "Trust boundaries", "AI in tests", "Mutation testing" and the two on flaky tests were not, and long table cells were cut.
- `guidelines/styleguide-browser-view.md`: read were its headings, "When to read", "The kitchen-sink page", "The screen of a map run", "Examples" and each line that names the scene, a picture or a layer, long lines cut; the rest was not.
- `guidelines/coding-browser-module.md`: its headings and the lines on the scene; the rest was not.
- `.claude/skills/loop2-play/SKILL.md`: the sections on composing a state and on the look of the scene, and the headings; the rest was not.
- `src/browser/sim/data/scene.ts`: lines 1 to 120 and the list of its exports.

## Searches not found or unclear

- No glossary entry for scene, figure, movement or drawing; the plan uses the words the spec defines.
- `python -B .the-way/elements/common/foundation_check.py` was not run here. The report of the first commit gives its two errors, both on invariants of task 2 with no test yet, so the plan runs it with `--skip-test-citations` until task 2 is merged.

## Questions

None.

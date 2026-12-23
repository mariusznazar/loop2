FAIL 2f25e0916394c6d133106d74aa20ec78ca5704c1

Range `69af2bcb..2f25e091`. Both blocking findings are texts in one file; the code, the tests and the foundation entries have no blocking finding.

## Critical

None.

## Important

**I1. The check of the instruction files gives three warnings on the head.** `guidelines/styleguide-browser-view.md:919-920`.
`python -B .the-way/instruction-files/check_instructions.py` ends with 0 errors and 3 `WARN dead-path`: `tokens.css` (line 919), `styles.css` and `index.html` (line 920) "does not exist". The product keeps this check at no warning, and a bare file name in backticks reads as a path from the root. Fix: write `src/browser/tokens.css`, `src/browser/styles.css` and `src/browser/drawings/index.html`.
Slice 16, `c94d951c` (executor 18 saw the warnings and left them).
Contradiction: no

**I2. The rule "The drawings page" says things about the page that are false.** `guidelines/styleguide-browser-view.md`, *Good* line and the first and second points of the list (about lines 847-864).
- "na górze wybór mapy, wszystkie wiersze poza tłami, które za nim idą, i przełącznik passy" and, in *Good*, "na górze z wyborem mapy, wierszami i przełącznikiem passy" put rows at the top of the page. The spec says: at the top the choice of the map, *which all rows but the backgrounds follow*, and the switch of the streak. The page has two controls there and no rows (`drawings-page.tsx:149-172`, seen in the browser).
- "wybór mapy stoi na odcieniu 0 na starcie" gives the start value to the wrong control. It is the switch of the streak that starts at "0".
- "tło dwa razy" reads as two backgrounds. It is the background at two times its size, only from 1280 px.
The text is binding and is read before every change of the page, and its *Good* example describes a page that does not exist, so the next change can be made or judged against it.
Fix, for example: "na górze wybór mapy, za którym idą wszystkie wiersze poza tłami, i przełącznik passy: „0”, na którym strona się otwiera, albo wartość, której wymaga mapa"; "tło w dwukrotnej wielkości tylko w układzie komputera"; the *Good* line in the same words.
Slice 16, `c94d951c`.
Contradiction: no

## Minor

Within the task, first those of this review:

1. `guidelines/styleguide-browser-view.md`, "The drawings page": `Invariant: none`, although `application-build-drawings` holds the sentence about `npm run build` that the rule repeats. "A stylesheet of its own": the *Bad* line still forbids a sheet in a subdirectory without naming the drawings page. The sideways rule still says "Wyjątki są dwa" and gives a third one lower down.
2. `src/browser/drawings/drawings-page.tsx`, above `useDrawingUnit`: two JSDoc comments one after the other; the first is a leftover and repeats the opening of the second (slice 14).
3. `guidelines/testing.md`, row `assets/sprite-variants/`: "odmawia obrazka wariantu, będącego czymś poza pikselami PNG" does not say what is refused; the row above has the clear wording, "z czymś poza pikselami". No *Files* list of a recipe names `tests/png-check.test.mjs` (slice 17).
4. `assets/sprite-variants/README.md` and both copies of the skill `loop2-scene-art`: "stops the build" reads as the game's build; only `npm run drawings` stops. The README says that `variant.json` is optional before it says that a figure needs it, and it does not name the parts of a landscape, the keys of its trees (review 7, M-2).
5. `src/browser/sim/data/scene-landscape.ts:76`: `treePictures: typeof SCENE_TREE_PICTURES` makes every landscape carry exactly the forest's tree keys, so a second landscape with other trees does not compile until the type is widened.
6. `src/browser/view/scene-timeline.ts:36`: `DEATH_REST_MS` is a number of the drawings page alone and ships in the game's module. `frameAt` (line 42) has no caller in the game, while `onceFrame` keeps the same formula of its own; merge them or move both to the page (structure, WAY-420).
7. `src/browser/drawings/drawing-unit.ts`: asking for frames, guarding a stage and listening to its context repeat in shape `createFrames`, `createGuard` and `listen` of `src/browser/view/scene-host.ts:247-348`. The executor of slice 8 named it; the two differ in how many canvases they hold, so it is a structure remark only.
8. `scripts/drawing-variants.mjs`: more than one frame is accepted for a tree of a landscape, though the stage draws a tree as one picture. Read from the code, not run.

From the slice reviews, graded here:

9. `scripts/png-check.mjs:85-91`: a palette longer than the bit depth allows is accepted (review 1).
10. `tests/png-check.test.mjs`: several refusal rules have no case (review 1).
11. `scripts/png-check.mjs`, header comment: leaves out the check of the filter byte (review 1).
12. `scripts/drawing-variants.mjs`, `description.sink ?? 0`: `"sink": null` is accepted as 0 (review 7, M-1).
13. `scripts/drawing-variants.mjs`: a variant may have the label `obecny`, which then stands twice in a row and doubles the React key `cell.label` (review 7, M-4).
14. `tests/drawing-variants.test.mjs`: cases marked `sprite-file-content` hold rules that the invariant does not state (review 7, M-5).
15. `tests/drawing-variants.test.mjs`: the case of a full variant pins the order of its files (review 7, M-6).
16. `scripts/drawing-variants.mjs`: its own `isObject` in place of the existing helper (review 7, M-7).
17. `assets/sprites/`: a folder named `*.png` gives `EISDIR` without its name (review 9).
18. `scripts/static-files.mjs:4`: "both builds" is unclear now that there are three (review 9).
19. `tests/invariants/test_sprite_file_content.py`: the variant case passes on any refusal that names the file; it could also require the words of the picture check (review 10).
20. The same file runs `node scripts/build.mjs`, not `npm run build` (review 10).
21. `tests/drawings-server.test.mjs`: no case of a way out to a sibling whose name starts the same, `drawings-sibling/` (review 12).
22. `tests/drawings-server.test.mjs`: the last case needs an IPv4 address other than loopback and is slow (review 12).

Fixed in the range already: review 7 M-3, review 9 points 2 and 4, review 12 point 2.

## The mismatches the dispatch lists

- Slice 8, similar code not merged: Minor 7.
- Slice 13, `ed85ae6e` in `app.ts` and `scene-pictures.ts`, and `305ce37a`: sound. One loader now serves the game and the page, and `app.ts` got shorter; the scene tests pass.
- Slice 14, `624ad982` in `drawings.tsx`: sound. An unreadable list gives its sentence and the foot, and a test holds it.
- Executor 18, frames for a motion with no file: the reader is right to refuse them; a missing file is a gap. No finding.
- Executors 5, 6, 14 and 16: nothing beyond the findings above. The one pixel that differed once in slice 4's comparison did not come back and is accepted.
- The merge `6f3f5dca`: the resolved line of `foundations/part_map.md` keeps the sentences of both sides.
- Slices 13 and 14 took walks: motion, both layouts, reduced motion and the loss of the context were left to them. I walked these again (below).

## Structure

`change_file_sizes.py`: 54 files, 27736 to 33610 lines. Nothing is over a threshold on the base or on the head, and no code moved because of one, so WAY-365 does not apply. Largest: `drawings-list.ts` 492, `drawing-unit.ts` 462, `scene-host.ts` 723 to 730, `scene-timeline.ts` 669 to 699. `app.ts` and `stage-things.ts` shrank.

Invariant tests the change edits: `test_application_build_output.py`, `test_cross_part_imports.py` and `test_node_script_rules.py` widen a list for the new files and loosen nothing; `test_application_build_drawings.py` and `test_sprite_file_content.py` are the tests of new or changed invariants.

## Declined to judge

- `copySpriteFiles` copies only names in lower case while the check takes any case, and pictures in subfolders are neither checked nor copied: older behaviour, D-273 names only files directly there.
- No check of the `Host` header on the local server: the same as the kitchen-sink server, and the page holds nothing private.
- `openInBrowser` repeated from the kitchen-sink script: the spec keeps that script unchanged.
- Chromium's `INVALID_OPERATION: delete` after a context is lost and given back: inside three.js. I did not see it in my walk.
- Safari: outside the browsers the game supports.

## Checks

In the reviewed worktree:
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 3 warnings (I1).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py 69af2bcb 2f25e091`: the numbers under Structure.
- `cmp` of the two copies of the skill `loop2-scene-art`: the same.

In a worktree of the head, unless said otherwise:
- `tests/quality/test_function_and_file_size.py` on the base and on the head: 0 and 0; `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold in 775 files, then in 795.
- `npm run build`: 0. `npm run drawings -- --build-only`: 0.
- `node --test --test-concurrency=3` on `tests/view/drawings-*`, `tests/view/scene-*`, `tests/drawing-variants`, `tests/png-check` and `tests/drawings-server`: exit 0, 426 of 426.
- Python tests: `test_application_build_drawings` 0 (9), `test_application_build_output` 0 (9), `test_application_build_kitchen_sink` 0 (3), `test_sprite_file_content` 0 (4), `test_node_script_rules` 0 (2, one expected failure that stands on the base too), `test_browser_view_token_values` 0 (4), `test_cross_part_imports` 0 (11). The first run of the last one failed because my own `probe.mjs` lay in the worktree and belongs to no part; with the file taken out it passes.
- ESLint and Prettier on `src/browser`, `scripts`, `tests/view` and `tests/*.mjs`: 0 and 0. The compiler with `tsconfig.browser.json` and `tsconfig.drawings.json`: 0 and 0.
- Two mutants, both caught: no rest after a death (3 cases of `drawings-motion` fail) and drawings that stay hidden after the context comes back (1 case of `drawings-page` fails).
- Walk in Chromium on the graphics card (NVIDIA, Direct3D11), with two trial variants of the mage, the second without `run.png`, and one of the campfire without `low.png`; probe `review-whole-probe.mjs`, output `review-whole-probe-out.txt`:
  - 1280 and 360 px: all 11 groups drawn, no blank canvas, two contexts standing after the page has loaded; the variants in one row with the present drawing; "Brakuje: run.png" in the gap; at 360 px the row scrolls inside itself and the page keeps 360 px;
  - moving drawings show several frames within a second; with reduced motion each shows one;
  - both contexts lost: one sentence, all sections hidden, the foot stays; both given back: the drawings return;
  - "wymagana" tints the scene; the foot holds 3 credits. The console holds only the page's own `context-lost` line and a hint caused by the probe's reading of pixels.

Not run: the full `npm test` (the dispatch leaves it to CI); the mutation analysis (the simulation changes only by data of the scene). No check took longer than 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-whole/head` and `.runs/review-whole/base` in the reviewed worktree, both removed with their links to `node_modules`; `.runs/review-whole/` is removed. The probe of the browser and its output are kept as `reports/review-whole-probe.mjs` and `reports/review-whole-probe-out.txt`.

## Unread material

Decisions of the index of my selection read whole: 18 — D-600, D-601, D-273, D-73, D-76, D-45, D-550, D-552, D-553, D-554, D-555, D-349, D-317, D-539, D-415, D-269, D-28, D-31. The index of the parts `browser-view` and `build-tools` holds 404 entries; of the rest I read only lines that matched words of this change (sprite, scene, build, three.js).
Bearing on the change and not read whole: D-271, D-351, D-264 and D-425 (each but its end), D-373, D-316, D-04, D-532, D-43.
Guideline files not read whole: `guidelines/styleguide-browser-view.md`, lines 1144-1480 and 1551-1828 (screens the change does not touch), long lines of 321-696 cut; `guidelines/testing.md` read except a short stretch of the integration recipe.
Not read whole: `foundations/part_map.md`, `scripts/png-check.mjs` (reviewed in slice 1), `tests/drawing-variants.test.mjs`, `tests/drawings-server.test.mjs` and `tests/png-check.test.mjs` (reviewed in slices 7, 12 and 1; run here).

## Searches not found or unclear

None.

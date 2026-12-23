# Report — executor of slice 5: the list of drawings is one pure function

- **Status:** done
- **Commit:** `9bee0021bfcd0ea19c7a4e8968603a4ea28f8082`, on base `a8600d7f` (author address `the address of the branch history`, as the branch's history uses)

## Files

| File | + | - |
|---|---|---|
| `src/browser/drawings/drawings-list.ts` (new) | 480 | 0 |
| `src/browser/view/scene-pictures.ts` | 3 | 2 |
| `tsconfig.drawings.json` (new) | 8 | 0 |
| `tsconfig.browser.json` | 1 | 1 |
| `tests/view/drawings-modules.mjs` (new) | 31 | 0 |
| `tests/view/drawings-list.test.mjs` (new) | 317 | 0 |
| `tests/invariants/test_application_build_output.py` | 8 | 7 |
| `foundations/part_map.md` | 3 | 1 |

## What the later slices get

- `drawingsList(data, variants): DrawingGroup[]` and `GAME_DRAWINGS: DrawingsData`, from `src/browser/drawings/drawings-list.ts`; also the types `Variant` and `VariantFile`, in the shape of the plan's `variants.json`.
- Groups are flat, one per character, creature, thing or landscape, each with `kind`, `identifier`, `label`, `crop` and `rows`. No headings of the four sections: the page writes them.
- A cell is `{label, drawing, loads}` or the gap `{label, missing: ["run.png"]}`.
- A sprite drawing is `{kind: "sprite", picture: SceneSprite, x, y, grey, still, mark?}`; `x` is the left edge, `y` the lower edge.
- A landscape drawing is `{kind: "landscape", landscape: {trees, snow}}`, the shape of the stage's `StageLandscape`.
- **The drawing slice must use `loads`:** each entry is `{href, address}`, where `href` is the key the scene's code asks for and `address` is where the page loads the picture. For a variant of a landscape the two differ: a tree's `file` is the variant's address, so `spriteOf` asks for `/sprites/sprite-variants/…`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/drawings-list.test.mjs`, against a stub that returns an empty list | 1 | 14 of 14 fail, on assertions such as `no group characters/baker` |
| the same, after the code | 0 | 14 of 14 pass (run again after the last change of the test) |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 | 8 pass |
| `npm test -- tests/invariants/test_application_build_output.py` | 0 | 9 pass |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | 6 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npm run typecheck` | 0 | it does not compile the page's sources |
| `npx eslint src/browser tests/view/drawings-modules.mjs tests/view/drawings-list.test.mjs` | 0 | |
| `npx prettier --check` over the changed `.ts`, `.mjs` and `.json` files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1 | 2 errors, both on the slice's base too |

The two errors are `tests/view/scene-marks.test.mjs:69` and `:212`, "the quotation does not begin a sentence of `D-373`". The same script run on a worktree of `a8600d7f` prints the same two and nothing else (exit 1). The file comes from an earlier slice and is outside this slice's *Change*; I did not touch it.

Not run: the full gate (`npm test` without a file), by the handoff. No check took over 15 minutes.

**Red run and the one expected value changed after it:** the crop case first expected the default crop for a variant of 144 × 88. A drawing 88 high standing on line 136 starts at line 48, so with 8 pixels around it the crop must start at 40. The expected value was my arithmetic slip; the size in the case is now 144 × 80, the largest that fits.

## Own-work check

The requirement most likely to be unmet is item 5 of the task: whatever the data gain in an existing shape appears with no change of the page's code, backgrounds included, and my first test added only a character and a thing. I added an invented landscape to the same case; it passes. The test "every picture the scene loads is on the list" compares the loads of all cells with `SCENE_PICTURES` and passes.

## Walk

The slice alters no behaviour a user sees: it adds a function no page calls yet and exports a list that existed.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| A landscape group's crop is the whole frame, since its snow and trees reach from edge to edge. At two times it is 672 px, wider than a 360 px page, so its row scrolls. | the 160 × 104 crop of a figure | one constant |
| Page words: `obecny` (the present drawing), `postój`, `bieg`, `schylanie`, `gryzienie`, `śmierć`, `pełny płomień`, `mały płomień`, `pył` | verbs | wording |
| The extinguished row is labelled with the data's `ognisko wygasłe`, the group with `ognisko` | a page word for the state | wording |
| The extinguished cell has `grey`, `still` and the mark `full-flame`, as the timeline draws a grey fire | no mark | one line |
| Variants sort by label with numbers compared as numbers (`b-2` before `b-10`) | plain text order | one line |
| Things stand in the order: props, campfire, dust | campfire first | one line |
| A half pixel rounds left (`Math.floor`), so every picture stands on whole scene pixels | rounding to nearest | one pixel |
| The part map's sentence of `browser-view` now names the drawings page too, since the part's responsibility changes (template: rewritten in the same change). This is an addition of the cycle's beyond the plan's "directory and configuration". | paths alone | one clause |

Foundation entry changed: `browser-view` in `foundations/part_map.md`, marked **the cycle's** for the added clause.
- English: the part also holds the drawings page, which shows the drawings of the game's scene beside their variants.
- Polish: część trzyma też stronę, która pokazuje rysunki sceny gry obok ich wariantów.
- Added words: "and the drawings page that shows the drawings of the game's scene beside their variants."
- `build-tools` gains `tsconfig.drawings.json`; its sentence is unchanged.

The identifiers `campfire` and `dust` stand in the function: they are the spec's identifiers of those two things, and their data have no key.

## Other places that state what changed

Searched: `kitchen-sink/**`, "kitchen-sink page's sources", "without `src/browser/kitchen-sink`", `PICTURES`, and `kitchen-sink` with `tsconfig` across tracked files.

- Changed: the header and the comment of `LEFT_OUT` in `tests/invariants/test_application_build_output.py`.
- Named only, outside my *Change*: `tests/invariants/test_cross_part_imports.py`, the comment above `BUILT_FROM` and the tuple itself, list the built folders of three configurations and not `dist/drawings/`. No test names a file under `dist/drawings/` today; the slice that builds the page should decide whether it is needed.
- Named only, for the slice that adds the command: the sentence of `build-tools` in the part map names the kitchen-sink page and not yet the drawings page.
- No code was taken over.

## Reaches beyond the handoff

- `tests/view/scene-pictures.test.mjs`, `tests/view/scene-marks.test.mjs` (head), `tests/view/memory-limit.mjs` (head), `tests/sim/content-identifiers.test.mjs` (head): how tests reach modules and what the identifiers test matches.
- `src/browser/view/scene-timeline.ts`, `scene-picture.ts`, `scene-fight.ts`, `scene-gathering.ts`, `stage.ts`, `stage-things.ts`, `stage-landscape.ts`: the shapes a cell has to carry so that the scene's code can draw it, and how the grey fire and the dust stand.
- `src/browser/sim/data/creatures.ts`, `archetypes.ts`, `resources.ts`, `maps.ts` (searched): where the names are.
- `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/test.py`, `package.json`, `eslint.config.mjs` (head): how the compiler and the tests run.
- `tests/invariants/test_cross_part_imports.py` (searched part): the places search.
- For the part map entry: `elements/part-map/skill/decide_entry.md`, `write.md`, `elements/part-map/template.md`, `elements/common/rules.md`, `task-cycle/skill/foundation_step.md`, `elements/common/way_of_working.md`; `task-cycle/change/slice.md`.

## Working copies

- A detached worktree of `a8600d7f` at `.runs/executor-5/base`, for the base run of the foundation check; removed with `git worktree remove --force`, then `git worktree prune`.
- The logs of the check runs, first written directly under `.runs/`, moved to `.runs/executor-5/`, which I removed whole.
- The directories `.runs/drawings-modules-*` the test helper makes are removed by the helper when its process ends; none was left.

## Unread material

- `elements/common/way_of_working.md`: the first 150 lines.
- The examples of the part map that its template names (the-way's own map): not read.
- No separate search of the whole foundation for the part map entry beyond the searches above.
- Everything the handoff's *Read* names: read.

## Searches not found or unclear

none

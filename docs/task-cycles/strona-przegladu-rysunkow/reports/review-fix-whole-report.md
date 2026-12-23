PASS 421a741fdcf3f9c6737ee498f77474a0008652cc

Review of the fix, range `2f25e091..421a741f`, against `review-whole-findings.md`.

## Blocking findings

- **I1: fixed.** The three paths stand whole, and `check_instructions.py` gives 0 errors and 0 warnings.
- **I2: fixed.** The list now puts two controls at the top, gives "0" to the switch of the streak and names the double size of the background with its layout. The *Good* line no longer puts rows at the top; its new wording has a fault of its own (new Minor N1).

## Minor findings of the file

- **Fixed: 1, 2, 3, 4, 5, 6, 8, 9, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22.**
  - 8, 12, 13: each new refusal has a case, and taking the refusal out makes that case fail.
  - 9: the new palette rule has a case that fails without it.
  - 17: a folder `loop2-folder.png` in `assets/sprites/` stops both builds by its name, before the game's build removes its old output.
  - 21: a server that compares only the start of the path lets the sibling out, and the new case catches it.
  - 22: the case is skipped, not passed, where the computer has no other address, and the check of the bound address always runs. The reason for the change is the finding, so this is no hidden weakening.
- **10: fixed as to the missing cases**; what the cases hold is new Minor N2.
- **7: remains, contested.** I keep it as a structure remark. The author's reasons are true: the guard and the listener differ, and merging them would change the game's `scene-host.ts`. It blocks nothing.
- **16: withdrawn.** The author is right: `isPlainObject` stands in a TypeScript module, and the script must run and be imported before anything is compiled.

## New findings in the fix diff

Critical: none. Important: none.

Minor:

- **N1. `guidelines/styleguide-browser-view.md`, "The drawings page", *Good* line.** "a pod nimi wiersze, za którymi idzie wybór" turns the relation round: the choice follows the rows. It also leaves out that the backgrounds do not follow the map. The list right below says both correctly, so nobody would build the page wrongly from it. Fix: "a pod nimi wiersze, które poza tłami idą za wyborem mapy".
- **N2. `tests/png-check.test.mjs`, the table of refusals.** Each case asserts only the name of the file, so another rule can refuse the bytes in place of the one the case is named for. With one refusal at a time taken out, 13 of the 33 calls can go with the file still green, among them the signature, the size of the picture, the bit depth, "a header of the wrong length" and "pixel data split by a palette". The reasons are fixed texts, so each case can name its own. Probe: `reports/review-fix-whole-mutants.mjs`.
- **N3. Both copies of the skill `loop2-scene-art`, the point on `<label>`.** The reader now refuses the label `obecny`, and the README says so, while the skill still gives the rule of labels without it. The refusal itself names the reason, so nobody is stuck.
- **N4. `guidelines/testing.md`, recipe "integration test".** `tests/png-check.test.mjs` stands there with the words "na bajtach w pamięci, bez procesu potomnego". By the guideline's own rule the resources set the level, so it is a unit test.
- **N5. `scripts/static-files.mjs`, `checkSpriteFiles`.** The refusal of a folder named `*.png` has no permanent test; I saw it by hand only.
- **N6. `scripts/drawing-variants.mjs:19` and `src/browser/drawings/drawings-list.ts:141`.** The label `obecny` is written twice with nothing that ties them, so a new word on the page would leave the reader refusing the old one.

## The changed scripts by the kinds' guidelines

- `guidelines/coding-node-script.md`: `drawing-variants.mjs`, `png-check.mjs` and `static-files.mjs` are modules. Importing them does nothing, they import only built-in modules and each other, and all three stand in the table and in `MODULES`. `test_node_script_rules` ends as expected. No departure.
- `guidelines/coding-python-script.md` reaches Python scripts in `scripts/` only; the change touches none. The changed test `test_sprite_file_content.py` passes Ruff's check and format. It now runs `npm run build` through the shared helper, and the unused `node()` and its import are gone.

## Declined to judge

None.

## Checks

In the reviewed worktree:
- `check_instructions.py`: 0 errors, 0 warnings. `foundation_check.py`: 0 errors. `cmp` of the two copies of the skill: the same.

In a worktree of `421a741f`:
- `npm run build`: 0.
- `node --test --test-concurrency=3` on `tests/view/drawings-*`, `tests/view/scene-*`, `tests/drawing-variants`, `tests/png-check` and `tests/drawings-server`: 430 of 430, none skipped.
- Python tests: `test_sprite_file_content` 0 (4), `test_application_build_drawings` 0 (9), `test_cross_part_imports` 0 (11), `test_node_script_rules` 0 (2, one expected failure that stands on the base too), `test_browser_view_token_values` 0 (4).
- ESLint and Prettier on the changed `.mjs`, `.ts` and `.tsx` files: 0 and 0. The compiler with `tsconfig.browser.json` and `tsconfig.drawings.json`: 0 and 0. Ruff check and format on the changed test: 0 and 0.
- Mutants: 3 of the reader and 1 of the server caught; 33 of `png-check.mjs`, 13 survive (N2).

Not run: the full `npm test`, left to CI. No new browser walk: on the page the fix removes a comment and moves a constant and a function unchanged, which the motion tests hold. No check took longer than 15 minutes.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-whole/head` in the reviewed worktree, removed with its link to `node_modules`; `.runs/review-whole/` is removed.

## Unread material

None of the dispatch. Of `guidelines/testing.md` I read for this review only the rules on skipping and changing a test and the changed rows.

## Searches not found or unclear

None.

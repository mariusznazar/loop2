PASS 042656b21ff30f592a16042d3c19b0670d18de58

# Review of slice 9, "one command builds the page" (`706b2019..042656b2`)

No blocking finding. 4 Minor findings, 0 out of scope. The checks of the slice pass.

## Critical

None.

## Important

None.

## Minor

1. **A sprite entry that cannot be read can stop the command without its name.** `scripts/static-files.mjs`, `checkSpriteFiles` (from an earlier slice, now reached by `npm run drawings`). For a directory named like a picture, `assets/sprites/probe.png/`, the message is only `EISDIR: illegal operation on a directory, read`. Task, To do item 8, asks that a file of a variant or of the game that cannot be read stops the command with its name. The command still stops. The case is contrived: a missing file or a permission refusal at open carries the path in Node's message, and a variant picture that is a folder is refused by name in `drawing-variants.mjs`. Evidence: `reports/review-9-probe.mjs` (`node <probe> <dir holding assets/sprites/probe.png/>` printed that line).

2. **No command-level case for a bad PNG under `assets/sprite-variants/`.** `tests/invariants/test_application_build_drawings.py`. The `npm run drawings` clause of `sprite-file-content` is held for variants at module level only (`tests/drawing-variants.test.mjs`, cited `invariant: sprite-file-content`). The wiring of that module into the command is shown by the trial-variant and bad-description cases, so a broken refusal would be seen; this is broader coverage.

3. **A comment in the changed file is now ambiguous.** `scripts/static-files.mjs:4`: "Copies the files both builds take as they stand". There are now three builds (game, kitchen-sink page, drawings page); the function serves the first two, and the third takes only the sprites and the licence through the other functions of the file.

4. **Two places that state what changed are left behind** (outside the *Change* list of the slice, inside the task; the executor names both).
   - `guidelines/testing.md`, table of *Trust boundaries*, row `assets/sprites/`: it says the pictures are copied "tylko do tego, co pisze `npm run build`" and calls the protection a temporary departure D-273. `npm run drawings` now copies them into `dist/drawings/`, and D-273 as this branch writes it asks for a permanent test of both builds. A reader of that row would read the boundary wrongly.
   - `README.md`, the list of commands (about lines 29-33 and 80): nothing about `npm run drawings`.
   If no later slice carries them, they are worth a line in the return step or a fix.

## Judged and found sound

- Import does nothing and esbuild is imported inside `bundle`; an unknown or repeated argument ends with code 2 and `usage:`.
- Output is below `dist/drawings/` alone, staging removed; a refusal at each tested point leaves no `dist/drawings/`, an older one included.
- Built `.html` and `.css` hold no root address, no `url(` and no `@font-face`; `drawings.js` holds no path of this computer (`grep` for the user name and the repository folder: 0).
- `npm run build` output is untouched: `tsconfig.browser.json` excludes `src/browser/drawings/**`, `copyStaticFiles` keeps its behaviour with the licence moved into `copyThreeLicence`.
- Crafted input at the boundary: variant labels are restricted to `[A-Za-z0-9-]`, identifiers and part names must be keys of the data, a symlink or junction entry is refused, each variant PNG goes through `checkPng`; every `.png` of `assets/sprites/` in any case is checked before the copy, and only lowercase `.png` is copied. The check and the copy build their URL from the name the same way, so a percent-encoded name cannot make them read different files.
- `knownParts` agrees with the parts `drawings-list.ts` asks for (`full`, `low`, `picture`, the motions, the tree keys).
- Tests: expected values are written out or come from the source files; removing the sprite check, the data-picture check or the font strip would each make a case fail (read from the test and code, not run as mutants).
- Part map and the node-script table agree with the files. No reserved choice is taken. No screenshot in the range.
- The executor's walk says a terminal command changes; that agrees with the change, and its unchecked browser case gives a reason.

## Declined to judge

- A command interrupted from outside (Ctrl+C) can leave a partial `dist/drawings/`: the slice speaks of a refusal; the next run removes it.
- `/sprites/` keys that the bundle will hold once the page imports the scene's code, and their mapping to relative addresses: slice 13.
- What the page shows, its styleguide states, the authors of the packs, 360 px: slice 13.
- The server and its trust boundary: slice 12.
- The invariant `application-build-drawings` without a citing test: slice 11.

## Checks

| Command or method | Result |
|---|---|
| `npm test -- tests/invariants/test_application_build_drawings.py` | exit 0, 5 tests OK, 66 s |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | 3 tests OK |
| `npm test -- tests/invariants/test_node_script_rules.py` | OK, 2 tests, 1 expected failure |
| `node scripts/drawings.mjs --no-such-switch` | exit 2, usage line |
| `node scripts/drawings.mjs --build-only --build-only` | exit 2, usage line |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 errors |
| `npx eslint scripts src/browser` | exit 0 |
| `npx prettier --check scripts/drawings.mjs scripts/static-files.mjs src/browser/drawings package.json guidelines/coding-node-script.md` | exit 0 |
| Probe of finding 1 | message without a name, as above |

Not run: the full `npm test` (CI runs it); the page in a browser (nothing serves it before slice 12). No check took longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/drawing-variants.mjs`, `scripts/png-check.mjs`, `src/browser/drawings/drawings-list.ts`, part of `drawing-unit.ts`, `scripts/build.mjs`, `tsconfig*.json`: what the new script joins, to check the boundary and the parts.
- `tests/drawing-variants.test.mjs`, `tests/invariants/test_sprite_file_content.py` (search for the citation): to judge finding 2.
- `README.md` lines naming commands: to verify the executor's note for finding 4.
- `foundations/invariants.md`, entries `application-build-drawings` and `drawings-server-access` (found by search): to see what later slices hold.
- `tests/invariants/loop2_invariant_support.py`, `files_under`: the test relies on it.

## Working copies

No worktree or clone. A probe script and its input stood in `.runs/review-9/` of the task's worktree; both removed with the directory. The script is kept as `reports/review-9-probe.mjs` (its input is one empty directory `assets/sprites/probe.png/` under the directory given as its argument). The tests' temporary copies are made and removed by the product's own helpers. `dist/drawings/` is the ignored output of the command.

## Unread material

`guidelines/testing.md`: the long lines of `## Recipes` (lines 418-455) and a few long rows of the *Trust boundaries* table (about lines 208-231) were shown cut at 700-1500 characters. `guidelines/coding-browser-module.md`: the rows of its *Files of this kind* table were filtered out. Otherwise none.

## Searches not found or unclear

none

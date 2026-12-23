# Report — executor of slice 9, "one command builds the page"

- **Status:** done
- **Commit:** `042656b21ff30f592a16042d3c19b0670d18de58` (author the address of the branch history, the address the branch's history uses). No file of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts`, `scene-landscape.ts` changed.

## Files (added/removed)

- `scripts/drawings.mjs` 180/0 (new)
- `scripts/static-files.mjs` 10/4 — `copyThreeLicence` callable by itself; sprites comment brought up to date
- `package.json` 1/0 — `npm run drawings`
- `src/browser/drawings/index.html` 15/0, `drawings.tsx` 14/0, `drawings.css` 1/0 (new)
- `tests/invariants/test_application_build_drawings.py` 155/0 (new)
- `guidelines/coding-node-script.md` 1/0 — row for `scripts/drawings.mjs`
- `foundations/part_map.md` 2/1 — build-tools builds the drawings page and holds the new test (following `.the-way/elements/part-map/`)

## Checks

- `npm test -- tests/invariants/test_application_build_drawings.py`, first run against an empty `scripts/drawings.mjs`: exit 1, 6 failures over 5 tests, all on assertions (the command ends 0 where it must stop; no `dist/drawings/index.html`).
- Same command after the code: exit 0, 5 tests OK.
- `node scripts/drawings.mjs --no-such-switch`: exit 2, `unknown argument --no-such-switch` and the `usage:` line.
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py`: exit 0, 3 OK.
- `npm test -- tests/invariants/test_node_script_rules.py`: exit 0, 1 OK and 1 expected failure. Because the rule case is an expected failure, I also ran its `breaks_of` directly on `scripts/drawings.mjs` and `scripts/static-files.mjs`: exit 0, no breaks for either.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, 0 errors.
- The same check without the switch: 2 errors — `foundations/invariants.md:531` `application-build-drawings` and `:611` `drawings-server-access` read `test` and no test cites them. Expected until the slices that write those tests (the plan's Slice 11 for the first). The pipeline printed exit 0 for it, which is the status of `tail`, not of the check.
- `npx eslint scripts src/browser`: exit 0. `npx prettier --check scripts/drawings.mjs scripts/static-files.mjs src/browser/drawings package.json guidelines/coding-node-script.md`: exit 0.
- Not run: the full `npm test` (handoff; CI runs it).

## Own-work check

Requirement most likely unmet: "every address in the output is relative to the page" together with "no font". Check: the success test reads every built `.html` and `.css` for `href`/`src`/`url(`/`@import` starting with `/` and for `@font-face`: passed. The bundle is not searched: once Slice 13 imports the scene's code, it holds the `/sprites/…` keys on purpose, which the page must map to relative addresses (spec decision 8). That mapping is Slice 13's.

## Walk

The change alters a command in a terminal.

| Case | By what | Verdict |
|---|---|---|
| The command builds the page and ends 0 | `npm run drawings -- --build-only` in the worktree, Windows 11 | passed: `dist/drawings/` with 47 files, `variants.json` `[]` |
| Unknown argument is refused | terminal | passed: exit 2, usage line |
| Missing data picture, bad variant description, bad PNG, font rule left: stops by name, no `dist/drawings/` | the command run in copies of the tree by the tests | passed |
| Side observation | the same runs | nothing noticed |

Not checked: the page in a browser (nothing serves it until Slice 12, and a module script does not load from a file address); what the page shows is left to Slice 13, the server and opening it to Slice 12. No browser was opened.

## Choices (way rejected, cost if wrong)

- The bundle is React's production build, minified; rejected: the kitchen-sink page's development build. Cost: less console detail when debugging the page.
- A picture of the data is matched against the directory listing by exact name ending `.png`; rejected: `existsSync`, which on Windows passes a name that differs in case and would 404 on the lab. Cost: none seen.
- A refusal leaves Node's default output (message and stack, exit 1); rejected: printing the message alone, which drops the cause. Cost: noisier output.
- What the data know of the parts (`knownParts`) is built in the script, with `full`/`low` of the campfire and `picture` of the dust written out, since the list's rows do not name them. Cost: a new part of the campfire has to be added here too.
- A test of a bad PNG in `assets/sprites/` is added beyond the plan's list (trust boundary; invariant `sprite-file-content` names `npm run drawings`). It and the other tests carry `decision:` lines only, no `invariant:` line.
- A bad PNG under `assets/sprite-variants/` has no command-level case here; it goes through `checkPng` in `drawing-variants.mjs`, whose tests are Slice 7's.
- `scripts/drawings.mjs` is not added to the build-tools *Trust boundary*: it serves nothing yet. To settle with the server of Slice 12.

## Reaches beyond the dispatch

- `scripts/drawing-variants.mjs`, `scripts/png-check.mjs` users, `src/browser/drawings/drawings-list.ts`, `drawing-unit.ts`: to join them.
- `scripts/measure-passwords.mjs`: the exemplar of the node-script kind.
- `.the-way/elements/part-map/skill/*`, `template.md`: to change the part map.
- `tests/invariants/test_node_script_rules.py`, `script_rules_support.py`, `test_sprite_file_content.py`: for the direct rule probe and the test shape.

## Working copies

No worktree or clone. A probe script and five run logs stood directly in `.runs/` of the worktree (`.runs/executor-9-probe.py`, `-red.txt`, `-green.txt`, `-ks.txt`, `-ns.txt`, `-walk.txt`), not in `.runs/executor-9/`; all removed. The tests' temporary copies are made and removed by the product's own helpers. `dist/drawings/` of the walk is the command's own output and stays (ignored).

## Other places that state what changed

Searched: `kitchen-sink` mentions, `static-files`, `copyStaticFiles`, `copySpriteFiles`, `one recipient`, `tylko do tego, co pisze npm run build`, `three-LICENSE`.

- Changed: the comment in `scripts/static-files.mjs`, `foundations/part_map.md` build-tools, the table of `guidelines/coding-node-script.md`.
- Named, outside my *Change*: `guidelines/testing.md:212`, the row of `assets/sprites/`, says the pictures are copied only into what `npm run build` writes; `npm run drawings` now copies them into `dist/drawings/` too (and the same file's trust-boundary rows say nothing of `scripts/drawings.mjs`).
- Named, outside my *Change*: `README.md` (about lines 25-33 and 80) lists the repository's commands and says nothing of `npm run drawings`.

## Unread material

`tests/invariants/loop2_invariant_support.py`: the passage of *Read* (TreeCopy and its commands) and its first lines. Otherwise none.

## Searches not found or unclear

none

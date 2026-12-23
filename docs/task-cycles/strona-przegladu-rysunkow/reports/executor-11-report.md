# Executor report — slice 11 (the game's build stops at anything of the page)

**Status:** done with concerns

Concerns, in short: the Python format check (Ruff) was not run, because this worktree has no `.runs/quality-venv`. The guard test for a variant nobody imports passed before the change, so it was never seen failing.

## Commit

- `aa46bc12` on `task/strona-przegladu-rysunkow` — `feat: :sparkles: stop the game's build at the drawings page and at a variant`. Author `the address of the branch history`, the same address as the branch's last five commits.

## Files changed

| File | Added | Removed |
|---|---|---|
| `scripts/build.mjs` | 47 | 3 |
| `tests/invariants/test_application_build_drawings.py` | 82 | 0 |

Total: 128 insertions, 4 deletions (from `git show --stat aa46bc12`).

## What the build now does

- `scripts/build.mjs`, with `checkOnly` (`--check`) untouched:
  - Before anything is removed or written, the sprite check runs as before (D-273).
  - `removeBuildOutput()` removes `dist/public/` and `dist/browser/`. The pre-build removal uses it, and so does every stop.
  - After the three `tsc` runs (`tsconfig.sim.json`, `tsconfig.browser.json`, `tsconfig.server.json`), `compiledDrawings()` lists whatever lies under `dist/browser/drawings/`. Anything found stops the build, naming each file, before the bundle is written.
  - The bundle call now sets `metafile: true`. The keys of `metafile.inputs` starting with `assets/sprite-variants/` stop the build, naming each input, and the removal of `dist/public/` and `dist/browser/` runs. This check comes after the bundle is written, so the bundle is removed on the stop.
  - A build with neither directory present (no `dist/browser/drawings/`, no `assets/sprite-variants/` input) behaves as before. `assets/sprite-variants/` is never read by name, so it can be absent.
- The server's output in `dist/server/` is not removed on a stop. The spec names only `dist/browser/` and `dist/public/`, so I followed it.

## Tests

`tests/invariants/test_application_build_drawings.py`:

- Module docstring extended with the invariant `application-build-drawings` and what it covers.
- New helper `write_text`, new constants `GAME_PAGE`, `PROBE_MODULE`, `PROBE_TYPE`, `PROBE_PICTURE` and the three `PROBE_IMPORTS_*` texts, and `assert_build_refused_naming(copy, name)`.
- New cases, each with `# invariant: application-build-drawings` and `# decision: D-600 "A copy of it reaches the human's own lab on the web only when the human asks for it or consents, and nothing `npm run build` writes holds the page or a variant of a drawing."`:
  - `test_game_code_importing_a_page_module_stops_the_build_by_its_name` — probe imports a value from `./drawings/drawings-list.js`.
  - `test_game_code_importing_only_a_type_of_the_page_stops_the_build_by_its_name` — probe `import type` from the same module.
  - `test_game_code_importing_a_variant_picture_stops_the_build_by_its_name` — probe imports `../../assets/sprite-variants/things/dust/proba-1/picture.png`; the test also appends `import "./invariant_check_drawings_picture.js";` to the copy's `src/browser/main.ts`, because a probe the entry never imports is compiled but never bundled.
  - `test_a_variant_nobody_imports_stays_out_of_the_build` — variant present, no import; the build exits 0, writes the game page, and no path under `dist/` contains `sprite-variants`.

Notes on the test changes:

- The refused-build helper checks that `dist/browser/` and `dist/public/` are gone, and that no path under `dist/` contains `drawings` or `sprite-variants`. It does not check the whole of `dist/`, because `dist/server/` stays (see above). My first version checked the whole of `dist/` and failed on `dist/server/`. That was a test error, now corrected.
- The first version of the variant probe passed the build, because the probe was compiled but never imported by the entry. Wiring it into `main.ts` in the copy fixed it.

## Runs (command, exit code, result)

Before the change:

- `npm test -- tests/invariants/test_application_build_drawings.py`: exit 1. `Ran 9 tests`, `FAILED (failures=3)`. The three probe tests failed with `0 == 0`: the build exited 0 with each probe in the tree. Expected failures, as the method requires. Log: `.runs/executor-11-first-run.txt`.

After the change:

- Run 2: exit 1, `failures=3` — all three probe tests, caused by my helper's whole-`dist/` check on `dist/server/` (see above). Log: `.runs/executor-11-second-run.txt`.
- Run 3: exit 1, `failures=1` — the variant-picture probe exited 0 because the entry did not import it (see above). Log: `.runs/executor-11-third-run.txt`.
- Run 4: `npm test -- tests/invariants/test_application_build_drawings.py`: exit 0, `Ran 9 tests`, `OK`. Log: `.runs/executor-11-fourth-run.txt`.
- `npm test -- tests/invariants/test_application_build_output.py`: exit 0, `Ran 9 tests`, `OK`. Log: `.runs/executor-11-output-run.txt`. Run after the `build.mjs` change.
- `node scripts/build.mjs --check`: exit 0. Log: `.runs/executor-11-check-run.txt`.
- `npx eslint scripts/build.mjs`: exit 0.
- `npx prettier --check scripts/build.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: first run exit 1 with 4 errors — the four `decision:` quotations did not begin a sentence of D-600. I replaced them with the whole sentence that holds the rule. Second run: exit 0, `0 errors`. Logs: `.runs/executor-11-foundation.txt`.

Not run:

- Ruff format check on `tests/invariants/test_application_build_drawings.py`: no `.runs/quality-venv` in this worktree, so the tool was not available. The repo's quality test will check it on CI.
- The full `npm test` — the handoff says CI runs it on the pull request.
- The foundation check without `--skip-test-citations` — the handoff names the skip flag.
- A break run for `application-build-drawings`: the variant-not-imported guard passed before the change, and I did not break the build to see it fail. The three probe cases were seen failing before the change, which covers the invariant's stop behaviour.

## Own-work check (section 3)

- Requirement most likely unmet: "the build works where `assets/sprite-variants/` is absent, as in the image of the server." Check: the unchanged-tree build in `test_a_variant_nobody_imports_stays_out_of_the_build` and the `npm test -- tests/invariants/test_application_build_output.py` run both build with no variant in the repository for the other cases. Showed exit 0. Also `node scripts/build.mjs --check` exit 0.
- Requirement: "`--check` writes nothing and has neither case." Check: the two new checks sit inside `if (!checkOnly)`; `--check` exit 0 with the sprite and removal steps skipped as before.

## Choices

- Where the drawings check runs: after the compiler, before the bundle. Rejected: scanning the sources for imports, because a module that is compiled but not bundled would be missed (the spec says this).
- Variant check through `metafile.inputs`. Rejected: searching the source tree for imports of the variant path, because the bundle's own inputs are what gets served (the spec's own reasoning).
- `dist/server/` not removed on a stop, as the spec says. Cost if wrong: an emitted server module of a stopped build stays until the next build removes it; no page or variant is in it.

## Reaches beyond the dispatch (section 1)

- `scripts/drawings.mjs` — read whole, to see how the page's compile and bundle work and whether it writes into `dist/browser/`. Why: to confirm the drawings page is built into `dist/drawings/` and not `dist/browser/`.
- `scripts/static-files.mjs` — read whole, for `copySpriteFiles` and `checkSpriteFiles`.
- `tests/invariants/test_application_build_kitchen_sink.py` — read whole, as the handoff's model.
- `tests/invariants/loop2_invariant_support.py` lines 240–332 — `popen`, `run`, `TreeCopy`.
- `tsconfig.browser.json` — read whole (its `exclude` for `src/browser/drawings/**`).
- `foundations/decisions.md` lines 6061–6096 (D-600, D-601), 5476–5490 (D-45), 403–438 (D-266), and `foundations/invariants.md` lines 520–536 (`application-build-drawings`, row 7).
- Guideline `guidelines/testing.md` read whole, and the testing sections it names.

## Working copies

- None made by me. The test harness makes temporary copies of the tree (`TreeCopy`) and removes them when each test ends.

## Unread material

- `Dockerfile` — named in the handoff's *Read*, not read. Nothing in slice 11's change depends on it.
- The spec and task passages were read from the handoff's own copies of their lines, not from the files.

## Other places that state what changed

- Searched for the words of the build's removal rule (`dist/browser`, `dist/public`) across the repository's tracked files: the rule is stated in D-266 and in the header comments of `scripts/build.mjs`. Both still hold; D-266 names the same two directories, and I changed no statement of the rule. Nothing else needed changing.
- Searched for `sprite-variants` in tracked files: the spec, the task, D-601 and the foundation's invariants row 7 refer to it. None states how the build reads it, so nothing to change.

## Searches not found or unclear

- None.

## Defects left uncorrected

- None observed in the files I touched.

## Scope of the changes outside the slice

- No change to `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts`. No commit of cycle `krajobrazy-map` touched.

# Report: executor of slice 4 — three.js enters with its licence for the players

**Status:** done

## Change and commit

Commit `2d7ae07c` — `build: :heavy_plus_sign: add three.js 0.187.0 and serve the text of its licence` (base 4c46f71a).

| File | Added | Removed |
|---|---|---|
| `package-lock.json` | 66 | 1 |
| `package.json` | 3 | 1 |
| `scripts/static-files.mjs` | 8 | 1 |
| `tests/invariants/test_application_build_output.py` | 19 | 2 |

- `three` 0.187.0 (exact) among `dependencies`; `@types/three` 0.187.0 (exact) among `devDependencies`. 0.187.0 is the only version of `@types/three` in the 0.187 line that the registry gives (`npm view @types/three@~0.187.0 version`). Installed with the repository's own npm 12.2.1 (`node node_modules/npm/bin/npm-cli.js install --save-exact`).
- New lockfile entries: `three`, `@types/three` and the dependencies of `@types/three`: `@dimforge/rapier3d-compat` 0.12.0, `@tweenjs/tween.js` 23.1.3, `@types/stats.js` 0.17.4, `@types/webxr` 0.5.24, `fflate` 0.8.4, `meshoptimizer` 1.1.1, all `dev: true`. No other entry added, changed or removed.
- Nothing of the game imports the library.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/invariants/test_application_build_output.py` (test written, no code) | 1 | 8 tests, 1 failure: `the build emitted no dist/public/three-LICENSE.txt` |
| the same, with the code | 0 | 8 tests OK, 122 s |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 | 9 tests OK |
| `npm test -- tests/quality/test_audit_dependencies.py` | 0 | 2 tests OK |
| `python -B scripts/audit_dependencies.py` (takes no arguments) | 0 | No output: the lockfile differs from the one at 32172129 and brings in no advisory |
| `npm run typecheck` | 0 | |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 2 tests, 1 expected failure |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `prettier --check` and `eslint` on `scripts/static-files.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 8 errors "the quotation stands in no binding sentence of `D-315`/`D-271`" in `tests/view/scene.test.mjs` and `tests/view/scene-frost-contrast.test.mjs`. The same output, exit 1, on the slice base (worktree of 4c46f71a, checked with `diff`): not this slice's |
| probe `reports/executor-4-probe-missing-licence.mjs` | 0 | `copyStaticFiles` on a root with no `node_modules/three/LICENSE` rejects with `ENOENT` on that path, so the build fails |

Not run: the full gate and `progression` (ruled out by the handoff).

`npm install` printed "31 vulnerabilities (24 moderate, 6 high, 1 critical)"; by the audit script none of them is new against 32172129. It also printed that the install scripts of `argon2` and `esbuild` were blocked (`allowScripts`); the builds and tests above ran after it.

## Own-work check

Requirement most likely to be missed (To do, item 18): the game's server hands the licence out as a separate plain text file, and no screen names it. The new test only reads the build output, so I asked the running game.

## Walk

The change alters one thing a player can see: the server now gives one more file.

Where: `npm run local` on this computer (Windows 11), `https://127.0.0.1:52873`, read with `curl -k`; no browser, since no screen changed.

| Case | By what | Verdict |
|---|---|---|
| `GET /three-LICENSE.txt` gives the licence of the installed package as plain text | curl, `cmp` | passed: 200, `text/plain; charset=utf-8`, 1081 bytes, identical to `node_modules/three/LICENSE` |
| The fonts' licence is still served | curl | passed: `/fonts/OFL.txt` 200, `text/plain; charset=utf-8` |
| The game's script does not name the file | `curl /main.js`, grep | passed: 0 hits |
| Side observation | the start's log | nothing noticed |

What I did not check: the screens in a browser (nothing of them changed), the container image (the build stage runs `npm ci`, so the package is there; this is read from `Dockerfile`, not run), phone layout.

## Working copies

`.runs/executor-4/` (edit scripts, logs, the probe's root and a worktree `base/` of 4c46f71a) — removed, the worktree with `git worktree remove --force` and `git worktree prune`. The probe script is kept beside this report. The local start was ended with `npm run local:stop`; its own directory `.runs/local-start/57564-52873-b85b6d8017870d1d/` is left, a file of the product's tool that the next start deletes. The built `dist/` of the worktree (ignored) also stays.

## Choices

- The licence goes to the root of the output (`three-LICENSE.txt`), not to `fonts/`: it is no font's licence. Rejected: `fonts/`. Cost if wrong: one path in the script and the test.
- The copy stands in `copyStaticFiles`, which the kitchen-sink build also calls, so `dist/kitchen-sink/` holds the file too. Rejected: a separate function called from `scripts/build.mjs`, which is outside the slice's *Change*. Cost if wrong: one extra text file on the developer's preview page.
- The new test case carries no `invariant:` or `decision:` line: no invariant or decision states that the licence is served (the fact `three-js-licence` states the licence's condition). I added the case to the module's docstring.
- No test for the failing build without the licence: the test copy links the real `node_modules`, so removing the file there would change the real tree. The probe above shows it once.

## Other places that state what changed

Searched, over tracked files without `.the-way` and the lockfile: "with their licence", "copy there", "runtime dependencies", `static-files`, "fonts … licence" (`OFL`, `licence|license`).

- `README.md:31` (outside my *Change*, not changed): the list of what `npm run build` copies into `dist/public` does not name the licence of three.js (`dist/public/three-LICENSE.txt`). It should be added.
- No repeated code was taken over.

## Reaches beyond the dispatch

- `scripts/build.mjs`, `src/server/app.ts` (the `express.static` line), `Dockerfile`, `tests/invariants/loop2_invariant_support.py` (`TreeCopy`): how the output is built, served and copied for tests.
- `.claude/skills/loop2-play/SKILL.md` (first 80 lines) and `.the-way/task-cycle/change/walkthrough.md`: the walk.
- `README.md:25-35`: the description of the build.

## Unread material

none

## Searches not found or unclear

none

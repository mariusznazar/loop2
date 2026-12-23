PASS 2d7ae07cb19006ca889bebd4b0c3a859f6ad771d

Range reviewed: 4c46f71a..2d7ae07c (slice 4, one commit).

## Findings

### Critical

None.

### Important

None.

### Minor

1. **`README.md:31` — the description of the build no longer lists everything the build copies.** The sentence enumerates what `npm run build` copies into `dist/public`: the HTML, the style sheets, the icons, the Geist fonts "with their licence" and the PNG files. The change adds `dist/public/three-LICENSE.txt` (`scripts/static-files.mjs:31-36`) and leaves the sentence as it was. Why it matters: the list reads as complete and names the fonts' licence, so a reader looking for how the licence of three.js reaches the players finds nothing. Evidence: the line itself; `git grep` for `OFL.txt`, `three-LICENSE`, `static-files` and the wording "fonts ... licence" finds no other description that went out of date. `README.md` lies outside the slice's *Change*, and the executor reported the same place; a later slice or the return step should add it.

2. **`tests/invariants/test_application_build_output.py:41-42` — the docstring line was not wrapped again after the insertion.** "(the HTML page), but for the licence above; that the bundle is minified or which language level it targets, which are choices" is longer than every line around it. Polish only: no blocking rule reports it.

## The trust boundary: `package-lock.json`

- Entry by entry, the lockfiles of the two commits differ in the root entry and in eight added entries: `three`, `@types/three`, and the six dependencies `@types/three` 0.187.0 declares in the registry. None was removed and no earlier entry changed.
- For all eight, `integrity` and the tarball address in the lockfile equal what registry.npmjs.org gives for that version. Every address is on registry.npmjs.org; none is a git, http or file source.
- No entry has `hasInstallScript`. No installed package has an install script or a `bin`; `@tweenjs/tween.js` has only `prepare`, which npm does not run for a package from the registry.
- `npm audit signatures`: 538 packages have verified registry signatures, none is missing or invalid.
- The seven packages other than `three` are `dev: true`, so `npm prune --omit=dev` in `Dockerfile` leaves them out of the image. `three` is the one runtime addition; it declares no dependency and no peer dependency on `react` (D-270, D-550).
- 0.187.0 is the only version of `@types/three` in the 0.187 line. Both versions are exact in `package.json`.

## Against the task and the plan

- To do 1 and the plan's goal: versions, places and "nothing imports the library yet" are met; no import from `three` stands in `src`, `scripts`, `tests` or `balance`.
- To do 18: the file goes to the root of the served directory, which `express.static` (`src/server/app.ts:90`) hands out. The build awaits `copyFile` without catching, so a package without the file stops it. No source of the screens names the file.
- The new test fails when the copy is missing or its bytes differ, and takes the expected text from the package, not from the product's code. The executor saw it red before the code.
- D-550 settles the library, so the change takes no reserved choice.
- The changed invariant test is `tests/invariants/test_application_build_output.py`: one case and its docstring added, no existing assertion changed.
- The executor's walk agrees with the change: one more served file, no screen changed. What it left unchecked has reasons.

## Declined to judge

- `dist/kitchen-sink/` gets the licence file too, because both builds call `copyStaticFiles`: outside the task, one extra text file on the developer's page.
- The advisories that `npm install` lists for packages present before this slice: outside the task, none is new against the fork point.
- `foundation_check.py` exits 1 with 8 errors on quotations of D-271 and D-315 in `tests/view/scene.test.mjs` and `tests/view/scene-frost-contrast.test.mjs`: outside this slice, which changes neither those files nor `foundations/`. The full gate needs them cleared before the request.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/invariants/test_application_build_output.py` | 0 | 8 tests OK, 60 s |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 | 9 tests OK |
| `npm test -- tests/quality/test_audit_dependencies.py` | 0 | 2 tests OK |
| `python -B scripts/audit_dependencies.py` | 0 | no new advisory |
| `npm run typecheck` | 0 | |
| `node node_modules/npm/bin/npm-cli.js audit signatures` | not captured (piped) | 538 packages with verified signatures |
| `npm view <package>@<version> dist.integrity dist.tarball dependencies peerDependencies ...` for the eight packages, compared with the lockfile | not captured (piped) | all equal |
| comparison of the `packages` of both lockfiles with Node | 0 | root changed, eight added |
| `python -B .the-way/elements/common/foundation_check.py` | not captured (piped) | 8 errors, see Declined to judge |

Not run by me:

- The served answer (`200`, `text/plain`) over HTTP: taken from the executor's walk and from reading `src/server/app.ts:90`.
- The build with the licence file missing: judged by reading the code and the executor's probe script `reports/executor-4-probe-missing-licence.mjs`, not run again.
- The red run of the new test: the executor's claim, not repeated; the assertions were judged by reading.
- The container image: not built; `Dockerfile` read only.
- The full gate and `progression`: ruled out by the handoff.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `Dockerfile`, `scripts/build.mjs`: whether the licence and the packages reach the image and the build.
- `src/server/app.ts:90-102`: how the served directory is handed out.
- `README.md:25-38`: the description of the build.
- `scripts/kitchen-sink.mjs`, by search only: the second caller of `copyStaticFiles`.
- `reports/executor-4-probe-missing-licence.mjs`: the probe the executor's report rests on.

## Working copies

None made; `.runs/review-4/` was not created. The checks wrote only what the product's own tools write.

## Unread material

none

## Searches not found or unclear

none

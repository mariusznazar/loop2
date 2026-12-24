# Executor report — slice 8, task krajobrazy-map

**Status:** done

## Commit and files
- `64ec508a` feat: :sparkles: show the still picture of the kind of the run's map (base `2cecebc3`, not pushed)
- Added/removed lines: see `git show --numstat 64ec508a`. Files: `src/browser/main.ts`, `src/browser/sim/data/scene-landscape.ts` (outside *Change*), `src/browser/view/app.ts`, `game-view.ts`, `run-entry.ts`, `run-screen.tsx` (doc comment only), `tests/view/end-window-game.test.mjs`, `tests/view/scene-view.test.mjs` (quotations of D-551, D-552).

## What was made
- `main.ts` imports the forest's still into `Readonly<Record<SceneStillFile, string>>` and hands it to `startApp` by file name.
- `run-entry.ts` exports `PageScene` (host + `stillPictures` by file name) and builds the `RunScreenScene` the screen takes, whose `stillPicture` is a getter: `mapLandscape(MAPS[run.mapId]).kind.still` at each drawing. Components below are unchanged.

## Choices
- **Adaptation (small mismatch):** `scene-landscape.ts` changed, though not in *Change*: its annotation `Record<LandscapeKind, SceneKind>` widened `still` to `string`, so the type of the names could not come from the data. The rows are now in `DRAWN_KINDS` (`as const satisfies`), `SCENE_KINDS` keeps its type and value, and `SceneStillFile` is exported.
- `SceneStillFile` turns into an unmatchable name when a kind widens its name. **For slices 9 on:** a kind in its own `landscape-<kind>.ts` must be declared `as const satisfies SceneKind`, not `: SceneKind`; otherwise `main.ts` stops compiling.
- A getter on the scene object, rejected: a new argument of `RunScreen.update` (changes the components and their tests). Cost if wrong: the address is read from the store at drawing, so a redraw of the hidden screen with no run yields "" (empty `src`, not visible).
- `stillPictures` is optional in `PageScene`, so tests outside *Change* that still pass `stillPicture: ""` to `createGameView`/`startApp` keep working. Cost if wrong: a caller that omits it gets an empty place with no type error (`main.ts` is typed by the full record).

## Checks
- `npm test -- tests/view/end-window-game.test.mjs` before the code: fail 1 of 28 (still picture expected, got null) — the expected reason; after: 28 pass, 0 fail.
- `npm test -- tests/view/<f>.test.mjs`, 0 fail each: scene-view 10, run-screen 27, scene-host-page 10, now-frame 5, scene-landscape 25, uncaught-failure 19.
- `npm test -- tests/invariants/test_application_build_output.py`: 9 tests OK (118 s).
- `npm run build`: exit 0. Probe, forest's import left out of the record: `main.ts(8,7) error TS2741 Property '"forest-scene.png"' is missing`; undone. Probe, name widened with `as string`: the first form of the guard (`never`) let the build pass, since `Record<never, string>` accepts any object; after the fix: `main.ts(9,3) error TS2353`; undone.
- prettier and eslint on the changed files: clean (eslint over `src/browser/view` as a whole too).
- `foundation_check.py --skip-test-citations`: 15 errors (quotations of D-553, D-316 in scene tests), no line about the files of this slice.
- Not run: full `npm test` (rules of the session).

## Own-work check
Requirement: a map of a kind not drawn yet shows the forest's still. Probe: `end-window-game.test.mjs` with the run's `mapId` set to `forestEdge` for the no-WebGL case: 28 pass, the forest address stands; edit undone by `git checkout`. The pick of a second drawn kind cannot be checked before the data hold one (slice 10).

## Walk
The change alters no behaviour a user sees: only the forest's picture is in the data, and every map shows it as before. No walk. Left to slice 10: item 15 of *To do* (the still of another kind).

## Reaches beyond the dispatch
- `guidelines/coding-content-data.md` (changing a data file), `src/browser/sim/data/scene-landscape.ts` whole (changed), `scripts`/tests searched for readers of it and callers of `createGameView`/`startApp`.
- Ran `uncaught-failure` and `scene-landscape` tests and the build-output test beyond *Checks*.

## Working copies
`.runs/executor-8/` (two edit scripts, two backup copies, the check's output): removed.

## Other places that state what changed
Searched tracked files for "still picture", "still picture of the forest", `stillPicture`, "obraz(ek) lasu". Changed: doc comments in `app.ts`, `run-entry.ts`, `run-screen.tsx`, `main.ts`. Named only, outside *Change*:
- `src/browser/view/scene-view.tsx:5` and `:38` — "still picture of the forest" (now that of the map's kind).
- `src/browser/run-screen.css:1208` — "the still picture of the forest".
- `guidelines/styleguide-browser-view.md:1736` — „Nieruchomy obrazek lasu stoi w miejscu sceny”.
- `guidelines/coding-browser-module.md:443-450` — „z adresem nieruchomego obrazka ... jako `scene`”; now the addresses by file name (`PageScene`), and the entry picks one.
- `tests/view/page-setup.mjs:424`, `uncaught-failure.test.mjs:275`, `scene-host-page.test.mjs:385` pass `""` to `startApp` where a record stands now (work as before); `scene-host-page.test.mjs:168` passes `stillPicture` to `createGameView` (ignored).
- `.claude/skills/loop2-play/SKILL.md:259,488` (and `.agents/` twins) — "still picture of the forest"; true while only the forest is drawn.
No repeated code taken over.

**Unread material:** the dispatch's passages were read. Files I changed but did not read whole, only by ranges and search: `src/browser/view/app.ts`, `game-view.ts`, `run-screen.tsx`, `run-entry.ts` (lines 1-40 in part), `tests/view/end-window-game.test.mjs`, `scene-view.test.mjs`.

**Searches not found or unclear:** none

## Problems observed
`foundation_check.py` shows the 15 quotation errors named above; not compared with the base, none in files of this slice.

## Follow-up: the red size check and the wider run
**Commit:** `1c249adb` refactor: :recycle: build the scene of the run outside the entry of the screen (on top of slice 9, `58eb0739`; not pushed). New head: `1c249adb`.

`createRunEntry` stood at 204 lines (limit 200) since `64ec508a`; my first report missed it, as no focused check ran the size rule. The building of the screen's scene moved into `sceneOfRun` in the same file, behaviour unchanged. Rejected: a file of its own, since the function changes with `PageScene` and the entry. After it: size rule 0 over threshold, `end-window-game.test.mjs` 28 pass. Note that `eslint-size-rules.mjs` exits 0 even when it lists a violation; `test_function_and_file_size.py` is what fails.

**Run at `1c249adb`, one at a time, in the background:**

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=3 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` | 0 | 5604 tests, 5604 pass, 0 fail, 0 skipped (456 s) |
| `npm run typecheck` | 0 | |
| `npx eslint src tests scripts` | 0 | |
| `npx prettier --check src tests scripts` | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |

No failure, so nothing to compare with `62c32fa5`. Not run: the Python tests other than the size test, `tests/*.test.mjs` at the root, `tests/balance/`, and the full `npm test`.
Working copy `.runs/executor-8/` (edit script, runner script, logs): removed.

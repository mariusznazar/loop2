# Report: executor of slice 5 — the still picture comes inside the game's code

**Status:** done

## Commit and files

Commit `1c71a50a` on `task/scena-na-three-js`, base `2d7ae07c`: `build: :package: bring the still picture of the forest inside the game's code`.

| File | Added | Removed |
|---|---|---|
| `scripts/build.mjs` | 3 | 0 |
| `src/browser/main.ts` | 4 | 1 |
| `src/browser/png.d.ts` (new) | 6 | 0 |
| `src/browser/view/app.ts` | 6 | 2 |
| `tests/invariants/test_application_build_output.py` | 21 | 1 |

The import could be typed and bundled as the plan says. No picture is copied into a source file.

**Growth of `dist/public/main.js`:** 14,913 bytes (731,299 on the base to 746,212), measured with `npm run build` on each side. The spec (lines 285-303) reckons "about 10 kB of the file, 13 kB as text"; `forest-scene.png` is 11,133 bytes today, so the text is about 14.9 kB.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/invariants/test_application_build_output.py`, new case written, code unchanged | 1 | 1 of 9 fails, the new case: `dist/public/main.js holds no data address with the bytes of assets/sprites/forest-scene.png` |
| the same, with the code | 0 | 9 tests OK |
| `npm run typecheck` | 0 | |
| `npm test -- tests/view/page-session-and-forms.test.mjs` | 0 | 18 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK |
| `npm test -- tests/sim/rules.test.mjs` (it scans `main.ts`, whose import path holds "forest") | 0 | 6 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | OK |
| Prettier `--check` and ESLint on the four source files; Ruff check and format check on the test | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 8 errors, all "the quotation stands in no binding sentence" of D-271 or D-315 in `tests/view/scene.test.mjs` and `tests/view/scene-frost-contrast.test.mjs` |
| the same on the base `2d7ae07c`, in a worktree | 1 | the same 8 errors, so not this slice's; the new `decision:` line of D-552 raises none |

Not run: the full gate and `progression` (forbidden by the handoff); `tests/quality/test_quality_invariants.py` as a whole (its linters were run directly on the changed files); the Docker image build (`Dockerfile` copies `assets/sprites/` before `npm run typecheck` and `npm run build`, read only). No check took more than a minute or so.

## Own-work check

Requirement most likely unmet: "a declaration file beside it gives such an import the type of a text" — the build would pass just the same if the import were typed `any`. Check: a temporary `src/browser/probe_type.ts` assigning the import to a `number`, then `npm run typecheck`. It exited 1 with `probe_type.ts(2,14): error TS2322: Type 'string' is not assignable to type 'number'.` The probe was removed.

## Walk through the running product

The slice alters no behaviour a user sees: the page receives the address of the picture and keeps it, and nothing draws it yet (only `main.js` is 14,913 bytes larger). No walk. Left to Slice 19: giving the address to the scene's host and showing the still picture in the place of the scene. That the picture is decoded in the step that puts it on the page, and seen in the first paint (spec), belongs there too.

## Choices

- `main.ts` calls `startApp(document.body, undefined, undefined, stillPicture)`, so the defaults of the client and the address stay written once in `app.ts`. Rejected: building the client and the address in `main.ts`, which repeats them. Cost if wrong: one line.
- The declaration is the wildcard `declare module "*.png"` in `png.d.ts`. Rejected: a declaration for the one file, which each further picture of task 3 would repeat. Cost if wrong: one file.
- The loader is set for every `.png` the bundle imports (`loader` in `scripts/build.mjs`); only `main.ts` imports one. The plan says the same.
- The new test case carries `decision: D-552 "It comes with the code of the game itself, so the place of the scene is never empty"` and no `invariant:` line, as the licence case beside it carries none: what it guards is the decision's sentence.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-552 whole (found by searching "still picture"): the sentence the new test holds.
- `tests/quality/eslint-size-rules.mjs`: the thresholds, before adding to `app.ts`.
- `foundations/part_map.md` (the lines of the part), `Dockerfile`, `stryker.config.json`: whether a build or a tool reads the new import or file. Stryker compiles with `tsc` alone and copies `assets/`, so nothing changes there (not run).

## Other places that state what changed

Searched: `dataurl|data address|data URL|data:image`; `bundles the browser` and `startApp(` in Markdown and elsewhere; `forest-scene|esbuild|assets/sprites`; `browser/main|main.ts|main.js|.d.ts`. `README.md:31` describes the build (bundle, then copy of the PNG files) and stays true. The doc comment of `Page` in `src/browser/view/app.ts` was updated. The calls of `startApp` in `tests/view/` stay as they are. No other place found that states the old thing; nothing named outside the *Change*. No code was taken over.

## Working copies

- A worktree of `2d7ae07c` at `.runs/executor-5/base` (with `.the-way` populated) for the foundation check on the base: removed.
- A script that edited the test file and the logs of the runs, under `.runs/executor-5/`: removed with that directory.
- The type probe `src/browser/probe_type.ts` stood in the source tree for one `npm run typecheck`: removed, never committed.

## Unread material

none

## Searches not found or unclear

none

## Problems observed

The 8 errors of the foundation check named above exist on the slice's base; cause not verified.

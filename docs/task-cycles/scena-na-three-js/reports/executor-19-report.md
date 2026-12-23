# Report: executor of slice 19 — one host for the page, handed down to the run screen

**Status:** done with concerns

## Commit and files

`2a1f2da8` feat: :sparkles: hand the page's one scene host down to the run screen (slice base `22846494`).

| File | + | - |
|---|---|---|
| `src/browser/view/app.ts` | 33 | 4 |
| `src/browser/view/game-view.ts` | 10 | 0 |
| `src/browser/view/run-entry.ts` | 23 | 5 |
| `src/browser/view/run-screen.tsx` | 66 | 3 |
| `guidelines/coding-browser-module.md` | 9 | 0 |
| `tests/invariants/test_browser_view_token_values.py` | 19 | 11 |
| `tests/view/scene-host-page.test.mjs` (new) | 329 | 0 |
| `tests/view/page-setup.mjs` (outside *Change*) | 6 | 1 |
| `tests/view/uncaught-failure.test.mjs` (outside *Change*) | 5 | 1 |

## Concerns

1. **Page tests elsewhere broke, and I repaired them outside *Change*.** With the real host, a page that enters the run screen in jsdom writes "Not implemented: HTMLCanvasElement's getContext()". Six files failed: `page-screens-by-address` (9 cases), `page-saved-game` (12), `page-around-card` (4), `page-carried-save` (1), `page-programs` (3), `uncaught-failure` (4). The first two are in my *Checks*. Per the Goal's "the page gets a host of the test's own", the two `startPage` helpers (`page-setup.mjs`, `uncaught-failure.test.mjs`) now pass `noScene().host` to `startApp`. No assertion changed. All six pass now.
2. **In a real browser the console now shows a line.** `openStage` still returns null, so entering the run screen should write `scene-not-drawn kind=none code=webgl-unavailable ...` until the stage slice lands. The screen itself is unchanged. This is read from the code, not observed in a browser.
3. **The order "state takes the result, then the host reads it" is not yet guarded through the game view.** Nothing calls `host.read` before Slice 20. The case in the new file applies that order itself (real host, not drawn). Swapping `screenState.taken` and `registry.drawResult` in `game-view.ts` would be caught by no test of this slice. Today's order in `onTaken` is already correct. Slice 20 should add a case through the game view.
4. **Order of work:** the code was written before the test. The failing run was shown afterwards by putting base modules back (below).

## Checks (final tree unless said otherwise)

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-host-page.test.mjs` | 0 (8 pass) |
| `npm test -- tests/view/run-screen.test.mjs` | 0 (25) |
| `npm test -- tests/view/end-window-game.test.mjs` | 0 (27) |
| `npm test -- tests/view/page-screens-by-address.test.mjs` | 0 (23) |
| `npm test -- tests/view/page-saved-game.test.mjs` | 0 (19) |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view` | 0 |
| `npx prettier --check` over the changed TS, test and guideline files | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 (4) |
| `ruff check` and `ruff format --check` on that Python file | 0 |

**Failing runs**

- `node scripts/test-node-file.mjs tests/view/scene-host-page.test.mjs` with `app.ts`, `game-view.ts`, `run-entry.ts` at `22846494` (`run-screen.tsx` kept, for the `noScene` import): exit 1, 5 of 8 fail. These are: entered and left, window covers, two views share, page gives its one host, page's own host. The three that pass exercise only `run-screen.tsx`.
- `npm test -- tests/invariants/test_browser_view_token_values.py` with the base guard over the new `app.ts`: exit 1, `app.ts: line 383: in a literal: the colour canvas`. With the new guard: exit 0, controls included.

**Other test files run** with `node scripts/test-node-file.mjs`, all exit 0 (six of them after the repair above): `judging-cache-page`, `login-card`, `login-card-focus`, `owner-panel`, `previous-save`, `refused-load-mark`, `page-around-card`, `page-carried-save`, `page-earning-loops`, `page-emailed-links`, `page-headquarters-report`, `page-programs`, `page-session-and-forms`, `uncaught-failure`, `run-screen-phone`, `run-screen-phone-acts`, `run-screen-phone-look`, `run-screen-state`, `page-reset-scope`, `page-restore`, `end-question`, `screen-focus`, `chronicle-game`, `descriptions-game`, `pick-animation-button`, `pick-animation-hint`.

**Foundation check** (`python -B .the-way/elements/common/foundation_check.py`): 1 error, `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`. I touched neither that file nor the foundation. I did not run it on a copy of the base.

**Not run:** full gate and `progression` (handoff limit). No mutation run.

**Command mismatch:** `npm test` takes exactly one test file.

## Own-work check

Requirement most likely unmet: "the page's start makes one scene host ... game views built one after another share it". Check: a case starts `startApp` with a recording host, forces a save conflict so the game is rebuilt, and counts `newGame` on that host. It passes. A second case starts the page with its own host and sees the host's line, which shows the real factory is wired (`createCanvas` included). The weaker requirement is concern 3.

## Walk

No walk: the slice changes nothing the player sees. The old scene is still drawn and nothing gives the host readings. The one observable difference is the console line of concern 2.

## Choices

- **`noScene()` lives in `run-screen.tsx`**, the lowest of the three callers. It answers from `read` where the events begin a death or completion effect. Rejected: a new module (not in *Change*). Cost if wrong: a move.
- **`startApp` takes an optional fifth parameter `sceneHost`**, defaulting to the real one. Rejected: deciding by browser features inside the product. Cost if wrong: one signature.
- **`scene` = `{ host, stillPicture }` travels as one value.** `stillPicture` has no reader until Slice 20. Rejected: two parameters through three layers.
- **The entry calls `host.leave()` in `dispose()` too.** The host outlives the game, so without it a game removed on the run screen would leave the host entered, and the next `enter()` would be ignored.
- **The run screen subscribes to effect ends** (not the entry), next to the existing `controls.effectEnded` path, and unsubscribes in `dispose()`.
- **The entry calls `enter()` twice at build** (build and `placed`), as it already does for the screen state; the host ignores the repeat.
- **The page's `later` is the global `setTimeout`** and the picture loader uses `document.createElement("img")` with `decode()`.
- **Changed invariant test:** `test_browser_view_token_values.py` skips only a quoted string standing right after `createElement(`. Two flagged controls and one clean control added, and its reading text updated.

## Other places that state what changed

Searched Markdown outside `foundations/` and `.the-way` for "still picture", "scene host", "startApp(", and `src/browser/view` for mentions of the host. Updated: the module comments of `app.ts`, `run-screen.tsx`, `run-entry.ts`, and a new paragraph in `guidelines/coding-browser-module.md`. No other place states the old shape. No code taken over.

## Unread material

- `guidelines/styleguide-browser-view.md` and `guidelines/testing.md`: named by my *Read*; only the opening of each was shown (the output was truncated) and I did not read further.
- `guidelines/coding-browser-module.md`: read in part (when to read, the start of the files table, the rows matched by search, and the lines about screens, controls and the page).

The other way round, I read more than asked of `scene-host.ts`: the plan asked for types and the factory's signature, and I also read its body.

## Reach beyond the dispatch

`scene-view.tsx`, `stage.ts`, `scene-pictures.ts`, `main.ts`, `world-area.tsx`, `run-screen-state.ts` and the test helpers `page-setup.mjs`, `page-document.mjs`, `scene-host.test.mjs`, `end-window-game.test.mjs`: to wire the host and build the cases.
## Working copies

`.runs/executor-19/` under the worktree (edit scripts, logs, copies for the failing runs): removed. A temporary `tests/view/zz-dbg.test.mjs` was made twice for debugging and removed each time.

## Searches not found or unclear

none

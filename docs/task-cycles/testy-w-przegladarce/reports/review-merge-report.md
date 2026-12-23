PASS a1b81330e1c6e2eeea4f7b5f459b63673ab5f580

# Review: the return step (5c158a3c..92ea2717) and the merge of main (a1b81330)

HEAD of the worktree was a1b81330 and `.the-way` stood at the pinned 49639a42 throughout.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `.claude/skills/loop2-play/SKILL.md:13-19` and `:73-75` (the same lines in `.agents/`). Main brought the note that the browser of Playwright CLI has no window and shows no scrollbars, so it does not show how a page scrollbar narrows the layout in Chrome on Windows. The browser tests of this branch have the same limit: playwright-core starts its headless Chromium with `--hide-scrollbars`, and `tests/browser/local-game.mjs` leaves that as it is. The passage that says what the permanent tests do not see names other states, motion and other acts, but not this. A reader may take the measure at 1280 x 720 as covering a window with a scrollbar. One clause at line 17 or 75 would close it. Nothing the files say is false, and D-396 counts the page area, so the measure itself agrees with its decision.
   - Evidence: the two passages side by side; `--hide-scrollbars` in `node_modules/playwright-core/lib`.

## The return step

- **D-405, Verification: holds.** The removed examples (foundation check before the Python tests, instruction check before the foundation check, a failing browser test that lets the gate go on) are all held by tests. `test_the_whole_gate_runs_its_stages_in_their_order` compares the whole ordered list of stages, and the stops at a failing browser test and at a failing foundation check have their own tests. What no test holds stays in the examples: the stop after a build, a Node test or a Python test that failed, and the stages running beside one another. No part of the binding sentences lost both its test and its examples (WAY-419).
- **D-690, Verification: holds.** The removed half of the example is held by `test_the_browser_is_downloaded_only_for_a_run_with_a_browser_test`. The exact version, the browser's source, the second runner and the package installation stay in the examples.
- **D-396, Verification: holds.** The added clause agrees with D-691, D-75 and what `screen-layout.test.mjs` measures.
- **The lines `decision:` in `tests/browser/`.** Comments only. Every quote in them stands word for word in the binding text of its entry on the merged head, D-209 included, which main's D-661 now narrows. Each names a decision its test does hold.
- **Settlements 1-7** stand in D-405, D-690, D-691, D-75, D-81 and the recipe `browser test`, as the author's table says.
- **Author's statements.** No binding sentence changed and no walk was needed, since no file of `src/` changed: both agree with the diff.

## The merge

- **No conflict and no hand edit.** Git's re-made merge gives the same tree (`--remerge-diff` is empty), and what the merge brings to this branch is main's change with other line numbers. `origin/main` still stood at 5bf25c18 during the review.
- **Files changed on both sides.** The two copies of `loop2-play` and of `loop2-deploy` are equal to each other. `foundations/decisions.md` holds each identifier once. In `guidelines/testing.md` main changed the trust-boundary rows (D-223) and this branch the levels and the recipe; neither contradicts the other.
- **Saves (D-661).** The page now keeps an unknown reset beside the unanswered saves, and `showGame` saves at once on `afterRefusedLoad` in place of any notice. The three lost-answer scenarios go through that code and pass. In the kept-game scenarios the first save still carries the mark.
- **Server files (D-660).** Files of the game now go with `private, no-cache`. No browser test relies on the former header, and each test has a browser context of its own.
- **Message limit (D-223).** The browser tests open the form for a forgotten password and send nothing, so they do not reach the limit. Each file starts its own server and makes fewer than five accounts.
- **Screens.** Main added no kind of screen, and every screen still passes the measure in both layouts.
- **Trust boundary.** Against main, `package-lock.json` gains only `playwright-core` 1.66.0, a development dependency from registry.npmjs.org with an integrity hash and no install script. Main changed neither `package.json` nor the lock, so `npm ci` was not needed. The move of the saved-game SQL to `saved-game-access.ts` keeps the text of the queries, the order of refusals and the transactions; its tests pass.
- **Changed invariant tests:** none in the return step.

## Declined to judge

- Whether the computer layout fits when a page scrollbar takes its width: the task sets the page area at 1280 x 720 px (To do, item 4).
- The design of D-223, D-660 and D-661 themselves: main's own requests; only their meeting with this branch was judged.

## Checks

| Command | Result |
|---|---|
| `npm run build` | passed |
| `node --test --test-concurrency=1 tests/browser/*.test.mjs` | exit 0, 32 of 32, 68 s; 13.2 GB free before the start; no headless browser and no process of mine left |
| `node --test --test-concurrency=3` on http, transport, startup, account-backup, account-storage, view/own-save-page, view/own-save-server, view/reset-unknown, view/previous-save, view/game-saver, view/page-restore, sim/encounter-turns | exit 0, 343 of 343, 93 s |
| `python scripts/test.py tests/quality/<file>`: test_test_gate, test_node_test_selection, test_mutation_test_selection, test_quality_invariants, test_function_and_file_size | exit 0 each |
| `python -B scripts/test.py tests/agent_workflow/<file>`: test_loop2_play_skill, test_loop2_deploy_skill, test_tracked_file_private_paths | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| A script that looks up each `decision:` quote of `tests/browser/`, test_test_gate.py, reset-unknown, http and startup in the binding text of its entry | 245 quotes, 0 missing |

Not run:

- the full `npm test`, by the handoff's rule; so the other Node tests and the remaining Python directories are unchecked on this head;
- `npm audit`: the lock's only new package was audited before (task, Context), and main changed no dependency;
- a deliberately broken game on this head: no test of the browser changed in what it checks since the breaks of the earlier reviews.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-75, D-81, D-88, D-691, D-209 and D-211, whole: named by the changed lines or narrowed by D-661.
- `scripts/test.py`, `tests/quality/test_test_gate.py`, `tests/quality/gate_fixture.py`: to see whether tests hold what D-405 and D-690 say.
- `src/browser/view/page-game-acts.ts`, in part: the flow of a game's start after main's change.

## Working copies

`.runs/review-merge/` held logs, the quote script and a copy of `guidelines/testing.md` with its padding taken out; removed. No worktree was made. My runs of the quality tests left `scripts/__pycache__/` and `tests/quality/__pycache__/` in the worktree; both removed, and `git status` is clean.

## Unread material

- `guidelines/coding.md`: only its beginning. The return step changes comments and the decision log, and the merge holds no code of its own.
- `tests/http.test.mjs`, `tests/view/previous-save.test.mjs`, `tests/view/reset-page.mjs`, `tests/view/reset-unknown.test.mjs`, `tests/sim/encounter-turns.test.mjs`: main's changes to them were run, not read.

## Searches not found or unclear

none

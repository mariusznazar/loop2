# Report of executor 2 — Slice 2, the page on jsdom set up in one module

**Status:** done

## Commits and files
- 4964fcf5 `test: :recycle: move the setup of the page on jsdom out of the account-screen tests into tests/view/page-setup.mjs`
- `tests/view/page-setup.mjs`: new, +418 (the section "the page on jsdom" of the test file, moved whole, every top-level declaration exported; first import `./page-document.mjs`, `assert` taken from it; also imports `mock` from `node:test` and `ABOUT` from the built game).
- `tests/view/account-screen.test.mjs`: -406 / +41 net of the import block (the section removed, 39 names imported from `./page-setup.mjs`). No test changed or moved.

## Checks (all from the worktree root; base = ee8e94f8)
- Base: `npm test -- tests/view/account-screen.test.mjs` exit 0, 127 pass, 0 fail.
- After: `npm test -- tests/view/account-screen.test.mjs` exit 0, 127 pass, 0 fail (same count).
- `npm test -- tests/view/memory-limit.test.mjs` exit 0, 37 pass (its guard reads the new module; no refusal).
- `npm test -- tests/quality/test_quality_invariants.py` exit 0, 8 tests OK.
- Extra: `npm test -- tests/quality/test_node_test_selection.py` exit 0 (the `.mjs` module is no test file for the gate); `python -B .the-way/elements/common/foundation_check.py` 0 errors; `npx prettier --check` and `npx eslint` on the two files clean.
- Not run: the full gate (not mine to run).
- No test failed after the change, so no base measurement of failing tests was needed.

## Own-work check (WAY-164)
- Requirement most likely unmet: "no test changes and none moves" and "no helper is copied". Check: counted every exported name against the use in the test file after the section (all 39 used, none unused) and the test count before and after (127 = 127). The section no longer stands in the test file (it begins at "the session check").
- Second: the module must satisfy the guard of D-268 (imports the harness first, no Node `assert`). Result: `memory-limit.test.mjs` passes with the module in the tree.

## Walkthrough
Alters no behaviour a user sees: the change moves test helpers only.

## Choices
- Exported every declaration of the section, including `GAME_INTERVALS`, `CLOCK_MS`, `handClock`, `pageDocument`, `all`: the tests of the later slices use them and the plan says the section is the shared setup. Rejected: exporting only what the remaining test file uses today (all are used, so no difference). Cost if wrong: none.
- Kept the section's comments and names unchanged.

## Other places that state what changed
- Searched for `account-screen.test`, `page-setup` and `page-document.mjs` across tests, scripts, guidelines, foundations, package.json.
- Named, outside my *Change*: `guidelines/testing.md` "Where in code" (line 485) lists `tests/view/page-document.mjs` but not the new `tests/view/page-setup.mjs`; not changed.
- Comments naming `account-screen.test.mjs` as holding the helpers (`tests/view/login-card-focus.test.mjs:3`, `tests/view/password-reset.test.mjs:4`) say only that those files do not use its setup; still true. `tests/invariants/test_icon_credits.py:22` and `memory-limit.test.mjs:139` name the file as a test file; still true.

## Reach beyond the dispatch
none.

## Working copies
none made (checks ran in the worktree; the logs I wrote under `.runs/` are removed).

## Unread material
none (read whole: SKILL.md, slice.md, testing.md, coding.md, page-document.mjs; the test file section lines 1-520). Not read: `foundations/decisions.md` D-264, D-268 and `foundations/invariants.md` document-test-memory-limit, except the sentences quoted in `tests/view/memory-limit.test.mjs` and `guidelines/testing.md`; `src/browser/AGENTS.md` (the slice does not touch `src/browser/`); `.runs/task-cycles/.../task.md`.

## Searches not found or unclear
none

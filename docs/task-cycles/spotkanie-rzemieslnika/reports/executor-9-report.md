# Executor report: slice 9 — the chronicle and two more view tests take the lists of a discovery as they come

**Status:** done

**Base:** 026c8b8b34ecd191197afd10fbcd07d755fd1a3f
**Commit:** 66ef1391 `refactor: :recycle: let revealed in chronicle-entries.ts keep every list of a discovery, so that a sixth list passes through it`
**Branch:** task/spotkanie-rzemieslnika (not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/chronicle-entries.ts` | 10 | 6 |
| `tests/view/scene.test.mjs` | 6 | 17 |
| `tests/view/tabs-area.test.mjs` | 5 | 6 |

Total: 21 added, 29 removed.

## Change

- `src/browser/view/chronicle-entries.ts`, `revealed`: it no longer names the five lists. It takes every own property of the `discovered` event except `kind` and `minute`, so a sixth list passes through unchanged. The return type stays `Understanding`, cast with `as Understanding`.
- `tests/view/scene.test.mjs`: the local constant `NO_UNDERSTANDING_ITEMS` is removed. Its uses are replaced by `completeRevelation()` and `completeRevelation(found)` / `completeRevelation({ ... })`, and `completeRevelation` is added to the import from `../sim/understanding-fixture.mjs`. Covered uses: `discoveredOf`, `FOUND` (spread), the stopped-discovery literals, the held-discovery case and the wolf case.
- `tests/view/tabs-area.test.mjs`: the literal `discovered` event's five lists become `...completeRevelation({ actions: ["explore"] })`; `completeRevelation` is added to the import.

No expected value and no assertion changed. No player-visible behaviour changed: the walkthrough (`walkthrough.md`) is not needed, and no screen changes, so `ui_check.md` does not apply.

## Choice made

- `revealed` uses `Object.entries` filtered by a list of the two keys, then `as Understanding`, rather than rest destructuring `const { kind, minute, ...lists } = event`. Reason: the first version failed `@typescript-eslint/no-unused-vars` on `kind` and `minute` (2 errors), and the repository's guidelines forbid silencing a blocking lint rule with a comment; `eslint.config.mjs` sets no `ignoreRestSiblings`. Rejected: an `eslint-disable` comment (forbidden by `guidelines/coding.md`, "Linter"). Cost if wrong: the cast is unchecked by the compiler, so a future event field that is not a list would reach `Understanding` silently. Low risk, since the event type is the only input.

## Checks run

| Check | Command | Exit / result |
|---|---|---|
| Prettier | `npx prettier --check src/browser/view/chronicle-entries.ts tests/view/tabs-area.test.mjs tests/view/scene.test.mjs` | 0 — all files formatted |
| ESLint | `npx eslint` on the same three files | 0 after the choice above (first version: 2 errors, fixed before the commit) |
| Build | `npm run build` | 0 |
| Focused: tabs-area | `npm test -- tests/view/tabs-area.test.mjs` | 0 — 18 tests, 18 pass, 0 fail |
| Focused: scene | `npm test -- tests/view/scene.test.mjs` | 0 — 75 tests, 75 pass, 0 fail |
| Focused: chronicle | `npm test -- tests/view/chronicle.test.mjs` | 0 — 33 tests, 33 pass, 0 fail |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` (after `git add` of the three files) | 0 errors |

Run times: each focused command took seconds (scene about 10 s of test time). No check ran longer than 15 minutes.

Not run: the full gate (`npm test` with no argument) and any full `progression` measurement, both excluded by the handoff's limits. The change touches no balance constant or reference program, so no balance measurement applies.

Failing-first runs: none. The handoff says the tests pass before and after, and no new test was written, so no invariant test was added or changed.

## Own-work check

- Requirement: `revealed` keeps every list of the event and drops only what is not a list; the helpers replace literal lists without changing any expected value.
- Check: the three focused files above, which cover discovery bands, the chronicle entries of discoveries, and the scene plaques that discoveries draw.
- Result: all pass. The "sixth list passes through" property is not pinned by any test in this slice, which the handoff does not ask for.

## Reaches beyond the dispatch

- None beyond the handoff's read list. I read `guidelines/styleguide-browser-view.md` whole (three pages), as the handoff names it, although no visual rule is touched.

## Working copies

- No worktree, clone or copy was made. The only files I created are test logs under `.runs/executor-9/` (`prettier.log`, `eslint.log`, `build.log`, `tabs.log`, `scene.log`, `chronicle.log`, `done.flag`). They are logs, not copies; they were removed after this report was written, and the removal is named in the return message.

## Other places that state what changed

- Search: `NO_UNDERSTANDING_ITEMS` across `tests/` and `src/`, and the phrase "the five lists" in comments.
- Found: the constant's name exists only in `tests/view/scene.test.mjs`, and all its uses are changed (see above). No other file states the constant or the five-list literal of `revealed`.
- Changed outside the slice's `Change`: none.
- Other repeats of code: none taken over; the change removed a duplicate literal list, and no repeat of it remains in the three files.

## Unread material

- None of the named files was left unread. `tests/view/scene.test.mjs` was read at lines 1-60 and 2090-2185 as the handoff names, plus `rg` hits for the constant's uses and the lines around each edited use.

## Searches not found or unclear

- none

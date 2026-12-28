# Report: executor of slice 12 — „Rozpal — piec” and „Dołóż do pieca”

**Status:** done with concerns (two stubs left for later slices; 19 tests failing on the base too)

## Commits and files

- `9a928f82` feat: :sparkles: light the furnace with „Rozpal — piec” and feed it with „Dołóż do pieca” (base `b71a96ce`)

| File | Added / removed |
| --- | --- |
| `src/browser/sim/furnace.ts` (new) | 55 / 0 |
| `src/browser/sim/landing.ts` | 46 / 6 |
| `src/browser/sim/program.ts` | 22 / 5 |
| `src/browser/sim/run.ts` | about 8 / 9 (a comment was reflowed after the numstat) |
| `src/browser/sim/data/items.ts` | 6 / 2 |
| `tests/sim/furnace-fire.test.mjs` (new) | 258 / 0 |
| `guidelines/coding-simulation-module.md` | 1 / 0 |

## Checks

- First run of `npm test -- tests/sim/furnace-fire.test.mjs`, before the code: failing (assertions such as `'nie ma tu pieca'` for `'piec jest zimny'`, price `pieces: []`). The output was piped, so its exit code was not captured.
- `npm test -- tests/sim/furnace-fire.test.mjs`: 0 (10 of 10), rerun after the last test edit: 10 of 10.
- `npm test -- tests/sim/flint.test.mjs`: 0 (22). `campfire`: 0 (36). `warm-meal`: 0 (20). `dismantle`: 0 (11).
- `python -B -m unittest tests.quality.test_function_and_file_size` (queue): OK, 2 tests. `node tests/quality/eslint-size-rules.mjs`: 0 findings.
- `python -B .the-way/elements/common/foundation_check.py`: first run 1 (three test quotations did not begin a sentence of their entry), fixed, then 0.
- `check_instructions.py`: 0 errors, 0 warnings. `npx eslint src/browser/sim tests/sim/furnace-fire.test.mjs`: 0. `npx prettier --check src/browser/sim`: clean.
- `node --test --test-concurrency=6 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` (queue): 1, 7387 of 7406 pass, 19 fail.
- The same 19 tests on the base `b71a96ce` (built working copy): the same 19 names fail (compared by `diff` of the failing lists). Files: `tests/sim/action-targets`, `tests/sim/repertoire`, `tests/view/action-coverage`, `doing-movements`, `fight-coverage`, `held-things`, `program-editor`, `rule-pick-view`, `rule-picks`, `weapon-hand`. None is the fault of this slice.
- The first base build failed with exit 1 (no `node_modules` in the working copy); after a junction to the worktree's `node_modules` it passed. The first base test run without a build failed for that reason alone.
- Not run: the full gate, `tests/balance`, the Python tests other than the size test.

## Own-work check

Requirement most at risk: no branch of the two trees acts at the furnace. The first test buys every rank of `campfireCrafting` and `fireStriking` and holds 5 minutes, 2 sticks, one use of the flint, no sparing draw, 60 minutes, and a feeding of 5 minutes adding 20. It passed.

## Walk

None. No map of the game holds a furnace, so a user sees no change; the walk of the whole change is slice 27.

## Choices

- `furnace.ts` holds the refusals that come from the furnace's state and what the furnace becomes; `landing.ts` pays the pieces and the flint's use, where the other actions pay; `program.ts` adds the lack in the backpack. Rejected: `furnace.ts` paying too, which needs `using` and `toolUsed` of `landing.ts` (an import cycle, a copy or a further move). Cost if wrong: a move of one function.
- The flint serves `lightFurnace` by its data row (`serves.verb`), so the price, the shortening, the breaking and „brakuje 1 × krzesiwo” follow with no code of their own.
- „Piec tutaj” now reads `furnaceHere` instead of repeating its test.
- The lack of sticks reads „brakuje 1 × patyk” with one stick held, as at the campfire.

## Concerns

- „Rozdmuchaj — piec” and „Przekuj” still refuse with „nie ma tu pieca” also on the tile of the furnace. They are left as stubs for the slices that make them (15 and 16).

## Other places that state what changed

Searched, with any whitespace between words: "two|both lightings", "use of the flint", "taken from the backpack (D-451)", "campfire or the backpack"; and `serves`, `flintCampfire`, `feedCampfire` over `src/browser` and `tests`.

- Changed: the comments on what a landing reaches in `landing.ts` and `run.ts`, on the price in `program.ts`, on the flint's draw in `landing.ts`, on the flint's row in `data/items.ts`.
- Left, as they speak of „Skrzesaj” alone and stay true: `data/actions.ts:350`, `data/branch-effects.ts:49`, `types.ts:104-106`, the duration branch at `data/skills.ts:508`, the headers of `tests/sim/flint.test.mjs` and `tests/view/flint-price.test.mjs`.
- Named only, outside my *Change*, for the slices of the view (the dispatch plans them): `src/browser/view/rule-fault-words.ts`, `scene-actions.ts`, `scene-gathering.ts`, `rule-picks.ts`, and the hint's action list at `data/hints.ts:534`, which name campfire actions and no furnace action.
- Code taken over: none merged beyond „Piec tutaj” above.

**Defects left uncorrected:** none beyond the concern above.

## Reaches beyond the dispatch

- The headings only of `plan.md` (`grep "^### Slice"`), to see which slice owns „Rozdmuchaj” and „Przekuj”.
- `D-994` whole (`foundations/decisions.md:7670`), to quote it in tests.
- `data/furnace.ts`, `data/actions.ts` (furnace rows), `data/skills.ts` (branches), `data/campfire.ts`, `view/knowledge-facts.ts` (whether the flint's new verb changes Wiedza: it does not, the flint shortens nothing), `tests/sim/furnace-walk.test.mjs`, `furnace-conditions.test.mjs`, `flint.test.mjs`, `program-fixture.mjs`.

## Working copies

`.runs/executor-12/base`, a worktree of the base: removed (`git worktree remove --force`, `git worktree prune`), its `node_modules` junction removed first; the worktree's own `node_modules` is intact. Logs under `.runs/executor-12/` and `.runs/executor-12-*.log` removed, the directory with them.

## Unread material

`src/browser/sim/data/items.ts`: read lines 1-60 and about 750-946, not whole, though changed. Else none.

## Searches not found or unclear

none

## Problems as observed

- I staged once with `git add -A src tests guidelines` before the user's git rule (add by path) reached me through a hook; the staged list held my files only, and the commit was made by paths.

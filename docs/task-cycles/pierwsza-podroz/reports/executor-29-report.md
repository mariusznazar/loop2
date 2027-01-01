# Report — slice 29 (executor)

**Status:** done

## Commit and files
- f33e350b0 fix: :bug: close the gaps the first CI run of the journeys showed (base b5cc5274f)
- src/browser/sim/data/lands.ts +2 -2 (local `from` renamed `easier`)
- src/browser/view/rule-panel.tsx +2 -2 (`copy && journeyIn(state) === null`; the import changed with it)
- src/browser/sim/program-check.ts +2 -2 (`allowedResources`: same behaviour, the judged line holds no string literal)
- tests/balance/fingerprint.test.mjs +3 -2 (judged line and its reason)
- tests/view/headquarters-screen.test.mjs +2 -0 (`journeyPage`, `journey` in the stand-in list)
- tests/view/tutorial-paths.test.mjs +2 -0 (the two stand-in entries, after „accounts” as in the game's table)

## The judgement of (4), D-981
The read of the whole table holds. `allowedResources` reads all maps only without a run and on a journey, and takes from them only the set of the resources that lie on any map. The fingerprint holds that set (`resourcesOnMaps` in `balance/fingerprint.mjs`). The balance instrument measures map runs, not journeys.

## Checks
Before the change, on the slice's worktree at the base (`npm test -- <file>`, `LOOP2_INVARIANT_PROCESSES=2`):

| File | Exit | Pass / fail |
|---|---|---|
| tests/view/headquarters-screen.test.mjs | 1 | 65 / 6 |
| tests/view/tutorial-paths.test.mjs | 1 | 0 / 11 |
| tests/sim/rules.test.mjs (S1) | 1 | 5 / 1 |
| tests/view/rule-editor.test.mjs | 1 | 50 / 1 |
| tests/balance/fingerprint.test.mjs | 1 | 18 / 1 |
| tests/view/journey-program.test.mjs | 0 | 8 / 0 |

After the change, same commands, all exit 0: 71/0, 11/0, 6/0, 51/0, 19/0, 8/0.

- `npx prettier --check` and `npx eslint` on the six changed files: clean, exit 0.
- `python .runs/heavy/heavy.py -- python -B -m unittest tests.quality.test_function_and_file_size`: exit 0, 2 tests.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npx eslint -c tests/quality/eslint-size-rules.mjs <files>`: exit 2, "No files matching the pattern" (that configuration is not run this way); the size test above is the check that counts.
- Not run: the whole `npm test`, the rest of `tests/quality`, no browser (handoff limits).

## Own-work check
Requirement most at risk: (3), a journey must still say nothing of the streak while a panel without a run says the sentence again. `tests/view/rule-editor.test.mjs` (the sentence of the copy) and `tests/view/journey-program.test.mjs` („the editing of a rule of a journey says nothing of a streak”) both pass.

## Walk
The slice alters no behaviour a user sees in the running product: a copy is the program a map run or a journey carries out, so the changed condition of the panel differs only for a panel mounted with a copy and no run, and the two other edits of product code keep behaviour.

## Choices
- (4): I wrote `allowedResources` with a local `onMap` and updated the judged line. Rejected: only updating the judged line, which would have held `@S15@`, the number of a string literal in the file, and so failed again at any string added above it. Cost if wrong: one extra line of product code.
- (3): `journeyIn(state) === null` as the plan words it.

## Reaches beyond the dispatch
- src/browser/AGENTS.md, guidelines/coding.md (whole), guidelines/testing.md and guidelines/styleguide-browser-view.md (in part): the product's instructions ask for them before such a change.
- src/browser/sim/outing.ts, balance/fingerprint.mjs, src/browser/view/game-view.ts, journey-entry.ts, journey-page-entry.ts, screen-address.ts: to judge the read and to give the stand-ins the game's kinds.

## Working copies
No worktree or clone. Test logs stood in .runs/slice-29/.runs/executor-29/; removed.

**Other places that state what changed:** the judged list's comment in tests/balance/fingerprint.test.mjs (changed). No other count, name, list or path that a file states was altered.

**Unread material:** none of what the dispatch names. guidelines/testing.md was read to its line 80 and the start of the next rules, guidelines/styleguide-browser-view.md to about its first 29000 bytes.

**Searches not found or unclear:** none

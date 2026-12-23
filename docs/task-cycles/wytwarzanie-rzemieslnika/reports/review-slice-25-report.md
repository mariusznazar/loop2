PASS a8eddb773316b08f979492f47643ba9332ed5ef3

# Review of slice 25 (cc4b3ec4..a8eddb77)

No Critical or Important finding. Blocking: 0. Minor: 3. Declined to judge: 4.

What the slice section and the given passages ask for is in the code: the two rows after „Zapal” and their revealing row; the refusals in their order; the price with „1 użycie krzesiwa” as a third component; pieces and use leaving together at the landing; the first flint of the backpack worn and shortening; the break with `pieceBroke` in the landing minute (the chronicle words it by gender); the program check (crafted `flintItem` targets refused at the trust boundary); „Zużywa” of the Knowledge card and the editor's time, through the shared `actionPrice` and `actionMinutes`. The hatchet's tests pass unchanged. No reserved choice is taken. No invariant test changed; `former-names.test.mjs` only gains the two ids in its register.

## Critical

None.

## Important

None.

## Minor

1. **No case for „an attack that interrupts it takes neither”.** `tests/sim/flint.test.mjs`. The plan asks for one case for each sentence of the *Goal*, and this one has none. The case „…and none before it ends” injects `run.current` through `endingNext`, so it skips `startActivity` and would not see pieces or a use taken at the start of a lighting, which D-560 names as a violation. The code is right today: nothing is taken outside `finishUse` in `src/browser/sim/landing.ts`. D-560 keeps its pair of examples, so no part of the sentence is left without both a test and examples.

2. **The test picks the stick by its place in the game data.** `tests/sim/flint.test.mjs`: `const [stick] = forest.resources.map((resource) => resource.id);`. `guidelines/testing.md`, "Test inputs and expected values", says to select the data a test is about by identifier, never by its place. A reordered row of the map would fail the refusal and price words („patyk”) with no change of behaviour.

3. **Comments that the change made false or incomplete.**
   - `src/browser/sim/pieces.ts:81`: „A tool that shortens nothing in the data names no action it serves yet (D-469)” is now false, since the flint names two. Line 80 („no verb and target”) no longer matches `serves`, whose target is optional.
   - `tests/sim/pieces.test.mjs:410`: „the flint, which serves no action yet (D-469)” is false.
   - `src/browser/view/program-editor.ts:320` and `:349`: they name only the toporek as shortening, and only pieces and nature energy in a price.
   - `src/browser/sim/data/items.ts:138`: „The verb and the target of that action” misses several verbs and no target.

## Declined to judge

- **„Zasil” is not revealed by a finished „Skrzesaj”** (task.md line 74, settlements row 17, D-121 as already written). `understanding.ts:770-773` gives `lit` only for `lightCampfire` and `lightItem`, and only on `flameSpell` practice. Outside this slice: neither its plan section nor the passages given to it hold that point. I did not open plan.md, so the orchestrator should confirm that a later slice owns it. If none does, the task is left unmet.
- A mage can use both actions until a skill grows them: outside this slice, slice 28 brings the tree and practice.
- Scene, walking and backpack notes do not treat the two kinds like „Zapal” (`view/scene-actions.ts`, `view/scene-gathering.ts`, `view/rule-picks.ts`): outside this slice, view slices (33).
- Red tests that list actions by hand and the load of the saved-game fixture: outside this slice by its *Goal* (slices 28, 31, 33). I did not rerun the executor's wider run, so its count of 40 new failures and their split are unverified.

## Checks

Run in a detached worktree of a8eddb77, one file at a time:

| Command | Exit / result |
|---|---|
| `npm test -- tests/sim/flint.test.mjs` | 12/12 pass |
| `npm test -- tests/sim/hatchet.test.mjs` | 7/7 |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 15/15 |
| `npm test -- tests/sim/campfire.test.mjs` | 36/36 |
| `npm test -- tests/sim/rules.test.mjs` | 6/6 |
| `npm test -- tests/view/knowledge-facts.test.mjs` | 5/5 |
| `npm test -- tests/sim/former-names.test.mjs` | 17/17 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 6/6 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 2 tests OK |
| `npx eslint <changed files>` | 0 |
| `npx prettier --check <changed files>` | 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 errors |
| Probe: `checkProgram` with `flintItem` items `stone`, `flint`, `__proto__`, `constructor`, `5`, none, `null` | all refused |
| Probe: `actionPrice("flintItem", {}, "stone")` | no piece, no use (the bare verb, D-443) |

Not run: the full gate, StrykerJS (the mutation run belongs to the review of the whole change), any balance measurement, the browser.

## Reach beyond the dispatch

- `foundations/decisions.md` D-560, D-561, D-363, D-380: whole, to judge the wear, the price and the reworded comments. D-290 and D-121: matching lines only, by search.
- `task.md` line 74, Q19, settlements row 17: by search for „Zasil”, to place the missing reveal.
- `understanding.ts`, `view/combat-line.ts`, `view/chronicle-entries.ts`, `view/item-target-pick.ts`, `view/program-editor.ts`, `view/knowledge-card-facts.ts`, `action-targets.ts`: callers of the changed contracts.

## Working copies

- `.runs/worktrees/review-slice-25` (worktree of a8eddb77, `.the-way` populated, `node_modules` junction, one probe script): junction removed first, then the worktree, then `git worktree prune`. The task worktree's `node_modules` is intact.
- `.runs/review-slice-25/`: created empty and removed.

## Unread material

`guidelines/testing.md` outside the ranges the dispatch names. Otherwise none.

## Searches not found or unclear

none

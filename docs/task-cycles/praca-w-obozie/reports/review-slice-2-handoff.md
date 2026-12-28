Handoff: the reviewer of slice 2 (method `review-change`). The slice has a review of its own because it touches a trust boundary.

Delegation: the orchestrator of the task cycle, for the user. You did not make this change. Read-only.

- Worktree (work from its root): the task's worktree
- Your method, read it whole: .the-way/task-cycle/review/SKILL.md
- Range to review: 67c7b423..95b5d16d (two commits of slice 2).
- The executor's report: .runs/task-cycles/praca-w-obozie/reports/executor-2-report.md
- Your report: .runs/task-cycles/praca-w-obozie/reports/review-slice-2-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/review-slice-2/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes — src/browser/sim/saved-game.ts and carried-save.ts read the document the server hands back: check crafted input at that boundary.
- Operation that cannot be undone: no.

## Answered by the orchestrator, from a binding source
The plan's slice has the load refuse a camp number above its cap. D-386 keeps the limits of the balance data out of the load, so the code refuses only the lower bounds and reads a value above a cap as full.

## The slice's section of the plan, word for word

### Slice 2 — The game state holds the camp, and the saved game is version 36

- **Goal:** The state of the camp stands in the saved game; nothing changes it yet. In `types.ts`, `GameState.camp: Camp`:
  - `Camp = { campfireMinutes: number; leaveAtLeast: Partial<Record<ItemId, number>>; characters: Record<CharacterId, CampCharacter>; report: CampReportLine[] }`. `campfireMinutes` 0 is an extinguished campfire; an item with no entry of `leaveAtLeast` leaves 0.
  - `CampCharacter = { satiety: number; natureEnergy: number; seed: number; pieceRandom: number; flintRandom: number; current: { action: Action; minutes: number; minutesLeft: number } | null; stop: CampStop | null }`. While its character is on a map the entry keeps the values the character left the camp with.
  - `CampStop` = `{ kind: "hunger"; cause: "noRule" | "noFood" | "other" }`, `{ kind: "fire"; noEnergy: boolean }`, `{ kind: "leave"; item: ItemId }`, `{ kind: "full" }` or `{ kind: "missing"; item: ItemId }`.
  - `CampReportLine = { characterId; minutes: number; made: Partial<Record<ItemId, number>>; practice: Practice; stops: { stop: CampStop; minutes: number }[] }`, at most one line for a character.

  New `camp-state.ts`: `newCamp()` (extinguished campfire, nothing left, no entry, no line) and `campCharacterOf(state, characterId)`, which gives the entry or, where there is none, a fresh one: full satiety and nature energy from `startingBody` and `startingNatureEnergy`, no action, no stop, `seed` = `mixSeed(characterId, state.madeAtMs)`, the two generators by `streamState(seed, "piece")` and `streamState(seed, "sparing")`. So a new character and an older save need no entry written. `newGame` takes `camp: newCamp()`.

  Version: `SAVED_GAME_VERSION` 36. The strict load reads every key; refuses a character key not of the team, a satiety or energy outside 0 to its cap, a count or minute that is no whole number from 0, `minutesLeft` above `minutes` or below 1, an action outside the closed list of a camp program, an item unknown to the data, a second line of one character, a line of 0 minutes, stops that sum above the line's minutes, a `leaveAtLeast` of 0 or above the chest's capacity. Check the action with the checks the load of a camp program already uses, not a second list.

  Reader of older and damaged saves: it carries `campfireMinutes`, `leaveAtLeast` for items the data hold, and `satiety` and `natureEnergy` of each carried character; each value not readable becomes the fresh one and is named as no loss. The seed, the generators, the action, the stop and the report are listed as skipped, each with its reason. A save of version 35 or older so gets an extinguished campfire and full characters; its camp programs stay, as today, and no time before the carrying counts.

  After this slice these assert version 35 and fail until slice 3: `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`; `tests/sim/reset-scope.test.mjs` may fail on the new field until slice 3 too.

  Foundation entries, rows 8-9: these entries stand in the foundation already, written before slice 1. The cases of `saved-game-camp.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/camp-state.ts` · `src/browser/sim/game.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/carried-save.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/saved-game-camp.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:56-56` To do 14 · `foundations/decisions.md:4088-4135` D-206 · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader · `src/browser/sim/random.ts` · `src/browser/sim/body.ts:28-42` startingBody · `tests/sim/saved-game-fixture.mjs:60-72` head of DOCUMENT · `tests/sim/saved-game-fixture.mjs:310-330` assignments of DOCUMENT · `tests/sim/saved-game-fixture.mjs:1870-1955` report of DOCUMENT and head of HEADQUARTERS · `tests/sim/saved-game-fixture.mjs:2330-2350` end of HEADQUARTERS · Foundation entries, rows 8-9
- **Model:** same — the strict load of an untrusted document and the reader of older saves have to agree on every field
- **Risk:** trust boundary — `saved-game.ts` and `carried-save.ts` read the document the server hands back
- **Checks:** first a failing `npm test -- tests/sim/saved-game-camp.test.mjs` with a full camp loading as it stands and one refusal for each rule above, keys `__proto__` and inherited names included; then `npm test -- ` on `tests/sim/saved-game.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-fields-35.test.mjs`, `tests/sim/carried-fields-versions.test.mjs`, `tests/sim/carried-save.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** Slice 1

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-22, a changed first sentence and one sentence on the camp seed — D-22
- Foundation entries, row 9 — simulation-randomness, held by `tests/sim/simulation-randomness.test.mjs` — simulation-randomness

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

## Entries of the rows named above, written before slice 1, with their ranges now

- Foundation entries, row 8: `foundations/decisions.md:6171-6221` D-22
- Foundation entries, row 9: `foundations/invariants.md:176-186` simulation-randomness

## Current ranges of the foundation entries your *Read* names (they hold where they differ)

- `foundations/decisions.md:4088-4136` D-206
- `foundations/invariants.md:1078-1087` save-version
- `foundations/invariants.md:1428-1437` saved-game-reader

Return to me the short form your method gives and the report path.

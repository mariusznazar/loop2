PASS b0f82275015843eceb2f9c008f4af13c33249f41

# Addendum to the review of the whole change — task `przedmioty-jako-egzemplarze`

This addendum follows the coordinator's request to close the gap my report `reports/review-whole-report.md` named under *Unread material*. It holds only what is new. My five Minor findings stand as written there and are not repeated. The head and the worktree are the same as before (`b0f82275015843eceb2f9c008f4af13c33249f41`, `the task's worktree root`).

- Counts of new findings: 0 blocking · 2 Minor (both within the task) · 0 out of scope.

## What I read now, whole

- `guidelines/styleguide-browser-view.md`: lines 1–2213. Lines 1962–1996 (the new section „Skrzynka” of Siedziba) I had read whole in the diff before.
- `guidelines/testing.md`: lines 1–509.
- `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-balance-instrument.md` and `src/browser/AGENTS.md`.
- The entries of `foundations/invariants.md` that the change reaches: `trip-transfer`, `trip-run-end`, `save-version`, `instrument-game-agreement`, `simulation-randomness`, `map-run-repeatability`, `simulation-inputs`, `simulation-isolation`, `program-world-reference`, `content-identifiers`, `catch-up-state`, `solved-map-manual-run`, `death-settled-once`, `previous-save-programs-reader`, `balance-instrument-repeatability`, `balance-instrument-file-writes` and `judging-cache-reading`.
- `foundations/glossary.md`: the list of its headings, and whole the entries `map run`, `map run restart`, `unit test`, `integration test`, `earning loop` and `gear`. The glossary has no entry for „piece”, „item” or „chest”.

## New findings

### Critical

none

### Important

none

### Minor

Both lie within the task: they are in the tests and the code this change writes.

6. **Two cases of a test of the map run take their expected piece from the function under test.** At `tests/sim/pieces-run.test.mjs:175` (`const expected = drawPiece("club", skills, streamState(SEED, "piece"));`) and at `tests/sim/pieces-run.test.mjs:283-287`, the expected club is computed by the product's own `drawPiece`.
   - The rule this departs from: `guidelines/testing.md`, rule „Test inputs and expected values” (lines 110-127: write the expected value out where product code would otherwise compute it), and the *Shape* of the unit-test recipe (line 376: „Bez odtwarzania algorytmu produktu”).
   - Why the damage is small: the first case also checks the made club against interval bounds it computes on its own (lines 185-197: the kind's centre, the width and the bonus of the level, and 5 blows for each rank). The second case compares the run against a control run with no rank bought. `drawPiece` itself is held by `tests/sim/pieces.test.mjs` with expectations of its own.
   - What it costs: the exact equality ties the run to `drawPiece`. A fault inside the draw that stays inside the interval would move both sides of these two cases together. Only `pieces.test.mjs` would catch it.

7. **The word „piece” has two meanings in the code, and no glossary entry tells them apart.**
   - First meaning: one unit of any item, counted. Examples: the counts `Chest.pieces` (`src/browser/sim/types.ts`, `Chest = { pieces: Partial<Record<ItemId, number>> }`), `pieceCount` (`src/browser/sim/trip.ts`), and D-64 „the pieces of all items together”.
   - Second meaning: one piece of a kind kept piece by piece, with numbers of its own. Examples: `Piece`, `Team.chestPieces` and `RunCharacter.backpackPieces` in the same file.
   - The result is that `team.chest.pieces`, a record of counts, stands next to `team.chestPieces`, a list of pieces with numbers.
   - What it costs: a later change can take one for the other. Within this change, a mix-up that leaves counts and pieces disagreeing would not slip through silently: the load refuses it (`agreeCountsWithPieces`, `agreeGearWithPieces`) and the tests that save and load the states the game makes would turn red. So no player is reached today, and the cost is to later writers.
   - Possible fix: a glossary entry for „piece kept piece by piece”, or names that separate counts from pieces (for example `counts` beside `pieces`). Either is a decision of its own.
   - Grade: Minor by its consequence, as section 3 of `review-change` grades a word with two meanings.

## What I judged again, against the files above (no new finding)

### The three view screens (slices 10–12) and `src/browser/view/**`

- **The screen Postać** (`src/browser/view/character-gear.tsx`) matches the rule „The screen Postać” as it stands:
  - one cell per club of the chest, with the club's own words, in the order the clubs came into the chest;
  - a counted kind as one cell „{n} × {name}”;
  - a cell's choice sends that piece's place;
  - „Zdejmij” with no icon;
  - the header of the pick and the name of the tile for a screen reader read the words of the club in the hand (`handWear` → `mainHandWords`);
  - no number on the tile.
- **The line of the gear on the screen of a map run** (`gearLine` in `src/browser/view/gear-lines.ts`) matches the rule „The body row of a map run”: the club's words come from the piece in the hand, damage included, and the backpack line counts by kind.
- **The chest list of Siedziba** (`chestLines` in `src/browser/view/team-lines.ts`, `src/browser/view/headquarters.tsx`) matches the new section „Skrzynka”:
  - a counted item as „{nazwa}: {liczba}” in the data's order;
  - each club on its own line with its own words, in the order it came;
  - the heading counts every piece as one.
- **Rules of the whole styleguide that these screens reach:**
  - no new role, token value or stylesheet rule — the range changes no `.css` file;
  - no new shared control and no new state of one, so the kitchen-sink page needs nothing new — a cell with longer words is the same pick cell;
  - both layouts were checked with measurements at 360 px — slice 13's report, read before;
  - roles keep their meanings.
- **`guidelines/coding-browser-module.md`:**
  - no hook or effect is added;
  - no screen builds itself through the DOM API;
  - the view names no item by identifier or name — `tests/invariants/test_content_identifiers.py` passes;
  - the `index` key of the chest list in `headquarters.tsx` is a static list's key, not a hook rule.
- **`src/browser/AGENTS.md`:** no value is written in place of a design token — `tests/invariants/test_browser_view_token_values.py` passes.

### The data files (`src/browser/sim/data/items.ts`, `skills.ts`)

- They import nothing new and read no clock — `test_simulation_isolation.py` passes.
- The widths and bonuses of the draw stand in the data, and a data test holds them (D-18, D-472).
- `guidelines/coding-content-data.md` has nothing more to check.

### The balance instrument (`balance/engine.mjs`, `progression.mjs`, `campaign.mjs`) against `guidelines/coding-balance-instrument.md`

- **Map runs through the game's own functions:** the instrument steps map runs with `takeTrip`, `newMapRun`, `send` and `advanceMinutes`.
- **No game number written into the instrument:** a club named by its kind takes its numbers from `pieceOfKind`.
- **One place for each shared thing:** `campaign.mjs` imports `piecesOfKinds` from `engine.mjs`.
- **Refusal that names the fault:** `chestPiecesOf` refuses chest pieces that disagree with their counts with an error that names the disagreement.
- **Imports:** only built simulation files are imported.
- **Clock, randomness and file writes:** no clock is read, nothing is drawn outside the seed, and nothing is written. The invariants `balance-instrument-repeatability` and `balance-instrument-file-writes` hold (run in the first report).
- **`instrument-game-agreement`:** `tests/balance/agreement.test.mjs` passes, including a map run with a club the character makes.

### The tests the change writes, against `guidelines/testing.md`

- **Level and imitation of the document:** every new test is a unit test. The React screen tests (`tests/view/character-gear-pieces.test.mjs`, `tests/view/chest-pieces.test.mjs`) import `./page-document.mjs` first and take `assert` from it. `tests/view/hand-piece-words.test.mjs` tests pure functions and does not load jsdom.
- **Trust boundary:** the refusals at `src/browser/sim/saved-game.ts` have permanent tests marked `invariant: save-version` — 11 marks in `tests/sim/saved-game-pieces.test.mjs` — named in the trust-boundary table.
- **`decision:` lines:** they quote the log; the foundation check passes.
- **Changing an existing test:** each of the 14 old cases taken out has a reason in a changed decision (D-145, D-467 and D-471: the club's wear moved from the character's count to the piece). I spot-checked the successors, for example `tests/view/gear-lines.test.mjs:172` and `:186` and `tests/sim/weapon-wear.test.mjs:160` and `:367`. No assertion was loosened to make a case pass.
- **Flaky tests:** none seen in any run.

### Mutation testing, the rule „Mutation testing” of `testing.md`

I ran StrykerJS on `src/browser/sim/pieces.ts`, with the nine test files that exercise it. The run ended with exit 0 in 24 s: 118 mutants killed, 32 survived, 4 with no coverage. I sorted every survivor into a group:

- **The guard of `rowOfKind`** (`src/browser/sim/pieces.ts:51-52`, 6 mutants): it throws on a fault of the caller, and no data row reaches it. Not worth pinning down with a test.
- **`samePiece`** (`src/browser/sim/pieces.ts:152-157`, about 15 mutants): every survivor makes two pieces read as different more often. That only makes `teamAtRunEnd` build a new team where it could have kept the old one, so the behaviour stays the same. I found no survivor that makes two different pieces read as the same.
- **`firstOfKind`, `movedToBackpack`, `movedToChest` and `putOn`**, the checks of kind (`src/browser/sim/pieces.ts:174`, `:195`, `:218`, `:240`): equivalent while the club is the only kind kept piece by piece. A second such kind (task 11) would make them matter; the tests of that task will meet them.
- **`madeInBackpack` at `src/browser/sim/pieces.ts:138-139`** (survived and no coverage): only my narrowed list of tests let these live. The crafting of the rope and the bandage in `tests/sim/craft-and-tend.test.mjs`, which passes on the head, goes through that line. I did not re-run the mutants against the full list.
- **The rest** — `src/browser/sim/pieces.ts:96` (empty starting record, equivalent) and the guards with their messages at `:241-242` and `:250-251` — are faults of the caller.

No survivor shows a gap in required behaviour, so the mutation run brings no finding. Its limit: it covered `pieces.ts` alone and a narrowed list of tests. The other changed files of the simulation (`saved-game.ts`, `wear.ts`, `gear.ts`, `program.ts`, `combat.ts`, `run.ts`, `game.ts`, `loop.ts`, `trip.ts`, `judging.ts`, `character.ts`, `types.ts`) remain without a mutation run.

### Invariants

Each entry read above agrees with the code:

- **`trip-transfer`, `trip-run-end`:** pieces follow the clipped counts, the first in order.
- **`program-world-reference`:** a trip list names a kind and a count, never a piece.
- **`simulation-inputs`:** the movers copy what they are given.
- **`catch-up-state`, `death-settled-once`, `solved-map-manual-run`:** the earning loop and the death carry the pieces through the same functions.
- **The rest** of the entries read above were already judged in the first report.

## Checks (command, exit code)

All in a worktree of the head, `.runs/review-whole/head2`, after `npm ci` (exit 0) and `npm run build` (exit 0).

- `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs-stryker-review.json --mutate "src/browser/sim/pieces.ts"` — exit 0. The config is `stryker.config.json` with its test list narrowed to `tests/sim/pieces`, `pieces-run`, `pieces-transfer`, `piece-wear`, `gear-pieces`, `saved-game-pieces`, `weapon-wear`, `combat` and `judging`, and its reports moved to the working copy. Result: 118 killed, 32 survived, 4 no coverage, score 76.62 %.
- `npm test -- <file>`, each exit 0:
  - Python invariant tests (`OK`): `tests/invariants/test_content_identifiers.py` (5), `test_simulation_inputs.py` (2), `test_simulation_isolation.py` (5), `test_program_world_reference.py` (3), `test_browser_view_token_values.py` (4).
  - `tests/balance/`: `cli.test.mjs` (28 pass, 0 fail), `progression.test.mjs` (22/0).
  - `tests/view/`: `body-row.test.mjs` (27/0), `end-window-lines.test.mjs` (12/0), `headquarters-screen.test.mjs` (37/0), `judging-cache-gear.test.mjs` (11/0).
  - `tests/sim/`: `trip.test.mjs` (24/0), `craft-and-tend.test.mjs` (35/0), `loop.test.mjs` (46/0), `catch-up.test.mjs` (35/0), `death.test.mjs` (33/0), `actions.test.mjs` (35/0), `combat.test.mjs` (20/0).
- Not run: the full gate (the orchestrator's), and the mutation run of the other changed files of the simulation (see above).

## Reach beyond the handoff

- StrykerJS with a narrowed test list. `testing.md` asks the reviewer for a mutation run on the changed simulation files. I ran a narrowed one, on `pieces.ts` alone, to keep it short.

## Working copies

- `.runs/review-whole/head2`: a worktree of `b0f82275`, with its `.the-way` a worktree of the submodule at `45802dc2`, `npm ci`, and the Stryker config `.runs-stryker-review.json` inside it.
  - Removed with `git worktree remove --force`, the `.the-way` worktree first through the submodule's repository, then `git worktree prune` in both. `git worktree list` no longer shows it, and the reviewed worktree is clean.
  - Remainder: none. The logs of the runs (`npm-head2.txt`, `build-head2.txt`, `stryker-pieces.txt`, `a-*.txt`) stay in `.runs/review-whole/`, which git ignores.

## Unread material

- The decisions of my index read whole: the same 14 as in the report; this request reached no decision anew.
- Guideline files not read whole: none — every guideline file of the touched parts has now been read whole.
- The glossary of the-way at the pinned commit (`.the-way`): not read. The change uses no term of the process in the product's files.
- The glossary of the product: read by its headings and the six entries named above, not whole.
- The executor reports of the slices, beyond their own-work checks: as in the report.

## Searches not found or unclear

- Not found: a glossary entry for „piece” in `foundations/glossary.md` (the headings searched in full). This is Minor 7.
- Unclear: whether `testing.md` wants the reviewer's mutation run on every changed file of the simulation or allows a choice. I read „Dla zmienionych plików `simulation`” as every changed file, so the run on `pieces.ts` alone leaves the others unchecked, as stated above.

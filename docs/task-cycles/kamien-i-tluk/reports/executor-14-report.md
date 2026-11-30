# Executor 14 — report

**Status:** done with concerns

Slice 14 of the plan: the counts of blows carried across map runs — kept, merged, and set to 0 by a death that takes the gear.

## Commits

- `d532a9eb` feat: the character takes the counts of blows its map run left at each end of a map run, a death that takes the gear sets every count to 0, and every start (earning loop, catch-up, judging, instrument) begins from the character's counts (D-145, D-190, D-460). Base `4869d5b1`.

## Files changed (added / removed lines)

| File | + | − |
|---|---|---|
| `src/browser/sim/gear.ts` | 28 | 16 |
| `src/browser/sim/wear.ts` | 5 | 0 |
| `src/browser/sim/game.ts` | 14 | 17 |
| `src/browser/sim/loop.ts` | 14 | 10 |
| `src/browser/sim/judging.ts` | 3 | 1 |
| `balance/engine.mjs` | 3 | 1 |
| `tests/sim/weapon-wear-runs.test.mjs` (new) | 424 | 0 |
| `tests/sim/judging.test.mjs` | 4 | 2 |
| `tests/sim/loop.test.mjs` (outside *Change*, see Adaptations) | 6 | 6 |
| `tests/sim/team.test.mjs` (outside *Change*, see Adaptations) | 1 | 1 |
| `stryker.config.json` | 1 | 0 |

## What the code does

- `teamAtRunEnd(team, characterId, runCharacter, taken)` in `src/browser/sim/gear.ts` now takes the map run's character (`Pick<RunCharacter, "gear" | "wear">`) in place of its gear alone. The character always takes the run's counts, whichever piece the slot merge leaves in a slot (D-460, Q1). Where `taken` is true, every count is `newWear()`, all 0 (D-145, D-190, Q12). A change of counts alone now counts as a change, so a run that changed only the counts no longer returns "the very team". `teamAtRunStop` passes `run.character` too, so „Restart” and „Zakończ” before a completion and a death carry the counts. After a completion or a death they leave the team as it stands.
- `sameWear` was added to `src/browser/sim/wear.ts`. It compares two counts over the weapon kinds of the data.
- `game.ts`: `teamAfterDeath`'s fifth parameter is now `runCharacter`, also a `Pick<RunCharacter, "gear" | "wear">`. `settleDeath` and the completion in `advanceMinutes` pass `run.character`. `game.ts` has no new code lines (net −3); the size rule reports 0 over the threshold.
- `loop.ts`: `beginRun` passes `character.wear` to `newMapRun`, so the first map run of a loop, every next one and the catch-up begin from the character's counts. `stopLoop` and both branches of `takeEnd` pass `run.character`.
- `judging.ts`: each of the twelve runs gets `character.wear`, the team character's counts as they stand. The judging changes nothing.
- `balance/engine.mjs` `startOf` passes `character.wear`.

## Checks run

| Command | Exit |
|---|---|
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` on the base code (code stashed, test staged), the run that comes first | 1: all 8 cases fail at their assertions, for the expected reason (character counts left at `{5,9}` where `{3,6}` was expected, a loop run starting at `{0,0}`, and the judging showing no one-blow fight) |
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` with the change | 0 (8/8) |
| `npm test -- tests/sim/judging.test.mjs` | 0 |
| `npm test -- tests/sim/loop.test.mjs`, first run | 1: 2 cases fail with `TypeError … reading 'mainHand'`, because they call `teamAfterDeath` with a `Gear` (see Adaptations) |
| `npm test -- tests/sim/loop.test.mjs` after the call sites were adapted | 0 |
| `npm test -- tests/sim/team.test.mjs` after the call site was adapted | 0 |
| `npm test -- tests/sim/catch-up.test.mjs` | 0 |
| `npm test -- tests/sim/death.test.mjs` | 0 |
| `npm test -- tests/sim/gear-state.test.mjs` | 0 |
| `npm test -- tests/sim/gear-transfer.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 (run before and after the last edits) |
| `npm run typecheck` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 ("0 functions and files over a threshold in 390 files") |
| `npx eslint` on the 10 changed code and test files | 0 (`stryker.config.json` is outside the configuration and gives only the warning "File ignored") |
| `npx prettier --check` on the changed files and `stryker.config.json` | first 1 (`tests/sim/team.test.mjs` after my edit), then 0 after `prettier --write` |
| `node --test tests/sim/rules.test.mjs` (asked by the orchestrator) | 0 (6/6) |
| `npm test -- tests/invariants/test_simulation_inputs.py`, `test_simulation_isolation.py`, `test_character_team.py`, `test_map_run_repeatability.py`, `test_content_identifiers.py` | 0 each |
| `node --test tests/sim/*.test.mjs` after one `npm run build` (every simulation test file, to find tests broken by the carried counts) | 25 failing cases, all in `tests/sim/saved-game.test.mjs`. The same 25 fail on the base: code stashed, rebuilt, file run, identical sorted list. They are no failing check of this slice (see Problems). |
| `node --test tests/balance/*.test.mjs` | 0 failures |
| `python -B .the-way/elements/common/foundation_check.py` | first 1: 3 errors, "the quotation does not begin a sentence of `D-145`" in the new test. Fixed by quoting D-145's second sentence whole. Then 0. |

Not run: the full `npm test`. It is the cycle's run (handoff, "The gate"). StrykerJS was not run either: the testing guidelines give it to the reviewer.

## Own-work check

- **The requirement most likely unmet:** a death of the earning loop with no practice and no use left (the loop goes on) has to set the counts to 0 *and* let the next map run start at 0. The trap: `teamAfterDeath` returns early for `noPractice` with `geared`, and `beginRun` reads the merged character. **Check:** the row "no practice, none left" in the loop-death case asserts `ala(after).wear` and `after.loops[ALA].run.character.wear` are both `{0,0}`, and the catch-up case "a death with no practice and no use" compares the open game with the catch-up. **Result:** passes. On the base it fails, with the counts kept.
- **Mutations in my head:**
  - `taken` keeping `before.wear`: caught by the death cases (`FRESH` expected).
  - `changed` ignoring the counts: caught by the first case, where the gear stays empty and only the counts change.
  - `beginRun` without wear: caught by the loop cases and the catch-up.
  - `judging.ts` without wear: caught by the judging case, which shows 24 health taken instead of at most one club blow.
  - **Not caught:** `startOf` of `balance/engine.mjs` dropping `character.wear`. No test of `tests/balance/` gives the instrument a character with counts, and that directory is outside the slice's *Change* (see Concerns).

## Walk through the running product

The change alters what a player meets in the running game: a weapon worn in one map run goes on wearing in the next, and a death with no use left gives back fresh weapons. The screen does not show counts yet (the gear tile with blows is a later slice, and the view has no word for a break), so the walk read the data the running game holds: the saved document through `GET /api/saved-game`, after the page's own acts.

Where: Windows 11, `npm run local` at `https://127.0.0.1:53285`, Playwright CLI 0.1.22 (Chromium), a made-up account at `example.test`. The two states were built with the simulation by a working-copy script and sent by the page's own save request (`.claude/skills/loop2-play/SKILL.md`, "Compose a game state"). Both loaded with `loadSavedGame` before sending.

| Case | By what | Verdict |
|---|---|---|
| 1. A manual map run of Skraj lasu whose character lost 3/6 (stick/club), the character holding 0/0. Click „Zakończ”: the character holds 3/6. | „Zakończ” in the browser, then the saved document (revision 2) | passed: character `{stick:3, club:6}`, run null |
| 2. Then „Mapy” → Skraj lasu → „Wejdź: Agent”: the new map run starts from 3/6. | Browser, then the saved document (revision 3) | passed: run `{3,6}`, character `{3,6}` |
| 3. A character with practice holding 5/9, no use of the resurrection left, the run (3/6) one minute from a death of cold. „Wznów”: the death takes the gear and sets every count to 0. | Browser („Wznów”, the page settled the death), then the saved document (revision 10) | passed: settlement `progressLost`, generation 2, character `{0,0}`. The screen showed „Mag zamarzł” and the sentence about the resurrection with no use. |
| 4. Side observation | Console of the page | nothing: 0 errors, 0 warnings in every step |

A first run of case 3 composed the character at 0/0 and could not tell anything. I redid it with 5/9 (above).

**What I did not check in the browser:** „Restart”, a completion, the earning loop, „Zatrzymaj”, the catch-up after an absence and the judging. Each is held by a case of `tests/sim/weapon-wear-runs.test.mjs` on the same functions the page calls, and walking them adds the same layer cases 1–3 already crossed. I also did not check a weapon breaking earlier in a later map run as the player would see it in combat: the view shows no break yet, and a fight with the wolf takes long play. Nothing fell wrong, nothing was corrected, and no error outside the task's scope was seen. No screenshot was taken.

## Adaptations of section 4 (plan and code)

- Small mismatch: `teamAfterDeath` is called directly by `tests/sim/loop.test.mjs` (lines 1312, 1325, 1368, 1398, 1402, 1406) and `tests/sim/team.test.mjs` (line 254, the helper `dies`). Neither file is in the slice's *Change*, but the plan's Checks hold `loop.test.mjs`.
  - What I did: those calls passed `character.gear` as the fifth argument. I changed them to pass the character itself, which holds `gear` and `wear`. Same meaning: the run left the character's gear and counts as they are.
  - These tests failed for the signature, not because counts carry over, so this is not the case of the *Goal*'s sentence about tests for the orchestrator to give an owner.
  - Rejected: a sixth parameter `runWear: Wear = died.wear`, which would have left those files untouched. A caller that forgets the run's counts would silently keep the old counts, which is the bug this slice removes.

## Reaches beyond the dispatch

- `src/browser/sim/run.ts` (`newMapRun`, read for its `wear` parameter) and `src/browser/sim/types.ts` (`Wear`, `RunCharacter`): the signatures I call.
- `tests/sim/gear-transfer.test.mjs`, `tests/sim/weapon-wear.test.mjs` and `tests/sim/reference-programs.mjs`: read for fixtures and test style.
- `tests/sim/loop.test.mjs` and `tests/sim/team.test.mjs`: changed, see Adaptations.
- `.the-way/task-cycle/change/walkthrough.md` and `.claude/skills/loop2-play/SKILL.md`: read for the walk, as the method says.
- `tests/balance/agreement.test.mjs` and `tests/balance/gear.test.mjs`: read to see whether any balance test reaches `startOf` with counts. None does.

## Choices

- **`teamAtRunEnd` takes the run's character** (`Pick<RunCharacter, "gear" | "wear">`) rather than a fifth parameter for the counts. It has no callers outside `src/browser/sim/`, and gear and counts are given together at every end. Rejected: a separate `runWear` parameter, which means more arguments at each of six calls. Cost if wrong: none for behaviour.
- **The judging uses the team character's counts**, also for a character in an earning loop, not the counts of the loop's map run going on. This is "the character's counts as they stand" of the *Goal*, and the gear analogue of D-439. Rejected: the counts of the loop run, which its next map run would start from. Cost if wrong: in a loop, the judging may start a weapon less worn than the loop's next map run will. No test fixes that choice; the judging case is at the camp.
- **Tests set the run's counts directly** (`worn(run, …)`), as `tests/sim/gear-transfer.test.mjs` sets the run's gear, instead of fighting for them. This keeps the expected counts written out. The judging case alone fights for real (a club one blow from its limit), because the judging gives only results.
- **The `passed` reference helper of `tests/sim/judging.test.mjs` now gives the run the character's gear and counts**, so its relation stays the judging's definition for a character that holds either. No expectation changed.
- **`tests/sim/weapon-wear-runs.test.mjs` stands before `tests/sim/weapon-wear.test.mjs` in `stryker.config.json`** (`-` sorts before `.`). `test_mutation_test_selection.py` passes.

No invariant test was changed.

## Concerns

1. **`startOf` of `balance/engine.mjs` passing `character.wear` is held by no test.** Every balance test starts a character at 0/0, and `tests/balance/` is outside this slice's *Change*. A case giving `makeState`/`startOf` a character with counts — or an agreement case with a worn club — would hold it. The orchestrator may give it an owner. `makeState` also has no option for counts, so the instrument cannot yet be asked to start from worn weapons from the command line.
2. `tests/sim/saved-game.test.mjs`: 25 cases fail on the base and after this slice, the same names (for example „a document of the current version loads into the state it describes”). The ones I read refuse the load (`actual: undefined`). The cause is not verified; my guess is the version-12 document fixture of that file lacks the counts an earlier slice added. They are no failing check of this slice. The orchestrator should check that an earlier slice's *Goal* announced them with a repairing slice.

## Problems observed

- The 25 failing cases of `tests/sim/saved-game.test.mjs` (Concerns, point 2). The evidence was in `.runs/executor-14/saved-game-base.txt` and `.runs/executor-14/sim-all.txt` (both removed with the directory): identical sorted lists of `✖` lines.
- The first foundation check failed on three `decision:` quotations that did not begin a sentence of D-145. Corrected before the commit.

## Working copies

- `.runs/executor-14/`: the compose script `compose-wear.mjs`, the run logs and the base runs. Base runs were made by `git stash push -- src balance` in the worktree, never in another checkout; each stash was popped at once and the worktree checked. Removed before returning.
- `.playwright-cli/`: the composed documents and the send/read scripts of the walk. Removed after the walk; `playwright-cli close` and `npm run local:stop` ("Local starts stopped: 1") ended the browser and the start.
- `.runs/local-start/<process>-53285-…/`: the start's own database, made by the product's tool. It is no working copy of mine and stays until the next start, as the skill says.
- `dist/`: rebuilt by the product's build, from the committed code.

## Unread material

none

## Searches not found or unclear

- The plan's *Choices*, which the *Goal* names for the judging ("see *Choices*"), are not in the handoff. I followed the *Goal*'s words: the character's counts as they stand, changing none.
- No decision sentence speaks of the counts in a judging (D-439 names the gear only). The judging case carries the D-145 sentence on wearing on from the count.

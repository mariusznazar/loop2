# Executor 24 report: slice 24 of `czary-maga`, „Rozbłysk” and the order of the turns in the record

**Status:** `done with concerns`

What is made:
- With „Rozbłysk” bought, the character acts first in every turn of an encounter.
- A turn that the character's own action ends, by beating the wolf or fleeing by „Podmuch”, holds no action of the creature.
- „Zawierucha” cast first takes the wolf's action of the same turn and of the next one.
- `CombatResult` holds `characterFirst`, and `CombatExchange.creatureAction` may be null.
- The load reads both inside version 15 and refuses the crafted cases as `shape`.

The concern: the record paragraph on screen still prints the wolf's part before the mage's part in every turn, also with „Rozbłysk”. Fixing that is slice 15's work (see the walk below).

## Commits (on base `9feeb556946cc42f5f0d4eff3c2893d32ed58b5c`)

- `8e8224a7` test: `tests/sim/rozblysk.test.mjs`, written first and failing, and its line in `stryker.config.json`
- `3b083382` feat: the change itself:
  - `combat.ts`, `combat-spells.ts`, `types.ts`, `saved-game.ts`
  - the two view consumers
  - the current-version document of `tests/sim/saved-game.test.mjs`
- `988e0286` test: the saved-game cases in `tests/sim/saved-game-spells.test.mjs`

## Files changed (`git diff --numstat 9feeb556 HEAD`, added / removed)

| File | + | − |
|---|---|---|
| `src/browser/sim/combat-spells.ts` | 10 | 1 |
| `src/browser/sim/combat.ts` | 62 | 19 |
| `src/browser/sim/saved-game.ts` | 57 | 9 |
| `src/browser/sim/types.ts` | 10 | 2 |
| `src/browser/view/body-blow.ts` (reach) | 1 | 1 |
| `src/browser/view/combat-line.ts` (allowed by the handoff) | 5 | 5 |
| `stryker.config.json` | 1 | 0 |
| `tests/sim/rozblysk.test.mjs` (new) | 194 | 0 |
| `tests/sim/saved-game-spells.test.mjs` | 220 | 4 |
| `tests/sim/saved-game.test.mjs` (reach) | 13 | 4 |

## Checks (command → exit code)

**Written first, on the base code, after `8e8224a7`:**
- `npm run build` → 0.
- `node scripts/test-node-file.mjs tests/sim/rozblysk.test.mjs`, first run → 1. Four tests failed on assertions. The lethal-bite test stopped on a `TypeError` (the character action was null on the base), so it had not yet failed for the expected reason. I changed it to optional chaining before the commit.
- The same command, second run → 1, all 5 tests failing on assertions:
  - the turn order;
  - `characterFirst` undefined, where `false` was expected;
  - the creature part not null;
  - `strike, lost, lost` where `lost, lost, strike` was expected;
  - the character action missing in the lethal turn.

**Invariant `save-version`, the new refusal test seen failing once.** I broke `saved-game.ts` for a moment, then restored it from a copy. After the restore the diff stat was identical, and I rebuilt.
- Both new checks removed: `npm run build` → 0, then `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` → **1**. It failed at "the mage first with no „Rozbłysk”".
- Only the turn-position check removed: the same command → **1**. It failed at "no action of the creature with the wolf first".

**After the change, at the head, built:**
- `npm run build` → 0
- `node scripts/test-node-file.mjs tests/sim/rozblysk.test.mjs` → 0 (5)
- `node scripts/test-node-file.mjs tests/sim/combat-spells.test.mjs` → 0 (8)
- `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` → 0 (16)
- `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs`:
  - → **1** before I added the field to its hand-written version-15 documents (26 of 60 failed, every case that loads `DOCUMENT`, since the strict load now asks for `characterFirst`);
  - → 0 (60) after.
  - The cause is in the requirement. The shape change is this slice's *Goal*, and the saved-game guideline lets the document be rewritten without a version raise while no version-15 save exists anywhere. The comment over the document now says so.
- `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` → 0 (20)
- `node scripts/test-node-file.mjs tests/view/combat-line.test.mjs` → 0 (8)
- `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` → 0
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` → 0
- `npm run typecheck` → 0. Before the two view adaptations it gave 6 errors: `body-blow.ts:46` and `combat-line.ts:89,91`.
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors"), run before and after the last test edits.

**Tests of the code I touched, one file each, all → 0:**
- `tests/view/body-blow.test.mjs` (8)
- `tests/sim/encounters.test.mjs` (29), `gear-combat` (8), `gear-combat-wear` (10), `otulina` (13), `fox` (4), `pressure` (16)
- `saved-game-pieces` (14), `weapon-wear` (12), `team` (27), `loop` (46), `loop-record` (24), `death` (33), `catch-up` (35)
- `judging-record` (16), `judging` (20), `purity` (3)
- `tests/view/gear-words` (7), `tabs-area` (14), `end-window-game` (27), `body-row-motion` (9)
- `python -B scripts/test.py`, each → 0:
  - `tests/invariants/test_map_run_repeatability.py`, `test_simulation_randomness.py`, `test_action_in_progress.py`
  - `test_character_team.py`, `test_program_closed_lists.py`, `test_simulation_isolation.py`, `test_simulation_inputs.py`
- `npx eslint` on the nine changed TS/test files → 0. `npx prettier --check` on them and on `stryker.config.json` → 0.

**A failing test that is not this slice's:** `node scripts/test-node-file.mjs tests/view/chronicle.test.mjs` → 1 (3 of 33). The three failing tests are all about the first chill, for example "the first chill gives one entry of the discovery…". I ran the same command on the base, in a worktree of `9feeb556` built there → 1, with the same three failures. They are not this slice's fault, and no Change file of mine touches the chronicle.

**Not run:** the full gate (`npm test`), as the handoff orders. Mutation testing (StrykerJS) is the reviewer's step (WAY-253).

## Own-work check

**The requirement I judged weakest:** the record holding the order (*Goal*). My tests check `resolveCombat` and a document written by `savedGame` from a `resolveCombat` result. No test drives the whole path of a map run:
- the attack;
- the five minutes through the game's minute function;
- the beaten attack or the flight counted by the map run;
- the save written by the game and read back.

**The check:** the probe `reports/executor-24-probe-flare-run.mjs`. Run it from the worktree root with `node <path>` after `npm run build`.

**What it showed:**
- Kick: `creatureDefeated`, `characterFirst: true`, 8 turns, last creature action `null`, first character health 100, `defeatedAttacks: 1`, health 65. The save loads `ok` with `characterFirst: true`.
- „Podmuch”: `characterFled`, 1 turn with a null creature part, `defeatedAttacks: 0`, health 100. The save loads `ok`.

The first probe run gave `shape`. That came from the probe itself: it called `stepMinute` of `run.ts` directly and left `minutesByAction` and the rule counts unsummed. I rewrote it to use `advanceMinutes` of `game.ts`.

## Walk of `walkthrough.md`

**What a user sees differently.** A mage who bought „Rozbłysk” now acts before the wolf in every turn:
- the fight costs fewer bites;
- a flight by „Podmuch” in the first turn costs no bite;
- „Zawierucha” spares the bite of the turn it is cast in.

Shared code it touches: `resolveCombat` (every fight), the load of every save, the record paragraph (`combatText`) and the blow marker (`blowMarker`).

**The way to the product.** `.claude/skills/loop2-play/SKILL.md`:
- `npm run local` printed `Local game: https://127.0.0.1:59785`.
- Playwright CLI 0.1.22 with Chromium, on Windows 11.
- A made-up account `agent24@example.test`, made through the login card.
- States composed by `reports/executor-24-walk-compose-flare.mjs` (`node <path> kick|gust|gale`). It builds „Agent” with „Rozbłysk” bought by `buyBranch`, plus „Zawierucha” for `gale`, on Las — głębiej, attacked in minute 181. Each state was checked with `loadSavedGame` and sent by `PUT /api/saved-game`.
- For each state: reload, „Wznów”, about 9 s at 1×, then read the page text and `GET /api/saved-game`.

| Case | By what | Verdict |
|---|---|---|
| Kick with „Rozbłysk”: the wolf is beaten in 8 turns, 5 bites, the last turn has no wolf action, the attack is counted | `GET /api/saved-game` after the turns; the page text | passes in the simulation and the save: `creatureDefeated`, `characterFirst: true`, creature kinds `strike×5, dodge, dodge, null`, `defeatedAttacks: 1`, health 66.05 at minute 207 (65 after the turns). **The paragraph reads in the wrong order**: „Wilk gryzie: −7 · Mag kopie: wilk 21/24 …”, the bite printed before the kick that came first |
| „Podmuch” first: the flight ends turn 1 before any bite | the same | passes: `characterFled`, 1 turn with a null creature part, health 100, `defeatedAttacks: 0`, energy 90.5 at minute 207 (80 after the turns). The paragraph reads „Mag rzuca podmuch: wilk 24/24 · Wilk odszedł.”: no bite is printed, but the end words are today's (slice 15 changes them) |
| „Zawierucha” + kicks with „Rozbłysk” at 30 energy: the wolf loses its action in turn 1 and turn 2, and the first bite comes in turn 3 | the same | passes in the save: creature kinds `lost, lost, strike×4, dodge, dodge, null`, energy 11 at minute 207 (0 after the turns), health 73.05. **The paragraph prints each lost turn as „Wilk odskakuje”, before the mage's action** (slice 15) |
| A save holding `characterFirst: true` and a null creature part loads in the browser | reload with the `gale` save on the server | passes: no „Zapis był uszkodzony”, no „Coś w grze się zepsuło”, the paragraph stands, `playwright-cli console error` shows 0 errors |
| Side observation | browser, console | no console error in any case. The order of the paragraph and its words for a lost turn and a flight are slice 15's (`combat-line.ts`, „the actions in the order the turns give them”). I gave the view only the null guard the handoff allows |

**What I did not check:**
- The phone layout and a screenshot. This slice changes no layout, and the paragraph's text is slice 15's, so I took no screenshot and pushed none.
- The blow marker on screen with a null creature part. `tests/view/body-blow.test.mjs` passes, and the guard only skips a null part.
- The paragraph's order: it falls wrong, and correcting it is outside my *Change* (named in the cases above).

**Errors outside this slice's scope:** the order of the record paragraph with `characterFirst`, „Wilk odskakuje” for a lost turn, and „Wilk odszedł.” after a flight. All three are in `src/browser/view/combat-line.ts`, which slice 15 rewrites. Slice 15 can now read `result.characterFirst` and a null `creatureAction`.

## Reaches beyond the handoff

- **`tests/sim/saved-game.test.mjs`, changed (13 added, 4 removed).** `characterFirst: false` is added to `LAST_COMBAT_15.result` and `OLA_FLIGHT.result`. The header comment of the version-15 document says the version was changed without a raise, since no version-15 save exists anywhere (the exception the saved-game guideline asks the comment to name). Without this, 26 cases of a check the slice names fail. I read the file in part only (see *Unread material*).
- **`src/browser/view/body-blow.ts:46`, changed (one line).** `blow.kind` became `blow?.kind`. It is the second consumer of the creature's part, and the *Goal* says every consumer adapts. The build failed without it. Before changing it I read `guidelines/styleguide-browser-view.md` whole and `guidelines/coding-browser-module.md` whole, as `AGENTS.md` asks for a browser-view file.
- **`src/browser/view/combat-line.ts:87-95`.** The smallest change the handoff allows: the creature's words are pushed only for a non-null part.
- Read for the code:
  - `src/browser/sim/data/skills.ts` (the branch `firstBlow`, effect `firstStrike`; the skill thresholds)
  - `src/browser/sim/spells.ts` (whole)
  - `src/browser/sim/skills.ts` (`skillBonus`, `branchRank`, `branchActionAvailable`, `skillProgress`)
  - `src/browser/sim/game.ts:680-730` (`teamAfterDeath`, to see whether a run character's skills change after a fight) and `884-896` (`advanceMinutes`)
  - `src/browser/sim/run.ts:461-473` (`newMapRun`)
  - `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs:24-34`
  - `tests/quality/eslint-size-rules.mjs:1-80` (the thresholds, and the exception of `saved-game.ts`)
- For the walk: `.the-way/task-cycle/change/walkthrough.md`, `.claude/skills/loop2-play/SKILL.md` and `reports/executor-10-walk-compose-combat.mjs`.

## Working copies

- `.runs/executor-24/`: build and test outputs, a worktree of the base at `.runs/executor-24/base` (its `node_modules` was a junction), the backup of `saved-game.ts` for the break, the probe and the compose script. Removal:
  - the junction removed with `rmdir`;
  - the worktree removed with `git worktree remove --force`, then `git worktree prune` (`git worktree list` no longer shows it);
  - the directory removed.
- `.playwright-cli/` at the worktree root: the composed states and the run scripts. Removed. The browser was closed with `playwright-cli close`, and the start ended with `npm run local:stop` ("Local starts stopped: 1").
- The local start's database under `.runs/local-start/` stays, as the play skill gives.
- The main checkout's `node_modules` junction in the worktree root is intact.
- Kept beside this report as the input and command of the probe and the walk: `reports/executor-24-probe-flare-run.mjs` and `reports/executor-24-walk-compose-flare.mjs`.

## Unread material

- `tests/sim/saved-game.test.mjs` (about 4,800 lines), a file I changed, read in part only: lines 100-150 (the header comments of the documents), 380-530 and 1540-1670 (the documents of versions 10/14/15). The rest I did not read, for its size. The change is two fields and comments, and the file's 60 cases pass.
- `guidelines/testing.md`: read whole, in two parts.
- Everything else the handoff names I read whole.

## Searches not found or unclear

- How a character's „Rozbłysk” is read in code. No helper existed for the effect `firstStrike`. The idiom `skillBonus(skills, kind) > 0` is the one used for the other no-number branches „Czysty płomień” (`program.ts:102`) and „Zwiad” (`run.ts:756`), so I followed it.
- Whether a map run character's skills can change after a fight (which would make `characterFirst: true` without „Rozbłysk” a legitimate save). `teamAfterDeath` changes the team character's skills, not the run character's. The load's existing check of „Zawierucha” turns (`branchActionAvailable` on the same skills) rests on the same assumption.

## Choices, with the way rejected and the cost if wrong

1. **`actsFirst(skills)` in `combat-spells.ts`, read from the data effect `firstStrike`, used by `combat.ts` and by the load.** Rejected: naming the branch `firstBlow` in code, which goes against D-18; or a second copy of the predicate in `saved-game.ts`. Cost if wrong: one import.
2. **`combatTurn` holds one turn in either order; `resolveCombat` only loops and counts rule starts.** It keeps `resolveCombat` at about 40 lines, under D-425. The early ends are unchanged:
   - the wolf first: a lethal bite leaves the character no action;
   - the character first: an outcome other than "going on" after its action leaves the creature no action.

   `losingTurn` needed no change: with the character first, the action "not yet come" is that of the same turn. Rejected: two loops, one per order. Cost if wrong: none to behaviour.
3. **One `characterFirst` per encounter, computed at the start from the run character's skills.** The skills do not change within a fight. Rejected: an order per exchange, which the *Goal* rules out.
4. **The load refuses more than the *Goal* lists:** a null creature part paired with a null character part in the last turn. The order that allows a null creature part needs the character's action to end the turn. The guideline allows refusing more ("Wolno odmówić więcej"). The load does not check `characterFirst: false` against a character with „Rozbłysk”: the *Goal* does not ask it, and the load reads results against their turns nowhere else. Cost if wrong: one condition.
5. **The new branch of the shape (a null creature part, `characterFirst: true`) is filled in the documents of `saved-game-spells.test.mjs`, built by the game from a real fight. The current-version document of `saved-game.test.mjs` only holds `false`.** Rejected: giving Ola or Ala „Rozbłysk” in that document, which needs their skills, their Understanding trees and new turns written by hand in a file outside the *Change*. Cost if wrong: the version document does not "fill every optional branch" for this one; a reviewer may ask for it there.
6. **`tests/sim/combat-spells.test.mjs` is unchanged.** It is in the *Change*, but none of its cases breaks or needs the order. The Rozbłysk case of „Zawierucha” stands in `rozblysk.test.mjs`, as the *Checks* place it.

## Problems, as observed

- The record paragraph prints the creature's part first in every turn also with `characterFirst: true` (walk, rows 1 and 3). This is for slice 15.
- The *Verification* of D-140 still says that „Rozbłysk” is held by no test („For where a creature's behaviour comes from and for „Rozbłysk” and „Zawierucha”, which no test holds yet”). `tests/sim/rozblysk.test.mjs` now holds it. The entry is not this slice's to change; it goes through the foundation skills.
- `tests/view/chronicle.test.mjs`: 3 tests about the first chill fail on the base and at the head alike (see *Checks*).

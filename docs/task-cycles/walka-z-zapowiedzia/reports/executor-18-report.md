# Report: executor-18 (Slice 18)

**Status:** done

Commits `151554030` and `4c13a1bbc` (the fallback, see the last section), on `task/walka-z-zapowiedzia`, base `e1981db0a`. The version is 47.

## Files changed

| File | + | − | In *Change* |
|---|---|---|---|
| `src/browser/sim/saved-game.ts` | 262 | 105 | yes |
| `src/browser/sim/types.ts` | 11 | 22 | yes |
| `guidelines/coding-saved-game.md` | 29 | 9 | yes |
| `tests/sim/saved-game-fight.test.mjs` (new) | 563 | 0 | yes |
| `tests/sim/saved-game-fixture.mjs` | 263 | 70 | yes |
| `tests/sim/saved-game-admitted.test.mjs` | 25 | 11 | yes |
| `src/browser/sim/combat.ts` | 0 | 1 | no |
| `src/browser/view/scene-fight-steps.ts` | 0 | 1 | no |
| `tests/sim/fight-turns.test.mjs` | 0 | 1 | no |
| `tests/sim/encounter-gear.test.mjs` | 0 | 1 | no |
| `tests/sim/saved-game-dish.test.mjs` | 1 | 1 | no |
| `tests/view/combat-line-spells.test.mjs` | 21 | 4 | no |
| `tests/view/scene-fight-frame.test.mjs` | 0 | 6 | no |

`src/browser/sim/data/creatures.ts` did not change: `rules` and its types had already left it.

## Concern, settled by way 1 in `4c13a1bbc` (see the last section)

**A loaded game whose fight names a blow the creature's sequence does not hold makes the view throw.** The section says the reader reads no game data for the record, so `announced: 9` for the wolf loads (`{ ok: true }`). `announcedMove` in `src/browser/view/combat-line.ts:173` then throws `the round announced no move`, and `combatText` is called with the last fight by the end window (`end-window.tsx:219`) and by the area of tabs (`tabs-area.tsx`). Seen with `reports/executor-18-probe.mjs` (run then from `.runs/executor-18/`; its imports are relative to a directory two levels under the root): it prints `true`, then `THROWS the round announced no move`. No game of today writes such a record. A crafted save does, and so does any later change that shortens a creature's sequence without raising the version. Ways:

1. (recommended) the view words a round whose blow it does not know without the name of the blow, in `combat-line.ts`; D-213 stays as it is. The scene was not checked for it, since it draws a fight under way, which is resolved anew.
2. the reader compares `announced` with the length of the sequence, as a reference the view follows; against the section, and a shorter sequence would then refuse saves of the current version.

Neither file was mine to change for this, so nothing of it is made.

## Adaptations outside *Change*

Each follows from fields the *Goal* takes out of the types, or from a file my *Checks* name.

- `combat.ts`: `characterFirst: true` left the result; with it the strict reader would refuse every fight the game writes.
- `scene-fight-steps.ts`: the branch for a creature's turn of the kind `dodge` no longer compiled.
- `scene-fight-frame.test.mjs`: two rows of one table drew that same creature's turn. Cause: the kind is gone by the requirement. The creature's dodge as an answer to a strike stays tested in the file.
- `fight-turns.test.mjs`, `encounter-gear.test.mjs`: an assertion and a key of `characterFirst`.
- `combat-line-spells.test.mjs`: its three hand-written rounds were of the old form (its comment said they waited for this reader); they now hold every field, and the expected words did not change.
- `saved-game-dish.test.mjs:25`: 46 to 47. The merge report gives this file to Slice 19, the *Checks* of this slice name it.

## Checks

| Command | Exit |
|---|---|
| `node --test tests/sim/saved-game-fight.test.mjs` before the code | 1, all 6 cases, on assertions (`ok: false, reason: shape`) |
| the same after it | 0, 6 of 6 |
| `heavy.py -- npm run build` before the code | 0 |
| the same after the types changed | 1: TS2367 in `scene-fight-steps.ts:39`; then 0 |
| `heavy.py -- node --test --test-concurrency=2` with the 14 files of *Checks* | first 1 (12 cases of `saved-game-dish`, 1 of `combat-line-spells`, see above) |
| the same with `throw`, `weapon-wear`, `encounter-gear`, `pressure` and `scene-fight-frame` added, on the final code | 0, 264 of 264 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1: one error, `tests/sim/saved-game-spells.test.mjs:932`, a quotation of D-140 in a file of Slice 19 |
| `npx eslint` on `src/browser/sim`, `tests/sim` and the changed view files; `npx prettier --check` on the changed code | 0 |

The cases of `throw`, `weapon-wear`, `encounter-gear` and `pressure` that waited for this reader pass.

**Breaking the reader:** each of the 26 `refuse()` calls between the defence and the rounds was taken out of the built file, one at a time, and only `saved-game-fight.test.mjs` run. The first pass left 7 alive, for which I added cases; the second left none.

**Left failing, as the *Goal* announces.** Slice 19: `saved-game-tiers` (1 case), `saved-game` (5), `saved-game-spells` (9), `saved-game-spells-cast` (3), `saved-game-suppression` (2), `saved-game-pieces` (1), `saved-game-functions` (2). Slice 20: `carried-fields-versions` (1). `carried-versions` was announced as failing and passes, 90 of 90; it still lacks its case of version 46. I read the messages of five of these files (`suppression`, `functions`, `tiers`, `spells-cast` and one case of `saved-game`): each stops on an old form, on 46 or on a precondition of the old fight, such as `cold` for a death in combat. The messages of `saved-game-spells`, `saved-game-pieces` and the other four cases of `saved-game` I did not read. I ran none of these files on the base, since the *Goal* announces them.

Also run by file, passing: `carried-fields`, `carried-functions`, `carried-save`, `carried-waiting-loop`, `carried-decisions`, `carried-programs`, `enchanted-piece`, `furnace-walk`, `saved-game-extracted-here`, `-waiting`, `-moves`, `-archetypes`, and 34 more files of `tests/sim` and `tests/view` that read a saved game or a fight.

Not run: the full suite, as the rules give; `tests/quality` beyond the size test; the `carried-sweep` files.

## Own-work check

The requirement most likely missed: the game must never write a fight its own load refuses (D-386). The check resolves fights of the wolf, the bear and the fox by 9 programs and 12 seeds each, with and without „Kontra”, „Podcięcie” and „Rozbłysk”, by stamina and by nature energy. Every one loads back equal, and a set asserts that all forms of a round occurred: both dodges on both sides, no strength, a counterattack, a drained defence, a lost turn, burning, no part of the creature, and the four outcomes. It passes and stays as the first case of the new test file.

## Walk

System: Windows 11, headless Chromium of the repository's Playwright, desktop layout, the local game of `tests/browser/local-game.mjs` on 127.0.0.1. Script: `reports/executor-18-walk.test.mjs`; screenshots: `reports/executor-18-shots/`. The attack was prepared by the game's functions and put to the server as a save.

What I did not check: the phone layout (nothing of the layout changed); the sentence over a carried older game, which belongs to Slice 21; a fight of a character of stamina in the browser, since both walks were a mage's (the unit test loads both).

| Case | By what | Verdict |
|---|---|---|
| A game saved in the middle of a fight has version 47 | `GET /api/saved-game` after „Pauza”, wolf and bear | right |
| After a reload the same fight stands in the same turn | header and bars read before and after: wolf minute 93, health 12, stamina 30, character 86 and 70; bear minute 183, 36 and 50, character 79 and 55 | right, equal in both |
| The same draws in the same rounds | the result the server holds after the fight against the one resolved from the save made in the middle: wolf 14 rounds, bear 22 | right, equal whole |
| A fight that ended loads back | reload after the fight, the paragraph read on the page | right, no notice of a damaged or older save |
| Side observation | the page's failure lines and errors | none |

One walk of the bear first stopped on my own limit of 15 s: a fight of 22 rounds slows the clock of the game. With a longer limit it passed.

## Choices

- **A counterattack is refused only where it leaves more health than it found.** The *Goal* says it „takes no more health than there was”. Read as a bound on `damage`, it would refuse games the game writes: the record holds the full 15 also where the character had 10, and leaves 0. Rejected: that bound. Cost if wrong: a crafted record with an odd damage loads.
- **A dodge that avoided a blow is held to the health of the round before where the character did nothing in its round**, since the round alone does not give it. Rejected: leaving that case unchecked.
- **Agreements added to the list of the *Goal*:** a dodge of the character that failed dealt nothing; a missed action broke no weapon; the creature's stamina is null at all three moments or at none; the reason for the creature's missing turn matches the outcome. Each holds by the code of the fight, not by its data. Cost if wrong: a change of that code would need the reader changed too.
- **`namesInnerRule` also reads the rule of the character's dodge**, so a number of a rule of a function there is refused in a game without functions, as for its action.
- **The document of the fixture:** the first fight holds the blows, the dodges of both sides, no strength and a lost round; the second, now with the bear, holds the counterattack, the drained kick and a flight. The nature energy the fights left changed from 72 to 0.5 and from 70 to 46, so that it agrees with the strengths; Slice 19 corrects the assertions of 72.
- `CombatCreatureEffects.burn` stays optional in the type, since `combat-spells.ts` takes its type from it; the reader requires it.

## Other places that state what changed

Searched `characterFirst`, `bounced`, `toppled`, `takesTurn`, `creatureEffects`, `slowing`, `spowolnieni`, `SAVED_GAME_VERSION` and `version 46` in the files git tracks. Named only, all outside *Change*:

- `characterFirst` in hand-written results that no reader sees: `tests/view/scene-fight-end`, `scene-fight-frame`, `scene-fight-plan-changes`, `scene-memory-fight`, `scene-timeline-fight`, `scene-timeline-view`; and in the files of Slice 19.
- `tests/view/body-blow.test.mjs:24` holds a creature's turn of the kind `dodge`.
- `src/browser/view/scene-turn-looks.ts:80-82` and `scene-fight-plan.ts:256,261`: `takesTurn`, which is never set.
- Fallbacks for fields that are no longer optional: `fight-strength.ts` (60, 64, 79, 86), `scene-turn-looks.ts` (230, 237), `combat-line.ts:177`.
- 46 as the current version in `saved-game-spells` and `saved-game-pieces` (Slice 19).

Code taken over: none.

## Reaches beyond the dispatch

- `src/browser/sim/combat.ts`, `combat-spells.ts`: what a fight writes, to hold the reader to it.
- `src/browser/view/combat-line.ts`, `fight-strength.ts`, `scene-turn-looks.ts`, `game.ts`: who reads the fields that changed.
- `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`: a file of `browser-view` had to change.
- `tests/browser/local-game.mjs`: the walk.

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1 to 390 of 1420; the change there is one line of code that could no longer be reached.
- `.claude/skills/loop2-play/SKILL.md`: lines 25 to 120. The walk used the repository's Playwright in place of Playwright CLI, since it had to put a prepared save to the server.
- `reports/merge-5-report.md`: from line 38 on, the two sections named and what follows them.

## Searches not found or unclear

- The section says 46 in its heading and in its text; 47 held, as the dispatch gives.
- `tests/sim/saved-game-fight.test.mjs` did not exist; I made it.

## Working copies

`.runs/executor-18/` held scripts, logs and screenshots: removed. The probe, the script of the walk and the screenshots stay in `reports/`. No worktree was made.

## Addition: the fallback for a blow outside the creature's sequence

Commit `4c13a1bbc`, at the orchestrator's message after the first return. The reader did not change.

| File | + | − | In *Change* |
|---|---|---|---|
| `src/browser/view/combat-line.ts` | 12 | 5 | no |
| `tests/view/combat-line.test.mjs` | 13 | 0 | no |

- **Behaviour:** a round whose blow the sequence does not hold reads „Wilk szykuje się do ataku” and „Wilk atakuje: −4”; readiness to defend, damage and a blocked blow read as in every round.
- **Test first:** the new case in `combat-line.test.mjs` run on the old build: exit 1, only that case failing. It failed by the error `the round announced no move` itself, which is the fault, not by an assertion.
- **After the change:** 13 files, 176 of 176 pass, exit 0: `combat-line`, `combat-line-powers`, `combat-line-spells`, `gear-words`, `end-window`, `end-window-game`, `end-window-lines`, `fed-end-window`, `tabs-area`, `chronicle`, `chronicle-game`, `saved-game-admitted`, `saved-game-fight`. Build 0, ESLint 0, Prettier 0, `test_function_and_file_size.py` OK.
- **Through the reader:** `reports/executor-18-probe.mjs` now prints `true`, then `ok` (it printed `THROWS …`).
- **Foundation check:** exit 1 with the one known error, `saved-game-spells.test.mjs:932` (Slice 19).
- **Other places searched** (`.moves[`, `announced`, `lastCombat`, `exchanges` in `src/browser`), by reading:
  - `scene-fight-frame.ts:188` and `:412` index the sequence the same way and would throw, but no loaded record reaches them: their turns come from `encounterTurns`, which counts the fight under way anew by the simulation. The same holds for `clock.ts` and `fight-strength.ts`. A fight that has ended gives the scene only its creature and result. They are left as they are.
  - `combatText` is the only reader of a loaded record's blows; the end window and the area of tabs both call it. The case is tested on `combatText`, not in a rendered window.
- **Choice:** the words „szykuje się do ataku” and „atakuje” are mine; no decision gives words for such a blow. Rejected: „zadaje cios”, which would read „zadaje cios: cios zablokowany”.
- **Not run:** the browser walk again; `styleguide-browser-view.md` read no further than line 390.

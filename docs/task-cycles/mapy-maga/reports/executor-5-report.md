# Report — executor of slice 5, task mapy-maga

## Status

done with concerns — slice 5 is made and its checks pass. Two things seen on Martwa strefa in the walk lie in the view, outside this slice's boundary (see "Errors outside the slice's scope"). I do not know whether a later slice covers them; I did not read other slices.

## Commit and files

- `970c2d53a750119cd2a0d8d805c5619ba8b0d791` on `task/mapy-maga` (base `110536932fb30a76f476ca256250638fcccb1a35`), author address `the author's private address`. The branch has no upstream; nothing was pushed.
- `src/browser/sim/understanding.ts` +13 -0
- `src/browser/sim/run.ts` +49 -33
- `src/browser/sim/combat.ts` +9 -4
- `src/browser/sim/spells.ts` +9 -8
- `tests/sim/suppression-effects.test.mjs` +334 -0 (new)
- `git status --short` after the commit: empty.

## What was made

- `skillsOn(skills, mapId)` in `understanding.ts`, beside `suppressedOn`: the one function that gives the skills as a map lets them act. It returns the very object where the map suppresses nothing.
- `run.ts`: `startActivity` (pick, walk targets, minutes) and `minuteBeforePick` (health regain, gathering, scout, „Wyczuj”, and the finish of every other action) read the acting skills. `finishGathering`, `landUse` and `finishUse` take them as an argument, so the character of the map run is never replaced.
- `combat.ts`: `resolveCombat` reads one acting copy of the run for the order of the turns and for every turn. Its result holds no skills.
- `spells.ts`: `renewed(character, item, skills)` takes the skills as an argument. Its only caller is `run.ts`.
- `skills.ts` and `combat-spells.ts` are unchanged: their functions already take the skills from the caller.

Passive effects of branches of the six spell trees, each with its own case: „Rozbłysk” (firstStrike), „Szybka ręka” (duration), „Czysty płomień” (cleanFlame), „Tańsza otulina” (wrapEnergy), „Dłuższa otulina” (wrapMinutes), „Druga skóra” (lastingWrap), „Mocniejsza iskra” (damage of spark), „Dalsze wyczucie” (senseRadius), „Szersze wyczucie” (senseTiles), „Głębsza odnowa” (renewBlows). „Zawierucha” opens an action and is covered by slice 4 (`suppression.test.mjs`). One more case holds the bought rank and the practice in the map run and the rank after its end.

## Checks

All run from the worktree root. "Final" means on the tree that was committed.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/suppression-effects.test.mjs`, written first, before any source change | 1 | 11 of 11 fail on assertions |
| the same final test file with the source change reverse-applied (base source), then restored | 1 | 11 of 11 fail on assertions; see "Failing tests and the base" |
| `npm test -- tests/sim/suppression-effects.test.mjs` (final) | 0 | 11 pass |
| `npm test -- tests/sim/suppression.test.mjs` (final) | 0 | 10 pass |
| `npm test -- tests/sim/skills.test.mjs` (final) | 0 | 26 pass |
| `npm test -- tests/sim/spells-actions.test.mjs` (final) | 0 | 13 pass |
| `npm test -- tests/balance/agreement.test.mjs` (final) | 0 | 20 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` (final) | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` (final) | 0 | 0 errors |
| `npm test -- <file>` for `tests/sim/` `rozblysk`, `combat`, `combat-spells`, `sense-renew`, `otulina`, `campfire`, `gather`, `actions`, `craft-and-tend`, `pieces-run`, `judging`, `loop`, `purity`, `rules`, `saved-game-spells-cast`, `gear-combat`, `gear-combat-wear`, `pressure`, `time`, `body` (each `.test.mjs`) | 0 each | all pass; source as committed |
| `npm run typecheck` | 0 | source as committed |
| `npx --no-install prettier --check src/browser/sim/*.ts tests/sim/suppression-effects.test.mjs` | 0 | |
| `npx --no-install eslint` on the four source files and the new test, first run | 1 | `fullUnderstanding` imported and unused in the new test |
| the same, after the end-of-run case was given the full Understanding it needed (without it its rule „Kopnij” was outside the repertoire) | 0 | a fix, not a flaky rerun |

Not run: the full suite and the full gate (the method and the handoff forbid it). `tests/quality/test_quality_invariants.py` not run; ESLint and Prettier were run directly on the changed files. No mutation tool (the reviewer's).

## Failing tests and the base

The only failing tests of this slice are the 11 of the new file, on base source (they pass after the change):

| Case | On base |
|---|---|
| „Rozbłysk” fight on Martwa strefa and Las — jar | fails: `characterFirst` true, expected false |
| ranks in the map run on Martwa strefa and after it | fails at its precondition: `characterFirst` true, expected false |
| „Szybka ręka” | fails: 4 minutes, expected 5 |
| „Czysty płomień” | fails: pick `rule`, expected `wait` |
| „Tańsza otulina” | fails: pick `rule`, expected `wait` |
| „Dłuższa otulina” | fails: 80 minutes, expected 60 |
| „Druga skóra” | fails: lasting 3 blows, expected timed 60 |
| „Mocniejsza iskra” | fails: damage 8, expected 6 |
| „Dalsze wyczucie” | fails: pick `rule`, expected `wait` |
| „Szersze wyczucie” | fails: third tile revealed |
| „Głębsza odnowa” | fails: wear 1, expected 3 |

No other test that I ran failed.

## Own-work check

- Requirement most likely unmet: „each place of the map run and of combat that reads a branch's rank or a skill's bonus reads them as the map lets them act” — a read left on the raw skills.
- Check: a differential probe (throwaway script) over `stepMinute`, 300 seeded random programs of up to 600 minutes, comparing the whole map run less `character.skills` after every minute, and asserting the character's skills unchanged.
- Results (number of programs whose two traces differ):
  - Martwa strefa as in the data, every branch bought against only the branches outside the spell trees: 0. Actions never reached: `walkToCampfire`, `lightCampfire`, `feedCampfire`, `equip`.
  - every skill suppressed (the list of `MAPS.deadZone.suppresses` replaced at run time), every branch against none: 0. Never reached: `walkToCampfire`, `patrol`, `feedCampfire`, `equip`, `repair` (`patrol` and `repair` are branch actions, refused with their trees suppressed).
  - control, nothing suppressed, every branch against none: 300 of 300 differ.
  - a fixed campfire program, no attackers, 9 sticks, every skill suppressed: 0; its control: 300 differ. It reaches `feedCampfire`, `lightCampfire`, `walkToCampfire`, `craftCampfire`.
  - `equip` was reached in no run; its landing reads no skill.
- Non-spell branch reads (gathering chance and amount, health regain, fuel, healing, scout, durations, strike and kick damage, dodge reduction, binding blows) have no case of their own in the test file, since no map of the data suppresses those trees; the probe is their only direct check, and it is not kept as a test.

## Walk of the running product

The change alters behaviour a user sees: on Martwa strefa a mage with „Rozbłysk” no longer strikes first.

Checked on Windows 11, `npm run local` at `https://127.0.0.1:52407` built from the worktree with the source as committed, `playwright-cli` 0.1.22, session `mm5`, default page area; a made-up account at `example.test`; states composed with `reports/executor-5-walk-compose.mjs` (`node <that file> deadZone` or `forestRavine`, run from the worktree root after `npm run build`; I ran it from my working directory) and sent by `PUT /api/saved-game`. The character holds „Rozbłysk”, „Tańsza otulina” 1 and „Szybka ręka” 1; the program is „Otul”, „Kopnij”, „Eksploruj”.

| Case | By what | Verdict |
|---|---|---|
| Martwa strefa: the wolf that attacks bites first in every turn though „Rozbłysk” is bought | the map-run screen, resumed through the fight, the chronicle's record | pass: „Wilk gryzie: −7 · Mag kopie: wilk 21/24 · …” |
| Las — jar (suppresses nothing): the same character strikes first | the same screen with the Las — jar state, a fox attacking | pass: „Mag kopie: lis 33/36 · Lis gryzie: −8 · …” |
| Martwa strefa: the rule „Otul” is passed over, no energy taken | the same screen | pass: „Wykonano 0×”, energy 100 |
| the bought ranks stand after the map run on Martwa strefa | „Zakończ”, then the character screen's trees | pass: „Rozbłysk 1/1”, „Tańsza otulina 1/2”, „Szybka ręka 1/3” |
| side observation | the rule row and the rule window on Martwa strefa | two findings, below |

What I did not check: the phone layout; the other nine passive effects on screen (their actions are never picked on Martwa strefa in the game, so the screen shows nothing of their effect in a map run; the tests drive the run with unreduced programs); the earning loop and the judging on screen. The console of the page after the last fight: 0 messages. No screenshot: no component of a screen changed, and none was made or pushed.

Fell wrong within the slice: nothing.

## Errors outside the slice's scope (for the orchestrator)

1. The rule window on Martwa strefa shows „Czynność: Otul (20 energii natury)”: the price with „Tańsza otulina”, which does not act there. Cause, verified by reading the code: `src/browser/view/item-target-pick.ts:89` (`actionPriceText`) passes the raw `run.character.skills` to `actionPrice`. The same raw read stands in `item-target-pick.ts:72` and `:85` and `src/browser/view/program-editor.ts:875` for minutes and target prices (read, not seen on screen); so „Szybka ręka” and „Czysty płomień” would show on „Zapal” there too. The comment of `actionPriceText` says the price follows the character „as the simulation gives it”, which on such a map it now does not. Question: does a later slice cover it? Recommended answer: if none does, give those reads `skillsOn(run.character.skills, run.mapId)` in the slice that changes the rule panel.
2. The row of the rule „Otul” on Martwa strefa reads „gałąź niewykupiona”, though „Otul” is no branch action. Cause, verified by reading: `outsideReason` (`understanding.ts`) gives `BRANCH_NOT_BOUGHT` for any action the knowledge holds and the repertoire lacks, which since slice 4 includes a suppressed one. The task names the reason „wygaszone na tej mapie”; I take it to be a later slice's (a guess).

Also for slice 9 (saved game): `saved-game.ts` still accepts, for a map run on Martwa strefa, `characterFirst: true` for a character with „Rozbłysk” and an Otulina up to the ranks' most. What this slice makes the game produce (`characterFirst: false`) loads, since the check refuses only `true` without the branch.

## Choices and adaptations

- Small mismatch with the plan's *Change*: the function stands in `understanding.ts`, which the list does not hold, because „beside the check of Slice 4” puts it there and the filter (`skillsWithout`) already stood there; `skills.ts` stays unchanged. Rejected: the function in `skills.ts`, which would need a second filter or an import cycle. Cost if wrong: a move of one function.
- `combat-spells.ts` unchanged, though listed: `actsFirst` and `castInCombat` take the skills from `combat.ts`.
- `program.ts` unchanged: its reads in the pick and the combat turn get an acting copy of the run from `run.ts` and `combat.ts`. `ruleSigns` (`game.ts`) still judges the raw run; with the effects the data have, a passive branch changes a refusal only of an action of its own tree, which the repertoire reason precedes (reasoned from the code, not tested). Rejected: `mapId` in `RunView` and filtering inside `program.ts`. Cost if wrong: a future branch that changes the refusal of another tree's action would show a sign that disagrees with the pick.
- The whole skill is left out of what the run reads, levels as well as branches (the level of a maker in `pieces.ts` reads as the first), as D-120's „as if the skill did not stand among the predispositions”. A craft whose first growing skill is suppressed is itself outside the repertoire in today's data (reasoned, not tested).
- `renewed` takes the skills as a third argument. Rejected: passing a character with filtered skills and restoring them after, which risks writing them into the run.
- The new cases give the run a rule of a spell the game would pass over, the only way to show a passive effect of an action that is itself suppressed. No existing test changed. No invariant test changed.
- No move for D-425: `run.ts` passes the size test.
- `understanding.ts` I had read in the parts around the repertoire before changing it, and read the rest after the commit; nothing there changes the work.

## Reaches beyond the dispatch

- `src/browser/sim/program.ts`, `pieces.ts`, `understanding.ts`, `data/skills.ts`, parts of `data/actions.ts`, `data/campfire.ts`, `data/items.ts`, `data/maps.ts`: to find every read of a branch and the numbers of the cases.
- parts of `game.ts` (`ruleSigns`, `advanceMinutes`) and `saved-game.ts` (`wrap`, `characterFirst`, `combatResult`): callers, and whether a result with the creature first still loads.
- `tests/sim/` `suppression`, `rozblysk`, `combat-spells`, `sense-renew`, `otulina`, `spells-actions` (in part) and `program-fixture.mjs`: shapes of the cases.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`: the way to the running product (AGENTS.md).
- parts of `view/item-target-pick.ts` and `view/program-editor.ts`: cause of the first finding.

## Working copies

My directory `.runs/executor-5/` held the edit scripts, the probe, the composed states, a patch of the source and logs; no worktree or clone. Removed. Playwright CLI's `.playwright-cli/` in the worktree root was removed, the browser session closed and the local start ended (`npm run local:stop`: 1 stopped). The database of that start stays under `.runs/local-start/`, a file the product's own tool makes. Kept beside this report: `reports/executor-5-walk-compose.mjs`, the input of the findings.

## Unread material

none

## Searches not found or unclear

none

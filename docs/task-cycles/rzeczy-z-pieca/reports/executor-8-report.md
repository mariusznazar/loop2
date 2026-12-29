# Executor 8 — slice 8 (the breastplate protects, wears, breaks and warms)

**Status:** done with concerns

Commits: `d6f55b7d`, `d3b96b65` (on `task/rzeczy-z-pieca`, not pushed).

Concerns, in short: files outside the slice's *Change* were changed (the walk showed „undefined obrażeń”); foundation texts now say less or other than what holds (see "Other places").

## Files (added / removed)

- `src/browser/sim/combat.ts` 56/19
- `src/browser/sim/run.ts` 13/9
- `src/browser/sim/worn.ts` 72/32
- `tests/sim/breastplate.test.mjs` 253/0 (new)
- `tests/sim/enchanting.test.mjs` 2/2 (the test now tries the sword and names five weapons)
- outside *Change*: `src/browser/view/gear-lines.ts` 7/5, `src/browser/view/knowledge-facts.ts` 9/5, `tests/view/wearable-words.test.mjs` 14/0, `tests/view/knowledge-facts.test.mjs` 6/0
- outside *Change*, comments only, sent back to them by the orchestrator (commit `d3b96b65`): `src/browser/sim/body.ts`, `src/browser/sim/data/balance.ts`

After the comment commit: Prettier on both files exit 0, `npm run typecheck` exit 0, the foundation check 0 errors; no test was run again, the change being comments alone.

## Checks

- Written first, failing: `npm test -- tests/sim/breastplate.test.mjs` exit 1 (10 of 14 failed on assertions; the 4 that passed hold what the data of an earlier slice already gives: no event for a whole breastplate or a broken shield, „Kontra”, „Wielka odnowa”, the refusals of enchanting and mending).
- After the code: the same command exit 0 (14 pass), also the last run before the commit.
- `npm test -- tests/sim/<f>.test.mjs` for shield (13), combat (20), clothing (17), enchanting (9), combat-spells (9): exit 0 each.
- Wider set through the queue, `node --test --test-concurrency=2` over `tests/sim/{encounter,gear,combat,paw-kick,enchanted-piece,piece-wear,furnace,body,minute-span,sword,reforge,great-renewal,mending,otulina,saved-game-pieces,loot,death,clothing,tutorial,map-run-repeatability,simulation-randomness}*.test.mjs`: exit 0, 552 pass.
- View, written first, failing: `npm test -- tests/view/wearable-words.test.mjs` exit 1 and `npm test -- tests/view/knowledge-facts.test.mjs` exit 1; after the code exit 0 both (11, 8 pass). Also gear-lines (4), character-gear (21), gear-words (12): exit 0.
- `npm run typecheck` exit 0; `python -B .the-way/elements/common/foundation_check.py` 0 errors; `node tests/quality/eslint-size-rules.mjs` 0 over; ESLint and Prettier on the changed files exit 0.
- Not run: the full `npm test` (the cycle's run), Stryker (the reviewer's).

## Own-work check

Requirement most likely missed: "a break of the breastplate has an entry of the chronicle" (the combat path had no way to give an event for a broken piece). Check: a test on `finishMinute` for the event and its place, and the walk below, where the chronicle showed „Napierśnik pękł”.

## Walk through the running product

`npm run local`, Chromium through Playwright CLI (session `exec8`), Windows 11, https://127.0.0.1 on the start's port, 1440 × 900 without touch, and the phone configuration at 360 px. States were composed with the simulation's functions and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| A wolf's blows against a breastplate with 3 blows left: 5, 5, 5, then 7 | chronicle of the run on „Las — wilczy trop” | passed |
| The break has one entry „Napierśnik pękł”, after the encounter's paragraph and before the loot; the gear shows „nic” | the same screen | passed |
| The breastplate slows the cooling by a tenth (0,054 instead of 0,06 °C a minute) | explanation of temperature | passed |
| Words of the worn breastplate on Postać | screen Postać | fell wrong („30/40 ciosów, undefined obrażeń”); corrected, test in `wearable-words.test.mjs`; passed after |
| Base values of the card in Wiedza (D-416: each number the data hold) | screen Wiedza | the armour's numbers were missing (only the making time, shown by the failing test); corrected, test in `knowledge-facts.test.mjs`; passed |
| Both texts in the phone layout | 360 px | passed: page width 360, the line wraps inside its frame |
| Side observation | all screens above | the explanation of temperature does not say „w tym, co postać ma na sobie” where only the breastplate is worn (`body-row.ts`, `wearsClothing` counts clothing alone). Not changed: D-1021 says the breastplate is no clothing |

Not checked in the browser: the shield beside the breastplate, the dodge and paw-kick floors (tests hold them), the chest tiles and pick cells with a spare breastplate (same function as the Postać line), Firefox and Edge. Screenshots were inspected and not published; none is kept.

Views checked: the screenshot of Wiedza was taken after the fix; the Postać words were read both from the page text and a screenshot after the fix.

## Choices

- The break leaves the turns as `brokenInTurns`, beside `gearAfterTurns` and outside `CombatResult`, so the saved game does not change. Rejected: comparing the gear before and after the fight (a „Załóż” turn can put another piece on the torso). Cost if wrong: one return field.
- The `pieceBroke` event stands right after the `combatExchange` of its turn (D-340: entries of an encounter follow the order of its turns). Rejected: after `combatEnded`. Cost if wrong: order of two entries.
- The breastplate wears where damage is above 0 after the pending dodge, whatever „płomyk” and the shield take, as the shield does (the slice's Goal).
- `withWorn` and `piecesOn` merge the three copies of "wear a piece in its slot" and the clothing filter in `worn.ts`; `shieldBlow` uses the same.
- Words the foundation does not give, composed from the shield's and the clothing's: Postać and chest „Napierśnik — {n}/{limit} ciosów, zdejmuje {r} obrażenia, −{p} % chłodu”; card „zdejmuje … z ciosu · −10 % chłodu · wytrzymuje 40 ciosów”. D-467 names no words for armour. Cost if wrong: a text and two tests.
- Tests carry `decision:` lines of D-1021 and D-481.

## Other places that state what changed

Searched (rg -U over src, .claude, guidelines, foundations): "worn clothing", "clothing worn", "clothing and a warm", "after the shield", "after the waiting reduction and after the shield", "Worn clothing slows", "four marked".

Changed: header and docs of `worn.ts`, the doc of `creatureAction`, `combatTurn`, `resolveTurns`, the `pieceBroke` comment and the doc of `minuteBeforePick` in `run.ts`, the docs of `kindNumbers` and `gearParts`, the test name in `enchanting.test.mjs`.

Changed outside *Change*, on the orchestrator's word: the comments of `src/browser/sim/body.ts` (`bodyMinute`, `needNotes`) and of `insulationCap` in `src/browser/sim/data/balance.ts`, which named clothing alone where armour counts too.

Named only, outside *Change* (not edited; the orchestrator gave `body-row.ts` to slice 9):

- `src/browser/view/body-row.ts:186` and `:281-287`: "the clothing worn" and `wearsClothing`.
- `foundations/decisions.md`, D-1021 *Verification* „No invariant and no test checks any part of this decision”: now false, tests carry its lines.
- `foundations/decisions.md`, D-481 *Verification* (about line 15470) „No invariant and no test checks … what the break of a breastplate gives”: now false.
- `foundations/decisions.md`, D-71 (line 6295) „each worn piece bears its minute of wear in the same step”: the breastplate is a worn piece that bears none (D-1021). The foundation check passes with all three; they need a decision entry by the skill.

## Defects beside the slice

None found other than the items above.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`: for the walk and the screen change.
- D-1021, D-467, D-425: decisions for the tests' lines, the words and the size rule.
- `src/browser/view/gear-lines.ts`, `knowledge-facts.ts`, `body-row.ts`, `chronicle-entries.ts`: where the change shows to the player.
- `guidelines/coding-browser-module.md` (whole) and `guidelines/styleguide-browser-view.md` (in part, below): before changing view files; `src/browser/AGENTS.md`.
- `tests/sim/order-fixture.mjs`, `paw-kick.test.mjs`, `tests/view/wearable-words.test.mjs`, `knowledge-facts.test.mjs`: patterns of the tests.

## Working copies

`.runs/executor-8/` in the worktree held logs, composed states, edit scripts and screenshots; removed. The local game was stopped and the browser session closed. `.runs/local-start/` and `.playwright-cli/` are the product tools' own files.

## Unread material

- `guidelines/styleguide-browser-view.md` (a reach, not named by the dispatch): read lines 1-405, the rule "A change is checked in both layouts" and the sections of the screens Postać and Wiedza (long lines cut at 200 characters); the rest not read.
- The Read ranges of `foundations/` and the other named files: read; `loop2-play/SKILL.md` lines 1-130 and 385-474.

## Searches not found or unclear

- Whether a later slice of the plan was to give the breastplate its words on Postać and in Wiedza: the plan is not mine to read, and slice 8's Goal leaves nothing to a later slice.

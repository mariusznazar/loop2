FAIL 407cbdb14dc248d433965173be949778578e4974

# Review of the whole change — task `czary-maga`

- Range: `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b..407cbdb14dc248d433965173be949778578e4974`, 48 commits, 87 files, +6821 −553; `git rev-parse HEAD` in the reviewed worktree is `407cbdb14dc248d433965173be949778578e4974`; `.the-way` at `45802dc2` in base and head, as pinned.
- Method: `.the-way/task-cycle/review/SKILL.md` and `.the-way/task-cycle/review/whole_change.md`, read whole.
- Counts, after the completion requested by the coordinator (see „Completion of the review” at the end): 1 blocking (Important), 11 Minor (1 of them outside the task), 0 Critical.

## Findings

### Important

**I-1 — The glow of Otulina is a smooth CSS ellipse in the colour of a token, which D-271 rejected for the scene; no entry of the change settles it.**

- Place: `src/browser/run-screen.css:1304-1329` (`.scene-mage:has(~ .scene-otulina)::before`, a `radial-gradient(closest-side, …)` of two bands of `--scene-otulina-glow`, an ellipse 52 × 56 scene pixels round the standing mage, 68 × 40 round the lying one, its edge drawn by the browser) with `src/browser/tokens.css:111-113`.
- What is wrong: D-271 (`foundations/decisions.md:5230`), *Rejected* (`foundations/decisions.md:5345` onward): „any shape CSS draws in the scene in a colour of a token — smooth shapes of CSS beside pixels break the one pixel style”; its rationale (`:5314`): „A layer of colour or a speck of one square needs no drawing, so CSS draws them, the frost and the specks on the grid of the scene's pixels … and the one pixel style stays; a shape with a drawing … would stand beside the pixels as a smooth shape.” The binding sentence lets CSS draw *layers* — the examples are the whole-scene tint and cold layer and the frost and specks as squares of one scene pixel on its grid. The glow is neither: it is a bounded ellipse in a token's colour whose edge is no staircase of the scene's pixels. The executor of slice 17 said so in its own words („the edge is an ellipse drawn by the browser and not a staircase of the scene's pixels, so it is not strictly the one pixel style”, `reports/executor-17-report.md:175`, concern 2 at `:196`). The change takes an option D-271 refused and changes no entry. D-316 and D-317 as changed say a lasting effect stands round the mage, not what it may be drawn as. D-415 lets the human judge the glow's colour against the prop and what covers it. It does not let the human judge whether a shape may break the one-pixel style. That question is D-271's.
- Why it matters: the scene gets the first smooth shape among its pixel art, the thing D-271 was written to keep out. Every later effect can cite this glow as precedent. The task's answer Q4 b („obrazek z paczki albo warstwa CSS (D-271)”) points to D-271 and does not set it aside.
- Evidence: the CSS lines above; D-271 at the lines named; `reports/executor-17-report.md:175`, `:196`. No probe is needed: the gradient is in the text of the stylesheet.
- Ways to fix (the cycle chooses): (a) draw the bands' edges on the grid of the scene's pixels, as the frost is drawn (D-372, D-271). The scene's pixel then reaches the stylesheet from TypeScript, as for the frost, so `scene-otulina.tsx` would carry the mage's place. (b) Ask the human whether to accept the smooth ellipse and record it as a change of D-271 through `the-way-record-decision`, with the glow added to the sentence on CSS layers and the *Rejected* narrowed.
- Slice: 17 (`e81af0a7`, with `d674d269`); the plan's slice 17 *Goal* says only „a warm glow … drawn by CSS”, so the plan does not force the ellipse.
- Contradiction: yes — D-271 (*Rejected*: „any shape CSS draws in the scene in a colour of a token”).

### Minor

**M-a — The comment of `scene-otulina.tsx` stopped being true.** `src/browser/view/scene-otulina.tsx:1-7`. It says that „one element of the scene stands over the mage and under the tint” and that „the look is the stylesheet's, drawn in the next slice”. Since slice 17 that element is `display: none`. The glow is the mage's own `::before`, behind its figure (`run-screen.css:1297-1302`). „The next slice” is the cycle's word and means nothing in the product. A reader of the component would look for a layer above the mage that does not exist. Within the task (slices 16 and 17).

**M-b — The tie rule of „Wyczuj” is held by a test but by no entry of the foundation.** *To do* 6 asks that of tiles equally near, the one earlier in the list of the map's tiles is revealed. The code does this (`src/browser/sim/spells.ts`, `sensed`, `.sort((a, b) => a.steps - b.steps || a.place - b.place)`), and `tests/sim/sense-renew.test.mjs:109` expects it. D-25 as written by the change (`foundations/decisions.md:8382`) says „the nearest unrevealed tile” with no tie rule, and the search found no other entry with one. By D-82 and `guidelines/testing.md`, „Where the expected value comes from”, a requirement a test needs goes into the foundation first. Otherwise a later change can drop the tie rule as an implementation detail. For the return step: one clause in D-25. Within the task.

**M-c — The sources of the opacities of the glow name no place they were read from.** `src/browser/tokens.css:112-113`. The styleguide rule „Every value with its source” (`guidelines/styleguide-browser-view.md:518-529`) asks a value the task leaves to the agent to give the agent's choice, the task, the date, the D-42 threshold that bounds it, and the place it was read from: loop's page, loop's code or loop's palette. The two opacities say „chosen by viewing the built game”, with no threshold and no place read from. The colour names `--scene-tint-warm` of the token file, a value Mariusz chose, which the rule's list does not name as a place either. The list of kinds of source in that rule (`:490-533`) gained no entry for this case, although the executor of slice 17 asked about it (`reports/executor-17-report.md:168`). No consequence for a player: the human judges the glow's colour by D-415. Within the task (slice 17).

**M-d — Review 5, M-3, graded again: the load takes an Otulina the character could not have cast, and a lost turn of an encounter in which no „Zawierucha” was cast.** `src/browser/sim/saved-game.ts:846-870` (`WRAPS`, `wrap`) reads `lasting` blows up to 3 and `timed` minutes up to 100 whatever the skills of the map run's character. `:961` takes `lost` in any turn. Next to it, `characterFirst` is checked against „Rozbłysk” (`:1030`), and a turn of „Zawierucha” against its branch, so the load checks some spell facts against the skills and not others. `guidelines/coding-saved-game.md` asks only for the ranges, and „Wolno odmówić więcej”. A crafted document can give a mage without „Druga skóra” an Otulina that time does not take. That cheats only the player's own game, and nothing throws. Within the task (slices 5 and 24).

**M-e — Review 7, M2, graded again: a crafted turn of „Podmuch” or „Zawierucha” with any damage loads.** `src/browser/sim/saved-game.ts:974` onward (`characterAction`) checks a spell turn's damage only for its range. The view writes the creature's health and never the damage of a spell turn, so nothing shows. The same laxity holds for „Kopnij” and „Odskocz” at the base, which is outside the task. The spell part is within the task (slice 7).

**M-f — The `*Verification*` fields named in the handoff still say „no test holds” for parts the tests of this change now hold.** D-140 (Rozbłysk, Zawierucha), D-141, D-142, D-144, D-146, D-150 and D-71 say no test holds parts that `tests/sim/combat-spells.test.mjs`, `tests/sim/rozblysk.test.mjs` and `tests/sim/otulina.test.mjs` hold. D-451's says the same for „Odnów”, now held by `tests/sim/sense-renew.test.mjs`. The *Verification* fields of D-379 and D-337 stand at the word limit. This is a note for the return step, which compares and corrects these fields; review 24, O1, is the same point. Within the task.

**M-g — Review 7, M4, residue (outside the task's scope as a defect).** `src/browser/sim/program.ts`, `worldRefusal`, `case "wrap"`. The fall-through M4 described is gone: the case now returns „otulina trwa” or null. Whether a mutant of that case survives was not measured (StrykerJS was not run). There is nothing to fix unless the mutation run shows a survivor.

### Findings of the slice reviews, graded as findings of this review

- Review 5, M-1 (bounds of Otulina not in the saved-game guidelines): fixed by slice 22. `guidelines/coding-saved-game.md:127` names minutes 1 to 100, blows 1 to 3, the flight, the lost turn and the energy of a result. Withdrawn.
- Review 5, M-2 (the maximum minutes assume a fresh count at each cast): holds. `castWrap` gives a new count each time (`spells.ts`), and „Otul” is refused while Otulina lasts. `WRAP_MINUTES_MOST` of 100 is the most the game makes. Withdrawn.
- Review 5, M-3: kept as M-d.
- Review 5, M-4 (a flight and a lost turn read wrongly in the record): fixed by slice 15. `combat-line.ts` writes „Wilk zbiera się z ziemi” and „Wilk odleciał — starcie przerwane.”, and `tests/view/combat-line-spells.test.mjs` passes. Withdrawn.
- Review 7, M1 (combat spells in a program before slice 10): fixed. The probe `reports/review-7-probe-combat-spells.mjs`, run again at the head, gives `spark at energy 0: … first action of the character undefined energy after: 0`, `gust at energy 100: … energy after: 80` and `gale at energy 100: … energy after: 10`. Nothing throws, and „Iskra” is passed over below its price. Withdrawn.
- Review 7, M2: kept as M-e.
- Review 7, M3 (payment with the ranks of „Tańsza otulina” untested): fixed. `tests/sim/otulina.test.mjs:39` and `tests/sim/spells-actions.test.mjs:67-70` hold it. Withdrawn.
- Review 7, M4: see M-g.
- Review 24, O1: part of M-f.

### What was checked and found to agree (the reach of the change)

- The task, item by item. *To do* 1–15, 17 and 18 are met by the commits. *To do* 16 drops: the search of slice 20 found no tutorial hint at this base (`reports/executor-20-report.md:16-20`). *To do* 14: the measurement leaves every map solvable except Las — matecznik (its exception stands, and it has no solved seed to name). Every map stays harder than its opener, so no stop rule fired and no number was changed. This follows the task's rule. The thin margin of Las against Skraj lasu (99,4 % against 100 %, because the new program P27 solves Skraj lasu on every seed) is a fact for the request description, not a fault.
- Engine:
  - Energy is taken at the landing of an ordinary spell and in the turn of a combat spell, each turn reading what the turns before it left (D-177, D-141).
  - Otulina warms in the body's step, capped at 37,0 °C by `bodyMinute`, passes a minute there and stands still in combat (D-58, D-59, D-71).
  - „Druga skóra” loses a blow at each strike of the creature, one a dodge brought to 0 included.
  - Zawierucha is set and not added; with Rozbłysk it also takes the creature's action of the same turn. A lost turn counts in the 40-turn limit.
  - A flight is a result of its own, and the half cooldown uses the same strict comparison (D-142).
  - Wyczuj counts the character's own tile and pays whatever it finds, with practice only where it reveals. Odnów acts only on the piece in the main hand (D-451).
- The order of reasons follows D-310, and the words follow D-380. The groups follow D-290 and the price at each cell follows D-363. The body row note and frame follow D-337 and D-39. The record words follow *To do* 5. The scene's marker and the mage staying in place follow D-316, D-317 and D-318.
- Foundation entries written by the change (25 decisions, 6 environment facts, `icon-credits`, the glossary term „combat turn”): their binding sentences say what the code does, except the tie rule of M-b and the *Verification* notes of M-f. The glossary term „combat turn” now ends a turn early on a flight by „Podmuch” too, which agrees with `combatTurn` in `combat.ts`.
- Trust boundaries:
  - `saved-game.ts`: every new key is read strictly. A document of version 14 is refused as version. A null creature part is taken only in the last turn of a beaten or fled encounter with `characterFirst`, and `characterFirst` only with „Rozbłysk”. The cases „no value … throws” pass. The game never writes a document its own load refuses (D-386): the most minutes, blows and energy are those the game makes.
  - `previous-programs.ts`: unchanged; it reads up to `SAVED_GAME_VERSION`, now 15, and its test passes.
  - `assets/icons/**`: the test of `icon-file-content` passes on the six new files.
- Slice 17's concern 1, that the layer's own element is `display: none` and the glow is the mage's `::before`: the glow stands round the mage while Otulina lasts, from the game state, with no motion and no 300 ms limit. That meets *To do* 11 and D-316 and D-317 in what the player sees, apart from I-1. The marker element `.scene-otulina` must stay a later sibling of `.scene-mage` (`scene.tsx:757-804`), and `tests/view/scene-otulina.test.mjs` holds that order. What the comment says is M-a.
- Code that only exists to pass a test (WAY-409): none found in the product code the change touches.

## Declined to judge

- After „Zakończ” in a run that did not complete, the chest stayed empty although the backpack held a club and a rope (`reports/executor-23-report.md:116`). This is the behaviour of D-179/D-183 at the base, outside the task.
- In combat, „Załóż — Tłuk” reads „już założone: tłuk” while the other rows read „trwa walka” (`executor-23-report.md:117`). The order of reasons is the base's (D-309, D-380), outside the task.
- „4 ciosów” and „3 obrażeń” (no declension of the unit by number). The task accepts this wording error (Q8) and calls the fix a change outside it.
- „odleciał” at the bear. The task names this weak point and accepts it (Q8).
- The colour and visibility of the glow against the props, and the glow being nearly invisible in the pause. These are the human's to judge by D-415, outside this review's grade (I-1 is about the shape, not the colour).

## Checks run

| Check | Where | Exit | Result |
|---|---|---|---|
| `git rev-parse HEAD` | reviewed worktree | 0 | `407cbdb14dc248d433965173be949778578e4974` |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | 0 | 0 errors, 0 warnings, 118 info |
| `python -B .the-way/task-cycle/change_file_sizes.py 6ee55e7e 407cbdb14dc248d433965173be949778578e4974` | reviewed worktree | 0 | table kept as `reports/review-whole-file-sizes.txt` |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | worktree of base `6ee55e7e` | 0 | 2 tests OK, nothing over a threshold (the invariant is not marked violated) |
| the same | worktree of head | 0 | 2 tests OK, nothing over a threshold: the change pushed nothing over |
| `npm run build` | head worktree | 0 | — |
| `node scripts/test-node-file.mjs <file>` for 23 files: `tests/sim/{spells-data,spells-discovery,spells-actions,otulina,sense-renew,combat-spells,rozblysk,saved-game-spells,saved-game,saved-game-pieces,previous-programs,combat,encounters,acceptance,first-map-balance,new-account-first-pass}.test.mjs`, `tests/view/{body-row-otulina,combat-line-spells,scene-otulina,spell-trees,spells-pick,icons}.test.mjs`, `tests/balance/agreement.test.mjs` | head worktree | 0 each | all pass |
| `python -B scripts/test.py` on `tests/invariants/test_icon_file_content.py`, `test_icon_credits.py`, `test_program_closed_lists.py`, `test_design_token_sources.py`, `test_browser_view_token_values.py` | head worktree | 0 each | all pass |
| `node .runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs` (copied into the head worktree at the same relative path) | head worktree | 0 | output quoted under the slice reviews' findings |
| Manual: reading the product diff of `src/` whole; `combat.ts`, `combat-spells.ts`, `spells.ts`, `run.ts` (landing and body step), `program.ts`, `saved-game.ts`, view files | — | — | findings above |

Not run: StrykerJS (no finding needed it, M-g aside); the full gate (`npm test`), which the handoff forbids; the browser (slice 23's report and the screenshots repository were taken as its evidence). An unrun check is unverified, not a pass.

Sizes (from the two runs above): nothing stands over the thresholds of D-425 at the base or the head. Files that grew most: `combat.ts` 264 → 391 lines (`resolveCombat` split into `creatureTurn`, `characterTurn`, `combatTurn` and `outcomeOf`, each under 200); `saved-game.ts` 1737 → 1864 (an exception of D-425); `program.ts` 809 → 884; `run.ts` 926 → 961; new `spells.ts` 158 and `combat-spells.ts` 123. No code was left without a user. Names that stopped being true: only the comment of M-a.

## Reaches beyond the handoff

- D-140 and D-271 read whole in `foundations/decisions.md`: D-140 because the change rewrites it and its *Rejected* on loop's Rozbłysk; D-271 because slice 17's report named its *Rationale* (I-1).
- `reports/executor-17-report.md:100-198` and `reports/executor-23-report.md:112-125`: the concerns and observations the handoff carries. `reports/executor-20-report.md` by search (hints, stop rules, Matecznik). `reports/progression.md:1-80`. `reports/review-7-report.md` by search for M1 to M4.
- `src/browser/view/scene-picture.ts:720-760`, to see what the scene does at a flight: the creature runs out to the right as at its leaving, and no finding came of it.
- `src/browser/sim/skills.ts` (`skillBonus`), to check that „Mocniejszy cios” does not reach „Iskra”: it does not.

## Working copies

- `.runs/review-whole/base` (a worktree of `6ee55e7e`, `.the-way` populated, `node_modules` a junction to `the main checkout of the repository/node_modules`) and `…\.runs\review-whole\head` (a worktree of `407cbdb1`, the same). Each junction was removed first with `rmdir` on the link itself; `the main checkout of the repository/node_modules` was checked intact afterwards. Then `git worktree remove --force` on each and `git worktree prune`. A probe copy stood inside the head worktree and went with it.
- My index, the check outputs and the list of sections stood in `.runs/review-whole/`, removed by that full path. The table of sizes is kept as `reports/review-whole-file-sizes.txt`.
- Remainder: none. The reviewed worktree is unchanged: `git status --short` is empty.

## Completion of the review (requested by the coordinator)

The coordinator asked for three things: to read whole the 25 decisions the change writes, to read the guideline parts left unread, and to compare the code and the tests with them. That is done below. It adds 4 Minor findings and no blocking one, and the first line stays `FAIL`, because I-1 stands.

### What was read and compared

- **The 25 decisions of commit `50511556`, each read whole** — heading to the next heading, with *Verification*, rationale and *Rejected*: D-379, D-150, D-177, D-58, D-337, D-39, D-71, D-141, D-144, D-140, D-146, D-142, D-25, D-289, D-145, D-451, D-380, D-121, D-143, D-290, D-316, D-317, D-318, D-199 and D-416.
  - Their binding sentences, rationales and *Rejected* say what the code does, and every number they give stands in the data and the code. The data hold the D-379 thresholds and prices, 60 + 20 a rank and the 0,1 °C of D-58, and 6 + 2 a rank of D-144. The half cooldown of D-142 (E+91, not E+90) is in `attackCooldownPassed`, and the reason words and their order of D-380 are in `worldRefusal` and `energyRefusal`.
  - Each sentence's requirement is met by the code. Two exceptions, both already reported: the tie rule missing from D-25 (M-b) and the stale *Verification* fields (M-f).
  - Every `decision:` line of the changed tests quotes the sentence as it stands: the foundation check passed with 0 errors.
  - Nothing here contradicts the code. The rationale of D-140 now explains „Rozbłysk” acting first in every turn, and its *Rejected* still refuses a stronger first „Iskra”. That agrees with the code.
- **M-f widened.** Besides the fields the handoff named, these entries also still say „which no test holds yet” for the spell parts that the tests of this change now hold: D-58, D-177, D-25, D-289, D-145, D-380, D-121, D-143, D-290, D-316, D-317, D-318, D-199, D-337 and D-39. D-379's *Verification* also still speaks of „the ten character skills”. This is for the return step, Minor, within the task.
- **Guidelines read in this completion:**
  - `coding-browser-module.md`, whole. The change reaches „Hooki”, „Efekty” and „Nowy ekran i moduły w DOM”: `SceneOtulina` uses no Hook and no Effect and builds nothing through the DOM, so it agrees. The new `scene-otulina.tsx` has no row in the table of files. By the rule's own sentence it is therefore no pattern for later files; no finding.
  - `coding-balance-instrument.md`, whole. The rules reached are „Programy wzorcowe” and „Przejście mapy jak w grze”. The two programs stand in `tests/sim/reference-programs.mjs`, no file of `balance/` changed, and the agreement test runs both on the built game. No finding.
  - `testing.md`, the rest: „AI in tests”, „Mutation testing”, the two flaky-test rules, „Tests on a document imitation”, „Test files in the gate”, the recipes, „Not tested on purpose” and the examples. Lines 177-192 (the trust-boundary rows of other parts and the table of access) were read only to the first 1 200 characters of each line, because they concern the server, fonts, deployment and the judging cache, which the change does not reach.
    - „Tests on a document imitation”: the React test `tests/view/scene-otulina.test.mjs` takes `assert` from `page-document.mjs`. The other new view tests use no jsdom and take `node:assert`, which the rule allows. They agree.
    - „Test files in the gate”: the new sim test files stand in `tap.testFiles` of `stryker.config.json`. The check `test_mutation_test_selection.py` belonged to slices 5 and 24 and is not re-run here.
    - „Mutation testing” asks the reviewer to run StrykerJS on changed simulation files. I ran it on the two new engine modules; the result is below.
  - `styleguide-browser-view.md`, the rest. Read: „The screen Wiedza”, „The screen Postać”, „Program editor”, „The window of a rule and of a rule group”, „The scene of a map run” whole, „The body row of a map run” whole, „The chronicle of a map run”, „The end-of-run window”, and the examples with „Where in code”.
    - The body row agrees: the note of Otulina is in `text-secondary`, it stands in the place of „bez ognia”, and the amber frame changes only when Otulina starts or ends. The body-blow marker counts only strikes, never a lost turn.
    - The scene rule (lines 1568-1587, written by slice 21) describes the glow as „dwa pasma … w eliptycznych pierścieniach … narysowane jako `::before`” and says it lies „w granicach D-271”. The guideline thus records as settled the smooth shape D-271's *Rejected* refuses. This adds to I-1 and changes neither its grade nor its slice. A fix of I-1 changes this paragraph too (slice 21, `c1ef10e7`).
    - The scene rule's order of layers puts the wolf under the mage, so the glow, which lies in the mage's layer, lies over the wolf. Slice 17 observed this, and it agrees with the rule.
- **StrykerJS** on `src/browser/sim/spells.ts` and `src/browser/sim/combat-spells.ts`: 189 mutants, 177 killed, 11 survived, 1 not covered, a score of 93,65 %. The log is kept as `reports/review-whole-stryker.txt`. Each survivor is classified below, as the rule asks.

### Classification of the surviving mutants

| Place | Mutant | Class |
|---|---|---|
| `combat-spells.ts:44` | `def.combat !== undefined` → `true` in `isCombatSpell` | equivalent: its only caller, `characterTurn`, gets combat actions alone, so an ordinary spell never reaches it |
| `combat-spells.ts:70`, `:72` | `effect !== undefined` → `true` | equivalent: `castInCombat` is called for combat spells alone, whose `combat` is always defined |
| `combat-spells.ts:75` | `base === null` → `false` | not worth fixing: a guard of a programming error that no data reach |
| `combat-spells.ts:76` | message of that error emptied (no coverage) | not worth fixing |
| `combat-spells.ts:118` | `result?.outcome` → `result.outcome` | equivalent: a `lastCombat` without a result comes only from a completion during the attack minutes, after which no attack is tried |
| `spells.ts:144` | `gear[WIELDING_SLOT] !== item` → `false` in `renewed` | equivalent today: the club is the only kind kept piece by piece, and the program check gives „Odnów” no other target |
| `combat-spells.ts:106` | `left.blows > 1` → `>= 1` in `struckWrap` | **real gap: M-h** |
| `spells.ts:41` | `effect.kind === "lastingWrap" &&` → `true` in `lastingBlows` | **real gap: M-i** |
| `spells.ts:55`, `:78` | `kind: "lasting"` → `kind: ""` | **real gap: M-j** |
| `spells.ts:115` | the tie-break `a.place - b.place` → `a.place + b.place` | **real gap: M-k** |

### New findings

**M-h — No test fails if „Druga skóra” breaks at the fourth bite instead of the third.** Place: `src/browser/sim/combat-spells.ts:106` (`struckWrap`). The mutant `left.blows >= 1` leaves an Otulina of `blowsLeft: 0` after the third bite. That Otulina warms, refuses „Otul” with „otulina trwa” and writes „otulina, 0 ciosów”, and the load of the saved game refuses it as shape, so the game writes a document its own load discards (D-386). The case `tests/sim/combat-spells.test.mjs:231` („the third bite breaks Otulina”) checks only the Otulina after the whole fight, which by then has had more bites. The case at `:255` checks two bites. Neither pins the state right after the third bite, so D-58's number 3 is held by no test. Why Minor: the code is right today and D-58's *Verification* holds a pair of examples. Within the task (slice 10, commit `9feeb556`). Evidence: `reports/review-whole-stryker.txt`.

**M-i — „Druga skóra” bought together with another branch is untested.** Place: `src/browser/sim/spells.ts:41` (`lastingBlows`). Under the mutant, the effect of any other bought branch (for example „Dłuższa otulina”, which has no `blows`) turns the count to `NaN`, and „Otul” then gives a timed Otulina in place of the lasting one. `tests/sim/otulina.test.mjs` buys „Druga skóra” alone, so the mutant survives. A mage holding both branches is the ordinary state of a mage who has bought its tree through. Minor, within the task (slice 8, commit `e5693ae0`).

**M-j — No test of the simulation checks the shape of the Otulina that „Druga skóra” gives.** Place: `src/browser/sim/spells.ts:55` and `:78`. The kind `"lasting"` replaced by `""` survives, because `wrapLeft` reads every kind but `"timed"` as blows. The saved-game tests craft their own documents and never save an Otulina cast by the game, so no test sees that the game would write a document its own load refuses. Minor, within the task (slice 8, commit `e5693ae0`).

**M-k — The tie rule of „Wyczuj”, which *To do* 6 requires, is not held by its test.** Place: `src/browser/sim/spells.ts:115`. The comparator mutated to `a.place + b.place` survives the case `tests/sim/sense-renew.test.mjs:109` („the earlier in the list of two equally near”). That case therefore does not tell the earlier tile from the later one. Together with M-b, which says no entry of the foundation gives the rule, the requirement has neither a sentence in the foundation nor a test that catches it broken. It stays Minor: the rule is in the code, and the requirement comes from the task, not from a binding sentence the base or the foundation step gave (WAY-419 does not apply). Within the task (slice 9, commit `5a583e24`).

### Checks added in this completion

| Check | Where | Exit | Result |
|---|---|---|---|
| `npm run build` | a new worktree of the head | 0 | — |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/spells.ts,src/browser/sim/combat-spells.ts"` | the same worktree | 0 | 189 mutants: 177 killed, 11 survived, 1 not covered (93,65 %); log `reports/review-whole-stryker.txt` |

### Working copies of this completion

- `.runs/review-whole/head`, a worktree of `407cbdb1` with `.the-way` populated and `node_modules` a junction to `the main checkout of the repository/node_modules`, which also held Stryker's own `.stryker-tmp` and `.runs/stryker`.
- The junction was removed first with `rmdir` on the link; `the main checkout of the repository/node_modules` was checked intact. Then `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/` (the extract of the 25 decisions and of `testing.md`, and the Stryker log) was removed by that full path. The log is kept as `reports/review-whole-stryker.txt`.
- Remainder: none. `git status --short` of the reviewed worktree is empty.

## Unread material

- **Decisions of the index of my selection read whole: 26.** These are the 25 decisions the change writes (D-140 among them) and D-271.
  - The index (15 topic sections, the parts simulation, browser-view, product-foundation, agent-workflow and balance-tools, and the decisions of *Decisions in play*) lists 222 decisions in full and 195 by heading. Every binding sentence in it was read, and the 195 headings were run through; none pointed to a bearing beyond the listed sentences, so none was opened.
  - Decisions that bear on the change, that the change does not write, and that were read through their binding sentences in the index but not whole: D-59, D-60, D-63, D-175, D-310, D-363, D-195, D-120, D-128, D-147, D-206, D-386, D-448, D-438 and D-449.
- Invariants: `icon-credits` read in its diff only. `save-version`, `program-closed-lists`, `first-map-balance`, `instrument-game-agreement` and `exploring-reveal` were not read whole; their tests were run instead.
- Part map: not read.
- Glossary: only the diff of „combat turn”.
- Guidelines:
  - Read whole: `guidelines/coding.md`, `coding-saved-game.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-browser-module.md`, `coding-balance-instrument.md` and `src/browser/AGENTS.md`.
  - `guidelines/testing.md`: whole, except the trust-boundary rows of the parts the change does not reach and the table of access (lines 177-192), each read to its first 1 200 characters.
  - `guidelines/styleguide-browser-view.md`: lines 1-750 and 1127-2165 whole, and 2218-2241. Not read: 750-1126 („Main button, secondary action and tab” to „The screen Mapy”) and 1905-2025 and 2166-2217 (the picture band, „Drużyna” and „Skrzynka” of Siedziba, the list of accounts). These rules cover screens and controls the change does not alter.
- Executor reports of slices without a review of their own: those of 17, 20 and 23 read in part, and the headings of 1, 8, 9, 10, 14 and 16. Their own-work checks are judged by the code, the tests and the mutation run, not by their texts.
- Test files: read only where a finding needed them (`saved-game-spells.test.mjs:606-657`, `combat-spells.test.mjs:231-274`). The rest were judged by running them and by the mutation run.

## Searches not found or unclear

- A sentence of the foundation that gives the tie rule of „nearest” for „Wyczuj” or for `nearestTile`: not found (`grep -n -i "earlier in the list\|equally near\|ties go" foundations/decisions.md`, no hit). This is M-b; M-k adds that no test catches the rule broken.
- A sentence of D-271, D-316 or D-415 that lets the scene hold a smooth CSS shape: not found. The rationale and *Rejected* of D-316 and D-317, now read whole, hold none either. This is I-1.
- A kind of source in the styleguide rule „Every value with its source” for a value chosen by viewing the built game: not found. This is M-c.
- A test that saves an Otulina which the game cast with „Druga skóra” and loads it back: not found. This is M-j.


PASS 90d6787e7e09884aee371f0deb11175738363d2f

# Review of the return step — task kamien-i-tluk (stage `review-change`)

**Range:** `2c87e59a..90d6787e` on `task/kamien-i-tluk`. `git rev-parse HEAD` gives `90d6787e7e09884aee371f0deb11175738363d2f`, the head I was given. `git log` shows two commits, `f3f46fd8` and `90d6787e`. `git diff --stat` shows five files: `foundations/decisions.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`, `tests/sim/actions.test.mjs` (one `decision:` line) and `tests/sim/weapon-wear-runs.test.mjs` (one `decision:` line). No other line of code or test changed. No screenshot is among the commits. No invariant test was changed.

**Counts:** 0 blocking, 3 Minor, 0 out of scope.

## Findings

### Critical

none

### Important

none

### Minor

**M1 — D-439's new sentence lacks the qualifier that the gear sentence beside it carries.**
- **Place:** `foundations/decisions.md:12807`, second sentence: "Each of the twelve runs starts with the counts of blows the character holds (D-145) as they stand, the same for all twelve, and the judging changes none of them."
- **What is wrong:** the code reads the counts of the team's character: `character.wear` from `state.team.characters` (`src/browser/sim/judging.ts:65-67, 102`). During a manual map run those counts stay at the values the run started with. The run's own character wears on, and the team's character gets the run's counts only at the run's end (`teamAtRunEnd`, `src/browser/sim/game.ts:665-680`; `src/browser/sim/gear.ts`). So a judging made while a manual map run goes on starts from the counts the run entered with. It does not start from the counts the gear line of that run shows at that moment, for example „Tłuk — 14 z 20 ciosów”.
- **Why the sentence still holds:** the gear sentence just before it in the same paragraph says which gear it means: "the gear the game keeps at the character outside a map run". The counts sentence says only "as they stand". Through its reference to D-145 ("The character holds the count of blows … which lasts between map runs") it reads correctly. So this is no departure from the code.
- **Why it matters:** this sentence is the cycle's and goes before the human at the merge. A reader who skips the reference may take "as they stand" to mean the counts of the map run going on.
- **Suggested words:** "…the counts of blows the game keeps at the character outside a map run (D-145), as they stand…".
- **Evidence:** the code lines above. The test `tests/sim/weapon-wear-runs.test.mjs:426` judges a character at the camp only, so no test separates the two readings.

**M2 — D-468's accepted cost puts the measurement of a way not chosen into *Rationale*, and leaves out the conditions of both measurements.**
- **Place:** `foundations/decisions.md:12794`, the passage from "Manual runs that start from the stock the candidate's own measurement took out bring no stone either: …" to the end of the paragraph.
- **What is wrong:** starting a widened candidate's manual runs from its own measured stock was a way built, measured and reverted (`reports/fix-i2-report.md:28-63`). The decisions template gives a product's own measurement "in *Rationale*, or in *Rejected* where it weighs a way not chosen, with what was measured and under which conditions" (`.the-way/elements/decisions/template.md:62-67`). Here the way not chosen stands in *Rationale*.
- **Missing conditions:**
  - for "0 of 500 from an empty chest", the character it was measured with (the return report lists this as unclear);
  - for the reverted way, the practice and the limits on runs of the probe (`reports/fix-i2-report.md:59-60`: the jar's practice built on seeds 1-20; `maxRuns` 1, 2, 5, 20 and 100).
- **Grade:** the content agrees with the code and with the sources (checked below), so this is a departure of form and Minor (WAY-364).
- **Why it was likely done this way:** the handoff asked for the cost in *Rationale* and for no other word of the rule to change. Moving the reverted way to *Rejected* would touch the row-10 *Rejected*, which the template binds to the ways the row's source keeps (template line 93-105). Whoever decides may therefore prefer it to stay where it is.

**M3 — the new `saved-game.ts` row of the table of trust boundaries says slightly more than the cases hold.**
- **Place:** `guidelines/testing.md:176`, the words "liczniki brakujące, `null`, lista albo jedna liczba u postaci, postaci przejścia, postaci pętli i w wyniku walki".
- **What is wrong:** `tests/sim/saved-game.test.mjs:3800-3814` removes the counts at all four places: Ala, the map run's character, the earning loop's character and the combat result. It gives `null`, a list and a single number at the team's character (Ala) alone. As written, the row reads as if each of the four shapes is refused at each of the four places.
- **Why it matters:** the row is the list a reviewer of a later change of `saved-game.ts` reads to see which crafted inputs are refused. It overstates coverage at three places by three shapes. The refusal itself is real: `wear()` reads every place the same way (`src/browser/sim/saved-game.ts:597, 868, 1111`). So the effect is small.
- **Suggested words:** "liczniki brakujące u postaci, postaci przejścia, postaci pętli i w wyniku walki, a `null`, lista albo jedna liczba u postaci".

## What I checked, and what holds

**Every *Verification* clause the range rewrote, checked against the `decision:` lines of the tests.** I listed, for each decision, every `decision:` line under `tests/` and `balance/`, with its enclosing test. For each part of each new `tests:` clause I found a test with that decision's line that asserts it. Where the test name did not settle it, I read the test body. Results:
- **D-136:** stones alone or with a streak; the minute; a stone leaving; gear not counted; a program change. Held by `tests/sim/held-items.test.mjs:73-218`.
- **D-133:** the third requirement, its order, its words and capital letter, and after a death. Held by `tests/view/held-items-bar.test.mjs:135-308` and `tests/sim/held-items.test.mjs:167, 205`.
- **D-144:**
  - club 12 and „Mocniejszy cios” with both weapons: `tests/sim/combat.test.mjs:330, 350`;
  - a strike with another weapon in the hand not carried out, hand and backpack unchanged: `:392-427`;
  - a refill leaving the other weapon: `:454`;
  - a laid weapon: `:481`;
  - „Załóż — patyk” putting the stick into the hand: `tests/sim/gear-combat-wear.test.mjs:80`.
- **D-145:**
  - wear, break, refill, „Załóż” and taking off, a new character: `tests/sim/weapon-wear.test.mjs:135-326`;
  - carried through runs, loops, catch-up, deaths and the judging: `tests/sim/weapon-wear-runs.test.mjs:183-428`;
  - targets, the check, the repair, the threshold, the empty hand, combat: `tests/sim/actions.test.mjs:582-988`.
- **D-150:** `tests/sim/combat.test.mjs:375`.
- **D-379:**
  - ten trees and their thresholds, toolmaking 5 · 15 · 35: `tests/sim/skills.test.mjs:114-139`;
  - „Mocniejszy cios” with the club: `tests/sim/combat.test.mjs:350`;
  - the three branches: `tests/sim/skills.test.mjs:791, 841, 860, 891` and `tests/sim/actions.test.mjs:629`.
- **D-380:** strike reasons at `tests/sim/combat.test.mjs:392`; „Napraw” reasons and their order at `tests/sim/actions.test.mjs:690, 803`.
- **D-121:**
  - fibre, stone, fox: `tests/sim/data.test.mjs:1212-1216`, `tests/sim/discovery.test.mjs:552`, `tests/sim/fox.test.mjs:65`;
  - nothing brought by crafting: `tests/sim/craft-and-tend.test.mjs:493`;
  - „Napraw” with its tree: `tests/sim/actions.test.mjs:899`;
  - stone on later tiles: `tests/sim/discovery.test.mjs:404-436`.
- **D-456:** `tests/sim/gear-state.test.mjs:71`, and the club in a pocket at `tests/sim/combat.test.mjs:429-452`.
- **D-340:** `tests/view/chronicle.test.mjs:356, 385, 423` and `tests/view/gear-words.test.mjs:147`.
- **D-466:** `tests/sim/data.test.mjs:119` and `tests/view/catalog-lines.test.mjs:420`. The kept pair ("after Zbocze and before Las — matecznik") follows the binding sentence with the data's present order.
- **D-401:** `tests/sim/previous-programs.test.mjs:847-1048`.
- **D-467:** `tests/view/gear-lines.test.mjs:42-157`, `tests/view/character-gear.test.mjs:257-347` and `tests/view/world-area.test.mjs:325`.
- **D-468:** `tests/balance/progression.test.mjs:573-649`, on made-up maps, as the clause says.
- **D-327:** `tests/view/map-lines.test.mjs:205, 219, 268`, and `tests/view/maps-screen.test.mjs:634-701`, which asserts the order table → row → condition.
- **D-290:** `tests/view/repair-pick.test.mjs:64-89, 127`.
- **D-363:** `tests/view/repair-pick.test.mjs:91-149`.

The remaining clauses that say "no test holds" (D-144 dodge/end of encounter, D-379 sizes/prices/data, D-380 „Obchód”/„Zapal”, D-401 placement, D-363 the row with „Ucisk”, D-466 later maps, D-439 gear) are older than the range or still true. I found no test with those decisions' lines that holds them.

**The two added `decision:` lines.**
- `tests/sim/actions.test.mjs:820` quotes the start of D-145's "Outside combat …" sentence. The test asserts that the repair is refused with „trwa walka” in the minutes of an attack.
- `tests/sim/weapon-wear-runs.test.mjs:427` quotes the new D-439 sentence. The test fails both ways the sentence can break: a fresh club, and counts written back.
- `foundation_check.py` accepts both quotations. Both files pass.

**D-439's new sentence, against `src/browser/sim/judging.ts` and the plan.**
- `judgeOnSeeds` passes `character.wear` into each of the twelve `newMapRun` calls and writes nothing back. `judgeAndRecord` returns the very state it got (`src/browser/sim/judging.ts:56-116, 126-134`).
- A change of counts does not raise `gearChanges`, which only `acted` raises (`src/browser/sim/gear.ts:98-115`). So the accepted cost in *Rationale*, that a remembered judging stays after the weapons wore, is true.
- The plan's *Choices* row says the same thing (`plan.md:507`: "starts its twelve runs with the character's counts as they stand and changes none … the human may want a sentence in D-439").
- The plan's line 36 still says "D-439 is not changed". The return step departed from that line knowingly, and the plan's own cost column anticipated it. Per `.the-way/task-cycle/skill/foundation_step.md:29-36`, the request must put the sentence before the human as the cycle's. I mark this as no finding, but the orchestrator should see it.
- See M1 for the missing qualifier.

**D-468's accepted cost, against the code and the sources.**
- "The manual runs of each widened candidate start from an empty chest" matches `stockOnMap` at the head (`balance/progression.mjs:107-139`). The reverted start is gone.
- "the stock of a program comes whole from the one map that brought out the most pieces" matches `stockFor`/`betterStock` (`balance/progression.mjs:146-177`) where no map completes the list, as here.
- The numbers match their sources:
  - 8 sticks and 7 berries, and 4.2 % on seeds 1-500: `reports/executor-28-report.md`, lines 27, 44, 130;
  - 0 of 500 from an empty chest: `reports/executor-28-report.md`, concern 1, and review I-2;
  - one trip, the first run takes it all and dies, the whole stock from one map: `reports/fix-i2-report.md:58-61`.
- The prose says the measurements are the product's own and their record is not open.
- No binding sentence, no *Verification* other than the one rewritten, and no *Rejected* word of D-468 changed.
- See M2 for the form.

**Guideline additions.**
- `guidelines/coding-saved-game.md:124`: the combat result's counts are checked against the limit by `wear(read.wear, skills)` at `src/browser/sim/saved-game.ts:868`. True.
- `guidelines/testing.md:176-177`: each quoted case name exists word for word. A script (`names.py`, below) found every one, and I confirmed the two with nested quotation marks by search at `tests/sim/previous-programs.test.mjs:847, 892`, the version-12 case at `tests/sim/saved-game.test.mjs:1978`, and the two `weapon-wear` cases at `tests/sim/weapon-wear.test.mjs:440, 507`.
- Every new case of the two rows carries its invariant line: `previous-save-programs-reader` on the six translation cases, `save-version` on the saved-game and weapon-wear cases.
- The parenthesised lists in the saved-game row match `CRAFTED` (`tests/sim/saved-game.test.mjs:3426-3432, 3738-3901`), save M3.
- The rows keep the template's form for `### Trust boundaries` (`.the-way/product-guidelines/testing/template.md:80-89, 184-191`).

**D-325** was checked for obligation 3. Its text names no fact of a catalog row besides the number of D-440 (`foundations/decisions.md:10552-10556`), so leaving it unchanged is right.

**Reserved choices, trust boundaries and code that passes a test without the requirement:**
- The range holds no product code, so there is no reserved choice and no special case for a test.
- The trust boundaries `saved-game.ts` and `previous-programs.ts` are touched only in the guideline's list. That list is checked above.

**The author's own-work check:** it names the weakest point, a `tests:` clause claiming more than the tests hold. Its check, lines mapped to tests and test bodies read, would catch it. My own pass of the same kind found no such clause.

**Walkthrough:** the return report says no behaviour a user sees changes. That agrees with the diff: prose, guideline rows and two comment lines.

## Declined to judge

- Minor 8 of the whole-change review, the four shares moved against PR #184: outside this range, and the return report carries it to the request.
- The return report's mapping of *Settlements to record* rows to entries: it lives in the report, not in the range. I checked only the entries the range touches against their rows 1-16, 22 and 23 (`task-frozen.md:254-272`). Rows 5 and 17 go to data outside the range.
- The glossary, part-map and environment-fact decisions of the return step: no file of the range writes them. `foundation_check.py` passes.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | `0 error, 0 warn, 120 info` |
| `npm test -- tests/sim/actions.test.mjs` | 0 | 35 pass, 0 fail |
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` | 0 | 9 pass, 0 fail |
| `python -B .runs/review-return/names.py <worktree>` (every quoted case name of the two new table rows, searched as a test name in `tests/**/*.mjs`) | 0 | all found; two with nested „…” missed by the script's regex and found by search |
| `python -B .runs/review-return/declines.py <worktree> <ids>` (each `decision:` line of the decisions the range touched, with its enclosing test) | 0 | used for the *Verification* pass above |
| `git status --short` after the runs | — | clean |

Not run: the product's whole gate (`npm test`), as the handoff says. Nothing but the cycle's own run or CI runs it before the merge.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md:42-115, 266-310`: the form of *Verification*, of a product's own measurement and of *Rejected*, to judge D-468's and D-439's new prose.
- `.the-way/product-guidelines/testing/template.md:45-89, 180-191`: the form of `### Trust boundaries`, for the table rows.
- `.the-way/task-cycle/skill/foundation_step.md:20-50`: how an entry marked the cycle's is written and put before the human, for D-439.
- `foundations/decisions.md`: D-145 (7139-7150), D-325 (10552-10560), D-467 (13130-13141) and D-468 (12784-12795), each read whole.
- Product code: `src/browser/sim/judging.ts:35-134`, `src/browser/sim/gear.ts:90-170`, `src/browser/sim/game.ts:665-694`, `src/browser/sim/saved-game.ts:840-870` (and its `wear` lines) and `balance/progression.mjs:100-194` (and its `widened` lines). Read to check the entries against the code.
- Tests: the test bodies named under "What I checked".
- `plan.md` lines 36, 223, 232 and 507.
- `reports/review-whole-report.md`: the I-2 passage, and lines matching "500", "empty chest" and "4.2".
- `reports/executor-28-report.md`: lines matching "4.2", "500" and "seeds".
- `foundations/glossary.md`: headings only, for "map run" in Polish.

## Working copies

- `.runs/review-return/` held:
  - the diffs of the range;
  - the scripts `names.py` and `declines.py` and their outputs;
  - the outputs of the two checks and of the two test runs;
  - a few extracted lines of `plan.md`, the reports and `saved-game.test.mjs`.
- Removed whole before returning. No worktree or clone was made, and no process is left running.
- The build that `npm test -- <file>` runs writes `dist/` by itself. That is the product's own output and outside the rule.

## Unread material

- `plan.md`: only lines 36, 223, 232 and 507.
- `reports/review-whole-report.md`: only the I-2 passage (lines 23-28) and the lines matching the searches above. Its other findings are outside this range.
- `reports/executor-28-report.md`: only the lines matching "4.2", "500" and "seeds".
- `task-frozen.md`: only *Decisions in play*, *Settlements to record* and *Out of scope* (lines 192-281). *To do* and *Questions to settle* were not read, since the range carries no code.
- `.runs/orchestrator/decision-index.md`: not read. The decisions the range touches were read through their changed passages and the four entries named above, whole.
- Read whole: `guidelines/coding-saved-game.md`; `guidelines/testing.md` (lines 1-175, 179-509, and the changed lines 176-177 through the diff and the search); `reports/fix-i2-report.md`; `return-report.md`; `return-handoff.md`.
- The other changed decisions (D-121, D-133, D-136, D-144, D-150, D-290, D-327, D-340, D-363, D-379, D-380, D-401, D-439, D-456, D-466): read through the word diff and the context of their changed fields, not whole.

## Searches not found or unclear

- A test that judges a character while its manual map run goes on, with counts the run has worn: not found (`tests/sim/weapon-wear-runs.test.mjs`, `tests/sim/judging.test.mjs`). This bears on M1.
- The character with which Zbocze's best program solved 0 of 500 seeds from an empty chest: unclear in `reports/executor-28-report.md` concern 1 and in review I-2. This bears on M2.
- A form "*Accepted with it*" in the decisions template: not found as a named form. "Accepted with it:" is the product log's own form in *Rationale*, which the entry follows.

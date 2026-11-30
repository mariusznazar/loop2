# Return report — the return step (stage `make-change`), task kamien-i-tluk

**Status:** done with concerns

## Commits (branch `task/kamien-i-tluk`, base `2c87e59a`)

- `f3f46fd8` — docs: the *Verification* of the decisions this change wrote or changed names what the tests now hold, the pairs kept until a later slice's test go, D-468 names the club row of Las — jar as an accepted cost, D-439 gains the sentence on the counts of blows, cited by its test
- `90d6787e` — docs: the table of trust boundaries in `guidelines/testing.md` names the new refusal cases; `guidelines/coding-saved-game.md` names the counts of a combat result

Files (`git diff --numstat 2c87e59a..HEAD`): `foundations/decisions.md` +119 −145 · `guidelines/testing.md` +2 −2 (two long table rows) · `guidelines/coding-saved-game.md` +1 −1 · `tests/sim/actions.test.mjs` +1 (a `decision:` line only) · `tests/sim/weapon-wear-runs.test.mjs` +1 (a `decision:` line only). No other line of code or test changed.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (before any edit, on `2c87e59a`) | 0, `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` (before any edit) | 0, `0 error, 0 warn, 120 info` |
| `python -B .the-way/elements/common/foundation_check.py` (after the edits, files staged; and again after both commits) | 0, `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` (after the edits) | 0, `0 error, 0 warn, 120 info` |
| `npm test -- tests/sim/actions.test.mjs` (citation line added) | 0, 35 pass |
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` (citation line added) | 0, 9 pass |
| `npx prettier --check` and `npx eslint` on the two test files | 0, 0 |

Not run, as the handoff says: the product's whole gate (`npm test`). Nothing but the cycle's own run or CI runs it before the merge.

## Own-work check

- **Requirement most likely missed:** a *Verification* clause `tests:` that claims a test holds a part of a sentence where no test with a `decision:` line of that decision holds it. The script does not read the clause, so nothing else would catch it.
- **Check:** for each clause I rewrote, I listed the `decision:` lines of that decision in `tests/`, `src/` and `balance/`, mapped each line to its test's name, and read the tests whose names did not settle it (`combat.test.mjs:330-514`, `actions.test.mjs:686-838`, `repair-pick.test.mjs` whole, `maps-screen.test.mjs:634-700`, `progression.test.mjs:570-650`, `chronicle.test.mjs:355-440`, `gear-state.test.mjs:60-85`, `skills.test.mjs:114-139`). I named in a clause only what a test with such a line asserts.
- **What it showed:** two places did not hold.
  - The bar test "a piece in the gear is not in the numbers of the bar" (`tests/view/held-items-bar.test.mjs:210`) has no D-133 line, and D-133's sentence says nothing of the gear (D-455 does), so I dropped that claim from D-133's clause.
  - The repair refused "in the minutes of an attack" (`tests/sim/actions.test.mjs:819`) cited D-309 alone, though its break is a repair carried out in combat, against D-145's "Outside combat". I added the D-145 line and saw the file pass.

## Return step

- **Foundation compared with code:**
  - Pairs removed where tests now hold the sentence, *Verification* rewritten to name what they hold:
    - D-136: the pieces in the backpack. Held by `held-items.test.mjs`.
    - D-133: the third requirement. Held by `held-items-bar.test.mjs` and `held-items.test.mjs`.
    - D-144: the club, a strike with another weapon in the hand, and a weapon laid in the data. The pair for a creature's dodge and the end of an encounter was there before this change and stays.
    - D-145: the wear, the counts and the repair. The pair is gone whole.
    - D-150: „Uderz — Tłuk”. The pair is gone whole.
    - D-379: the tenth tree, „Mocniejszy cios” with any weapon, and the targets from the data. The older pair stays.
    - D-380: the strike with another weapon in the hand, and „Napraw”. The older pair for „Obchód” and „Zapal” stays.
    - D-121: rope, stone, club, fox and „Napraw”. The pair is gone whole.
    - D-456: club, stone and rope. The pair is gone whole.
    - D-340: the break and the refill with the club. The pair is gone whole.
    - D-466: the order with Zbocze and Las — jar. A pair stays for maps a later change adds; see *Choices*.
    - D-401: the translation. The older pair stays.
    - D-467: the pair is gone whole, and the clause names the tests of `gear-lines`, `character-gear` and `world-area`.
    - D-468: the pair is gone whole, and the clause names the two tests on made-up maps.
  - D-327, D-290 and D-363 said no test holds the card's row of pieces, the place of „Uderz”/„Napraw” and the price of „Napraw”. Tests in `maps-screen.test.mjs`, `map-lines.test.mjs` and `repair-pick.test.mjs` hold them now. Each clause now names them. D-363's older pair for the row of a rule with „Ucisk” stays, as before.
  - D-325 needed no change. Its text names no fact of a catalog row besides the number of D-440. The row's facts, „10 × Kamień” among them, are given by the style guide (`guidelines/styleguide-browser-view.md:1015-1020`), which already holds it. `rowFacts` in `src/browser/view/catalog-lines.ts:190-212` matches that.
  - D-143, D-310, D-187 (consequential edits), D-467, D-468, the five icon title facts, `icon-credits` and `lpc-bears-deer-lions-licence` all match the code.
    - The data's `iconTitle` values are „Rock icon”, „Rope coil icon”, „Wood club icon”, „Fox head icon” and „Auto repair icon”.
    - „Napraw” is revealed with the tree `toolmaking`.
    - The first wolf attack reveals „Uderz”.
  - D-439 is the one entry the search by the code's new words found to be short. Its runs start with the gear the character has. It does not say the runs also start from the character's counts of blows and change none of them. The plan made that choice (*Choices*, the row on the judging and the counters), and it binds after the merge. It is the template's question 5 (D-439 answers how a judging's runs start), so it went in as a sentence of D-439, marked the cycle's. See *Entries written*.
  - `guidelines/coding-saved-game.md:123-127` lists the counts of the character and of the map run's character among what the load checks against the limit. `saved-game.ts:868` checks the counts of a combat result too, so I added "i wyniku walki".
  - Part map: `foundation_check.py` reports no file that no part claims, and it ran after `git add`. Nothing to change.
- **Decisions written or changed:** D-121, D-133, D-136, D-144, D-145, D-150, D-290, D-327, D-340, D-363, D-379, D-380, D-401, D-456, D-466, D-467 (*Verification* only), D-468 (*Verification* and *Rationale*), D-439 (a sentence, *Relations*, *Verification*, *Rationale*).
- **Invariants written or changed:** none.
- **Environment facts:** none new.
  - The five icon titles and the fox in `lpc-bears-deer-lions-licence` are already written. The fox fact's live page was read by the foundation step (2026-11-29), and its archived copy of 2026-04-12 holds the fox passage, so the 403 one agent met does not leave the fact unsupported.
  - The fox's bite and death frames are the cycle's own derivation from the walk frames, so they rest on no outside source. The credit line names the changes (`src/browser/view/credits.ts:78-86`; `cc-by-4-credit`).
  - The task's numbers come from the predecessor game, loop. The log already cites it in prose (D-144, D-379), as it did before this change, so no fact was added.
- **Glossary terms:** none.
  - I weighed „blow” as the unit of wear („a weapon withstands 20 blows”, „gives back 10 blows of wear”), „wear”, „break”, the marks of binding and of repair, and „widened candidates”.
  - A reader of the field reads each of these sentences as meant, and „widened candidates” is defined by D-468's own sentence. So no rule of WAY-95 asks for an entry.
  - The jar is used as `wall` gives it: a map that asks for something new.
- **Part-map changes:** none.
- **Projected entries written whole or in part:** D-136. Written whole by the foundation step; here only its *Verification* changed.
- **Rows of *Settlements to record* written** (each confirmed in its entry or place, against the code):
  - 1, 2 → D-145
  - 3, 4, 8 → D-379
  - 5 → `src/browser/sim/data/skills.ts` (toolmaking last) and `src/browser/sim/data/archetypes.ts` (last among the mage's predispositions), held by `tests/sim/skills.test.mjs:781`
  - 6 → D-144
  - 7 → D-150
  - 9 → D-467
  - 10 → D-468
  - 11 → D-133
  - 12 → D-327
  - 13 → D-121
  - 14 → D-290
  - 15 → D-456
  - 16 → D-340
  - 17 → `src/browser/sim/data/maps.ts` (`REGIONS` „Las”, „Zbocze”; row `slope`), held by the region map test in `tests/sim/data.test.mjs`
  - 22 → D-401
  - 23 → D-380

## Entries written

1. **D-439** — *the cycle's* (a sentence the plan's *Choices* carry; no row). Its new second sentence of the gear paragraph, word for word: "Each of the twelve runs starts with the counts of blows the character holds (D-145) as they stand, the same for all twelve, and the judging changes none of them."
   - EN: A judging's twelve runs start from the character's counts of blows as they stand and change none of them.
   - PL: Dwanaście przebiegów oceny zaczyna od liczników ciosów postaci, tak jak stoją, i żadnego z nich nie zmienia.
   - Its *Rationale* gains, word for word: "The runs start with the counts of blows as they stand, as they start with the gear the character holds, so the judging tells what the earning loop gets with its weapons as worn as they are; accepted with it: a remembered judging stays after map runs that wore the weapons, so the badge „szczelny” may stand for weapons more worn than those it was judged with."
   - *Rejected* unchanged. The ways the plan weighed are not the human's, and the template gives a cycle's entry `unknown` without a human statement. The entry has its own *Rejected*, so I added nothing to it.
   - *Relations* gains `derives from D-145`. The test `tests/sim/weapon-wear-runs.test.mjs:426` carries the new line.
2. **D-468** — *Rationale* gains the accepted cost of I-2 (the human's decision, 2026-11-30). Its words:

   > Accepted with it: on Las — jar the row of the program with the club holds no club. The manual runs of each widened candidate start from an empty chest, and the best program of Zbocze, which takes 8 sticks and 7 berries, solves none of the seeds 1 to 500 from an empty chest, against 4.2 % of them in its own check with that stock, so no stone reaches the program with the club. Manual runs that start from the stock the candidate's own measurement took out bring no stone either: that stock is one trip of 8 sticks and 7 berries, the first run takes it whole and dies, and the stock of a program comes whole from the one map that brought out the most pieces of its list „Zabierz”. Both are the product's own measurements, and their record is not open to a reader of the repository.

   - The binding sentences are unchanged.
   - "The fix goes to task 13" is not in the entry, for two reasons. A decision's prose names no task and does not tell how it was reached (template, *Origin* and *Rationale*). And what a decision forces on later work stands in a binding sentence, never in prose.
   - Sources of the facts: `reports/fix-i2-report.md:58-61` (one trip, the first run dies, the whole stock from the one map with the most pieces of the list) and `reports/executor-28-report.md:27, 130` (4.2 %, the list of 8 sticks and 7 berries). The 0 of 500 from an empty chest is from the handoff and review I-2.
3. **D-466** — its older pair kept for maps a later change adds, now reading: "complies: a new map that Las — głębiej opens standing after Zbocze and before Las — matecznik; a rung that Las — głębiej IV opens standing right after it" / "violates: a rung put right after the map that opens it, before a map that map already opened; a new map put at the end of the maps of its region".
   - Before, the first example said "after Las — głębiej IV". Since Zbocze, the last map Las — głębiej opens is Zbocze, so the example follows the sentence as it stands.

## Walkthrough

The change alters no behaviour a user sees. It edits foundation and guideline prose and adds two comment lines to tests.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-439 gets a sentence for the counts in the judging (question 5 of the template) | leaving it to the existing "gear the character has" and the closed list of what erases a judging | the human rejects the sentence at the merge; one sentence and one test line go |
| The remembered judging that stays after the counts change gets no sentence | a sentence in D-440 | none known: D-440 and D-463 list closed what erases a judging, and a change of counts is not on it |
| D-468's accepted cost omits "task 13" | naming the task in the prose | the human reads in the request, not the entry, where the fix goes |
| A D-145 line added at `actions.test.mjs:819` | dropping "in the minutes of an attack" from D-145's clause | none known |
| The table rows of `guidelines/testing.md` edited directly | through `maintain-testing-guidelines` | the orchestrator settled a direct edit for the fix (`fix-whole-report.md`, concern 2); the same applies here |

## Reaches beyond the handoff

- `foundations/decisions.md`: D-439 and D-440 read whole, D-463 and D-325 whole, for the search by the code's new words.
- `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md` and `template.md` (lines 24-355): read to write *Verification*, the accepted cost and D-439's sentence.
- `.the-way/elements/glossary/skill/SKILL.md` and `template.md` (WAY-95): read to decide on glossary terms.
- `.the-way/task-cycle/record_template.md`, the section *Return step*.
- `.the-way/product-guidelines/reading.md`, whole (named in item 4).
- Other files read:
  - `reports/executor-28-report.md` and `reports/fix-i2-report.md`: their lines on the stock, for the facts of D-468's accepted cost.
  - `plan.md`: the *Choices* row on the judging.
  - `src/browser/view/catalog-lines.ts:180-224`, `src/browser/sim/saved-game.ts:676-686, 855-872, 1095-1112`, `src/browser/sim/data/actions.ts` (revealedBy) and the data's `iconTitle` lines.
  - The test passages named in the own-work check.

## Working copies

- `.runs/return-step/` held:
  - the base decision log (`git show 71cb1f1c:foundations/decisions.md`);
  - lists of `decision:` lines and test names;
  - a script `changed.py` that listed the decisions the change touched;
  - outputs of the test runs and of `check_instructions.py`.
- Removed whole with `rm -rf`. No worktree or clone was made, and no process is left running. The build wrote `dist/` by itself, which falls outside the rule.

## Concerns

1. **D-439's new sentence is the cycle's.** The review of the whole change left "whether D-439 needs a sentence" to the human. I wrote it, because the return step writes a choice that binds after the merge, and the plan carries that choice. The request must put it before the human with its sentence quoted (above).
2. **D-468's accepted cost leaves out "task 13".** The request description should say where the fix goes.
3. Review Minor 8 still stands for the request's text: four shares moved against PR #184.

## Unread material

- `.runs/orchestrator/decision-index.md`: not read. I read every entry I changed whole, by its range in the log.
- `guidelines/styleguide-browser-view.md`: not read whole. I read only lines 1015-1020, to compare D-325. I changed no file of browser-view.
- `task-frozen.md`: read whole.
- `plan.md`: only its line 36 and its *Choices* row on the judging (line 507).
- `reports/review-whole-report.md` and `reports/review-whole-fix-report.md`: read whole.
- `reports/foundation-report.md`: read whole.
- `foundations/part_map.md`: not read. The check ran and reports every tracked file claimed.
- `foundations/glossary.md`: only its headings.
- Guidelines read whole: `guidelines/testing.md`, `guidelines/coding.md` and `guidelines/coding-saved-game.md`.

## Searches not found or unclear

- "the form the template gives (*Accepted with it*)": `.the-way/elements/decisions/template.md` holds no such form. "Accepted with it:" is the product log's own form in *Rationale* (for example D-133 and D-144), and I followed that.
- Whether the 0 of 500 seeds from an empty chest was measured with the character built for Las — jar or for Zbocze: unclear. So the accepted cost names the seeds and not the character.

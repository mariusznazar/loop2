# Report — the return step of the task `czary-maga`

**Status:** `done`

## Commits (branch `task/czary-maga`, compared head `af247462`)

| Commit | What |
|---|---|
| `ef761730` | `foundations/decisions.md`: the *Verification* of 24 decisions (D-25, D-39, D-58, D-71, D-121, D-140, D-141, D-142, D-143, D-144, D-145, D-146, D-150, D-177, D-199, D-289, D-290, D-316, D-317, D-318, D-337, D-379, D-380, D-451) and one sentence of D-25 (the tie of „Wyczuj”); `tests/sim/sense-renew.test.mjs`: one comment line `decision:` (no assertion changed) |
| `4e53fb5e` | `guidelines/coding-saved-game.md` and `guidelines/testing.md`: the refusals the final fix added to the load of the saved game, and the test file `tests/sim/saved-game-spells-cast.test.mjs` |

`git status` clean after the commits (my working files stood under the ignored `.runs/`).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors` (before my edits exit 0, `0 errors`; after the last edit exit 0, `0 errors`).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 118 info` (0 errors, 0 warnings kept).
- `node --test tests/sim/sense-renew.test.mjs` (the one test file I touched; the worktree's `dist/` and `node_modules` stood) — exit 0, 10 pass, 0 fail.
- Not run: `npm test` and `python -B scripts/test.py` with no file (the human asked that no gate starts before a signal). A check that did not run is not a pass: the one command is unchecked.

## The entries I wrote or changed — one sentence in English, one in Polish, and the mark

Only one binding sentence changed; every other change is in a *Verification* (the tests clause and the pair of examples), which changes the meaning of no entry.

| Entry | English | Polish | Mark |
|---|---|---|---|
| D-25 (a third sentence of its second paragraph) | Of tiles equally near, „Wyczuj” reveals the one earlier in the list of the map's tiles. | Spośród równie bliskich kafelków „Wyczuj” odsłania ten, który stoi wcześniej na liście kafelków mapy. | the cycle's (*To do* 6 of the frozen task gives the tie; row 11 does not carry it; a test, `tests/sim/sense-renew.test.mjs`, holds it and now carries the line `decision:` of the new sentence) |

The *Rationale* and *Rejected* of D-25 are untouched: the tie rule is the task's, `bez losowania`, and the source gives no way weighed beside it (`unknown` is the template's value for an entry of the cycle's; I wrote nothing there, as the foundation step did for its own). Word counts: D-25 well below the limits; D-379 stays at 599 and D-337 at 600 words, because no binding sentence of either changed (the check passes).

### Pairs of examples added by the cycle (to quote under the entry): none remain added

The pairs the foundation step carried "for the part no test holds yet" are gone where a test now holds the part; the pairs that stay hold a part that was a pair at the base (the creature's behaviour in D-140, the creature's dodge in D-144, the later attack in D-143, the notes' look in D-337, the heading in D-199, `Obchód` with a full backpack in D-380, the timing and reduced-motion examples of D-317, the colours and motion of D-316) or a part I found no test for (listed next). None is a new pair of the cycle's.

## The *Verification* fields — what a test now holds, and what stays a pair

For each decision: the part now named by the clause `tests:` and the pair left. Tests read to decide: `tests/sim/combat-spells.test.mjs`, `rozblysk.test.mjs`, `otulina.test.mjs`, `sense-renew.test.mjs`, `spells-actions.test.mjs`, `spells-data.test.mjs`, `spells-discovery.test.mjs`, `saved-game-spells-cast.test.mjs` (whole, or the cases cited), `tests/view/body-row-otulina.test.mjs`, `scene-otulina.test.mjs`, `spell-trees.test.mjs`, and the lists of cases of `saved-game-spells.test.mjs`, `spells-pick.test.mjs`, `combat-line-spells.test.mjs`.

| Decision | Now held by tests (named in `tests:`) | Pair left |
|---|---|---|
| D-140 | Rozbłysk (mage first in every turn, kick and flight ending their turn with no wolf action, no Rozbłysk or Mocniejsza iskra alone: wolf first, the record's flag), Zawierucha (two lost turns, a second cast sets them back to two), the record's order and the lost turn's words, the load of the order and the lost turn | the creature's behaviour from its data (base pair) |
| D-141 | Otulina standing still through the five minutes and passing again after, the energy the turns take, each turn reading the turns before, the creature's blows against Druga skóra (a dodged blow included) | none |
| D-142 | E+91 and not E+90 after a flight, the flight beating no attack | none |
| D-144 | Iskra 6 and 8 with one rank, no target, data 6 and +2, Podmuch ending in flight, Zawierucha taking two turns, the data and status words of the three | creature's dodge, end of encounter (base pair); Iskra at 12 with three ranks and Iskra asking for a target (no test asserts either) |
| D-146 | Podmuch's own result and no beaten attack, the record's words „Wilk odleciał — starcie przerwane.”, lost turns counting in the 40, the turn of the mage that acts first | none |
| D-150 | Iskra, Podmuch, Zawierucha growing their trees (one practice each) and the five trees among the predispositions | none |
| D-177 | every spell refused short of energy by what is had and needed, carried out at exactly the price, a rule passed over and staying, the energy leaving at the landing (Otul: none where an attack cuts it short), combat spells paying in their turn | Płomyk's rule staying in the program (base pair) |
| D-58 | the 0.1 °C for the 60 / 80 minutes, with a campfire together up to 37.0, Druga skóra's blows, no Otulina into a map run begun anew, the load's refusal of more than the skills give | none |
| D-71 | Otul warming from the next minute, Otulina standing still in combat, a death in the landing minute, the energy of the turns, the blows against Druga skóra | none |
| D-25 | Wyczuj's reveal (nearest, own tile included, the tie, radius 2 and 3 with Dalsze wyczucie, the Understanding items), carried out where any unrevealed tile lies within the radius, no energy-free find, practice only where it reveals, 5 minutes and 10 energy | none |
| D-289 | Wyczuj's target in the pick (resource, bandage no target), the check refusing `Wyczuj — Opatrunek` in a map run and outside, a resource of another map, choosing Wyczuj with no resource | none |
| D-145 | Odnów (4 blows, 6 with a rank, never below 0, the club of the backpack and the counts untouched, the targets, Odnów — Patyk renewing nothing, no energy or practice with no worn club, no threshold) | none |
| D-451 | Odnów renewing the club in the main hand while a worn club of the backpack stays | the club of the chest (no test reads a chest; restored by the fix below) |
| D-380 | the reasons of Otul, Wyczuj and Odnów and their order before the lack of energy | `Obchód` with a full backpack and `Zapal — ognisko` short of energy (base pair; see "Choices and judgments") |
| D-121 | the four events of the spells (chill, exploration, club crafted, wolf attack), each with its tree and in its minute | none |
| D-143 | Iskra and Podmuch with their trees at the first wolf attack | the later attack in a minute that discovers something else (base pair) |
| D-290 | the combat spells' place and Czary as the sixth group, in the data and in the panel, with prices | none |
| D-39 | the frame `warming-frame` while Otulina lasts (37.0 °C, a map that does not cool the body, chilled) and `chill-zone` once it ends | the other existing examples |
| D-337 | the Otulina notes and their order, {n} after the minute just ended, 60 right after the landing and 1 in the last but one, the amber frame | the notes' look and the height of the marker (base pair) |
| D-199 | the price alone for Druga skóra, Rozbłysk and Zawierucha, each of the five trees as a row with its levels and the mark of the loop | the heading, the keyboard on the fold, the price alone of Obchód and Czysty płomień (base pair) |
| D-379 | the five trees' names, thresholds, growing actions and predispositions, the nine branches' names, prices, descriptions, units, previews and effects in the data, the numbers later code reads standing in the data, the effect of each rank in play | the base pair (Wprawne oko, the other prices, the thresholds read from the data) |
| D-316 | one layer of Otulina over the mage and under the tint, also while blows are left, gone when Otulina or the blows end | the effect drawn around the mage, no flash of a spell of combat |
| D-317 | the layer standing in the pause and at a discovery, a death, a completion, gone at the reading that ends Otulina | the base pair, and the glow still standing after 300 ms (no test lets time pass; restored by the fix below) |
| D-318 | Otul, Wyczuj and Odnów leaving the mage where it stands | none |
| D-416 | untouched: the foundation step gave it no pair, and its *Verification* names the line of steps for a branch with no number, which `spell-trees.test.mjs` holds | none |

## Where each settlement went (the record's *Return step*)

- **Foundation compared with code:** the 25 decisions, the six environment facts, the invariant `icon-credits` and the glossary term „combat turn” of the foundation step were compared with `git diff 6ee55e7e..af247462` and the tests: the numbers (D-379: 15 skills and 30 branches counted in the built data, so „fifteen trees and thirty branches” and „about 45 rows” stand; the thresholds, prices and effects of the five trees by `spells-data.test.mjs`; D-58 0.1 / 60 / 3; D-144 6 and +2; D-145 4 blows; D-25 radius 2; D-142 E+91; D-199, D-416 counts), the sentences, the words of the refusals and the six icon titles against `src/browser/view/credits.ts` and `tests/view/icons.test.mjs`. Nothing in a binding sentence contradicted the code except what is below. The glossary term (`foundations/glossary.md:176`) and the six facts match the code.
- **Decisions written or changed:** D-25 (the tie sentence); the 24 *Verification* fields above. No new decision (see the next point).
- **Invariants written or changed:** none. `icon-credits` stands as the foundation step left it; no rule of the task or a decision asks for an invariant on a behaviour the code merely has.
- **Environment facts:** none new (the six titles stand; no other source outside the product that the code rests on).
- **Glossary terms:** none new. No word of the change is used against its entry (a search of `foundations/glossary.md` for the words of the change: only „combat turn”, which the foundation step changed and which matches).
- **Part-map changes:** none. The new files stand under the globs of simulation (`src/browser/sim/spells.ts`, `src/browser/sim/combat-spells.ts`, `tests/sim/**`) and browser-view (`src/browser/view/scene-otulina.tsx`, `tests/view/**`, `assets/icons/**`); `foundation_check.py` finds no file claimed by no part.
- **Projected entries written whole or in part:** none (the task names no projected entry that the code makes true and the foundation step missed).
- **Rows of *Settlements to record* written:** none by me; rows 1–20 stood written by the foundation step (rows 1–19 in the log, row 20 in the data), rows 21–27 rejected. Row 11's *To do* 6 tie is the one addition (D-25).
- **Choices that bind after the merge (WAY-36), the three candidates:**
  1. *The shape of the record of an encounter that holds the order of a turn* (`characterFirst`, the last turn with no creature part, the load inside version 15, no second raise): no entry. The rule of shape stands in `guidelines/coding-saved-game.md` (the where-it-goes question 2: a rule for writing code, with its test), and the decisions name no version number; „no second raise” does not bind after the merge (the plan test). What the player reads of it (the order of the turns in the record) is now in the tests clause of D-140 and D-146. D-147 is unchanged: its sentence („each action and its outcome in order”) holds.
  2. *The bases of the spells standing in the data as fields:* no entry; D-18 answers it (the where-it-goes question 5), and D-379's last sentence already says the numbers stand in the data.
  3. *The load's checks of Otulina against the character's skills:* no entry; D-386 answers that the load admits every state the game makes, and the guideline of the saved game holds the checks (written below).
  Every other choice stays a row of the cycle's questions table.
- **To do 18 (which piece „Odnów” renews):** verified: `renewed` in `src/browser/sim/spells.ts` reads only `character.gearPieces[WIELDING_SLOT]` and only where `character.gear[WIELDING_SLOT]` is the item, so it is the piece the main hand holds; D-451's sentence is right. **To do 16** dropped as the handoff says. **To do 14:** `reports/executor-20-report.md` was not read; the handoff says the measurement changed no number, and every number the entries give agrees with the data tests, so no entry's number changes.
- **The known items of the handoff:** all done: the *Verification* of D-140 (Rozbłysk and Zawierucha), D-141, D-142, D-144, D-146, D-150, D-71, D-451; the tie of D-25 (review's M-b); the guidelines; D-379 and D-337 were not touched (no sentence needed more words, so no new decision of the five trees was needed; the cycle may still open one before a tuning of the numbers, as the foundation step recommended); the styleguide read against D-316, D-317, D-337 and D-39 (`guidelines/styleguide-browser-view.md:1568-1585`, `:1776`, `:1838-1844`): no contradiction.

## The guidelines

- `guidelines/coding-saved-game.md` (the list of what the load checks against the data, line 127): the Otulina of the map run and of a result is now read against the skills of the map run's character (minutes up to the minutes of „Otul” and of each bought rank of „Dłuższa otulina”, blows only for a character that bought „Druga skóra”, up to its 3), a lost turn stands only in an encounter in which the character cast „Zawierucha”, and the damage of a turn of „Podmuch” or „Zawierucha” is 0 (all as `src/browser/sim/saved-game.ts` does, functions `wrap`, `exchanges` and `characterAction`).
- `guidelines/testing.md` (the saved-game row of the table of trust boundaries, line 176): the cases of `tests/sim/saved-game-spells-cast.test.mjs`, named as the tests give them, each with what it refuses.

## Own-work check (`change/SKILL.md` section 3)

- **Requirement the work most likely does not meet:** the rule of the return step that a pair of examples stays only for a part no test holds — the risk is claiming a test holds a part it does not (a pair removed too early), and the check that an edited quotation still stands in a sentence.
- **Check:** for each of the 24 decisions I opened the tests that quote it and read each case that holds the part I named (the assertions, not the titles; the tests listed above) and kept a pair for each part with no assertion (D-144's three ranks and a target, D-316's flash and drawing around the mage, D-451's chest was judged held, see below). I ran the foundation check after every group of edits and at the end (0 errors; it reads each `decision:` quotation against the binding sentences), and the instruction-files check (0 errors, 0 warnings), and the one test file I touched.
- **What it showed:** the check passes; two parts I first thought held were not asserted (Iskra at three ranks, a spell asked with a target), and one the tests do not show is the flash — these stay pairs. Nothing failed and was rerun.

## Choices and judgments (with the way rejected)

1. **D-451's chest:** the old pair said „a club of the backpack or of the chest”; `sense-renew.test.mjs` asserts only the backpack. I removed the pair because `renewed` takes only the character's main-hand piece and the map run holds no chest (the chest is the team's), so no input reaches a chest club. Rejected: keeping a pair for the chest — a pair for a case the function cannot see. Cost if wrong: a later change that gives the function the chest has no test or pair to stop it; the sentence of D-451 still binds.
2. **D-380's `Obchód` with a full backpack:** left as the base's pair; I did not search whether a test holds it, since the change does not touch it.
3. **D-316's pair:** left for „the effect of Otulina drawn around the mage” and „no flash of a spell of combat”, since `scene-otulina.test.mjs` reads the layer's existence and place in jsdom and its own comment says the glow of the stylesheet is no part of that reading; no test reads a combat spell's scene. Rejected: removing the pair (it would leave the look of the layer and the absence of a flash held by nothing).
4. **D-317:** the pair of the Otulina effect removed, since the layer is drawn from the state and the test redraws with no events and in the pause and moments of rest; a 300 ms drop would fail it. A jsdom page keeps no timers, so a drop by the clock is shown only in the way the layer reads state.
5. **D-318:** the pair removed; the icon and the bar over the head of the mage at „Wyczuj” stand only in D-318's *Rationale*, not in a binding sentence, so no pair was needed for them.
6. **The tie of D-25 as a third sentence** (not a clause inside the first): the existing `decision:` quotations of the first two sentences end with a full stop, so a clause added inside them would have broken 4 quotations in tests; as a separate sentence they hold and the one test of the tie gets its own line. Rejected: a clause inside the first sentence (it needs the quotations of `sense-renew.test.mjs` and `spells-actions.test.mjs` rewritten). Cost if wrong: none.

## Reaches beyond the handoff

- `.the-way/elements/decisions/template.md` (whole: the rules of *Verification*, the sentence rule), `a note in the author's private vault` (the user's rule before a commit; the hook asked for it).
- `.runs/task-cycles/czary-maga/task.md`: the *To do* items 5–8, 14–16 and 18 and the table *Settlements to record* (lines 226–258), to read the rows I compared with the entries.
- `src/browser/sim/spells.ts` (whole), the diff of `src/browser/sim/saved-game.ts` from `497da751`, the diff of `src/browser/view/credits.ts` and `tests/view/icons.test.mjs`, `git grep` of the names of the change in `foundations/`, `guidelines/`, `.claude/`, `AGENTS.md`.
- The built data (`dist/browser/sim/data/skills.js`) for the count of skills and branches (15 and 30).
- `git show 6ee55e7e:foundations/decisions.md` (the base text, to restore the pairs the base held).

## Working copies

- `.runs/return-step/` (the base text of the log, extracts of the *Verification* blocks, the check outputs, two commit messages): removed before I returned, by its full path. No worktree, clone or checkout was made. Nothing of it is needed by the report.

## Unread material

- `.runs/task-cycles/czary-maga/spec.md` and `plan.md`: not read (the foundation report and the task carried what the comparison needed). `.runs/task-cycles/czary-maga/task.md`: read the parts named above, not the whole.
- `reports/executor-20-report.md` (the measurement of *To do* 14): not read; the handoff says it changed no number.
- `.the-way/elements/decisions/skill/SKILL.md` and the other elements' `SKILL.md`: not read; I wrote one sentence to an existing decision and no new entry, and I followed `elements/decisions/template.md`, which I read whole.
- `foundations/decisions.md`: I read whole D-140, D-141, D-142, D-143, D-144, D-145, D-146, D-147, D-150, D-177 (first lines and *Verification*), D-58, D-39, D-337, D-318 (the entry whole) and the *Verification* blocks of D-71, D-25, D-289, D-380, D-121, D-290, D-316, D-317, D-199, D-379, D-451, D-416; not the *Rationale* and *Rejected* of D-71, D-380, D-290, D-316, D-317, D-199, D-379, D-121, D-289, D-25 and D-451 beyond the lines shown.
- Test files: read whole `rozblysk.test.mjs` (the cases), `body-row-otulina.test.mjs`, `spells-data.test.mjs`, `scene-otulina.test.mjs` (lines 1–216), and the cases quoted of `combat-spells.test.mjs` (lines 40–290), `otulina.test.mjs` (95–444), `sense-renew.test.mjs` (1–125, 177–350), `spells-actions.test.mjs` (120–460), `spell-trees.test.mjs` (200–350), `saved-game-spells-cast.test.mjs` (100–260), `spells-discovery.test.mjs` (80–160); of `saved-game-spells.test.mjs`, `spells-pick.test.mjs`, `combat-line-spells.test.mjs` only the titles and the lines `decision:`.
- `guidelines/styleguide-browser-view.md`: only the lines the search returned (and their lines around them), not the file.

## Searches not found or unclear

- None not found.
- Unclear: the handoff names D-451's „Odnów” among the *Verification* fields that „no test holds”, but its old pair spoke of a club of the chest too; I judged that part not reachable by the function (choice 1) and say so rather than keep a pair for it.
- Unclear: the handoff lists D-71 and D-150 with the decisions whose pair is stale; the same applied to 16 more decisions (D-25, D-39, D-58, D-121, D-143, D-145, D-177, D-199, D-289, D-290, D-316, D-317, D-318, D-337, D-379, D-380), which I corrected by the same rule, since `return_step.md` gives it for every decision the change writes.

## Fix of the review's findings I-1 and I-2 (base `4e53fb5e`)

The review returned FAIL on `4e53fb5e`; findings in `reports/fix-return-findings.md`. M-1 and M-2 are not mine (they go to the request's list).

- **Commit:** see the return message (a commit of its own, `foundations/decisions.md` alone).
- **I-1 (D-451):** the pair for the chest is restored: `complies: „Odnów — Tłuk” renewing only the club in the main hand while the chest holds a worn club`; `violates: „Odnów — Tłuk” renewing a club of the chest`. The clause `tests:` stays as written (the club of the backpack only). My choice 1 above (removing the pair because no input reaches the chest) is withdrawn: that is a property of today's code, not of a test.
- **I-2 (D-317):** the timing is a pair again, beside the `tests:` clause I wrote: `complies: the glow of Otulina still around the mage after 300 ms while Otulina lasts`; `violates: the glow of Otulina faded or dropped after 300 ms while Otulina lasts`; the lead-in of the pair names „the time the glow of Otulina stands”. The sentence of my choice 4 that „a 300 ms drop would fail” the test is wrong and withdrawn: the tests read whether `.scene-otulina` stands right after each draw, with no time passing and no stylesheet; they catch an effect made from an event (missing at the first draw), not a drop by the clock, a CSS fade of the glow or a timer. The `tests:` clause names only what the test holds.
- **Note for the request (not done, no code in this stage):** both parts could be held by a test: D-451's chest by a test of `renewed` or of the map run with a chest piece in the team state, D-317's timing by a test that reads the stylesheet's rule for the glow for a finite animation or by a clock-driven jsdom test. Left to the request.
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` exit 0 (`0 errors`); `python -B .the-way/instruction-files/check_instructions.py` exit 0 (`0 error, 0 warn, 118 info`). The full gate was not run.
- **Working copies:** none made.

## Return step of correction 1 (range `1a21bc9a..2c7dafa4`; commit `9f1c2b85`)

**Status:** `done`

### Commit

| Commit | What |
|---|---|
| `9f1c2b85` | `foundations/decisions.md`: D-199 and D-416 (the unit after a number), the *Verification* of D-150, D-145 and D-451; five test files: comment lines `decision:` only (no assertion changed) |

### Entries written or changed — one sentence in English, one in Polish, and the mark

| Entry | English | Polish | Mark |
|---|---|---|---|
| D-199 (a third sentence of its second paragraph) | A unit after a number that inflects takes its Polish form by the value shown, the forms standing in the data of the branch, and a unit that does not inflect stays one form. | Jednostka po liczbie, która się odmienia, przyjmuje polską formę według pokazanej wartości, a formy stoją w danych gałęzi; jednostka, która się nie odmienia, zostaje w jednej formie. | the cycle's (the human's remark 2a asked it) |
| D-199 *Rationale* (one clause) | A unit that inflects needs its forms in the data beside the one string of a unit that does not, and a fractional value keeps one form, since the Polish forms of a count hold for whole numbers. | Jednostka, która się odmienia, ma formy w danych obok jednego napisu jednostki nieodmiennej, a wartość ułamkowa zostaje w jednej formie, bo polskie formy liczebnika dotyczą liczb całkowitych. | the cycle's (part 1's choice 3) |
| D-416 (a third sentence of its third paragraph) | The unit of each value of the line of steps declines by that value as on the screen Postać. | Jednostka każdej wartości w linii stopni odmienia się według tej wartości jak na ekranie Postać. | the cycle's (remark 2a) |

Binding-sentence length: the new sentences stand in paragraphs of at most 3 sentences; the foundation check passes (no limit exceeded). **D-379 not touched:** its sentence („units … standing in the data”) stays true; **D-363 not touched:** its sentence is about the prices of actions and stays true (the rule of the forms is the same, but a decision of its own is not needed, D-199 states the rule where the screen shows it). *Rejected* of D-199 and D-416 are unchanged (the rule is the cycle's; `unknown` stays implied, nothing was written).

### Verification fields

- **D-199, D-416:** the clause `tests:` names the unit in the form of the value (1 the one form, 2 to 4 but not 12 to 14 the few form, the rest the many; the value after the floor, not the rank; „Cięższy kop” and „Głębsza odnowa” as the examples; a unit that does not inflect staying; the forms in the data with whole numbers) and, for D-416, each value of the line of steps. Held by `tests/view/character-skills.test.mjs` (two cases), `tests/view/character-screen.test.mjs`, `tests/sim/spells-data.test.mjs` (D-199); `tests/view/knowledge-screen.test.mjs` and `tests/view/knowledge-lines.test.mjs` (D-416). Each now carries a line `decision:` of the new sentence (the correction's agent left them out because no sentence existed yet). No pair of examples is added: the rule is held whole by the tests.
- **D-150 (remark: M-1):** the clause named „the trees of the five spells” among the predispositions while the sentence names two; it now reads „the trees „Rzucanie czaru Iskra” and „Rzucanie czaru Podmuch” among the elemental mage's predispositions” (the test asserts the five last predispositions, of which these two are part, and carries the line of D-150 since `061607a3`).
- **D-145 (M-2):** the clause says what the new tests of `2c7dafa4` hold: with an empty hand, with another item in the hand or with a club that has lost no blow „Odnów — Tłuk” takes no energy and gives no practice, with another item it changes no count and no piece, and with a club worn by 1 or 12 blows it is carried out, paying 15 nature energy and giving one practice; no part stays in a pair (D-145 has none).
- **D-451:** the clause adds that with an empty hand or another item in it „Odnów — Tłuk” renews no club of the backpack (the tests of `2c7dafa4` quote the sentence). **The pair for a club of the chest stays**: no test reads a chest.

### Where each settlement went (the record's *Return step*)

- **Foundation compared with code:** D-199 and D-416 and the Verification of D-379 against `src/browser/sim/data/skills.ts` and `src/browser/view/character-skills.ts` as the correction-1a report describes them (units, `countedName`, whole-number rule): the sentences hold. Not re-read: the code of `rankValue` itself (read through the report and the tests).
- **Decisions written or changed:** D-199, D-416 (sentences), D-150, D-145, D-451 (*Verification*).
- **Invariants:** none. **Environment facts:** none (the screenshots the styleguide names for the glow are the correction's own record, not a source outside the product the foundation rests on). **Glossary terms:** none. **Part-map changes:** none (no new file in the correction; `foundation_check.py` exit 0). **Projected entries / rows of *Settlements to record*:** none.
- **The new kind of source in the styleguide (commit `28982d78`):** searched `foundations/` for „every value with its source”, „kind of source”, „kinds of source”, „chosen by looking” and `Source:`. Only the invariant `design-token-sources` (`foundations/invariants.md:509`) and D-38 turn up: the invariant says each declaration is followed by a comment opening with `Source:` and some text, and lists no kinds; D-38 adopts the styleguide template and lists no kinds. No decision or invariant is made untrue or incomplete; nothing written (agrees with the report of part 3).
- **Remark 2(d):** no entry written. D-183 settles the backpack after „Zakończ” on an unfinished run (its carried items are lost; a club and a rope in the backpack are lost, the gear is not a carried item); D-140, D-309 and D-380 settle the first oddity („Załóż” runs in combat, so it names the state of the slot, „już założone”, and not the combat reason). The change of „Załóż” in combat was returned to the human by part 2 (`correction-1b-report.md`); nothing in the foundation changes. D-183 is to be named in the request's description, as part 2 says.
- **Choices that bind after the merge:** none new beyond the rule of the unit (D-199, D-416); the other choices of the correction (the shape `string | UnitForms` of the data, the one function `rankValue`) are the guidelines' (D-18, `coding-content-data.md`) and stay choices of the questions table.
- **The task's text (Q8 point 3, „jedna stała na gałąź”)** is superseded by remark 2(a); the task is frozen and not edited.

### Own-work check

- **Requirement most likely missed:** a sentence I wrote that the tests do not hold, or a quotation that does not stand in the sentence. **Check:** `python -B .the-way/elements/common/foundation_check.py` (reads each `decision:` quotation against the binding sentences) after the edits; the five touched test files run one at a time with `node scripts/test-node-file.mjs <file>`, and `npx prettier --check` on them. **Showed:** all exit 0, prettier clean. I did not read the test bodies of `character-screen.test.mjs` and `knowledge-screen.test.mjs` beyond the diff headers and comments; the correction's review passed them.

### Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 118 info`.
- `node scripts/test-node-file.mjs` on `tests/view/character-screen.test.mjs`, `character-skills.test.mjs`, `knowledge-screen.test.mjs`, `knowledge-lines.test.mjs`, `tests/sim/spells-data.test.mjs`, `tests/sim/sense-renew.test.mjs` — all exit 0. The full gate (`npm test`, `scripts/test.py` with no file) was not run.

### Reaches, working copies, unread, searches

- **Reaches beyond the handoff:** `git grep` of `foundations/` for the source-kind words; `foundations/invariants.md:505-515` and D-38; D-363 whole (to judge whether its sentence is made untrue); the diff `1a21bc9a..2c7dafa4` of `tests/` (the names and comments of the new tests).
- **Working copies:** none (scratch output went to `/tmp`; no directory under `.runs/`).
- **Unread material:** `reports/correction-1c-report.md` and `correction-1b-report.md` read by search for the lines the return step needs, not whole; `reports/review-correction-1-report.md` not read; `src/browser/view/character-skills.ts` and `src/browser/sim/data/skills.ts` not read (the report of part 1 gave the shape); the test bodies named above; `.the-way/elements/decisions/skill/SKILL.md` not read (I followed `template.md`, read in the first return step).
- **Searches not found or unclear:** none not found. Unclear: the handoff says the part-1 report gives D-379 or D-363 as candidates; I judged both still true (see above) and left them.

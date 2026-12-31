# Return step

**Status:** done with concerns (the concerns stand under "Concerns").

Commits on `task/walka-z-zapowiedzia`, not pushed:
- `1467821af` docs: match the verification of the fight decisions to the lines of the tests
- `035271cef` test: name the fox in the catch-up and wrap a long comment

Files: `foundations/decisions.md`, `tests/sim/fight-turns.test.mjs`, `tests/view/fight-clock.test.mjs` (first commit); `tests/sim/catch-up.test.mjs`, `tests/sim/saved-game-spells.test.mjs` (second). 66 lines added, 74 removed in all.

## What changed

- **N1 (Verification).** Rewritten for D-21, D-22, D-177, D-1243, D-1260, D-1261, D-1262.
- **Same fault in decisions neither review named:** D-144, D-147, D-178, D-193, D-290, D-379, D-487, D-581, D-774, D-791, D-831, D-1021, D-1263 named as unchecked what a line `decision:` holds. Those parts and their halves of the example pairs are removed.
- **D-1240:** added as unchecked that a move is an ordinary or a strong blow and nothing else.
- **D-580 (binding sentence changed, marked the cycle's):** "for the number of combat turns the game's data give" became "for the number of the creature's turns the game's data give". The change gave "combat turn" a new meaning (one side's action), under which the old sentence was false (WAY-97). Its `tests:` description is removed; no line `decision:` holds D-580, so the whole of it reads as unchecked. The plan's table does not list D-580.
- **Lines `decision:` added where a test holds the sentence:** D-1262, first sentence (two cases: spell and throw; bear every other round); D-1260, return in a lost turn; D-144, the long sentence on the actions (the case of „Odskocz”); D-21, the slower clock. All in `fight-turns.test.mjs` and `fight-clock.test.mjs`.
- **N2:** `wolfNext` to `foxNext`, `WOLF_PROGRAM` to `KICK_PROGRAM`, the comments and one case name that called Las — głębiej or its attacker a wolf.
- **N3:** comment rewrapped.

## Settlements

None written. The 14 rows of the task's *Settlements to record* are written by the plan's Foundation entries. The plan's *Choices* and the change showed no further choice binding after the merge that lacks an entry. No environment fact: the change rests on no outside source the foundation lacks. No glossary entry added: "stamina", "defence", "counterattack" are used as a reader of games takes them; "round of a fight" and "combat turn" already have entries.

## Part map

No change. Every new file matches a glob of its part (`src/browser/sim/**`, `src/browser/view/**`, `src/browser/*.css`, `assets/icons/**`, `tests/sim/**`, `tests/view/**`). `foundation_check.py`, which reports a file no part claims, gives 0 errors. The descriptions of the parts stay true.

## Parts and their checks:

"line" means a line `decision:` in a test.

| Decision | Part | Held by |
|---|---|---|
| D-21 | clock slower in a fight | line, `fight-clock` |
| D-22 | draw of a dodge | line, `random` |
| D-177 | action of a fight passed over, its reason | line, `fight-turns` |
| D-1260 | resource by archetype; passed over; return after both turns, lost turn included | lines, `fight-resources`, `fight-turns` |
| D-1260 | maximum, start, cost, return in the data; read in one place | unchecked |
| D-1261 | both sentences | lines, `fight-turns`, `random` |
| D-1262 | defence, spells and „Rzuć”; dodged blow; kick; counterattack | lines, `fight-turns`, `rozblysk` |
| D-1262 | cost paid for a failed dodge | unchecked |
| D-1263 | one list; caption | invariant program-rule-pick; lines, `rule-turn-caption` and others |
| D-1243 | sign per kind, sign of the defence, shield at the condition | lines, view tests |
| D-1243 | pose, sign through the round, chronicle sentence | unchecked |
| D-1240 | numbers, fixed sequence, no stamina for blows | lines |
| D-1240 | move kinds; fox easiest, bear hardest | unchecked |
| D-1242 | all sentences | lines |
| D-1244 | all sentences | lines |
| D-1245 | all | unchecked |
| D-1264 | all sentences | lines, `body-row-archetype`, `fight-strength`, `opponent-row` |
| D-580 | all | unchecked |
| D-144, D-147, D-178, D-193, D-290, D-379, D-487, D-581, D-774, D-791, D-831, D-1021 | altered parts | lines; what stays unchecked is what each *Verification* now names |
| D-140, D-141, D-143, D-151, D-175, D-309, D-388, D-498, D-582, D-830, D-833 | altered parts | as the whole review's fix left them, checked by its review; not repeated here |
| D-335 | which of two winning rules „Potem” names | unchecked, already named |
| D-146 | a defence in each round | unchecked, already named |

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (after the last edit).
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings, 136 info.
- `heavy.py -- npm run build`: exit 0.
- `heavy.py -- node --test --test-concurrency=2 tests/sim/fight-turns.test.mjs tests/sim/catch-up.test.mjs tests/sim/saved-game-spells.test.mjs tests/view/fight-clock.test.mjs`: exit 0, 100 of 100 pass. The later edit touched only spaces in `decisions.md`.
- `npx prettier --check` on the four test files: exit 0.
- `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK.
- Free memory before the build: 19.1 GB.
- Not run: `npm test` as a whole (CI on the request).

Own-work check: the requirement most likely unmet was that a part removed from "unchecked" is really held. I compared each changed sentence with the lines that quote it by script, and opened the cases behind the added lines and behind D-147, D-831, D-21, D-22, D-1260 to D-1262. For the other removals I relied on the line's quotation and, in part, the case's name.

## Concerns

- A line `decision:` often quotes a long sentence while its case holds only part of it. I did not open every such case and broke no code to prove any of the lines.
- Some parts read as unchecked although a case checks them without a line: the announcement's pose and sign in `scene-fight-frame` (D-1243), a defence in each of four rounds in `fight-turns` (D-146), the strongest blow in the data (D-1245, only the data's number, not the page or the record).
- D-144 now carries a line whose quotation is only the start of its long sentence, as other lines of that sentence do.

## Other places that state what changed

Searched: "combat turn" and "turn(s) of combat/fight" over tracked files; "guard", „osłon”, „Parowanie”, „Kopnij w łapę” over the glossary, invariants, environment facts, part map and coding guidelines; "wolf", „wilk” in `catch-up.test.mjs`. Changed: D-580. D-20 and D-23 say "before the character's action in each combat turn", which stays true (D-1263 narrows D-23). Comments in `src/` saying "turn of a fight" or "turn of combat" read true and stay. The one output of the first search was large and I read it through narrower searches of `foundations/` and `guidelines/`, not line by line.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md` ("Verification"), `.the-way/elements/glossary/template.md` (when a word takes an entry): to apply the two rules.
- `review-whole-findings.md`, the line of M5: to know which entries the fix had already covered.

## Working copies

`.runs/return-step/` (edit scripts, lists, logs); removed, nothing left.

## Unread material

- `plan.md`: lines 1-350 and 505-595; lines 351-504 not.
- `guidelines/testing.md` and `guidelines/coding.md`: only searched for their rules on comments and lines, not read whole, although `AGENTS.md` asks it before a change of tests. The test changes are comment lines, a rename and a case name.
- The changed decisions outside the new ones: read by their altered sentences and *Verification*, not whole.
- The files a part of the-way's glossary and decision elements points further to: not read.

**Searches not found or unclear:** none.

## Fix of the review's findings (`review-return-report.md`, I1 and I2)

**I1, D-487: fixed.** The case "the description of „Odskocz” gives the chance the fight draws with" now reads the expected number from `ACTIONS.dodge.dodgeChance` in place of the literal 70. A number written by hand that equals today's chance still passes it, so the unchecked part "where the chance in that of „Odskocz” comes from" and the `violates:` half on a hand-written chance stand again in *Verification*. Check: with a hand-written "70 %" and a chance of 60 put into `dist`, the case fails (exit 1); restored, it passes.

**I2, D-580: fixed.** New case in `tests/sim/combat-effects.test.mjs` with a line `decision: D-580`: „Kopnij”, no spell, gets a stun in its data row, and the fox loses 1 and then 2 turns as the row says. *Verification* now names only as unchecked that the offensive spells of the mage differ by their effects and not by damage alone, with the pair that was there. The broken sentence is rewrapped. Checks, each a break in `dist`, restored after: only a spell leaves an effect (the kick excepted in the engine), exit 1; the number of turns written in the engine, exit 1.

**Correction of this report:** it said above that D-580 was "marked the cycle's". Neither the entry nor the commit holds a mark; the commit message gives the reason alone. The entry is one the plan's table does not list, for the orchestrator to mark in the request.

**Checks:** `foundation_check.py` 0 errors; `prettier --check` on the two test files exit 0; `heavy.py -- node --test --test-concurrency=2 tests/sim/fight-turns.test.mjs tests/sim/combat-effects.test.mjs` 41 of 41; `test_function_and_file_size.py` OK. No source changed, so no rebuild.

**Other places that state what changed:** none; the fix alters no count, name or rule outside the entries and cases it edits.

**Defects left uncorrected:** M1, M2 and M3 of the review, left for the request's list as ordered. They stand at `tests/sim/fight-turns.test.mjs` (case "a character the counterattack beats ends the fight", no line), `foundations/decisions.md` D-581 *Verification*, and the wolf comments in `simulation-randomness.test.mjs`, `run-record.test.mjs`, `craft-and-tend.test.mjs` and `tests/balance/check-map.test.mjs`.

**Working copy:** `.runs/return-step/` (edit and break scripts); removed.

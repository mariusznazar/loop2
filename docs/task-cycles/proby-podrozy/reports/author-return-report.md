# Return step — proby-podrozy

**Status:** done

Head compared: `3c22b051623cbfd9ff86eafb88b007c215f7a57c`. Nothing had to be corrected, so the step makes no commit.

**The waived threshold:** the handoff of this step says that the task's advisor, on behalf of the human and not confirmed by the human, lets the numbers go in as committed and waives the threshold of 90 deaths in 100 with the measured 89 and 79. I record it as that and no more: the criterion stays unmet by the measurement, and the human has not accepted it yet.

## Compared with the code

- **Written or changed by the change:** D-146, D-151, D-1625. They match: `combatTurns` is 40 with no case for a journey in `combat.ts`; the condition has one range, 0-100, for every program; no file of `balance/` names a journey.
- **Named by the task or found by search, read whole:** D-147, D-1161, D-1162, D-1240, D-1264, D-1511, D-1512. The last paragraph of D-142 and the lines of D-1510 that the tests quote were compared too; those two entries I did not read whole again in this step. All hold: health and blows grow without end, attacks come more often toward a shortest time that the data give (now 5), the halving after „Podmuch” goes below it. None states a changed number.
- **Search by the names and words of the change** (`opponentGrowth`, `quietShorter`, `shortestQuiet`, `opponentOf`, `opponent.ts`, `attack-cooldown`, `lands.ts`, the limit of 40 rounds, the difficulty or measuring of a journey) in `foundations`, `guidelines`, `src`, `tests`, `balance`, the skills: nothing that no longer holds.
- **Part map:** of the touched parts I read the entry of `simulation` whole; it still covers the changed files. No file was added, moved or removed.
- **Comments, test names, play skill:** they state the new numbers, both copies of the skill alike.
- **Glossary and environment facts:** no new word and no new source outside the product, so no entry.

## Settlements and choices

| what | place |
| --- | --- |
| row 1, the range of „Zdrowie przeciwnika” | D-151 |
| row 2, the limit of 40 rounds | D-146 |
| projected entry, the difficulty of a journey | D-1625 |
| the three numbers of the opponents | data, `src/browser/sim/data/lands.ts`, held by `tests/sim/journey-attacks.test.mjs` |
| growth with at most one decimal place | comment at the number in `lands.ts`; no test holds the limit to one decimal |

No settlement and no projected entry was missed. No entry was written in this step.

**Parts and their checks:**

- D-146, "The limit of 40 rounds holds on a journey as on a game map, however strong the distance from the camp makes the opponent": held by "a fight far from the camp ends after 40 rounds with the creature leaving" in `tests/sim/journey-attacks.test.mjs` (wolf at 1000 tiles). The review saw it fail on a broken limit.
- D-151, "„Zdrowie przeciwnika” takes numbers from 0 to 100 also where an opponent on a journey has more health than that": held by the test of the thresholds in `tests/sim/data.test.mjs`. It checks the one range that maps and journeys share and plays no journey.
- D-1625, the instrument does not measure journeys: unchecked, named in its *Verification*.
- D-1625, the first numbers come from an agent's trials and are corrected after the author has played: unchecked, named in its *Verification*.
- No invariant was taken away. No pair of examples covers a part that a test holds. None of the three entries describes its tests.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `npm test -- tests/sim/journey-attacks.test.mjs` and `npm test -- tests/sim/data.test.mjs`: exit 0 each.
- Not run by me: the full suite. The handoff of this step says it is green on GitHub on this head; I did not open that run.

**Reaches beyond the dispatch:** I read `reports/review-whole-report.md`, which the message did not name, to see what the review had checked.

**Working copies:** none made. `.runs/walk/` not touched.

**Unread material:** D-142 and D-1510, as said above.

**Searches not found or unclear:** none

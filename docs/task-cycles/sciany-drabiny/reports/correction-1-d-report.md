# Report — correction 1, part D: fix of the review's findings (task cycle `sciany-drabiny`)

**Status:** done

## Commits

Nothing pushed; worktree clean; head `c08ed3af`.

- `e8c254ed` docs: finding 2 — D-427 and D-438 give the reading of the map a program is written for. `foundations/decisions.md`, 3 lines added, 1 removed.
- `4e23b07a` docs: finding 3 — the end of Pustkowie's exception, and the two *Rejected* reasons reconciled. `foundations/decisions.md` 5/5, both skill copies 2/2 each.
- `c08ed3af` feat: finding 1 — an item no map lays, which a candidate's best program brings out, is that candidate's own item. Files:
  - `balance/progression.mjs` 20/11
  - D-477 in `foundations/decisions.md` 13/9
  - `tests/balance/progression-feed.test.mjs` 83/0
  - the comment of `forestLairClub` in `tests/sim/reference-programs.mjs` 3/4
  - both skill copies 6/4 each

The decision log holds edits for all three findings. To keep one finding per commit, the log was staged as the head's version plus each finding's edits alone (`git hash-object` / `git update-index`). The commit of finding 3 holds the log as it stood after findings 2 and 3, and only the D-477 edits went into `c08ed3af`.

## Finding 1 — the club reaches the stock again (way a)

**Cause, from part B's probe.** Zbocze's best program lives through its runs from an empty chest and brings stone, but no club: it needs fibre, which Zbocze does not lay. Since the nearest attempt held the stone, D-477's rule found no own item of Zbocze lacking, so no fed attempt was made.

**The rule chosen.** I read D-477, D-438 and D-449 whole, and `stockFor`, `ownItemsOf` and `fedAttempt`. An own item of a candidate is:

- an item of the list its map lays at a density above 0, as before; or
- an item that no map of the game's data lays at a density above 0 and that the list „Wynieś” of the candidate's best program names — what its runs make.

It is the nearest rule I found:

- It adds a fed attempt only on a candidate whose best program brings the missing item out.
- Of the game's programs only the club fits: no map lays it, and `slopeStoneCarrier` on Zbocze brings it out.
- Other made gear (the carrier, the tunic) is already complete from an empty chest, so no fed attempt is added for it.
- Way rejected: a fed attempt for every candidate where an item no map lays is missing. It adds up to the bound of 100 runs on every candidate with a feed, for nothing on maps whose programs make no such item.
- Size: 20 lines in `balance/progression.mjs` (a function `lays` and a wider `ownItemsOf`).

**D-477 (the cycle's):**

- Its second paragraph gains: „An item of the list that no map of the game's data lays, at a density above 0, and that the list „Wynieś” of a candidate's best program names is an own item of that candidate too, so that a fed attempt brings out what the candidate's runs make of what its supplier brings, as the club that the runs of Zbocze make of the fibre its supplier brings.” Every sentence a test quotes is kept word for word.
- *Verification* gains the test. *Rationale* gains the measurement of part B: 60 stones in 100 runs and no club, so no fed attempt.
- **Meaning (English):** an item no map lays, which a candidate's best program makes and brings out, counts as that candidate's own item, so the instrument feeds the candidate's runs to bring it out.
- **Meaning (Polish):** przedmiot, którego nie kładzie żadna mapa, a który najlepszy program kandydata robi i wynosi, liczy się jako własny przedmiot kandydata, więc przyrząd zasila jego przejścia, żeby go wynieść.

**The test** (`progression-feed.test.mjs`) uses two made-up maps:

- Loom lays fibre.
- Forge lays stone and sticks; its program takes fibre and makes the rope and the club.

From an empty chest, Forge's runs bring stone and no club; these preconditions are asserted. Fed by Loom, the stock is complete in 2 runs with the club. Seen failing first: exit 1, `stock.complete` was `false` (`correction-1-d-red-feed.txt`). Then exit 0. Mutation in my head: dropping the clause of a made item fails the test, while dropping „no map lays” keeps it passing (a wider rule), which no test holds.

**Measured again**, the whole ladder by the lab of parts B and C on seeds 1-100 (exit 0, 09:50:36-09:54:19) and 1-500 (exit 0, 09:54:26-10:03:44). Outputs: `correction-1-d-ladder-100.md`, `-500.md`, `-summary-500.md`. On 1-500:

| Map | Best share | Best program | Can be solved | Opener | Opener's best share | With the opener's character | Harder | Margin in runs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | P4 | yes | — | — | — | — | — |
| Las | 94 % | P7 | yes | Skraj lasu | 97 % | 71.8 % | yes | 126 |
| Las — głębiej | 92.8 % | P28 | yes | Las | 94 % | 92.8 % | yes | 6 |
| Las — wataha | 46.6 % | P28 | yes | Las — głębiej | 92.8 % | 46.6 % | yes | 231 |
| Las — głębiej II | 90 % | P28 | yes | Las — głębiej | 92.8 % | 90 % | yes | 14 |
| Las — głębiej III | 81.8 % | P28 | yes | Las — głębiej II | 90 % | 81.8 % | yes | 41 |
| Las — głębiej IV | 68.2 % | P28 | yes | Las — głębiej III | 81.8 % | 68.2 % | yes | 68 |
| Las — wyręb | 84 % | P36 | yes | Las — głębiej IV | 68.2 % | 53.2 % | yes | 75 |
| Pustkowie | 100 % | P32 | yes | Las | 94 % | 100 % | no (let through, D-448) | -30 |
| Pustkowie — legowisko | 98 % | P35 | yes | Pustkowie | 100 % | 98 % | yes | 10 |
| Zbocze | 97.4 % | P37 | yes | Las — głębiej | 92.8 % | 81.8 % | yes | 55 |
| Zbocze — grań | 63.8 % | P39 | yes | Zbocze | 97.4 % | 53.6 % | yes | 219 |
| Las — matecznik | **47.4 %** | P40 | yes | Las — wataha | 46.6 % | 0 % | yes | 233 |
| Las — jar | 99.8 % | P38 | yes | Las — wataha | 46.6 % | 23 % | yes | 118 |
| Martwa strefa | **45.4 %** | P40 | yes | Las — jar | 99.8 % | 45.4 % | yes | 272 |

What each dependent map reads now:

- **Las — matecznik:** its stock comes in full in 4 manual runs (before: „not gathered in full” after 100). It is solved in 47.4 % with the club, 38.6 % before this fix; on 1-100, 42 % against 34 %.
- **Martwa strefa:** its best program is the club program P40 again, 45.4 % (2.8 % before); its stock took 17 runs.
- **Zbocze, Zbocze — grań, Las — jar and Pustkowie — legowisko:** the same shares and verdicts as part B.

No wall needs a number changed. On 1-100 the margins are those of part B, but Martwa strefa reads 45 %, margin 55.

**Other places that said the club does not reach it** (changed in the same commit):

- the comment of `forestLairClub`;
- both skill copies, in their paragraph on fed attempts.

**Places the review named as stale, now true again:**

- D-438 *Rationale* („the club made with it reach the measurement of every map after Zbocze”);
- the *Rejected* reasons of D-438, D-448, D-468 and D-477 („Las — matecznik would have to be set so that it can be solved without the club”).

The old measurement in D-477's *Rationale* (Zbocze's best of its day solving none from an empty chest) stays as the record of its day, with the new measurement beside it.

## Finding 2 — the reading of the map a program is written for

**D-427 (the cycle's).** A new paragraph: „The map a program is written for is the first map, in the order of the rows of the game maps' data, that the program was written or needed for: `forestBest`, written as the best program found for Las and needed on Skraj lasu by the first pass of a new account, is written for Skraj lasu, and `forestSettledWrap`, built on the settling program of Las and written for Las — głębiej, is written for Las — głębiej.”

- Meaning (English): a program's map is the first map, in the data's order, it was written or needed for, as `forestBest` on Skraj lasu and `forestSettledWrap` on Las — głębiej.
- Meaning (Polish): mapa programu to pierwsza w kolejności danych mapa, dla której go napisano albo na której był potrzebny, jak `forestBest` na Skraju lasu i `forestSettledWrap` na Lesie — głębiej.

**D-438 (the cycle's).** Its sentence on the best program ends: „…the one the file of the reference programs names beside it, the first map in the order of the data that the program was written or needed for (D-427)”. The words a test quotes are kept.

- Meaning (English): the map that counts is read as D-427 now says.
- Meaning (Polish): mapę, od której program się liczy, czyta się tak, jak mówi teraz D-427.

Check: `foundation_check.py` exit 0. The comment of `REFERENCE_PROGRAM_MAPS` and both skill copies say the same reading.

## Finding 3 — Pustkowie's paragraph corrected (the human's choice goes to the request)

**D-448 (the cycle's).** The paragraph's end now reads: „The exception ends with the change of the numbers of Pustkowie that makes it measure harder than Las; a reference program written for Las or for a map before it that casts „Otul” does not end it.”

- *Verification*'s pair follows it.
- *Rationale* gains the measurement that shows why: with Pustkowie's own character, the program written for it solves 99.6 % and the settling „Otul” program, written for Las — głębiej, 0.2 %.
- *Rationale* also gains the sentence for D-448's rejected „exception for Las”: the general way of letting a map through where the measure is at fault, which the decision refuses; Pustkowie's exception is the one the human's remark made, by putting its numbers back to main's while keeping this check.
- Both skill copies say the exception ends only with a change of its numbers.
- **Meaning (English):** Pustkowie stays the one map let through until a change of its own numbers makes it harder than Las; a program of Las with „Otul” would not.
- **Meaning (Polish):** Pustkowie pozostaje jedyną przepuszczoną mapą, dopóki zmiana jej własnych liczb nie uczyni jej trudniejszą od Lasu; program Lasu z „Otul” by tego nie zrobił.

**D-438 (the cycle's).** *Rationale* gains the sentence for its rejected „best share equal to that of the opener let pass”: that way is refused for every map, since it would silence the check on the early maps; the one map let through by name, Pustkowie (D-448), is the one the human's remark kept at main's numbers though the check fails it.

- Meaning (English): the general let-through stays rejected; Pustkowie is the human-made exception.
- Meaning (Polish): ogólne przepuszczanie pozostaje odrzucone; Pustkowie to wyjątek wynikający z uwagi człowieka.

No number of Pustkowie changed. The question for the human (let through, make it harder, or change the rule) is the orchestrator's to put in the request.

## Minor findings

Left as the handoff says; none removed or changed. The second Minor finding — the club naming in `forestLairClub`'s needs never reaching it — is answered by finding 1.

## Checks

| Command | Exit |
|---|---|
| `tests/balance/progression-feed.test.mjs` before the change (seen failing) | 1, the new test |
| `progression-feed`, `progression`, `progression-character`, `cli`, `threads` (`tests/balance/`, built once, each as `npm test -- <file>` runs it) | 0 each |
| the lab's ladder, seeds 1-100 and 1-500 | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn |
| `npm run --silent typecheck` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`; `cmp` of the skill copies | 0; 0 |
| `npx prettier --check`, `npx eslint` on the changed JS files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0, 0 over a threshold |

Not run: the full gate, for which there is no start signal. The 1-500 ladder took 9 min 18 s on 18 threads.

## Own-work check

- **Requirement judged most likely unmet:** that the fix brings the club back without moving other maps' verdicts.
- **Check:** the whole ladder on 1-100 and 1-500, compared map by map with part B.
- **Showed:** only Las — matecznik (stock complete, 47.4 %) and Martwa strefa (P40, 45.4 %) changed; every verdict is the same.

## Working copies

`.runs/correction-1-d/` held the lab, the jobs and summary scripts (copied from part B's kept ones), a runner, the logs, the staged versions of the log and the outputs. It was removed whole. Kept beside this report: `correction-1-d-ladder-100.md`, `-ladder-500.md`, `-summary-500.md`, `-red-feed.txt`.

## Other places that state what changed

Searched for „fed attempt”, „own item”, „Wynieś”, „club” and „Otul” beside „Pustkowie”, and „written or needed”, across `foundations/`, `guidelines/`, both skills, `balance/` and `tests/`. Changed:

- the comments of `stockFor` and of the head of `progression.mjs`;
- the comment of `forestLairClub`;
- the skill's paragraph on fed attempts and its sentence on Pustkowie;
- D-427, D-438, D-448 and D-477.

The request's description is the orchestrator's: Matecznik now 47.4 %, Martwa strefa 45.4 %, the club back.

## Defects left uncorrected

none

## Unread material

none — the handoff names the review report (read whole), `fix.md` (read whole), D-477, D-438 and D-449 (read whole).

## Searches not found or unclear

- D-448's paragraph now carries no example program for the exception's end beyond the general statement; the handoff gave none.

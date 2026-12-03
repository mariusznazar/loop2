# Findings of the review of the whole change (in the reviewer's words)

From `reports/whole-review-report.md`; first line `FAIL 31272157`.

## Blocking

**I-1. The two free numbers moved by slice 14 are not the smallest change that passes, by the slice's own measurements.**

- Slice: 14, commit `31272157`.
- Place: `src/browser/sim/data/maps.ts:523` (`attackers: [{ id: "wolf", chancePerMinute: 0.03, cooldownMinutes: 25 }]`, Martwa strefa) and `src/browser/sim/data/maps.ts:425` (`solving: { streak: 195 }`, Pustkowie).
- What is wrong: *To do* 5 (`task.md:41`) gives, for a new map that cannot be solved or is not harder than its opener, „cykl zmienia liczby tej mapy, których nie trzyma żadna decyzja (punkt 6), najmniejszą zmianą”. The slice measured on seeds 1-500, with the same instrument and characters, values that pass and are strictly smaller moves than the ones committed:
  - Martwa strefa: at the same chance 0.03, cooldown 29 gives a best share of 5.4 % with the jar's character against the jar's 6.4 %, so it is harder than Las — jar; the committed 25 moves the cooldown 4 minutes further (65 against 61 from 90). The report says so itself: „if the request wants the strictly smallest cut at chance 0.03, it is 29”.
  - Pustkowie: streak 196 solves one seed (0.2 %), as 195 does; the committed 195 is one minute further from 480. The report calls 196 „the largest passing value” and rejects it for „an odd sentence”.
  The ambiguity of „smallest” over two numbers (the report's search note) does not reach these cases: each committed value is dominated by a measured passing value that moves the same numbers less. The reasons given — a multiple of 5, a round sentence of the card, a wider margin — are taste or tuning, which the task's rule is there to keep out; a wider margin is also tuning for the comparison's sake in spirit, which *To do* 6 forbids.
- Why it matters: the game ships Martwa strefa with a wolf that attacks more often than the measurement needed (mean gap ≈ 58 min, best share 4 % against 5.4 % at the smallest passing cut), and the request would tell the human a „smallest change” that is not one. The human sees only the description of the request, so the departure is invisible unless stated.
- Evidence: `reports/executor-14-screening.txt:89-90` (`w-streak-195`, `w-streak-196`: own P27 0.2 % each, opener best 99.4 %), `:117-118` (`d-chance-0.03-cooldown-25`: P10 4 %; `d-chance-0.03-cooldown-29`: P10 5.4 %; opener best 6.4 %); `reports/executor-14-report.md`, *Choices*, „Pustkowie: the streak, 195” and „Martwa strefa: the chance and cooldown of the wolf's attacks, 0.03 and 25”.
- Fix: cooldown 29 at chance 0.03 and streak 196 (or a stated reason grounded in the task, not in taste), the sentences of Pustkowie's card following the streak, the seeds of `tests/sim/saved-game-suppression.test.mjs` searched again where their preconditions break, and the full measurement of the two maps run again; or, where the orchestrator keeps the values, the request names them as larger than the smallest passing cut, with the cut, for the human.

Contradiction: no

## Minor findings within the task

**M-1. The guidelines and the *Verification* fields that follow the change still describe the state before it** (within the task; the orchestrator left them to the return step).
- `guidelines/coding-saved-game.md:116-131` names `characterFirst` true „tylko u postaci, która kupiła „Rozbłysk”” and nothing of what a suppressing map refuses (the slice-9 review's M-1, graded here as Minor, within the task); the row of `src/browser/sim/saved-game.ts` in the trust-boundary table, `guidelines/testing.md:176`, does not name `tests/sim/saved-game-suppression.test.mjs` or its cases, nor the walk-end rule.
- `guidelines/styleguide-browser-view.md:1082-1083` names only „wnosisz najwyżej {n}” and „wynosisz najwyżej {n}” in `warning` under „Odbiera”, not the lines „gasi: {umiejętność}” of D-327.
- The *Verification* of D-120, D-289, D-308, D-310, D-327, D-468 and D-477 still put under „an agent compares a change with the part no test holds” parts that `tests/sim/suppression*.test.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/balance/progression.test.mjs` and `tests/balance/progression-feed.test.mjs` now hold by `decision:` lines; D-477 has no `tests:` clause at all.
- Consequence: no reader is led into wrong code today (the saved-game guideline lets one refuse more), but a later agent reading the guidelines or the entries gets the old state. The return step owns all three.

**M-2. The comment of Pustkowie says its numbers are the predecessor game's but the streak, while the row also leaves out the predecessor's stone** (within the task, slice 2 and slice 14). `src/browser/sim/data/maps.ts:412-414`: „The numbers are those of the predecessor game's map of this name but the streak”. The predecessor's map laid stone (0.3, 15, no renewal; `task.md:142`), which *To do* 1 leaves out on purpose; the comment does not say so, and the removed overlay's description did. A later cycle tuning the free numbers could read the row as the predecessor's whole. One clause of the comment fixes it.

**M-3. The skill of the instrument turns the task's exception for its own request tables into a standing rule for every wall** (within the task, mandated by the plan's slice 13; slice 13, `44d1c60f`). `.claude/skills/loop2-balance/SKILL.md:250-254` and its copy: „The cycle of a wall writes its comparison into the description of its request for the merge with one change: in each row it names … the thing the row holds or lacks … This is the one exception to the rule above”. *To do* 5 gives the exception for „Wiersze tych tabel” of this task („wyjątek od zdania skilla przyrządu”), not for later walls. The consequence is small — a request description naming the spell or the club stays within D-428, which governs the instrument's tables — but the skill now states a rule no human gave for later cycles. Something the plan mandates; still worth narrowing to „as the task of a wall asks” or keeping with the human's nod.

**M-4. The order between „nie znasz jeszcze celu” and „wygaszone na tej mapie” in the pick is the executor's and no test holds it** (within the task, slice 7, `7f110de1`). `src/browser/view/program-editor.ts:734-738` puts the reason of no target before the map's reason; D-289 lists both and gives no order between them, and row 11 of *Settlements to record* orders only the three reasons of D-310. The executor named it (its choice 1). Reachable only for „Wyczuj” or „Zapal — patyk” on Martwa strefa with no known target. A test case or a word in D-289 at the return step would close it.

**M-5. The last line of `outsideReason` is unreachable today and untested** (within the task, slice 6, `72b00af4`). `src/browser/sim/understanding.ts:352-353`: after the undiscovered, the branch and the suppression checks, the fallback `jeszcze nieodkryte: …` is reached only by a rule outside the repertoire for no listed cause, which one archetype that teaches every action cannot give. StrykerJS shows it: the mutant `if (true)` at 352:7 survives and 353:10 has no coverage. The executor named it as a guess („should be unreachable”). Code with no user; structure, Minor.

**M-6. `src/browser/view/program-editor.ts` stands at about 787 of the 800 lines of code D-425 allows a file** (within the task, slice 7). Below the threshold (the size rule passes on the head), so Minor by WAY-363; the next change of the rule panel will have to move a part out first.

**M-7. Two notions of a suppressed action** (within the task, slices 6 and 9). `suppressedActionOn` (`src/browser/sim/understanding.ts:101-108`) judges by the verb (any pair of a suppressed skill naming the verb), the load's `suppressedPair` (`src/browser/sim/saved-game.ts:435-445`) by the pair with every grower suppressed. They agree on today's data, where no verb is grown by a spell tree and another tree; the reasons of the rule state and the pick take `suppressedActionOn` only after the repertoire has closed the action, so no open verb is greyed. A later verb grown by two trees, one of them suppressed, would read differently in the two places.

## The orchestrator's answer on I-1

Take the finding's first way: the smallest passing cut the slice measured (cooldown 29 at chance 0.03; streak 196), with Pustkowie's card sentences following the streak and the measurements run again.

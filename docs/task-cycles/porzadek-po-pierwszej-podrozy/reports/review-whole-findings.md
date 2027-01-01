# Findings of the review of the whole change: 1 blocking, 3 Minor within the task

## Important

### 1. An entry on the list of the journeys is not enough for what the journeys alone teach (blocking, in scope; slice 2, 55faecc80)

- **Place:** `src/browser/sim/journey-opening.ts:11-19` (the comment "An entry added here is learned and announced as this one is", and the list), with `newUnderstanding` in `src/browser/sim/understanding.ts:97-113`, which does not read the list.
- **What is wrong:** To do 3 asks: „Dopisanie czynności albo warunku do listy wystarcza, żeby gracz je poznał i żeby gra ogłosiła odkrycie.” An action or a condition that no event of the data reveals counts as known from the start of a new game. So an entry that only the journeys teach is known before any journey, and the solving of „Las — głębiej” does not announce it.
  - An action needs a second entry, the mark `notRevealedYet` in `data/actions.ts`. The comment does not say so.
  - A condition has no such mark at all (`ConditionDef` in `data/conditions.ts`), so adding it correctly is not possible without changing another rule.
- **Why it matters:** things only the journeys teach are what the list is for; its one entry today, „Idź — obóz”, is one. The next task of the plan is to add more. The list works alone only for entries that another event reveals too, and the new tests use only those („Idź”, „Zdrowie”), so they pass without showing the gap.
- **Evidence:** `reports/review-whole-probe-lesson.mjs`, run on the built head. With one such action and one such condition added to the list, a new game holds `[always, probeCondition]` and `[explore, probeAction]`, and the solving announces only `walkToCamp`.
- **Grade:** this is finding 2 of the slice review, which graded it Minor. I grade it as a missed requirement. No player is affected today, and `tests/sim/data.test.mjs` would stop such a condition; but that test stopping the addition also shows that the entry is not enough.
- **Possible fix:** let `newUnderstanding` leave out what `JOURNEY_LESSONS` names. The mark of „Idź — obóz” may then go. Add a test with a condition and an action that no event reveals. `journey-opening.ts` imports only `data/lands.ts` in running code, so I expect no import circle; `tests/sim/import-cycles.test.mjs` would tell.

## Minor

### 2. D-310 still says that no test checks the new reason

- **Place:** `foundations/decisions.md`, D-310, *Verification* ("or which of „nie ma go w odkrytym świecie” and „nie znasz jeszcze celu” a journey gives ...", with its pair of examples), and `tests/view/journey-picks.test.mjs`, the test "in a journey a cell with no resource to take on a revealed tile says whether the player knows one".
- **What is wrong:** the merged test does check it: four actions, „Tu leży”, both reasons, and „Zapas” unchanged. It carries no line `decision: D-310 "..."`. The two were written on parallel branches.
- **Fix:** add the line to the test, and take the unchecked part and its pair out of *Verification*. Both reports already leave this to the return step. Source: none of the slices alone; it comes from the merge of slice 3 and the foundation entries.

### 3. The comment above the list does not say what the data row needs

- **Place:** `src/browser/sim/journey-opening.ts:11-14`.
- **What is wrong:** as finding 1. It is listed apart only for the case that finding 1 is answered by a mark in the data and not by reading the list; then the comment has to name that mark. A fix that reads the list makes the comment true and closes this one. Slice 2.

### 4. A comment line is left unwrapped

- **Place:** `tests/view/journey-scene.test.mjs:2`.
- **What is wrong:** the changed line runs to about 115 characters while its neighbours are wrapped near 100. It is the same kind of remark that To do 7 cleans up elsewhere. Slice 1.


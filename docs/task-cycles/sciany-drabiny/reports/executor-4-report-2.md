# Report 2 — executor of Slice 4, places outside my *Change* (task cycle `sciany-drabiny`)

**Status:** done

The six *Verification* texts now say which parts of „Wyrzuć” a test holds and which none holds. Two pairs of examples are reworded for the untested parts (quoted below).

## Commit

- `69be2447edae5e8107ae8f2495f92b4999908a98` docs: the verifications of D-121, D-380, D-363, D-290, D-474 and D-455 (branch `task/sciany-drabiny`, on top of `aabafbe0`). Nothing pushed; worktree clean.

| File | + | - |
|---|---|---|
| `foundations/decisions.md` (changed outside my *Change*, as sent back) | 20 | 16 |
| `tests/sim/drop.test.mjs` (changed outside my *Change* and beyond the handoff: two comment lines) | 2 | 0 |

The lines in `drop.test.mjs` are `decision: D-455 "„Wyrzuć — {rzecz}” (D-484), which takes a piece from the backpack too, takes none from the gear."` at the two tests of the gear. The clause `tests:` of D-455 now names them, and the decisions' template asks for the line beside a test that holds a sentence; no test carried it for this sentence. No assertion changed.

## What each text says now

No binding sentence, no other field and no other entry changed.

| Entry | Held by tests (added to `tests:`) | Still named as untested, with its pair |
|---|---|---|
| D-121 | „Wyrzuć” in the data with the event of a full backpack; brought in the minute of a gathering that fills the backpack, not by one that leaves a place free, nothing again once known | „Wyrzuć” where the loot of a beaten attack fills the backpack or a character enters a map with it full (pair reworded); the hide carrier and the other parts as before |
| D-380 | „Wyrzuć — Tłuk” with the club in the main hand and none in the backpack reads „brakuje 1 × tłuk”, a later rule picked | nothing of „Wyrzuć”; its two examples removed. „Obchód” and „Zapal — ognisko” as before |
| D-363 | in the simulation, the price of one piece of the target, none with no target | „Wyrzuć” in the rule panel and in the row of a rule; its examples of the panel kept |
| D-290 | „Wyrzuć” in Zbieranie after „Obchód” in the data | its place in the rule panel; pair kept |
| D-474 | „Wyrzuć — tłuk” takes the piece that came first, whatever its numbers | between pieces of unequal wear (complies reworded, violates kept) |
| D-455 | „Wyrzuć — tłuk” takes the backpack's club and leaves the hand's, and is refused where the hand alone holds one | a thing in a pocket (pair kept); the name of the item of „Plecy” as before |

### Reworded pairs, word for word (entries to mark `the cycle's`)

D-121:
- complies: „a wolf's loot that takes the last free place of the backpack bringing „Wyrzuć” in the game minute the turns resolve” (in place of „a character's backpack first holding as many pieces as its height in a game minute bringing „Wyrzuć” in that minute”, which a test now holds)
- violates: „„Wyrzuć” brought by a full backpack only where a gathering filled it” (in place of „„Wyrzuć” in the Understanding of a new game, or brought by a gathering that leaves room in the backpack”, which tests now hold)

D-474:
- complies: „„Wyrzuć — Tłuk” with two clubs in the backpack throwing away the one that came first, though the other is more worn” (in place of „…throwing away the one that came first, whatever its numbers”)
- violates, unchanged: „„Wyrzuć — Tłuk” throwing away the more worn club though the other came first”

In one sentence each, in English and in the task's language, for the two entries whose pairs are new:
- D-121: a full backpack brings „Wyrzuć” whatever filled it. / Pełny plecak przynosi „Wyrzuć” bez względu na to, co go zapełniło.
- D-474: „Wyrzuć” takes the piece that came first, also when another is more worn. / „Wyrzuć” bierze sztukę, która przyszła pierwsza, także gdy inna jest bardziej zużyta.

The other four entries change their *Verification* only to follow the tests.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (before and after the commit) | 1 | 18 errors, as before this commit: the quotations left to other slices and the listed line of `trip-transfer`; no line names one of the six decisions |
| `npm test -- tests/sim/drop.test.mjs` | 0 | 8/8 |
| `npx prettier --check tests/sim/drop.test.mjs` | 0 | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

One earlier call of the foundation check never ran: its log was redirected into my working directory before I had made it again. The runs above are the ones after.

Not run: `npm test` with no file, and no run of every test file, as the handoff gives; CI.

## Own-work check

- **Requirement most likely unmet:** that each text says truly what holds, neither claiming a part no test holds nor naming as untested a part a test holds.
- **Check:** a copy of the built simulation broken one way at a time, running the test file a text rests on; for a part called untested, `drop`, `discovery` and `data`, the files of `tests/sim/` that drive „Wyrzuć” by name (`node --test` on each copied file).
- **What it showed** (script run once, exit 0):

| Break | Result |
|---|---|
| the last piece goes instead of the first (D-474, held) | `drop` 1 of 8 fails |
| the most worn piece goes, the first where wear is equal (D-474, untested) | all pass |
| a drop empties the main hand (D-455, held) | `drop` 1 of 8 fails |
| the main hand counts toward the thing (D-380, D-455, held) | `drop` 1 of 8 fails |
| the drop has no price (D-363, held) | `drop` 1 of 8 fails |
| a backpack with one place free counts as full (D-121, held) | `discovery` 1 of 56 fails |
| only a finished gathering reads the full backpack (D-121, untested) | all pass |

- Not broken on purpose: the order in the data (D-290), which `data.test.mjs` writes out as a list, and the pocket (D-455), where no test of the drop puts a thing in a pocket. The rule panel's parts are untested: the editor's two test files that list the pick still expect it without „Wyrzuć” and fail.
- The product behaves as the reworded D-121 pair says for loot and for a send: the probe of report 1, `reports/executor-4-probe-discovery.mjs`.

## Other places that state what changed

Searched `foundations/decisions.md` for „Wyrzuć” beside „no test holds” and „which no”, and `tests/` for „Wyrzuć” and `drop`.

- Changed: the six entries above, and the two comment lines in `tests/sim/drop.test.mjs`.
- Only named: D-318, whose *Verification* says no test holds the mage's place for „Wyrzuć” — still true; D-484, whose *Verification* reads „an agent compares a change with the decision” though tests of `drop.test.mjs`, `discovery.test.mjs` and `data.test.mjs` carry its lines (not among the six, so left); `tests/sim/drop.test.mjs`, the comment above the test of the piece that came first, which says it catches a drop of „the more worn one”, while both its clubs have no wear, as the break above shows (left; a case with a worn second club would hold D-474's last part).
- `USES_BACKPACK` of the scene is Slice 25's, untouched.

## Unread material

- The handoff: read whole. The six entries: read whole before the change.
- `elements/decisions/skill/SKILL.md`, `read.md`, `template.md` and `elements/common/way_of_working.md`: read whole. `elements/common/rules.md` and the template's examples, which step 1 of the way of working names: not read; I changed *Verification* texts alone.

## Searches not found or unclear

- The decisions' skill asks for an index of the selection and a search of the whole foundation before an entry is written; for a change of six *Verification* texts the orchestrator named, I did neither beyond the search above.

## Working copies

- `.runs/executor-4/`, made again for this task (logs, the commit message, the script of the breaks `mutate.mjs` with its copy of `dist/` and `tests/sim/` under `mut/`): removed; nothing remains.

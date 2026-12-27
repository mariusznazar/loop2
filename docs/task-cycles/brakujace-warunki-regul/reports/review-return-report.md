PASS 97645e4979c19ef3f67f126031c668fc560ee869

Range reviewed: `8ba5ba8..97645e49` (return step). Blocking findings: 0. Minor: 4. Out of scope: 0.

## Critical

None.

## Important

None.

## Minor

M1. **`foundations/decisions.md` — old `tests:` descriptions left in entries whose tests the change altered (the author's concern 2).**
The author's reading, "mostly renames, no touch", does not hold for all of them. By `.the-way/elements/decisions/template.md`, "Verification", an entry is touched when "what the test checks" changes. The clearest case is D-118: `tests/sim/data.test.mjs`, the test "every action and condition stands in exactly one row, „Zdrowie” in two, …", which quotes D-118, now expects two revealing rows for `healthBelow` where it expected one. Also D-122 and D-516 (their tests assert other shown text) and D-482 (`saved-game.test.mjs`, a new precondition on second directions).
The author's list is also not complete: a comparison of the test blocks finds changed tests quoting D-124, D-282, D-292, D-293, D-295, D-486, D-530, D-57, D-771, D-90 and D-196 as well. The comparison gives candidates only, since it counts a block whose sole change is a name or another `decision:` line.
Grade: I read the descriptions of the entries on the author's list and of the eleven named here, and of D-316, and found none that the change made untrue; the entries' content agrees with the code. So it is a departure from the form of the template (WAY-364), Minor. D-140 and D-316 were edited by the change only in *Rationale* and *Rejected*, which is no touch.
Evidence: `reports/review-return-touch.py`, run from the worktree's root with `python -B`.
Way out: remove the description at least from D-118, after comparing it with its tests; or leave all and say so to the human.

M2. **`foundations/decisions.md` D-128, *Verification* — calls unchecked what the code does not do (the author's concern 1).**
The entry says "One thing may be revealed by more than one such event" and names "a thing other than a condition revealed by more than one event" as unchecked. In play that is not merely unchecked: `src/browser/sim/understanding.ts:732` (`revealing`) takes one event for items, actions, creatures, archetypes and trees, and `ActionDef.revealedBy` (`data/actions.ts:103`), the items', the skills' and the archetypes' are a single `Revelation`.
Minor, because the sentence says "may", no data need it, the task asks for it only at „Zdrowie”, and a list given to another entry is refused by the typecheck, so nothing goes wrong silently. Leaving the binding sentence is right: it is accepted row 6. I agree with the author not to widen the code.

M3. **`foundations/decisions.md` D-548 — the new sentence does not say how a crafting among several events is read.**
"One of them that is such an event is enough" is true of an entry entering. In the other direction, `src/browser/sim/completed-understanding.ts:54` (`provenCrafted`) takes a held action as proof of a crafting only where that crafting is its only event. The entry says without that limit that "an action held that the data reveal by that crafting proves that the player crafted the item". No action has two events today and the type allows none, so no reader is misled about today's game.

M4. **`foundations/decisions.md` D-547, *Verification* — the unchecked part is narrower than what I could find held.**
It names only "no revival". The sentence "the program can be sent, put into a loop, copied and edited as any other" is quoted at one test (`tests/sim/gone-part-check.test.mjs:254`), which edits a program and sends it. I found no test that puts a program with a gone element into a loop or copies it with `copyProgram`. The range does not alter that sentence and the removed description never claimed it, so the rule on altered parts (WAY-419) is not met. Adding "or the putting of such a program into a loop and its copying" would make the field exact.

## What holds

- D-547, new paragraph: agrees with `conditionWords` in `carried-programs.ts`; held by literal names in both directions, for number, gear and campfire conditions, at the test that quotes it. Its removed `tests:` parts have their tests: passing over, the group's condition, the trip position, the edit check, the load outside a program, the pick of a gone action.
- D-548, new sentence: agrees with `entering` (`some`); the test gives both orders of the events and a case with no proof, so reading only the first event, or asking for all, would fail it.
- The two added quotations of `97645e49` stand at tests that check them: D-376 (both directions around the number) and D-958 („Zapas” at the first exploration; its half on the ore is held in `extraction-discovery.test.mjs`).
- No assertion changed in the range; no invariant test changed; no reserved choice, no new trust boundary, no screenshot committed.
- Walk: the range alters entries and comments in tests alone, so none is due.

## Declined to judge

- none

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 errors, 0 warnings.
- `python ../../heavy/heavy.py -- npm test -- tests/sim/<file>.test.mjs`, one at a time, exit 0 each: `carried-programs` (23 pass), `completed-understanding` (22), `condition-directions` (16), `discovery` (75), `extraction-discovery`.
- A first run with five files in one command ended with exit 2: `npm test` takes one file. It checked nothing and was repeated as above.
- `.the-way` stands on the pinned commit `bc3ad67e`.
- Not run: the full gate (CI, by the handoff); mutations of the code for the two new sentences (judged by reading the tests).

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Decision or invariant", "Changing a decision", "Verification": to judge concern 2 and the edited fields.
- D-121 in part, and the *Verification* of the entries of concern 2 and of twelve more: to see whether a description became untrue.
- `understanding.ts`, `completed-understanding.ts`, `revealing-events.ts`, `carried-programs.ts`, `data/conditions.ts`: the code the entries describe.
- `git diff a4ce2d94..97645e49` of some tests: whether what they check changed.
- `review-whole-report.md` and `review-fix-whole-report.md`, by a search for "Verification" and the entry numbers: whether concern 2 had been judged before (it had not).

## Working copies

`.runs/review-return/` in the worktree: helper scripts and a test log, no worktree or clone. Removed; `review-return-touch.py` and `review-return-ver.py` (prints the *Verification* of entries) are kept beside this report.

## Unread material

- `plan.md`: only lines found by a search. `guidelines/testing.md`: read, save the rows in the middle of the table of access under "Trust boundaries" and the end from the recipe "browser test" on; the range changes comment lines of tests alone.
- The dispatch names no foundation entries by number. D-547, D-548, D-376, D-958 and the changed parts of D-128 were read whole save the end of D-128.

## Searches not found or unclear

- A test that puts a program with a gone element into a loop or copies it: not found (M4).

PASS 73dd123c6fdff0d9c1798327ddfcc71555280a64

# Review of the return step — `zasady-z-kafelka`

Range `74547aedb..73dd123c6`: one commit, `foundations/decisions.md` 3/2, *Verification* of D-58 and D-120. `git rev-parse HEAD` is the head given.

## Findings

### Critical

none

### Important

none

### Minor

1. **The unchecked part of D-120 names a moment that its binding sentences do not state.** Within the task.
   - Place: `foundations/decisions.md:9422-9423`, "changes with the step into another land, before the next program pick".
   - What is wrong: *Verification* names a part of the binding sentences (`.the-way/elements/decisions/template.md:317`). The sentence of D-120 says that the skills of the land in which the character stands are suppressed; it does not name the program pick. The moment comes from the task, *To do* point 3.
   - Why it matters: little. The moment follows from "in which the character stands", so the text agrees with the entry and the code, and nobody is led to a wrong check. A reader may only look for that moment in the binding sentences and not find it. Ending the sentence at "another land" would remove it.
   - Evidence: the entry read whole; `passMinutes` in `src/browser/sim/game.ts` recomputes the program list from `suppressedHere(stepped.run)` before the pick, so the code does what the words say.

## What was verified

- **The two new statements are true.** The only tests that hand a tile of a journey to the common point are in `tests/sim/surroundings.test.mjs`, one tile at a time, with no step between tiles. The other tests that name `journeyTile` ask about the world itself. No run in the code stands on a tile of a journey yet.
- **The rest of each new journey sentence is held.** D-58: "a tile of a journey gives its own temperature, and the body cools by it". D-120: "a tile of Martwa strefa on a journey suppresses every skill its land does, and silences the power in things", with exactly the skills of the land and the power of a „szron” club. Each has its line `decision:` quoting the sentence, and both were opened.
- **The statement on the furnace in D-58 stays true.** The one case of a furnace in a minute of a fight (`tests/sim/furnace.test.mjs`) asserts its minutes and embers, not the warmth. "with the part of the furnace" correctly narrows the pair of examples to the furnace, now that two parts are named.
- **The part taken out of D-120 earlier, „żar” and „szron” on a map that suppresses enchanting, is held** by the new test in `tests/sim/suppression-effects.test.mjs`, which was opened and run.
- **No part lost a check.** The range changes no binding sentence, invariant or test. Neither step over a border had a test or a pair in the base, so naming it unchecked is enough (WAY-419). A pair is optional, as the boundary is clear.
- **Against the task:** question 3 leaves the test of the crossing to plan task 2, and both entries now say so in effect. Rows 1 and 2 of *Settlements to record* stand in D-58 and D-120 with the same meaning, the condition on „Zaklinanie przedmiotów” included. The author's translations of both rows agree with the entries.
- **Form:** the statements follow the template: no test described, no path, no count.
- No reserved choice, trust boundary, irreversible operation, user interface or screenshot is in the range. The judgment that no walk is due, since no code changed, agrees with the diff.

## Declined to judge

- *Rejected* of D-58 and D-120, "what was weighed is unknown" for the journey: written in the foundation step, outside this range. The one way the task keeps, not to record now, is a way of the process.
- The words "this map" in D-71, D-289, D-305, D-308, D-310, D-337, D-450 and D-509 for a journey: plan tasks 2 and 4, and the task leaves D-71 unchanged.

## Checks

- `git diff` and `git log` of the range: one file, as reported; the worktree is clean before and after.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors in its output.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings in its output.
- `npm test -- tests/sim/surroundings.test.mjs`: exit 0.
- `npm test -- tests/sim/suppression-effects.test.mjs`: exit 0.
- An earlier call with both files at once ended with exit 2, because the command takes one file; it ran no test.
- `.the-way` stands on the pinned commit `05c7b2724`.
- Not run: the full `npm test` (CI does). No command ran longer than 15 minutes.

**Reaches beyond the dispatch:**

- `.the-way/elements/decisions/template.md`, the section "Verification", the form of the field and the paragraph on *Rejected*: the rules the two fields follow.
- `src/browser/sim/surroundings.ts` whole and `passMinutes` in `src/browser/sim/game.ts`: to compare the statements with the code.
- `tests/sim/surroundings.test.mjs` whole, the new case of `tests/sim/suppression-effects.test.mjs`, cases of `tests/sim/furnace.test.mjs`, and the lines `decision:` of D-58 and D-120 across `tests/`: to see what is held.
- The diff of `foundations/` from the base of the branch, `152fb7732`: to see which parts had a check or a pair before.
- `reports/review-whole-findings.md`: opened to see whether an earlier finding bore on these entries. The handoff does not name this file, so the reading went past its limit on the record directory; nothing in this report rests on it.

**Working copies:** none made; `.runs/review-return/` was not created.

**Unread material:** the end of D-120's *Rejected* was read in the diff, not in the file; otherwise `none`.

**Searches not found or unclear:** none

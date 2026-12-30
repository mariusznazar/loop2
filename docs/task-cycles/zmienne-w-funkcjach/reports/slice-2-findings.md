# Findings of the review of slice 2 (range 55ea53f7b..80a9341aa), blocking


**1. A value the map lacks is taken in a use that did not hold it, when another use of the function holds it.**

- Place: `src/browser/sim/variable-check.ts`, `refuseAddedValues`: `heldAs` is keyed by function, variable and value, with no rule, and `!held.has(heldAs(each))` answers for every place.
- What is wrong: two rules use one function, the use of rule 1 holds `herb` (not on the forest), the use of rule 2 holds `moss`. An edit in a forest map run that changes rule 2 to `herb` is accepted. The same edit is refused where no other use holds `herb`.
- Why it matters: D-990, written by this task, says "A value of a use (D-1200) that names a resource the map lacks is taken where that use already holds it or where a new use or a new variable begins with it (D-1201, D-1204), and refused where the edit puts it in anew." Here the edit puts it in anew into a use that did not hold it. The slice's Goal says the same ("taken where the use already has it"), and D-990's rationale says the check still guards what the pick does not let through. The map lets the player keep such a value, not spread it into other rules.
- Evidence: `reports/reviewer-2-probe.mjs`, first two lines of its output: `another use holds herb -> ACCEPTED`; control `-> ProgramCheckError program: herb does not lie on the map of the map run`. The test "in a map run a value the map lacks is taken where the use has it or begins with it" has no case with a second use that holds the value.
- Direction of a fix: for a rule number that `previous` has with a use of the same function, take the lacking value only where that place held it. Let another use's value count only for a new rule number, which keeps the copied rule of D-987 (the existing `copied` assertion). Add the two-use case to the test.


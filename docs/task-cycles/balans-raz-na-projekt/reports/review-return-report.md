PASS 580e5e33bdb6178f548964f3910c6bcd6d304662

Return step, range `e18f5e01..580e5e33`: one commit, one line, the lead-in of *Verification* in D-449.

## Critical

none

## Important

none

## Minor

none

## Out of scope

none

## Declined to judge

none

## What was verified

- **The new sentence is true.** No line `decision: D-449` stands anywhere in the repository, and `foundations/invariants.md` does not name D-449. Three comments in tests mention it (`tests/sim/catalog-maps.test.mjs:1` and `:7`, `tests/view/map-lines.test.mjs:41`); none is a line `decision:`, and the first file says it expects no number of a map, so none holds a part of the decision.
- **Parts of the binding sentences the task's change writes or alters (WAY-419).** All of the second paragraph: the bound of the corrections with D-438, D-448 and D-488; maps that count as new and other maps that keep their numbers; the human deciding where that does not suffice and on removing a map. No invariant and no test holds any of them, and *Verification* now says so for the whole decision. The base held no test for the old sentence either, so no part lost one.
- **Form.** The words are those `.the-way/elements/decisions/template.md` gives for a decision nothing checks, with the pair of examples kept. The pair agrees with the binding sentences.
- **Nothing else changed.** The binding sentences, *Rationale* and *Rejected* of D-449 are untouched by the range.
- **Completeness of the step.** *Rationale* of D-980 and *Verification* of D-438 and D-448 match the task's *Decisions in play*. A repeated search for the old rule (measuring before the merge, the nightly measurement, two full measurements) in `AGENTS.md`, the guidelines, the foundation, the balance skill, the sources and the tests found no place that still states it. The rows 4, 6 and 7 of *Settlements to record* stand in D-449.

## Checks

- `git rev-parse HEAD` — 580e5e33, the head given; `git status --short` — clean.
- `git diff --check e18f5e01..580e5e33` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors, exit 0.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn.
- `cmp` of the two copies of the skill `loop2-balance` — identical.
- `.the-way` stands on the pinned commit bc3ad67e.
- Not run: the full gate and any measurement, as the handoff says. No focused test applies: the range changes one sentence of a decision.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-488 and D-980, and the *Verification* lines of D-438 and D-448 — to compare them with D-449 and the task.
- `.the-way/elements/decisions/template.md`, the part on *Verification* — for the form of the sentence.
- `.the-way/task-cycle/skill/return_step.md` — for what the step has to do.
- `tests/sim/catalog-maps.test.mjs` (its opening) and the lines of the tests that name D-449 — to see whether they hold a part of it.
- `review-whole-report.md` and `author-fix-report.md`, in part — for the state before the step.

## Working copies

none

## Unread material

none

## Searches not found or unclear

none

PASS 2ce4316c648ee13a769e651fc0e9d6f03bd7b5c8

Review of the fix, range 306f1e11..2ce4316c: one commit, one sentence of `foundations/invariants.md`. No finding remains and the fix breaks nothing.

## The findings of the findings file

**I1 — fixed.** `foundations/invariants.md:1180` now ends "…over the same game minutes with no manual map run going on". That is the condition the finding asked for.

- The case of probe 2 (`review-probe.txt`), one character in a loop and another in a manual map run, no longer falls under the sentence. No code changed, so the probe's result stands and no longer contradicts the entry.
- Characters that meet in earning loops stay inside the sentence, which is the point of the task. Going back to the former qualification would have left them out.
- The sentence is true also where a manual map run has ended or none exists: neither the open game nor the catch-up moves it then. For a paused one it claims less than the code gives, which is no error.
- The tests that cite the invariant start earning loops alone, so they hold the new sentence.
- The sentence differs from the one the task quotes from the definition. The fix report gives both wordings and new meanings in English and Polish, and says the request names the change for the human. The new meanings agree with the sentence.

**M1 — fixed, by the text for the request.** The fix report names the starting state of the table "An ordinary reading of the open game": uses of the resurrection that never run out. This agrees with `measure.mjs`, whose mode `reading` calls `start(n, true)`. It also rightly keeps "all 3 uses left" for the catch-up table and the browser table. `author-report.md` still holds the old description, so the request must take the paragraph, and the two meanings of `catch-up-state`, from `fix-report.md`.

## New findings in the fix

- Critical: none
- Important: none
- Minor: none

I repeated the search for places that state what the fix altered ("catch-up-state", "without a break", "every character, the chest"). The decisions that name the invariant (D-190, D-212, D-240, D-249) agree with the new sentence. No place was left stating the old one.

## Declined to judge

- D-54 and D-56, whose *Rationale* speaks of the characters one by one: outside the task, M2 of the first review, not in the findings file.

## Checks

| Command or method | Result |
|---|---|
| `git diff 306f1e11..2ce4316c` | one line of `foundations/invariants.md`; `src/` and `tests/` the same |
| `node --test --test-concurrency=2 tests/sim/catch-up.test.mjs tests/sim/gear-transfer.test.mjs tests/sim/weapon-wear-runs.test.mjs`, the files that cite the invariant, on the build in the worktree | exit 0, 65 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| The new sentence against the rules for a sentence in `.the-way/elements/invariants/template.md`, read by a search for them | one sentence, its condition inside it |

Not run: the full `npm test` (CI's, as the handoff says); mutation testing and the size test again, since no code or test changed. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/invariants/template.md`, its rules for the sentence: to judge the form of the new wording.
- The citing tests in `tests/sim/gear-transfer.test.mjs` and `tests/sim/weapon-wear-runs.test.mjs`, at their citations: to see that their states hold no manual map run.

## Working copies

none. One test log, `.runs/fixtest.log` in the worktree, removed.

## Unread material

none

## Searches not found or unclear

none

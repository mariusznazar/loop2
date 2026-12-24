# Handoff — the fix of the review's findings

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "the fix of a review's findings". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Findings file: `reports/review-whole-findings.md` of the record (`.runs/task-cycles/krotszy-pomiar-map/reports/review-whole-findings.md`). The reviewed head, from which your range runs: f5e85ffbaef280bdf76b182649041437f11c518e.
Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/fix-report.md`. Working copies directory: `.runs/fix/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you.

## Read

- `foundations/decisions.md`: D-980 and D-981 whole; `.the-way/elements/decisions/template.md`, section "Verification"; write a change of an entry by `.the-way/elements/decisions/skill/SKILL.md`.
- `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.

## Notes on two findings

- Finding 4: a few retries of the rename are enough; a write that still fails ends the command with its error, as the spec gives.
- Finding 5: nothing is to be measured again. The fix is in words: where the skill `loop2-balance` (both copies, byte for byte alike) gives the times, it says that they come from one run of each, on a shared computer whose load was not measured, and that two runs of the same work have differed by about a third, so the ratio is uncertain by that much. The other measured pairs, for your wording: after a later change that was then taken back, quick without records 7793 s of processor time and full 10695 s; the old instrument 15287 s on 8 threads at another commit the same day.

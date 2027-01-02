PASS 170721434db747aa2d2f79814e28d3e9d09edc9c

Reviewed: the merge of `5ec0d48c2` into `c3a1bb594`; merge base `a42951e35`.

## Findings

Critical: none. Important: none. Minor: none.

## Do the two sides hold together

- The conflict in `tests/sim/skills.test.mjs` is resolved rightly. Main's new test „a rank gives its
  bonus only under the branch's own skill…” is kept whole with its import of `skillBonus`, and the
  line above „every walking action with both ranks of Długi krok…” is the task's `decision: D-374`.
  Main's side of the conflict still carried `invariant: action-duration-minimum`, which the task
  withdrew; it did not come back. The id stands only in the table of withdrawn invariants.
- `foundations/decisions.md` merged with no conflict. Main changed D-239 and D-247 alone, the task 90
  other entries, and none was changed by both. Every entry at HEAD equals the side that changed it,
  and no entry was lost or added.
- In `src/browser/sim/` HEAD differs from main only in `data/hints.ts`, the sentence of the task's
  point 7. Main's faster code came in unaltered.

## Foundation entries the merge brought in

- D-247 and D-239 (*Rationale* only, the times of the faster catch-up). Both bear on the parts
  `simulation` and `browser-view`, which the task touches. The task puts both out of its scope.
- Of the task's changed entries only D-242 and D-386 name one of the two, and neither gives a time
  of the catch-up. The old times stand nowhere else in the tracked files.
- D-407 as the task writes it names the notice of a long catch-up (D-240); main did not change it.
- D-310, D-309 and D-439 as the task writes them stand with main's `judgeProgram`: `throughWinner`
  now leaves out the marks of D-300, and the order of the reasons and the judged state are untouched.
- Main changed no invariant, glossary entry, part-map entry, environment fact or guideline.

## Declined to judge

- Whether main's faster code gives the same game as before, and whether the times in D-247 are
  right: main's own change, outside the task.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings.
- `node --test`, one file at a time, each with 0 failures: `tests/sim/skills.test.mjs` 29 passed,
  `judging` 22, `hints` 23, `catch-up` 38, `rule-signs` 66. They ran on the existing `dist/`, not
  rebuilt by me; its `sim/skills.js` holds main's new code.
- A comparison of each decision at the merge base, both parents and HEAD, by an inline script.
- `.the-way` stands on the pinned commit. The worktree is clean.

Not run: the full suite, which GitHub runs on the request.

Checks longer than 15 minutes: none.

## Reaches beyond the dispatch

D-239, D-240, D-247, D-300, D-309, D-310, D-374 and D-439 in `foundations/decisions.md`, to compare
main's change with the task's; the callers of `skillBonus` and `throughWinner` in `src/` and `tests/`.

Working copies made: none.

## Unread material

The task's own diff (`git diff 5ec0d48c2...HEAD`, 97 files) was not read whole: its file list, its
changes in `src/browser/sim`, `tests/sim/skills.test.mjs`, `foundations/invariants.md` and
`foundations/part_map.md` were read, and `foundations/decisions.md` was searched for what main's
change touches. Earlier reviews of the cycle cover the rest. D-300, D-310 and D-439 were read in part.
No guideline file was read: the handoff names none, and the merge itself writes no new text.

## Searches not found or unclear

none

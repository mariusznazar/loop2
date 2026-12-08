PASS 9a844927324285898abd38cadea5fd686895618e

# Review of fix 2 — potem-po-czynnosci

Range of the fix `8880a4bfb51732df06c2cc0a67d968c5476ca64d..9a844927324285898abd38cadea5fd686895618e`,
one commit, `9a844927`. `git rev-parse HEAD` in the reviewed worktree is the head given;
`.the-way` at the pinned `06d828db98251f6433149fa2faf33df354b0a15a`. Bounded by
`reports/correction-1-findings.md` (1 blocking finding) and the fix report `reports/fix-2-report.md`.
The diff changes one line of `foundations/decisions.md`, in the *Rationale* of D-309; no code and no
test.

Result: finding 1 fixed; nothing new in the fix diff. Counts: blocking 0, Minor 0, out of scope 0.

## Findings of the findings file

**1. (Important) D-309's *Rationale* restated D-335 without its qualifications — fixed.**
`foundations/decisions.md:10934-10936` now reads: „Fixing it once keeps every sign that names the
rule that wins now, and „Potem” in the minutes of an attack, from counting those minutes in its own
way; outside them „Potem” follows D-335.” The clause after the semicolon states no rule of its own
any more; it points to D-335, so the four cases the finding named (the fallback up to the end
minute, the minute an attack resolves, the screen after the end of a map run, no action under way)
are left to D-335, which states them. The clause before the semicolon agrees with D-335's sentence
„In the minutes of an attack the row names the combat rule the turn would choose, as D-309 gives.”
D-309's binding sentences, *Verification*, *Relations* and *Rejected* are unchanged.

## New in the fix diff

Nothing. The edited line is shorter than its neighbours in the wrapped paragraph; Markdown joins
the lines, so a reader sees no difference, and I do not count it.

## Declined to judge

- none

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree): exit 0, „0 errors”.
- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree): exit 0,
  „0 error, 0 warn, 112 info”.
- Manual: the edited paragraph read in place (`foundations/decisions.md:10932-10940`) against D-335
  (`foundations/decisions.md:11789-11808`): the sentence now states nothing D-335 qualifies.
- Not run: `npm test` and the focused tests — the fix changes no code and no test, and the handoff
  forbids the full run.

## Reaches beyond the dispatch

- none

## Working copies

- None made. The directory `.runs/review-correction-1`
  of the previous review stays absent. The reviewed worktree, its index and branch were not changed.

## Unread material

- none: the findings file, the fix report and the diff read whole; D-309 and D-335 read whole in
  the review of correction 1 and read again at the changed passage.

## Searches not found or unclear

- none

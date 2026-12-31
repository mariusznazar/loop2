FAIL b417cdf2810a62b245f4a8afcb3f00f57104f35c

# Review of the return step: eff25be47..b417cdf28

One blocking finding, two Minor, none out of scope. The game code is right at every place named below: the fault is that the entries now say a test holds parts that no test holds.

## Critical

None.

## Important (blocking)

### 1. D-1191, D-1190 and D-1192 leave parts of their binding sentences with no test and no mention that they are unchecked

**Place:** `foundations/decisions.md`, *Verification* of D-1190, D-1191 and D-1192.

Before this commit each of the three said that no test checks any part. The commit replaced that with a list of what stays unchecked (`none` for D-1192). The list is incomplete. For each part below I broke the built code in a copy and ran the six test files that touch these hints; all 67 tests stayed green.

| Part of the binding sentence | The break that no test sees |
|---|---|
| a. D-1191, "with the same conditions **and actions**" | `sameRule` compares the conditions alone, so three rules „Zawsze” with quite other actions count as the same rules |
| b. D-1191, "the first program of the list that fits, and **only where none fits** the first group of the same program" | a fitting group of the same program is named although a program fits too |
| c. D-1191, "**the first group** of the same program that does" | the last fitting group is named; every test has only one fitting other group |
| d. D-1190, D-1191 and D-1192, "an editing of a program rule **or of a rule group** closes" | the closing of a group's editing is not reported at all; every test closes the editing of a rule |

**Why the tests with lines do not hold them.**
- a: the test „another order of the same rules, or one rule with another condition…” (`tests/sim/program-advice.test.mjs:142`) reverses a list whose conditions change with the order too, so it passes on the conditions alone.
- b, c: the test at line 117 of the same file gives no saved program and one other group.
- d: `reopen` in `tests/view/tutorial-program-advice.test.mjs` opens `[data-rule]` only, and so does `tests/view/program-panel-advice.test.mjs`.

**Why it matters.** WAY-419 asks for an invariant, a test or a mention for each part of a sentence the change writes; a part with none is Important. A reader of *Verification* would take these parts as held, and a later change could break them unseen. The author's report lists the closing, "the same rules" and "the second place and its order" as held, which the probe contradicts.

**Way out.** Best a test for each: (a) three rules with equal conditions and one other action; (b) a program and a group that both fit; (c) two other groups that fit; (d) one closing of a group's editing. Each is a few lines beside an existing case. Naming the parts in *Verification*, with a pair where the boundary is unclear, also meets the rule, but leaves a To do requirement (points 3 and 4) unprotected.

**Evidence:** `reports/review-return-probe-1.mjs` and `reports/review-return-probe-2.mjs`; results under Checks.

## Minor

### 2. The test that holds "the first such group from the top" of D-1190 has no line `decision:`

`tests/sim/program-advice.test.mjs`, „the long-group advice names the first long group from the top”. The only line quoting that sentence stands at `tests/sim/hints.test.mjs:703`, a test of the words alone, which does not see which group is taken. The part is held (the probe turns two tests red), so only the line is missing. The template of decisions counts a test only by its line.

### 3. D-1192 does not say that a closing leaves a hint that already stands

The author raised it as the one concern. `nextLayoutAdvice` keeps a standing hint while it fits, so a closing at which „Wspólny warunek” fits as well brings nothing, while the sentence says a closing brings "the first that fits in this order". "At most one" and D-526 (one hint stands at a time) keep the sentence from being false, hence Minor. The task gives no words for it, so the orchestrator decides whether D-1192 takes a clause.

## What agrees

- D-482: the blank room, that it stays while the frame stands elsewhere, and that it goes with the hint are held by `tests/view/tutorial-step.test.mjs` and `tests/browser/tutorial-phone.test.mjs`. Removing that part and its pair is right; the older unchecked parts and their pair stay.
- D-536: the bottom place first, the one scroll, the place above a pinned zone and a sheet, and the waiting at a sheet are held by tests I opened. `Verification: none` is right for what this change wrote.
- D-1190 and D-1191: the parts they do name as unchecked are truly unchecked; for the differing conditions of two groups the probe confirms it.
- D-1192: the order, the wait for the next closing and the passing over of a shown hint are held; only part d is not.
- The two comments (`over-screen.tsx`, `tutorial-reach.ts`) say what the code does.
- No binding sentence, invariant test or test body was changed. The added lines `decision:` quote their sentences exactly (the foundation check passes).
- No behaviour a user sees changed, so no walk through the game was due for this commit. No screenshot is among the files.

## Declined to judge

None.

## Checks

- `git rev-parse HEAD`: the head given; tree clean before and after.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- Probe on a copy of the built game, `node --test --test-concurrency=2` on `tests/sim/program-advice`, `tests/sim/hints`, `tests/view/program-advice-words`, `tests/view/tutorial-program-advice`, `tests/view/program-panel-advice`, `tests/view/tutorial-shared-condition` (12.2 GB of memory free before it):
  - baseline: 67 of 67 pass, exit 0;
  - **not caught (67 of 67 pass):** actions ignored; a group before a program; the last fitting group; the closing of a group's editing not reported; the conditions of the two groups must agree (this one is named as unchecked, rightly);
  - also not caught: „Te same reguły” raised with no closing. Not a finding: the break is made for that hint alone, while the gate on a closing is one for all three hints and the test of the long group holds it;
  - caught: the last long group (2 red), the last group of the same rules (3), a use of a function not refused (1), a shown hint not passed over (1), the order changed (2), the closing of a rule's editing not reported (10).
- To rerun a probe: copy `dist`, `tests` and `package.json` into a directory `copy` under a directory of `.runs/`, put the probe beside `copy` and run it with `node` from there.
- Not run: the browser tests, `tests/quality` and the full run. CI on the request is the gate, and it has not run on this commit yet.
- No command ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-810 and D-1193, whole: the author's report names them as matching.
- `.the-way/elements/decisions/template.md`, "Verification": the form this commit had to follow.
- `guidelines/testing.md`, whole: the commit touches test files.
- `src/browser/sim/program-advice.ts`, `src/browser/view/program-advice-report.ts`, `tutorial-shared.ts`, part of `program-panel.tsx`, and the tests named above: to see whether the tests hold the parts.

D-810 also says "or of a rule group", with no test of it and no mention; that sentence is older than this change, so it is no finding here. The test for part d would cover the shared way.

## Working copies

`.runs/review-return/` (a copy of `dist`, `tests` and `package.json`, and the probes): removed. The two probes are kept beside this report.

## Unread material

none

## Searches not found or unclear

- The author's handoff, which the return report cites for the limit on P-7, is not among the files I was given, so I could not check that limit.

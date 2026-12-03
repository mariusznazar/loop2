# Report — the return step of correction 1, task mapy-maga

**Status:** done

Correction 1 (`3f71cb2e..bc40ed56`) makes no foundation entry false, and this step writes no entry. One
correction, in the skill of the balance instrument (both copies). The correction changed the count of
programs of the map check from 24 to 29, as remark *Outside the scope 3* asked, but left beside it the
time „about 55 seconds”. That time was measured when the list held fewer programs. I measured the map
check once at the head and wrote the time measured.

## Commits

- `dfb87246` on `task/mapy-maga`: `.claude/skills/loop2-balance/SKILL.md` +4 −3,
  `.agents/skills/loop2-balance/SKILL.md` +4 −3. The copies are identical.
  - Line 116 now reads „(29 programs, about 5 minutes for one map)”.
  - The section *Timing* reads: „`check-map` for an overlay of one map with the 29 reference programs
    took 284 seconds in one run on this computer, with other node processes running beside it”.
  - The measurement: `npm run --silent balance -- check-map --overlay balance/overlays/example.json --out .runs/return/check-map.md`.
    It ran from the root of the worktree at `bc40ed56`, timed with `date +%s` before and after: exit 0,
    284 s, one row for each of the 29 programs on „Mapa przykładowa”.
  - Seven node processes stood on the computer right after the run, and the processor's load was 23 %.
    The figure is one run under that load, as the sentence says.

## Return step

- Foundation compared with code:
  - **Remark 4, the frame of a chosen greyed pick cell** (`src/browser/styles.css`, the new rule
    `.button.pick-cell.greyed.selected`).
    - It now gives what D-289 says: „a rule holding a value outside what may be picked shows it in the
      panel as picked and greyed”.
    - It gives what D-40 says: „`selected` that this is the one chosen in its group”.
    - The new case of `tests/view/shared-controls.test.mjs` holds the D-289 sentence by its `decision:`
      line. D-289's *Verification* already names that part among its tests („a value the rule holds
      outside the pick shown chosen and greyed”), so it needs no new clause.
    - No decision gives the colour of the dashed frame of a greyed cell. I searched the log for
      „dashed”: its only hits, `foundations/decisions.md:5169-5170`, are about the tile „+ postać” of Siedziba. So no entry
      collides with the frame in `selected`.
    - The styleguide's sentence (`guidelines/styleguide-browser-view.md:378-380`) and the comment of
      the stylesheet say the same as the code.
  - **Remark 5, the card's link.** The correction judged it covered by D-396 and changed nothing. I
    compared nothing further: the remark gives that case to the description of the request.
  - **Remark Minor 1.** `tests/sim/suppression-reasons.test.mjs` lays the second grower in a copy of
    the simulation loaded for that case alone. No entry speaks to it, and the testing guideline's
    recipe of the unit test (own data per case) is met, as the remark asked.
  - **Remark Minor 3.** The skill's order of measurement (`SKILL.md:269-274`) was compared with
    `measureProgression` and `comparisonOf` (`balance/progression.mjs:663-731`, `:551-592`). The
    named maps are measured first, each after its chain, by the memoised `measure`; then the
    comparisons measure the widened maps in the data's order through the same `measure`, so a map
    already measured is not measured again. The sentence matches.
  - **Remark Outside the scope 5.** The comment of the case in `tests/view/end-window.test.mjs:567-570`
    names D-368, D-44 and D-132. It no longer names D-188, which the case's `decision:` lines do not
    quote either; no foundation entry is affected.
  - The part map of the touched parts (browser-view, simulation, agent-workflow) is unchanged in its
    files and boundaries.
  - **What no longer matched, and its correction:** in the foundation, nothing. The time of the map
    check in the skill was corrected in `dfb87246`.
- Decisions written or changed: none.
- Invariants written or changed: none.
- Environment facts: none.
- Glossary terms: none.
- Part-map changes: none.
- Projected entries written whole or in part: none.
- Rows of *Settlements to record* written: none new.
- Choices that bind after the merge:
  - The rule of the frame of a chosen greyed cell stands in the styleguide, the place question 2 of
    the decisions template gives a rule of the look.
  - The reading of D-396 for the card's link is the human's to weigh at the request, as the
    correction's report sets out. No entry is written.
  - The Minor findings of `reports/reading-review-report.md` go to the request, as the handoff gives.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run --silent balance -- check-map --overlay balance/overlays/example.json --out .runs/return/check-map.md`, timed | 0 | 284 s, 29 rows |
| `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0 | identical |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | OK |
| `python -B .the-way/elements/common/foundation_check.py`, run after `git add` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | pass 72, fail 0 |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 0 | pass 10, fail 0 |
| `npm test -- tests/view/end-window.test.mjs` | 0 | pass 14, fail 0 |
| `git grep -n -E "55 sec\|55 s\b\|24 programs\|24 programy" -- . ':!docs/task-cycles'` | not recorded | printed no line: no hit left |

Not run:

- `npm test` without a file, by the rule of this session.
- `remarks_check.py`, which reads `cycle.md`, left to the orchestrator.
- No browser walk of the pick cell. The correction's report holds its screen check, and I took it as
  a claim.

## Own-work check

- **The requirement most likely unmet:** that the texts the correction changed in the skill say what
  the instrument does now. One figure was changed, the number of programs; the time beside it was
  measured with another number.
- **The check:** one timed run of the map check at the head, and a reading of the skill's order of
  measurement against `measureProgression`. Beside it, a search of every tracked file for the old
  figures.
- **What it showed:**
  - The time was about five times the figure written, so the skill now gives the time measured.
  - The order of measurement matches the code.
  - No other file states the old figures.

## Walkthrough

This step changes no behaviour a user sees: it corrects a figure of an agent's skill.

## Reaches beyond the dispatch

- `reports/correction-1-report.md`: a search for its notes on the foundation, and its lines 31-42 on
  remarks 4 and 5.
- `reports/reading-review-report.md`, lines 1-40: what it read and its first finding.
- `foundations/decisions.md`: D-40 whole, and a search of the log for „dashed”.
- `balance/progression.mjs:663-731`: the order of measurement.

## Working copies

- `.runs\return\` held the table of the timed map check and the
  logs of the checks. It was removed by its full path before returning.
- Nothing of it is kept in `reports/`: the time stands in the skill with its command above.
- The timed run ran in the background and ended (exit 0), and its monitor ended with it. No background
  work of mine is left running.

## Unread material

- `reports/correction-1-report.md`: read only lines 31-42 and the lines a search found.
- `reports/reading-review-report.md`: read only lines 1-40; its Minor findings go to the request, as the
  handoff gives.
- D-289, D-396 and D-287 were not read again for this step. D-289 I read in the first return step. D-396
  and D-287 belong to remark 5, which the correction left to the description.

## Searches not found or unclear

none

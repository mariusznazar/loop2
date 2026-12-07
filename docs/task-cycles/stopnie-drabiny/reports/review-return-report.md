PASS e71f314224d035bcd26f2fc5099f6e0099597cc1

# Review of the return step's commits — stopnie-drabiny

Range `2692586f..e71f3142` (one commit, `e71f3142`), computed with `git diff` and `git log`; `git rev-parse HEAD` is `e71f3142…`,
the head the handoff gives; `.the-way` stands on `06d828db`, the commit the gitlink records. Files: `foundations/decisions.md` (D-466,
one line), `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` (one sentence each),
`src/browser/sim/data/maps.ts` (a comment of 5 lines above `forestClearcut2`, no code).

## Findings

### Critical

none

### Important

none

### Minor

**M-1. The reworded timing sentence of the skill does not parse, and its "ladder of 29" is not the ladder of the run it describes.**
`.claude/skills/loop2-balance/SKILL.md:454-456` and the copy `.agents/skills/loop2-balance/SKILL.md:454-456` now read:
"`--maps forestLair` on seeds 1-500 took 13 min 31 s when the data held fewer maps, and a run naming
a run that measured four maps at the end of a ladder of 29, one rung and three variants of the next
laid by an overlay, 19 min 25 s."

- The words "a run naming" of the old text were kept in front of the new subject, so the clause says "a run naming a run that
  measured …". The meaning is still clear from context, but the clause is broken.
- The run is Slice 11's `q1` (`executor-11-report.md:93`, "29 maps, ladder named by hand, 4 maps measured"; `.runs/executor-11-2/q1.log`,
  "seconds 1165", which is 19 min 25 s). Its ladder is `.runs/executor-11-2/ladder1.txt`, written 0.05 s before `q1.start`
  (00:46:07.62 against 00:46:07.67): 31 entries, the 28 maps of the data other than `forestPack3` and the three made-up maps `v3a`, `v3b`,
  `v3c` (`mkov.mjs` clones `MAPS.forestPack3`, so the data then held 29 maps, and the ladder replaced Las — wataha III by its three
  variants). "29" is the count of the data, not of the ladder. "Four maps at the end", "one rung and three variants of the next" and the
  overlay are true (`q1.out`: `forestPack2`, `v3a`, `v3b`, `v3c`).
- Effect: an agent reads a time for a narrowed run late in the data; 29 against 31 entries changes that estimate by little, and the
  clause still conveys it. It also stays a measurement by the tuning helper `.runs/executor-11-2/tune.mjs` with `--ladder`, not by the
  instrument's own `progression --maps`, which the paragraph is about; the earlier review accepted the figure as fair for that purpose
  (N-2 of `review-fix-1-report.md`). Polish: delete "a run naming", and say "a ladder of 31, the 28 maps of the data before Las — wataha III
  and three variants of it laid by an overlay", or keep "of the 29" for the data and drop "ladder".
- Evidence: `sed -n 440,462p` of the skill; `cat ladder1.txt`, `ls -la --time-style=full-iso ladder1.txt q1.start`, `cat q1.out`
  in `.runs/executor-11-2/`.
- N-2 of the review of fix 1 is thereby addressed in its substance (the run is no longer called four maps of the 29) and leaves these
  two faults of the new wording.

**M-2. The new comment of `forestClearcut2` gives as "from 219" the margin of a ladder that had no rung of Las — wyręb at all.**
`src/browser/sim/data/maps.ts:439-443`: "the margin by which Zbocze — grań … measures harder than Zbocze fell from 219 to 1 run of 500 in the
measurement of a second rung."

- `executor-4-report.md:87` and `:92`: 219 is the baseline margin, before the line of Las — wyręb; with the one rung that stands in the data
  the margin measured 168, and the second rung brought it to 1 (`executor-4-report.md:42`, "from 219 runs (baseline) to 1 run of 500").
  Read in the comment, "fell from 219 … in the measurement of a second rung" suggests 219 was the margin with this one rung.
- The measurement stood on the data of Slice 4 (16 maps, before the rungs of Pustkowie). The twin comment of `wastelandDen2`
  (`maps.ts:501-506`) qualifies its claim "with the line of Pustkowie as it stands here"; this one has no such qualifier, and its "a second
  would pay the practice of „Otul” that lifts the character of Zbocze over the third threshold" is stated as true today. By
  `executor-6-report.md:46-48` the practice at Zbocze is 33 now and a rung pays about 3, so it plausibly still holds, but nobody
  measured it on today's data.
- The rest agrees with what was measured: the threshold 35 of `wrapSpell`, practice 37 with two rungs (`executor-4-report.md:44-45`), the
  margin read `yes` and was taken as overturned (`:171`, `:210`), and the reason D-449 gives. The executor's own caveat, that the link from
  the threshold to the purchase of „Druga skóra” is a reading, not a measurement (`:47-49`), is not carried, but the comment does not
  claim that link either.
- Effect: a reader of the data might take 219 as the margin of today's line; the choice the comment explains (one rung) is not affected.
  Polish: "fell from 168, its margin with this one rung, to 1 run of 500", with "on the data of that moment".

## Answers to the handoff's questions

- **D-466 against D-485 and the data.** The second *complies* example now has the subject "a new map that Las — głębiej IV opens"
  (`decisions.md:6372`), a map that is no rung (D-464 *Rationale*: a map that brings something its opener lacks stands as a full row and is
  no rung), so D-485's violation, the rung Las — głębiej V (`decisions.md:6388`), is no longer shown as complying. Traced in the data's order
  (`maps.ts` rows, `tests/sim/data.test.mjs:142-170`): `forestDeep4` opens only `forestClearcut` (`maps.ts:437`; no other row has
  `opensAfter: "forestDeep4"`); the line growing from `forestClearcut` is `forestClearcut2` (`maps.ts:445`); next stands `wasteland`
  (opened by `forest`). By D-466's first sentence the new map stands after Las — wyręb II and before Pustkowie, which is what the example
  says. Precedent that a rung may open a full map: Las — wyręb itself. No test quotes the changed clause (`git grep "Las — głębiej IV opens"`:
  only the decision and the skill's list of maps). N-1 is fixed.
- **The two copies of the skill.** Byte for byte equal (`cmp` exit 0). The sentence is true of `executor-9-report.md:46` (13 min 31 s, unchanged
  text) and, for 19 min 25 s, of the run `q1`, except as M-1 gives.
- **The new comment.** Says what was measured, except as M-2 gives.
- **Missed places.** My own `git grep` over tracked files outside `.the-way` (decisions included where named):
  - rung identifiers and names beyond those in the data (`forestClearcut3`, `wastelandDen3`, `forestPack4`, `forestDeep5`, „wyręb III”,
    „legowisko III”, „głębiej V”, numerals IV of the other lines): only D-485's violates example, which is right;
  - counts of maps and programs (`1[4-9]|2[0-8] maps`, words "fourteen" to "twenty-…", `3x|40|41 programs`): the region counts of Las
    ("fifteen maps of Las", true), the 27 maps "before its last line of two rungs" (true, `executor-10-report.md:78`) and the dated
    "with 30 programs"; none states a stale total as today's;
  - Pustkowie's exception ("exception of Pustkowie", "but Pustkowie", "except Pustkowie", "let through"): no hit;
  - „Ucisk” with a price: `skills.ts:375` `costs: [1]`, `tests/sim/pressure.test.mjs:66,168-191` quote price 1; no tracked file outside the
    decisions states price 3 of „Ucisk”;
  - "aims at two", "lines of two rungs": only the dated run in the skill.
  Nothing missed beyond M-1 and M-2.
- **Rows left in the questions table.** The rule of `return_step.md` holds for the four rows of the return step's report: each goes to a place
  that is not the log by "Where it goes" (`.the-way/elements/decisions/template.md:175-190`). 1 (lines of one rung) and 3 (Pustkowie at -5),
  4 (ten stones on the rungs of Zbocze) are single numbers of the data, question 3, each with its comment at the value (`maps.ts:439`,
  `:501`, the comment of `wasteland`, `:613`) and the order test holding the maps; 2 (price 1 of „Ucisk”) is a sentence of D-379,
  question 5. No entry is written for any of them, and none is listed for later.

## Declined to judge

- The section *Defects left uncorrected* of the return step's report (the one-point practice margin of „Ucisk”, the styleguide passage at
  `guidelines/styleguide-browser-view.md:1047-1050`): not changed by this range and older than it; the request's description is the
  orchestrator's.
- Whether the run `q1` belongs in a paragraph about the instrument's own `progression --maps` at all: accepted by the review of fix 1; noted
  under M-1 only.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | `e71f3142…`; `06d828db` equal |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `npx prettier --check src/browser/sim/data/maps.ts` | exit 0 |
| `npm test -- tests/sim/data.test.mjs` | exit 0, 66 pass (log `.runs/review-return/data.log`) |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | exit 0, 3 tests (log `.runs/review-return/skill.log`) |
| `cmp` of the two copies of the skill | equal |
| manual: the ladder and time of `q1` from `.runs/executor-11-2/` (`ladder1.txt`, `order.txt`, `mkov.mjs`, `tune.mjs`, `q1.out`, `q1.log`, file times) | M-1 |
| manual: the comment against `executor-4-report.md` lines 1-10, 38-96 and the lines found by grep | M-2 |
| manual: D-466's example traced in `maps.ts` and in the order test | agrees |

- Not run: the full gate (the cycle's own run). Both focused test runs ended in seconds (02:27:52 to 02:27:55); no check ran longer than
  15 minutes.

## Reaches beyond the dispatch

- `executor-6-report.md` by grep (lines 6, 42-48, 58, 211): whether the comment's claim about the threshold of „Otul” still holds on today's
  data (M-2).
- `.runs/executor-11-2/` (the evidence files Slice 11 left): the ladder of `q1` (M-1).
- D-465 and D-464's *Rationale* (`decisions.md:6346`, `:6349-6362`): whether "a new map that Las — głębiej IV opens" can be a rung.
- `.the-way/elements/decisions/template.md:175-190` ("Where it goes"): the place of the rows of the questions table.

## Working copies

- `.runs/review-return/` under the worktree, `.runs/review-return/`, holds the two
  logs `data.log` and `skill.log`, left as the evidence of the checks above. No worktree or clone was made; the reviewed worktree is
  unchanged (`git status` clean; the test runs touch only ignored build output).

## Unread material

- `.the-way/task-cycle/review/SKILL.md`, `.the-way/task-cycle/skill/return_step.md`, the handoff, the return step's report and the task:
  read whole.
- D-465, D-466, D-485: read whole. D-464: its *Rationale* only.
- `executor-4-report.md`: lines 1-10 and 38-96, the rest by grep. `executor-11-report.md` and `executor-9-report.md`: the lines found by grep
  for the times (91-100, 146, 172-180, 214; 46, 55, 61, 95). `review-fix-1-report.md`: lines 48-121 (N-1, N-2 and what follows). Not read:
  `review-whole-report.md`, the other executor reports.
- `guidelines/coding.md` and `guidelines/coding-content-data.md`: not read; the range changes one comment of the data and no code, and the
  handoff names no guideline. The comment's form was compared only with its twin at `maps.ts:501-506`.

## Searches not found or unclear

- The skill's "ladder of 29": the executor's "29 maps, ladder named by hand" (`executor-11-report.md:93`) is itself ambiguous between the data
  and the ladder; resolved by the files of `.runs/executor-11-2/` (M-1).
- `rg` was not used; `git grep` and `grep` served.

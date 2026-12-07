# Handoff: the review of the whole change of the task `stopnie-drabiny`

You review the whole change of one task cycle of the-way, as an agent that made none of it. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing below is that person's
approval. Grade and scope are yours; no finding named in this handoff is graded for you.

## What you review

- Worktree: `the worktree's root`, branch `task/stopnie-drabiny`. Method:
  `.the-way/task-cycle/review/SKILL.md` (`review-change`), whole; for the review of the whole change it names
  `whole_change.md` beside it: read it and follow it. The pinned the-way is `.the-way` (`06d828db`).
- Range: base `e322afab` (origin/main, the merge of the pin move) to head `36fb460f`. Confirm `git rev-parse HEAD`
  is `36fb460f` before you go on. Compute the diff yourself (`git diff e322afab..36fb460f`, `git log`).
- Report: `.runs/task-cycles/stopnie-drabiny/reports/review-whole-report.md`; its first line is `PASS <sha>`,
  `FAIL <sha>` or `questions` as your method gives. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it). Your directory for working copies: `.runs/review-whole/`.
  Read-only review: you change no tracked file.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md` (read it whole). Plan:
  `.runs/task-cycles/stopnie-drabiny/plan.md` (read it whole; the orchestrator amended it: Slice 18 was added after
  Slice 5's report, the classes of model of Slices 4-11 and 17 were raised, Slices 9 and 16 carry p = 1). No spec.
  `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless named here.
- Answers of the cycle's step 4: trust boundary no; irreversible operation no. Every slice is marked `Risk: none`, so
  no slice had a review of its own: you judge every slice.
- You select your own foundation and guidelines by the parts the change touches: `simulation`, `balance-tools` (read only),
  `browser-view` (a CSS rule, five tests of the view, the kitchen-sink page), `agent-workflow` (the two copies of the skill of
  the instrument, the styleguide) and `product-foundation`. The foundation step wrote or changed D-485, D-449, D-482 (*Rejected*);
  slices changed D-379, D-448, D-438, D-466. The task's *Decisions in play* names more (D-464, D-465, D-427, D-468, D-477).

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

## Slices and their ranges (all judged by you; reports are claims to verify)

| Slice | Range | What | Report in `.runs/task-cycles/stopnie-drabiny/reports/` |
|---|---|---|---|
| foundation entries (rows 1, 2, 4) | `e322afab..aa7584bf` | D-485 new, a sentence of D-449, D-482 *Rejected* reason | `foundation-report.md` |
| 1 | `aa7584bf..c2af248f` | `.maps-who-heading` space | `executor-1-report.md` |
| 2 | `c2af248f..b57e8586` | styleguide and kitchen-sink sentence on the „✕” | `executor-2-report.md` |
| 3 | `b57e8586..23f119e6` | comment of `mountHints` | `executor-3-report.md` |
| 4 | `23f119e6..a9fa0129` | rung Las — wyręb II | `executor-4-report.md`, `executor-4-progression.md` |
| 5 | `a9fa0129..bd2925de` | Pustkowie at -5 degrees | `executor-5-report.md`, `executor-5-progression.md` |
| 6 | `bd2925de..e49f995e` | rungs of Pustkowie — legowisko and Pustkowie | `executor-6-report.md`, `executor-6-progression.md` |
| 7 | `e49f995e..1ba14451` | rungs of Zbocze — grań and Zbocze | `executor-7-report.md`, `executor-7-progression.md` |
| 8 | `1ba14451..5e6217f3` | bandage programs, `forestLairClub`, wolves of Zbocze II and III | `executor-8-report.md`, `executor-8-progression.md` |
| 9 | `5e6217f3..425c2b92` | price of „Ucisk” 1, D-379, its tests | `executor-9-report.md`, `executor-9-lair.md` |
| 16 | `425c2b92..ac7c1b8e` | `character-skills` test price | `executor-16-report.md` |
| 10 | `ac7c1b8e..0672fc13` | rungs of Martwa strefa and Las — jar | `executor-10-report.md`, `executor-10-progression.md` |
| 11 | `0672fc13..cd217a14` | rungs of Las — wataha; the FINAL MEASUREMENT | `executor-11-report.md`, `executor-11-progression.md` |
| 12 | `cd217a14..6f6bda94` | `map-lines` test | `executor-12-report.md` |
| 13 | `6f6bda94..adae5009` | `catalog-lines` test | `executor-13-report.md` |
| 14 | `adae5009..79a5c04d` | `map-catalog` test | `executor-14-report.md` |
| 15 | `79a5c04d..59242833` | `end-window-lines` test | `executor-15-report.md` |
| 18 | `59242833..24adb893` | `maps-screen` test | `executor-18-report.md` |
| 17 | `24adb893..36fb460f` | D-448, D-438, D-466, both copies of the `loop2-balance` skill | `executor-17-report.md` |

The baseline measurement of the base is `baseline-progression.md`, its margins `baseline-margins.md` (the orchestrator computed them from its tables:
margin in runs of 500 = (opener's best share − best share of the map with the opener's character) × 500). The gate on the base was green
(4399 of 4399; `base-gate.log`); no check failed before the change.

## Mismatches the orchestrator's mechanical checks passed on, and gaps to settle

- Slice 9 changed `tests/sim/saved-game.test.mjs`, outside its *Change*: its refused documents used the price 3 of „Ucisk”; the executor moved four
  entries and two comments to price 1. Check that every refused document is still refused for the reason it was written for.
- Slice 1's executor read only lines 1-509 of the styleguide; Slice 18's executor read the guidelines in part (one expectation changed); Slice 11's
  executor did not open `walkthrough.md` and says its walk may not match the form; the executors of Slices 13 and 14 note that the size test of the
  quality directory was not run on their files (the orchestrator runs the full gate afterwards). A screenshot of Slice 1 is kept locally and not published.
- Executor-14 found a difference older than this change: `guidelines/styleguide-browser-view.md:1047-1050` says the view „Postęp” lists open maps first;
  the product lists maps in the data's order. Executor-17 found that D-466's *complies* example "a new map that Las — głębiej opens standing right after
  Zbocze, before Zbocze — grań" no longer holds, and that parts of D-466's rationale read loosely against the data. The return step will correct what
  no longer matches; judge whether any of it is a finding of this change.
- Slice 17 changed the timing figures of the skill (`check-map` 1 min 20 s with 42 programs; the full `progression` 26 min 1 s on 19 threads
  "with other tests running beside it"); verify that claim against `executor-11-report.md`.
- The line of rungs of Las — wyręb has one rung (a second cut the margin of Zbocze — grań from 219 to 1 run of 500) and that of Pustkowie — legowisko one
  (a fourth rung cut it to 1 again); the other six lines have two. The data hold 29 maps; the task asks for "about thirty", allows fewer when the request says
  where and why (To do 2).

## Questions to count or trace (each as a question, beside the full scope of your review, not instead of it)

1. Recompute the margin of every map in the final run (`executor-11-progression.md`, second table) in runs of 500 and compare it with the executors' claims. Does
   every map read `yes` in both columns? Does each row's number match what the executors' reports state?
2. D-448 says a map is harder than its opener when, measured with the opener's character, its best program solves a smaller share than the opener's best.
   Is that what the table's last column computes for Pustkowie after Slice 5, and does Pustkowie still ask for „Otul” and still allow a solution with wood carried in
   (Slice 5's comparison rows: 91.8 % without, 100 % with)?
3. The measured character of Las — matecznik holds „Ucisk” only if the maps before it pay at least 10 practice of „Opatrywanie małych ran” (11 in Slice 8's
   report). Which later change of this branch, if any, could lower that practice, and was the number measured on the final head?
4. The acceptance criterion: "no rule of the reference program of Las — matecznik that never acts for the measured character". Does `forestLairClub`'s rule of „Ucisk”
   act in the final state (trace the way Slice 8's report shows)?
5. Does each new rung keep the invariants of the maps (`first-exploration-discovery`, `content-identifiers`, `map-run-tiles`, the size rule D-425 for `maps.ts` and the tests)?
   Do the saved-game checks still accept a saved run of Pustkowie and its legowisko (Slice 5 kept their grids)?
6. Is the order of the rows of the data the order D-466 gives, rung by rung, and does D-466's text now say what the data hold? Do D-485, the sentence of D-449 and the
   changed D-482 *Rejected* say what holds now without an account of how it was reached (the rules of `.the-way` for entries)?
7. Does every sentence the foundation step or Slice 17 removed from D-448 and D-438 leave a decision that still reads whole and consistent (its *Verification* with it)?
8. The two copies of the skill: byte for byte equal; does every command and number they now state hold when you run the cheap ones (`npm run --silent balance -- programs`)?
9. Which view or sim test, not named in this handoff, still depends on the number or the order of the maps or on the price 3 of „Ucisk”? (The orchestrator will run the full gate
   afterwards; you may run focused tests.)

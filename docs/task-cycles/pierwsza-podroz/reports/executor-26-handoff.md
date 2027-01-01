# Handoff — slice 26 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 26.
- Worktree (work from its root and commit there, on its branch): .runs/slice-26
- Base of the slice: c98f0d1a5b2a4c3808f0b12f5691b4c5b900b99c
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-26-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-26/.runs/executor-26/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 26 — The places that still state what the slices altered

- **Goal:** Bring in line the places that earlier slices altered and that stand outside their *Change*: the rows of `src/browser/sim/outing.ts` and `src/browser/sim/journey-opening.ts` in the table *Files of this kind* of `guidelines/coding-simulation-module.md`; D-1144 and D-990, which speak of a map run alone where a journey now holds a function and its copy names resources. Comments and entries that say „the scene of a map run” or „the landscape of the map's kind” where a journey has the scene too: `scene-fight-shown.ts`, `stage.ts`, `scene-gathering.ts`, `scene-thing.ts`, `scene-timeline.ts`, `run-screen.css`, D-550, D-551, the skills `loop2-scene-art` and `loop2-play` with their copies in `.agents/skills/`. The *Verification* of D-338, D-339 and D-344, which say that no test checks what `tests/view/journey-chronicle.test.mjs` now checks, and D-343, whose list of filters does not say that a journey has no „Passa”. The *Verification* of D-41, which says that no test checks the colour of a known tile of a journey; the rule on the window of the large map in the section „The screen of a map run” of `guidelines/styleguide-browser-view.md` and the comment over `.over-screen-middle.map-window` in `src/browser/run-screen.css`, which leave out the legend of a journey. The *Verification* of D-310, which says that no test checks the words of the texts of a journey. The *Verification* of D-130, which says that no test checks where the pace of a journey is kept, and the list of the fields that must agree in „Odmowa zamiast wyjątku” of `guidelines/coding-saved-game.md`, which does not name `farthest` against the tile of the character. The comments and headings that call the window at the end „of a map run” or „Koniec przejścia” alone: `run-screen.css` near its window rules and the section of the screen of a map run in the styleguide. The *Verification* of D-281 and D-1474, which say that no test checks what `screen-address.test.mjs` and `journey-address.test.mjs` now check. D-166, which names only the sentence of the map run on Programy, and D-1144, which says nothing of a journey that holds a function; the comment near line 79 of `src/browser/program-panel.css`. The *Verification* of D-207, D-283 and D-130, which say that no test checks the saving of a journey, the pause at leaving its screen and where its pace is kept. The example of the screen Postać near line 350 of `guidelines/coding-browser-module.md`, which speaks of the map run alone, and the *Verification* of D-505, D-287 and D-1472. The rule „Menu bar” near lines 903-905 of the styleguide, which says nothing of a way back taking a row of its own, the sentence on the way back near line 367 of `guidelines/coding-browser-module.md`, and the *Verification* of D-1472 for its first binding paragraph. The *Verification* of D-548, D-118 and D-130 for what `carried-journey.test.mjs` now checks, the passage near lines 184-199 of `guidelines/testing.md` on the versions that hold a journey (version 50 held one, and its file of the fields accepts a field the journey documents hold), and the comment near line 261 of `tests/sim/saved-game-spells.test.mjs`. The comment near line 13 of `src/browser/view/journey-entry.ts` on the page of a journey, the *Verification* of D-272, D-1470 and D-1471, and the section „The screen Mapy” of the styleguide, which says nothing of the strip and the page of a journey. D-325 and D-1015, which do not yet say that the character picked in the switch of Mapy is ticked on the page of a journey too. The *Verification* of D-130, D-283, D-164, D-171, D-1473, D-1474, D-519 and D-528 for what `journey-screen.test.mjs` and `journey-hints.test.mjs` now check, and lines 481-493 of `guidelines/coding-browser-module.md`, which name one state of the screen and `createRunEntry` as the only taker of the scene. Leave `.claude/skills/loop2-play` and its copy to Slice 25, which runs beside you and changes it; `tests/browser` is its too.
- **Change:** `src/browser/view/journey-entry.ts` · `foundations/decisions.md` (by the method of `.claude/skills/the-way-record-decision/SKILL.md`, which you read as a file) · `guidelines/coding-browser-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/program-panel.css` · `tests/sim/saved-game-spells.test.mjs` · `guidelines/coding-simulation-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/run-screen.css` ·
  `foundations/decisions.md`
- **Read:** `guidelines/coding-simulation-module.md` ·
  `.the-way/guidelines/prose.md` ·
  `.the-way/elements/decisions/skill/SKILL.md`
- **Model:** same — entries of the decision log
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 25
- **Can run beside:** none

## Passages of the task that your section names

none

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-41: foundations/decisions.md:5489-5504
- D-118: foundations/decisions.md:9341-9376
- D-130: foundations/decisions.md:6473-6493
- D-164: foundations/decisions.md:10461-10480
- D-166: foundations/decisions.md:10499-10519
- D-171: foundations/decisions.md:10588-10614
- D-207: foundations/decisions.md:4180-4252
- D-272: foundations/decisions.md:5784-5878
- D-281: foundations/decisions.md:4962-5001
- D-283: foundations/decisions.md:13716-13732
- D-287: foundations/decisions.md:13758-13823
- D-310: foundations/decisions.md:12923-12968
- D-325: foundations/decisions.md:13161-13183
- D-338: foundations/decisions.md:14665-14689
- D-339: foundations/decisions.md:14691-14735
- D-343: foundations/decisions.md:14881-14916
- D-344: foundations/decisions.md:14918-14955
- D-505: foundations/decisions.md:13488-13501
- D-519: foundations/decisions.md:17099-17112
- D-528: foundations/decisions.md:17222-17236
- D-548: foundations/decisions.md:4659-4683
- D-550: foundations/decisions.md:461-476
- D-551: foundations/decisions.md:15591-15608
- D-990: foundations/decisions.md:10735-10750
- D-1015: foundations/decisions.md:13609-13620
- D-1144: foundations/decisions.md:10831-10842
- D-1470: foundations/decisions.md:17656-17672
- D-1471: foundations/decisions.md:17674-17688
- D-1472: foundations/decisions.md:17690-17706
- D-1473: foundations/decisions.md:17708-17722
- D-1474: foundations/decisions.md:17724-17738

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

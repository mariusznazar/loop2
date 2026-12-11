# Handoff: the correction for the human's remarks (correction 1)

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval. The human's remarks below bind.

## Where you work

- Worktree (work from its root): `the task's worktree`, branch `task/specjalizacja-w-drzewach`; your correction starts at head `a25a672d04e6e0002fc660f0b896fc52536ea2b4`. The request https://github.com/mariusznazar/loop2/pull/212 is open: you commit, and you push nothing — the orchestrator pushes.
- Your directory for working copies: `.runs/correction-1/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-report.md`. The cycle's scripts read it, so write it yourself; if the write is refused, return the whole report as your answer.

## Your stage

Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a correction for the human's remarks", with the files it names when their step comes. For a foundation entry, `.the-way/task-cycle/skill/foundation_step.md`, read whole, and as it gives the `SKILL.md` of the element.

## What binds

1. The remarks, word for word: `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-remarks.md`. Remark 1 asks for nothing.
2. Remark 2 asks that what clashes be fixed: the findings of the reading of the eleven decisions are in `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-reading-report.md` (M1 to M5, and its section "Bearing on remarks 3 to 5"). Fix all five. For M1 and M2 take the way that writes the accepted cost into the entry (D-440, D-441) and changes no binding rule: the other way of each changes what the task settled or what a decision binds, which goes to the human, and the orchestrator puts it to them.

## Choices left to you, with their limits

- „Długi krok” (remark 3): the change that removes the dead rank must be the smallest, keep the points of a skill's levels buying about two thirds of its tree (63 to 71 %), and keep what the foundation binds on the curves (D-191). Prefer a way that leaves the thresholds and the other branches alone. The price of the branch stands in D-379, which tests quote as one long sentence: find every quotation (`foundation_check.py`). Check the players' profiles in `balance/players/` and the reference programs for what they buy of this branch. A change of a price needs one full `progression` measurement in which every map passes every condition (`.claude/skills/loop2-balance/SKILL.md`, "Changes that need a full measurement before the merge"; about 7 minutes alone; `--out` under your reports directory as `correction-1-progression.md`), and that section's rule for a map that fails. The saved-game version 22 is not deployed yet, so what it accepts may change with the data without a new version. Name in your report the ways you rejected and what each costs.
- The words of a bite that a shield takes whole (remark 3): in the style of the paragraph of an encounter (D-147; `src/browser/view/combat-line.ts`), with a test that holds them. Find every way a bite comes to 0 in the game and say what each reads after your change. Where the decision on the paragraph (D-147) or on shields (D-481) must say it, write it there.
- Minor finding 3 of the request (remark 5): prefer the test that buys „Tańsza zawierucha” without „Zawierucha”, so that the sentence of D-494 is held and its pair of examples can go; the title alone where buying proves out of reach.

## Inputs

- Frozen task: `.runs/task-cycles/specjalizacja-w-drzewach/task.md`; spec: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`. `cycle.md` and the other files of the record directory are not yours to read, beyond those this handoff names.
- Foundation, each whole, by its heading `### D-<number> —`: D-144, D-147, D-199, D-287, D-379, D-416, D-438, D-440, D-441, D-481, D-494, and what your change touches beyond them.
- Guidelines as your files need them, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the gate alone — not focused tests, not a walk through the running game, not the measurement.
- Run the focused tests of every file you change and every test file that reads what you changed; `npx prettier --check` on the files you change; `npm test -- tests/quality/test_quality_invariants.py`; `python -B .the-way/elements/common/foundation_check.py`; `python -B .the-way/instruction-files/check_instructions.py`.
- A change a user sees (the words of the bite, the branch on the screens) is walked in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, where that file asks it of a correction.
- Every path you edit lies under the worktree; earlier agents wrote into the main checkout `the repository's main checkout` by a wrong path. Before you return, `git -C the repository's main checkout status --short` prints nothing of yours. Never `npm ci` in a directory that holds no `package.json` of its own.
- Commit by path, in this repository's commit style. Your report holds each check with its command and exit code, your own-work check, **Other places that state what changed**, **Defects left uncorrected**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), and a few sentences in Polish for the request's description saying what you changed in „Długi krok” and why, and what a blocked bite now reads. Return your status, your commits, a one-line check result and the report's path.

## Working copies (word for word from the cycle)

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

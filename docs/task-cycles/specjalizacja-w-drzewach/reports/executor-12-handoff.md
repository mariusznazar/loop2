# Handoff: executor of slice 12

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-12/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-12-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 12 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- A new test file under `tests/sim/` is registered in `stryker.config.json`, `tap.testFiles`. Before you commit, run `npx prettier --check` on every file you changed, `npm test -- tests/quality/test_quality_invariants.py` and, where you add a test file, `npm test -- tests/quality/test_mutation_test_selection.py`.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: slices 1-11 (head `60801d3a`): „Cofnij” stands beside „Kup” on the screen Postać. `foundation_check.py` still reports three broken quotations: two of them are yours (`character-screen.test.mjs` and `maps-screen.test.mjs`, D-287), the third is a later slice's.
- Your Change alters what a user sees: walk it in the running game in both layouts, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives.
- Earlier agents wrote edits into the main checkout by a wrong path. Give your editing tools paths that contain `.runs/worktrees/specjalizacja-w-drzewach`, and before you return run `git -C the repository's main checkout status --short`, which must print nothing of yours.
- Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 12 — the sentence at „Umiejętności” of a waiting map run

- **Goal:** The sentence over „Umiejętności” on Postać at the character of a manual map run that waits in
  a pause or has ended reads: „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a
  cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez
  tych zmian.” The take-back it speaks of is the „Cofnij” of Slice 11. Written first: the case of the
  sentence in `tests/view/character-screen.test.mjs`; its quotation of D-287 and the one in
  `tests/view/maps-screen.test.mjs`, which holds the same sentence, follow the changed entry; the latter
  file changes nothing else. Walk in the running game: the sentence at a waiting and at an ended map run,
  in both layouts.
- **Change:** `src/browser/view/character-trees.tsx` · `tests/view/character-screen.test.mjs` ·
  `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:102-102` To do ·
  Foundation entries, row 13 · `foundations/decisions.md:11665-11727` D-287 ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `tests/view/character-screen.test.mjs:380-460` · `tests/view/maps-screen.test.mjs:1440-1460` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing case of `tests/view/character-screen.test.mjs` first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, row 13

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Zdanie przy „Umiejętnościach” postaci przejścia, które czeka albo się skończyło: „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.” — entry: D-287

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-287: `foundations/decisions.md:11799-11863`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 13: D-287 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:102-102`

9. Zdanie D-287 nad „Umiejętnościami” przy postaci przejścia ręcznego, które czeka w pauzie albo się skończyło, brzmi: „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.” (Q8, punkt 8.2).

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

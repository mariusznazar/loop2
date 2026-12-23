# Handoff: executor of slice 24 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 7a23e7bd, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-24-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-24/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

This slice's *Change* alters what a user sees and you walk through it: the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below on checks do not hold back the walk or its browser.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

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

## Your section of the plan

### Slice 24 — the old scene's rules and keyframes leave the stylesheets

- **Goal:** Every rule and every keyframe of the old scene goes from `src/browser/run-screen.css` that no element of the page takes any more — sheets, character, creature, figure, Otulina, tint, frost, cold layer, specks, effects, the holding of animations — with their part of the head comment and the rules of motion. What stays: the place and the frame of the scene, the badge, the plaques and the plaque of the flight, the still picture and the sentence of Slice 17, and `.scene-sheet`, which Siedziba and the screen Postać use. In `src/browser/styles.css` the rule that runs the frames keeps the selectors of Siedziba, with the keyframes `scene-frames`, which Postać uses too, and loses those of the scene; its comments follow. Nothing the player sees changes: the slice looks at Przejście, Siedziba and Postać in the running game before and after. From slice 17: the old pause rule was narrowed to `.scene:not(.scene-view)`; it goes with the old scene's rules. From slice 23: the `.scene-background` rules near lines 1245 and 2009 look dead.
- **Change:** `src/browser/run-screen.css` · `src/browser/styles.css`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `src/browser/styles.css:1-40` head · `src/browser/styles.css:2090-2135` the rule that runs the frames · `.runs/task-cycles/scena-na-three-js/task.md:64-64` To do, item 16 · `foundations/invariants.md:477-485` browser-view-token-values
- **Model:** cheaper
- **Risk:** none
- **Checks:** a search of `src/browser/view` and `src/browser/kitchen-sink` for every class of a deleted rule: no match · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/view/scene-view.test.mjs` · `npm test -- tests/view/world-look.test.mjs` · `npm test -- tests/view/run-screen-phone-look.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/character-screen.test.mjs`
- **Depends on:** Slices 21, 22 and 23

## Current ranges, where they differ from the plan's

- `src/browser/styles.css:2175-2220` the rule that runs the frames (the plan gives 2090-2135)
- `foundations/invariants.md:477-486` browser-view-token-values (the plan gives 477-485)

## Foundation entries of your *Read*

none

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 64-64 — To do, item 16

16. Stara scena znika z kodu: jej elementy, reguły i animacje CSS oraz testy, które sprawdzają je zamiast wymagania. Nowa scena nie opiera się na żadnym ukrytym elemencie starej (w próbie takie elementy mówiły, kiedy kończy się dojście i chwila). Zostaje to, czego używają inne miejsca: animacja klatek w pasku Siedziby i na ekranie Postać, obrazki postaci na kartach i wiersz ciała.


# Handoff — executor of slice 1

The person who requested this cycle delegated intermediate choices to the orchestrator.
- Your worktree: .runs/slice-1 (branch task/porzadek-po-pierwszej-podrozy--slice-1, base 62b15e56e). Work from its root; edit nothing outside it but your report.
- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry of a slice".
- Your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/executor-1-report.md — write it even if your tool warns about report files: it is the input of the cycle's scripts.
- Your directory for working copies: .runs/executor-1/ (inside your worktree).
- Do not read cycle.md or other files of the record directory except those named here.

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

## Rules of this machine and of the human (they bind)
- Before any test or build, at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`). Wait for a result with a loop or a background notification, never a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the whole of tests/sim or tests/view, nor all tests, nor the gate; run only the test files your section names (GitHub runs the rest).
- Break code on purpose only together with the test that should catch it.
- A browser: one at a time, only with at least 6 GB free, headless.
- The repository is public: no path of a private note and no absolute path in any committed file or commit message.
- Commit on your branch, by path; do not push. The saved-game version stays 52. New decisions, if one were needed, are numbered D-1610 to D-1619.
- Dependencies: node_modules resolve from the parent directory of your worktree; do not install.
- Ask nothing of the human; send a question back to the orchestrator in your report.

## Answers of step 4
Trust boundary: yes (src/browser/sim/saved-game.ts and what the plan marks). Irreversible operation: no.

## Your section of the plan (.runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md)

### Slice 1 — the scene shows a fight of a journey

- **Goal:** The scene shows the fight of the outing on screen, a journey too, as on a map: the turns, the closer view and the places of both sides (the fight code of `scene-memory.ts` takes the run shown, not a map run alone). A journey's start is recognised as a map run's start is: `creatureEffect` and `sceneEffect` use the one answer `startsRun` gives, which moves from `scene-memory.ts` to `scene-fight.ts` so that no import circle arises; its importers are repointed, with no re-export. A test with a journey holding a fight composed in the test shows that the scene shows its turns. Besides, the comment line at the head of `scene-view.tsx` that begins „journey is that of the land of the character's tile” is wrapped as its neighbours are. A map run behaves as before; no text of the game changes. The files `scene-picture.ts`, `scene-pictures.ts` and `stage-light.ts` are not changed (another session changes them).
- **Change:** `src/browser/view/scene-memory.ts` · `src/browser/view/scene-fight.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/view/scene-view.tsx` · `tests/view/journey-scene.test.mjs`
- **Read:** `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:31-31` To do · `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:50-55` Acceptance criteria · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-36` browser-view · `foundations/decisions.md:6264-6303` D-21 · `foundations/decisions.md:15866-15886` D-830 · `foundations/decisions.md:17766-17777` D-1473 · `tests/view/scene-memory-fight.test.mjs:1-80` the fixtures of a fight · `tests/view/journey-clock.test.mjs:100-122` the journey with a fight composed in the test
- **Model:** same — the three slices run in parallel and five tasks wait, so a retry would hold them all
- **Risk:** none
- **Checks:** write first the failing test in `tests/view/journey-scene.test.mjs`; then `npm run typecheck`, `npm run build` and `node --test tests/view/journey-scene.test.mjs tests/view/scene-memory-fight.test.mjs tests/view/scene-memory.test.mjs tests/view/scene-picture.test.mjs tests/view/scene-view.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/cooking-scene.test.mjs tests/view/furnace-work.test.mjs tests/view/journey-scene-host.test.mjs`
- **Depends on:** none


The other two slices and the Foundation entries are made at the same time in other worktrees; change only your *Change*.

## Passages of the task (.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md)

Lines 31-31:

1. **Walka w podróży na scenie.** Scena pokazuje walkę wyprawy, która jest na ekranie, także podróży, tak samo jak na mapie: tury, zbliżenie i miejsca obu stron. Start podróży rozpoznaje tak samo jak start przejścia mapy.

Lines 50-55:

### Acceptance criteria

- Gra działa tak samo: to samo ziarno daje ten sam wynik i te same zdarzenia przejścia mapy i podróży, a wynik `sweep` przed zmianą i po niej jest identyczny.
- Kształt zapisu i numer jego wersji (52) się nie zmieniają, a zapis zrobiony przed zmianą wczytuje się tak samo.
- Poza powodem z punktu 6 żaden napis gry się nie zmienia, na mapach także ten powód.
- Test bierze podróż z walką złożoną w teście i sprawdza, że scena pokazuje jej tury.

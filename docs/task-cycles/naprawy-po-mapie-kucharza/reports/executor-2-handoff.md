# Handoff — executor of slice 2

You are the executor of one planned slice of a task cycle of the-way. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read the `SKILL.md` whole and each file it names when its step or variant comes.
- Stage and boundary: make slice 2 below and nothing of another slice; commit by path on the current branch; push nothing.
- Frozen task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. Plan: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md` (only the passages named here). Spec: none. Base of this slice: `cd4050be8613f449e6a85d0c92a6b509851a8039`.
- Answers of step 4: trust boundary: no; irreversible operation: no.
- The version of the saved game is not raised. New decisions, if any, are D-1180 to D-1189.
- Directory for your working copies: `.runs/executor-2/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-2-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- Where the change needs a question answered, return it with the status `questions`.

## Your slice (word for word from the plan)

### Slice 2 — miejsce postaci na scenie i panel a podpowiedź na telefonie

- **Goal:** Points 3 and 4 of the task hold. Point 3, with no change of behaviour: in `src/browser/view/scene-actions.ts` one function answers where the character stands when the activity has no place of its own, the threefold `besideFed ?? …` is gone and the character stands where it stands today. Point 4: first reproduce in the running game, in the phone layout, whether a hint of the tutorial (a step or a window) that appears while a panel stands at the bottom of the screen scrolls the page and so closes the panel; the panels are the chest (`chest-grid.tsx`), the credits (`credits-section.tsx`) and Wiedza (`knowledge-kind-tab.tsx`). Where it does: the panel stays open when the hint scrolled the page, a scroll by the player still closes it, a test written first guards both, and the sentence of the styleguide's rule „A block over the screen closes where the click lands” that begins „Przewinięcie strony zamyka arkusz” says the exception too, within the limit of D-931. Where it does not: no change of code or styleguide for point 4. Either way the slice's report names the panels and hints checked and what came out, for the description of the merge request. The look and words of the hints do not change.
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/over-screen.tsx` · `src/browser/view/controls/react-tutorial-step.tsx` · `src/browser/view/controls/react-tutorial-window.tsx` · `src/browser/view/controls/tutorial-reach.ts` · `tests/view/over-screen.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:37-40` To do, points 3 and 4 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-61` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:78-79` Context, points 3 and 4 · `foundations/decisions.md:15229-15241` D-1097 · `foundations/decisions.md:5990-6010` D-396 · `foundations/decisions.md:16617-16629` D-1130 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `tests/view/over-screen.test.mjs:1-80` setup · `tests/view/over-screen.test.mjs:483-570` scroll and change of layout
- **Model:** same — the reproduction in a browser and a fix, whose shape depends on what it shows, take judgment.
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-fed.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-props.test.mjs` · `npm test -- tests/view/over-screen.test.mjs` · `npm test -- tests/view/tutorial-step.test.mjs` · `npm test -- tests/view/tutorial-window.test.mjs` · `npm test -- tests/quality/test_styleguide_length.py` · the walk of point 4 in one headless browser in the phone layout. Where point 4 is reproduced, the failing test first.
- **Depends on:** none

## Passages of the task that *Read* names

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 37-40:

3. **Miejsce postaci na scenie.** W `src/browser/view/scene-actions.ts` jedna funkcja odpowiada, gdzie stoi postać, gdy czynność nie ma własnego miejsca. Znika trzykrotne `besideFed ?? …`; postać stoi tam, gdzie dziś.
4. **Podpowiedź samouczka a panel na telefonie.** Najpierw odtworzyć w grze, w układzie telefonu: podpowiedź, która pojawia się przy otwartym panelu na dole ekranu, przewija stronę i przez to zamyka panel.
   - Jeśli to występuje: panel zostaje otwarty, gdy stronę przewinęła podpowiedź, a przewinięcie przez gracza dalej go zamyka. Pilnuje tego test.
   - Jeśli nie występuje: kodu nie zmieniać, a w opisie prośby o scalenie napisać, które panele i podpowiedzi sprawdzono.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 53-61:

### Acceptance criteria

- Poza punktami 4, 7 i 8 gra zachowuje się tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a postać stoi na scenie w tych samych miejscach.
- Zapis gry nie dostaje nowej wersji.
- W `landing.ts` i `run.ts` nie ma warunku ani kosztu karmienia, a `made-here.ts` nie zna czasu najedzonych.
- Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś.
- Test w przeglądarce mierzy ekran przejścia w układzie telefonu z długą nazwą programu i pada na dzisiejszym zapisie kolumny.
- Test panelu reguły sprawdza nowe zdanie na mapie z wędrowcami.
- Opis prośby o scalenie mówi, co wyszło z odtworzenia punktu 4.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 78-79:

- Punkt 3: `src/browser/view/scene-actions.ts:57`, `:60`, `:86`, `:95`.
- Punkt 4: w kodzie wygląda to na możliwe, w grze nikt tego nie widział. Przewija `src/browser/view/controls/react-tutorial-step.tsx:589`, a zamyka `onScroll` w `src/browser/view/over-screen.tsx`, które nie rozróżnia, kto przewinął. Panelu na telefonie używają skrzynka (`chest-grid.tsx`), autorzy (`credits-section.tsx`) i Wiedza (`knowledge-kind-tab.tsx`), wszystkie w `src/browser/view/`.

## Limits of this computer (set by the user, they hold for you)

- Before every test run and every build, check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result by a loop on a condition, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Never run the whole directories `tests/sim` or `tests/view` locally, only named files. All tests run on GitHub, which the orchestrator orders.
- Break code on purpose (a mutation probe) only together with the test that is to catch it.
- Never run the full gate locally.
- One browser at a time, headless, and only with at least 6 GB of memory free.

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

## The walk

The slice can change what a user sees (point 4), so your walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives; `.claude/skills/loop2-play/SKILL.md` says how to run the game and operate it in a browser. A screenshot goes where `task-cycle/change/ui_check.md` says.

# Handoff: reviewer of slice 6 — task "Scena na three.js"

You review one slice of a the-way task cycle; you did not make it. Questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole; you review a planned slice. Read a file it names only when the step or variant that names it comes. You are read-only.
- Range to review: 1c71a50a..3618723b (slice 6). Task base 32172129.
- Risk the slice is marked with: trust boundary — `assets/sprites/**`. Check crafted input and what comes in at that boundary.
- The executor's report: `.runs/task-cycles/scena-na-three-js/reports/executor-6-report.md`.
- Report: `.runs/task-cycles/scena-na-three-js/reports/review-6-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/review-6/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.
- The section of the plan below is what the executor got; its *Read* is your selection too.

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

### Slice 6 — the pictures of the forest enter the game

- **Goal:** The six trees and the tile of snow come unchanged, byte for byte where they hold pixels alone, from the predecessor game's `(the predecessor game's repository)/public/sprites/`, read only: `pine_low.png`, `pine_low2.png`, `pine_tall.png`, `pine_tall2.png`, `tree_snow.png`, `sap_snow.png` and `ground.png`. They get the names `forest-pine-low.png`, `forest-pine-low2.png`, `forest-pine-tall.png`, `forest-pine-tall2.png`, `forest-tree-snow.png`, `forest-sapling-snow.png` and `forest-ground.png` in `assets/sprites/`, written by one copying command, whose text the report gives; they are the one path pattern of *Change*, and `forest-scene.png`, which it also matches, stays as it is. A file that holds more than pixels is written anew with its pixels alone and the report names it. The trial's `trial-tree*.png` are not taken. The description of the pictures in `README.md` names the new files under Pixel Crawler, and the table of packs in `tests/view/icons.test.mjs`, the first to fail, gets them.
- **Change:** `assets/sprites/forest-*.png` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/task.md:135-138` Context, the files of the forest · `.runs/task-cycles/scena-na-three-js/task.md:37-42` To do, item 4 · `foundations/invariants.md:1217-1225` sprite-file-content · `foundations/invariants.md:1317-1325` sprite-credits · `foundations/invariants.md:1227-1235` loop2-container-sprites · `.claude/skills/loop2-scene-art/SKILL.md` · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs`
- **Depends on:** Foundation entries, row 7

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-271 — D-271

## Current ranges, where they differ from the plan's

- `foundations/invariants.md:1217-1226` sprite-file-content (the plan gives 1217-1225)
- `foundations/invariants.md:1317-1326` sprite-credits (the plan gives 1317-1325)
- `foundations/invariants.md:1227-1236` loop2-container-sprites (the plan gives 1227-1235)

## Foundation entries of your *Read*

- row 7: D-271, `foundations/decisions.md:5481-5619`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 135-138 — Context, the files of the forest

- Pliki lasu leżą w grze poprzedniej, `(the predecessor game's repository)\public\sprites\`, więc nie trzeba ciąć arkuszy paczki od nowa: `pine_low.png` i `pine_low2.png` (sosna z młodą sosną obok, w jednym obrazku), `pine_tall.png`, `pine_tall2.png`, `tree_snow.png`, `sap_snow.png` (małe ośnieżone drzewko) i kafelek śniegu `ground.png` (32 × 32 px).
- Porównanie z `assets/sprites/forest-scene.png`, 2026-12-23: próbki pikseli pięciu drzew zgadzają się w całości, a `pine_tall2.png` w 89%, bo jego czubek wystaje tam ponad brzeg, a część zasłaniają inne drzewa. Dolne 42 rzędy śniegu to dokładnie powtarzany `ground.png`. `tree_bare.png`, `sap_bare.png` i `bush.png` z tego samego katalogu w dzisiejszym lesie nie stoją.
- Plików próby `trial-tree0.png`–`trial-tree6.png` nie brać: to wycinki gotowego obrazka, niektóre z kilkoma drzewami naraz, a wysoka sosna ma w nich uciętą koronę.
- Każdy nowy plik obrazka wchodzi jako PNG z samymi pikselami i do opisu obrazków w `README.md`, z którego korzysta niezmiennik `sprite-credits`; serwer musi go podawać (`loop2-container-sprites`).

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 37-42 — To do, item 4

4. Las stoi w scenie w perspektywie, jak w próbie: drzewa osobno, bliżej i dalej, a dalsze są mniejsze. Zostają też pozostałe cechy próby: mgła gęstniejąca z odległością, cienie, poświata jasnych miejsc i rozmycie górnej części obrazu.
   - Drzewa to wszystkie sześć obrazków paczki Pixel Crawler, z których złożony jest dzisiejszy `assets/sprites/forest-scene.png`, razem z małym ośnieżonym drzewkiem; pliki podaje *Context*.
   - Podłoże to powtarzany kafelek śniegu, ten sam co w dzisiejszym obrazku. Ogień też jest z plików, nie rysowany kodem jak w próbie (D-271).
   - Postacie, zwierzęta, ognisko i rekwizyty mają równe piksele i ten sam rozmiar co dziś (D-349).
   - Żadne drzewo nie zasłania postaci, zwierzęcia, spotkanej postaci, ogniska ani rekwizytu, w żadnym z dwóch rozmiarów i przy przyciętych bokach.
   - Las wygląda tak samo przy każdym otwarciu gry: scena niczego nie losuje za każdym razem inaczej.


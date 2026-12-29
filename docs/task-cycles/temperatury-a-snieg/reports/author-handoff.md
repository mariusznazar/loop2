# Handoff: one author, the whole change

You are the one author of a the-way task cycle, under the user's delegation to the orchestrator.

- **Worktree (your working directory, work from its root):** `the task's worktree`, branch `task/temperatury-a-snieg`, base `e78eadf3c96b3b6e0291d17e451b7b346a3617e7` (origin/main).
- **Method:** `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Foundation entries are part of your change: read `.the-way/task-cycle/skill/foundation_step.md`.
- **Frozen task (read whole):** `.runs/task-cycles/temperatury-a-snieg/task.md` (in Polish). It has no spec and no plan. Do not widen its scope.
- **Start answers:** no trust boundary touched is expected; no irreversible operation. Say so in your report if your change reaches a trust-boundary file of the part map.
- **Report path:** `.runs/task-cycles/temperatury-a-snieg/reports/author-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- **Your directory for working copies:** `.runs/author/`.
- Other files of `.runs/task-cycles/temperatury-a-snieg/` (cycle.md, other handoffs and reports) are not yours to read.

## What to read

- Parts: `simulation`, `browser-view`, `balance-tools`; `agent-workflow` only if you touch a skill.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`.
- Foundation: the task's *Decisions in play* (D-58, D-387, D-388, D-398, D-509, D-314, D-372, D-464, D-448, D-449, invariant `first-map-balance`), D-333 (how the map page numbers are counted), D-337 (notes of the body row). Select further entries as "Reading the foundation" in `.the-way/elements/common/way_of_working.md` gives when you write an entry. The task's *Settlements to record* rows 1-4 are yours to write (row 4 goes to the styleguide).
- Balance measurement: `.claude/skills/loop2-balance/SKILL.md`. Screen check: `.claude/skills/loop2-play/SKILL.md`; scene pictures are not to be redrawn.
- Working files of the task's refinement, outside this worktree, read-only: `.runs/project-refinement/temperatury/` (`temperatury-z-miejsca.json`, `nowe-dane.py`, `pomiar-dzis.md`, `pomiar-z-miejsca.md`, `zestaw.md`).

## Measurement (from the human who started the cycle)

Word for word: „pełny pomiar wszystkich map rób na GitHubie, gdy PR z pomiarem na GitHubie będzie scalony (doradca da znać), a na komputerze mierz tylko mapy, które właśnie zmieniasz, zanim to nastąpi”.

That request is not merged now. So on this computer run `progression` only with `--maps`, for the maps whose numbers you are changing; never a run of all maps. The measurement of 2026-12-29 (`pomiar-z-miejsca.md`, `zestaw.md`) already covers the maps whose temperatures the task's table did not change after it (the task's *Context* lists which did), so start from the maps that failed there and the ones changed since. Tune by *To do* 3 and 4. The final full run of all maps, which the acceptance criteria require, is a later step: in your report give the list of maps you changed, each with its result before and after, both tables of every `--maps` run (kept in your directory or copied into the report), the table of temperatures and times without fire after your corrections (computed with the game's own `minutesUntilChilled`), and the solved share of „Zbocze — grań III” before (85,4 %) and after. Say plainly that the full run has not been made.

## How to run things (from the human, word for word)

„przed każdymi testami i budowaniem sprawdź, że wolne jest co najmniej 5 GB, testy w 2 procesach, na wynik czekaj pętlą, nie stałym sleep, a tests/quality, npm ci i większe paczki testów, także u podagentów, zawsze w tle przez wspólną kolejkę: python .runs/heavy/heavy.py -- <polecenie>, psucie kodu na próbę uruchamiaj tylko z testem, który ma je wykryć, pełnej bramki lokalnie nie uruchamiaj, wystarczy CI na PR; przeglądarka jedna naraz przy co najmniej 6 GB wolnych, bez okna”

„lista temperatur i czasy marznięcia są przyjęte przez Mariusza, przesuwaj je tylko w granicach miejsca — na te opisy i wdrożenia czekają mapy maga i kucharza, więc nie dokładaj zakresu — kawałki, które nie dotykają tych samych plików, łącz w jedną paczkę”

Balance measurements of several maps are heavy runs too: send them through the same queue.

## Questions and boundary

Send questions to the orchestrator (return `questions`); do not contact other sessions and do not wait for a human. Commit your work by path, in English, in the style of the repository's commit messages. Do not push, open a request, or merge `main`: the orchestrator does that. Do not run the product's full gate. Where a map cannot meet the criterion within its place's bounds by temperature or another number, report it with the evidence.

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


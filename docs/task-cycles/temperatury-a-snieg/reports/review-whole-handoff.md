# Handoff: review of the whole change

You review a change of a the-way task cycle that you did not make, under the user's delegation to the orchestrator.

- **Worktree (work from its root):** `the task's worktree`, branch `task/temperatury-a-snieg`.
- **Method:** `.the-way/task-cycle/review/SKILL.md`, the review of the whole change.
- **Range:** head `6181eb81dfbc7b116d76e0bfabb118c2c678709b`; the task's change is what `git diff 5bf7a58e5...6181eb81d` shows. The task's base was `e78eadf3c`; `origin/main` was merged twice, in `a10fc217f` (the cook's dishes, with conflicts in `foundations/decisions.md` and `src/browser/view/body-row.ts` that the author resolved) and `6181eb81d` (renumbered decision and a new pin of the-way, clean). Check the resolution of `a10fc217f`: do the two sides still hold together, above all the brew slowing the cooling (D-1023, D-1027, D-58) on the new cooling rule.
- **Frozen task (read whole):** `.runs/task-cycles/temperatury-a-snieg/task.md`. No spec, no plan, no slices.
- **Author's report:** `.runs/task-cycles/temperatury-a-snieg/reports/author-report.md`, a set of claims to verify. It read `guidelines/styleguide-browser-view.md` only in part; no one has judged the change against the rest of it.
- **Full measurement of all maps** on `6181eb81d` (run on GitHub after the author returned): `.runs/task-cycles/temperatury-a-snieg/reports/measurement-full.md`. Do not run it again.
- **Screenshots:** beside the author's report, in the repository for screenshots.
- **Trust boundary and irreversible operations:** none expected.
- **Report path:** `.runs/task-cycles/temperatury-a-snieg/reports/review-whole-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- **Your directory for working copies:** `.runs/review-whole/`.
- Do not read `cycle.md` or other handoffs. Send questions to the orchestrator, not to other sessions.

## How to run things (from the human, word for word)

„przed każdymi testami i budowaniem sprawdź, że wolne jest co najmniej 5 GB, testy w 2 procesach, na wynik czekaj pętlą, nie stałym sleep, a tests/quality, npm ci i większe paczki testów, także u podagentów, zawsze w tle przez wspólną kolejkę: python .runs/heavy/heavy.py -- <polecenie>, psucie kodu na próbę uruchamiaj tylko z testem, który ma je wykryć, pełnej bramki lokalnie nie uruchamiaj, wystarczy CI na PR; przeglądarka jedna naraz przy co najmniej 6 GB wolnych, bez okna”

„lista temperatur i czasy marznięcia są przyjęte przez Mariusza, przesuwaj je tylko w granicach miejsca — na te opisy i wdrożenia czekają mapy maga i kucharza, więc nie dokładaj zakresu”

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


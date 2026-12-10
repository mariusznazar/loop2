# Handoff — review of correction 1

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator tells you is that person's approval.

## Stage

You make **the review of a correction made for the human's remarks on the open request**, by `.the-way/task-cycle/review/SKILL.md` of this worktree, with its `fix.md`. You made none of the change. Read-only on the tracked files.

- Worktree (work from its root, never in the main checkout): `the task's worktree`
- Range: `c84643c8d56e4ee35c9422d8bf6534faf9155344..fb67bd75f2b24cccc50e2e2d1908c6aae4fbadc9`, branch `task/wprawa-za-mape-dla-postaci`.
- The remarks, which stand in place of a findings file: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/correction-1-remarks.md`. They bind. Remarks 1 and 5 ask for no change.
- The reports of the correction, in the same directory: `reports/author-correction-report.md`, `reports/author-correction-trial-report.md`, `reports/mcp-trial-report.md` (the trial of remark 2; a second trial of the corrected steps runs beside you and is not yours to judge).
- Foundation entries: D-216, D-347, D-420 (`foundations/decisions.md`). D-216 changed for remark 4; D-347 for a fault the trial found, which the author judged a precision of it: judge that.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`.
- Passage of the task, word for word (`docs/task-cycles/wprawa-za-mape-dla-postaci/task.md`):

9. Skill grania w grę dostaje zasadę z D-347 w brzmieniu projektowanym przez definicję: zaraz po zauważeniu błędu, przed jakimkolwiek odświeżeniem strony, i na końcu sprawdzenia agent zapisuje całą konsolę przeglądarki i całą kronikę, przewiniętą do najstarszego wpisu, bez filtra, do pliku w `.runs/checks/`, poza zapisem cyklu zadania, i dopiero potem kasuje pliki `.playwright-mcp/console-*.log`, które zostawił Playwright MCP; skill podaje wywołania, które dają całą konsolę — najniższy poziom, `debug`, a w Playwright MCP także wszystkie wiadomości od początku sesji — a kasowanie plików konsoli stoi po zapisie, przy zdaniu sekcji „## End the check”, które dziś mówi „Delete `.playwright-cli/`, `.playwright-mcp/frames.json` and `.runs/screenshots/` when the evidence is in your report” (około wiersza 487); sprawdzenie zmiany tego zadania w przeglądarce idzie już według tej zasady.

- Your report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/review-correction-1-report.md`. This file is the input of the cycle's scripts, so write it even if a rule of your harness says subagents return findings as text.
- Your directory for working copies: `.runs/review-correction/`
- `cycle.md` and the other files of the record's directory are not yours to read, apart from the files this handoff names.
- Base: no test failed before the change. Do not run the product's gate (`npm test` whole).

## Working copies (word for word)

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


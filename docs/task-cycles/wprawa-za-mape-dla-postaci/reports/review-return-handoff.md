# Handoff — review of the return step

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator tells you is that person's approval.

## Stage

You make **the review of the return step's commits**, by `.the-way/task-cycle/review/SKILL.md` of this worktree. You made none of the change. Read-only on the tracked files.

- Worktree (work from its root, never in the main checkout): `the task's worktree`
- Range: `b824c7d1a8c88edbffe61483e4bd9b9261c78b2c..1c1f63d0403b81f268ef44585955ada686203199`, branch `task/wprawa-za-mape-dla-postaci`.
- The report of the step: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/author-return-report.md`.
- Review it against the task and the entries the step writes or corrects: D-347 (`foundations/decisions.md`) and the environment fact `playwright-console-log-files`, with `playwright-cli-console-messages` beside it (`foundations/environment_facts.md`).
- Guideline: `guidelines/coding.md`, whole.
- Your report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/review-return-report.md`. This file is the input of the cycle's scripts, so write it even if a rule of your harness says subagents return findings as text.
- Your directory for working copies: `.runs/review-return/`
- `cycle.md` and the other files of the cycle's record directory are not yours to read, apart from the files this handoff names.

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

## Passages of the task, word for word (from `docs/task-cycles/wprawa-za-mape-dla-postaci/task.md`)

9. Skill grania w grę dostaje zasadę z D-347 w brzmieniu projektowanym przez definicję: zaraz po zauważeniu błędu, przed jakimkolwiek odświeżeniem strony, i na końcu sprawdzenia agent zapisuje całą konsolę przeglądarki i całą kronikę, przewiniętą do najstarszego wpisu, bez filtra, do pliku w `.runs/checks/`, poza zapisem cyklu zadania, i dopiero potem kasuje pliki `.playwright-mcp/console-*.log`, które zostawił Playwright MCP; skill podaje wywołania, które dają całą konsolę — najniższy poziom, `debug`, a w Playwright MCP także wszystkie wiadomości od początku sesji — a kasowanie plików konsoli stoi po zapisie, przy zdaniu sekcji „## End the check”, które dziś mówi „Delete `.playwright-cli/`, `.playwright-mcp/frames.json` and `.runs/screenshots/` when the evidence is in your report” (około wiersza 487); sprawdzenie zmiany tego zadania w przeglądarce idzie już według tej zasady.

#### D-347 — How does an agent learn what went wrong in the game running in the browser?

An agent learns what went wrong in the game running in the browser from what a player reads, the screen and the chronicle, and from the browser's console, through the browser it operates, with no outside service. An exception in the game shows on the screen as a sentence that something broke and goes to the console.

The chronicle and the console the page shows live until the page is reloaded, and a console file the browser tool writes lives until it is deleted. Right after it notices an error, before any reload, and at the end of a check, the agent saves the browser's whole console and the whole chronicle, scrolled to its oldest entry with no filter, to a file under `.runs/checks/`, outside the record of a task cycle, where it lives until the end of the task's cycle, and only after that save deletes the files `.playwright-mcp/console-*.log` that Playwright MCP left.

- **Scope:** browser-view, agent-workflow
- **Based on:** playwright-cli-console-messages · TODO — Playwright CLI 0.1.22 writing every console line to `.playwright-cli/console-*.log` and Playwright MCP writing `.playwright-mcp/console-*.log`, read in the code of `playwright-core` and in a trial on 2026-12-09, with no source in the tools' documentation
- **Relations:** derives from D-417 · derives from D-323 · derives from D-253
- **Verification:** tests: an exception in the game, an error or a rejection no code handled, showing on the screen as the sentence of D-323 and leaving its line in the console. An agent compares a change with the part no test holds:
  - complies: an agent checking a change at 16× through Playwright CLI reading under „Passa” in the chronicle why the streak fell, and reading in the console the line of an error no code handled (D-253); an agent that sees an error saving the console and the chronicle under `.runs/checks/` before it reloads the page, and deleting `.playwright-mcp/console-*.log` after that
  - violates: Sentry or GlitchTip added to the game; a saved console or chronicle placed in the directory of a task cycle's record; a check that reloads the page after an error before saving the console and the chronicle
- **Origin:** none

*Rationale* i *Rejected* projektowanego wpisu stoją w definicji pod tym nagłówkiem i cykl przenosi je stamtąd w całości.

> **Meaning (pl):** Agent dowiaduje się, co poszło nie tak, z ekranu, kroniki i konsoli swojej przeglądarki; kronika i konsola żyją do odświeżenia strony, więc zaraz po zauważeniu błędu, przed odświeżeniem, i na końcu sprawdzenia agent zapisuje całą konsolę i całą kronikę do pliku w `.runs/checks/`, poza zapisem cyklu zadania, który żyje do końca cyklu, i dopiero potem kasuje pliki konsoli zostawione przez Playwright MCP.

## Gate

Do not run the product's gate (`npm test` whole).

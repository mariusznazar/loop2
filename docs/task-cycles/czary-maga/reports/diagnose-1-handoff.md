# Handoff — diagnosis of a possible defect of the saved game's load (task `czary-maga`)

You diagnose; you change no tracked file of the worktree and make no commit. Dispatched as a stage agent of the cycle (read-only on the product).

## The question
During slice 15's walk the executor composed a fight with the program rule „Zawierucha” (`gale`) and a second rule „Iskra” (`spark`), and the game's own result for it was refused by `loadSavedGame` with the reason `shape` (a save the game wrote must load: D-386; it would show to a player as the message „Zapis był uszkodzony”). Cause NOT verified. The executor's description and reproduction: `.runs/task-cycles/czary-maga/reports/executor-15-report.md`, section "Problems as observed" 2, and the script `.runs/task-cycles/czary-maga/reports/executor-15-walk-compose-fight.mjs` (set the gale scenario's second rule to `spark`; run `node <script> gale <out.json>` after `npm run build`; read the script to see how it composes the state and loads it).

Find out, with evidence you ran: (1) whether the refusal reproduces at commit `7fa2ad55` (the head of slice 15); (2) exactly which check of the load (`src/browser/sim/saved-game.ts`) refuses and for which value (name the function, the line, the value); (3) whether the game's own code wrote a state the load must accept (a defect of the game or of the load) or the composed state is one the game could not produce (a fault of the script); (4) the smallest change that fixes a real defect — described, not made — and which slice's code it belongs to (slice 5: the state of the spells and the load; slice 7: the load's verbs of combat; slice 10: the combat spells; slice 24: Rozbłysk and the order of the turn) and the test that would catch it.

## Where you work
- The worktree `the task's worktree` (branch `task/czary-maga`, head now at or after `7fa2ad55`; another agent may commit there while you work — do not touch the worktree's files). Make your own working copy: a git worktree of the commit `7fa2ad55` in `.runs/diagnose-1/` of the worktree (never in the system's temporary directory), give it `node_modules` as a directory junction to `the main checkout of the repository/node_modules` (never remove it recursively: `rmdir` the junction itself first, then `git worktree remove --force` and `git worktree prune`), build there (`npm run build`).
- Never run the product's full gate (`npm test`).
- Report: `.runs/task-cycles/czary-maga/reports/diagnose-1-report.md` (name begins with the role): the answers (1)-(4) with the commands and their output, **Unread material:** and **Searches not found or unclear:** (each or `none`). Return a two-line summary and the path.
- `cycle.md` and the other record files are not yours to read, except those named here.
- Read, before you reason about the load: `guidelines/coding-saved-game.md` whole; D-386 and D-206 whole in `foundations/decisions.md` (search `D-386`).

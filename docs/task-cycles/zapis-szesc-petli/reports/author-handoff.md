# Handoff — author of the whole change

Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Send questions to the orchestrator (return `questions`), never to a human.

- Worktree (your root; run every command from it): `the task's worktree`, branch `task/zapis-szesc-petli`, base `7978253b1`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole. Your variant: "the whole change as the one author".
- Foundation step: you write the entries the task carries. Read `.the-way/task-cycle/skill/foundation_step.md` whole, and an element's `SKILL.md` when you write an entry of that element, at the path that file gives.
- Frozen task: `.runs/task-cycles/zapis-szesc-petli/task.md` — read it whole. No spec, no plan.
- Your directory for working copies: `.runs/author/`.
- Report: `.runs/task-cycles/zapis-szesc-petli/reports/author-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, apart from those named here.

## Answers of the cycle's start

- Trust boundary: yes — network, `src/server/**`. The save route will unpack a body from the network; every review checks crafted input there.
- Irreversible operation: none. Deploy nothing and send nothing to any server other than your local game.

## What you read

- Decisions (`foundations/decisions.md`), each entry whole: D-104, D-112, D-204, D-206, D-207, D-208, D-356, D-399; from the index, as binding sentences: D-07, D-117, D-230, D-323. The task's *Decisions in play* says what changes in each; D-208 needs its verification, rationale numbers and rejected way brought in line. Open further entries as the method and "Reading the foundation" give.
- Invariants (`foundations/invariants.md`): `account-mutation-request-guards` (changes), `browser-failure-report`, `uncaught-failure-game-state`, `previous-save-slot`, `saved-state-http-exchange`, `account-client-requests`, `account-client-outcomes`, `account-save-sqlite-store`.
- Environment facts (`foundations/environment_facts.md`): `fetch-keepalive-body-quota`, `visibilitychange-hidden-last-event`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-api-client.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-http-application.md`, `guidelines/coding-database-access.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`.
- For the real-browser trial and any local run: `.claude/skills/loop2-play/SKILL.md`.
- To change: `.claude/skills/loop2-deploy/references/troubleshooting.md`, part "Rollback and the accounts" (task, point 14).
- Earlier measurement scripts and raw results, reading only (outside your worktree, do not change them): `.runs/zapis-szesc-petli/` (browser close probes for Chromium and Firefox, an old-server probe, route probes). They are probes, not product code.

## Numbers of new decisions

New decisions are numbered from D-1700. Two other cycles run beside this one (new numbers from D-1690 and from D-1675) and may change the same foundation files; keep your edits of foundation entries to what this task needs.

## The task's points that need a check beyond tests

- Point 13: a lasting test holds that the database stays at schema version 6 and a game over 64 KiB lies in it as a string; besides, one trial on a built copy of the code from before the change (commit `7978253b1`, made in your working-copy directory) against a database with a packed game. Put the result in your report; the request's description carries it.
- Point 15: the trial in a real browser on the local game, in Chromium and in Firefox: a large account saves, closes the tab and after opening loads the same state, in Firefox through closing the tab too. One browser at a time, headless, and only with at least 6 GB of memory free.

## Rules of this computer and this repository

- The repository is public: no private paths (no absolute path of this computer, no path or title of a private note) in commits, code, tests or foundation entries.
- Before every test run and every build, check that at least 5 GB of disk is free.
- Tests run in 2 processes (`--test-concurrency=2` or the runner's equivalent).
- Wait for a result by a loop that checks for it, not by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <main checkout>/.runs/heavy/heavy.py -- <command>`.
- Break code on purpose only together with the test that is to catch it.
- Never run the whole set of tests, nor the whole directory `tests/sim` or `tests/view`, on this computer. Run the test files your change touches or can break. GitHub runs the full set at the request; the orchestrator orders it.
- Do not push and do not open a request.
- Commit by path (never `git add -A`), messages in English in the form of the repository's history.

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

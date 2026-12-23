# Handoff — the one author

You act on the delegation of the person who asked for this task cycle. You make the whole change as
the one author, the foundation step included, and return before any review.

- **Worktree (work from its root, never from the main checkout):** `the task's worktree`, branch `task/serwer-i-kopie`, base `80866e7caeca983353a15b8686414ff88d9f0a3f`.
- **Method:** `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole. For the foundation step also read `.the-way/task-cycle/skill/foundation_step.md` whole.
- **Frozen task:** `.runs/task-cycles/serwer-i-kopie/task.md`. Read it whole. No spec and no plan.
- **Your directory for working copies:** `.runs/author/`.
- **Your report:** `.runs/task-cycles/serwer-i-kopie/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). The other files of `.runs/task-cycles/serwer-i-kopie/` are not yours to read, save this handoff and `task.md`.

## Answers of step 4 of the cycle

- Trust boundary: yes — network, `src/server/**`. The reviews check crafted input there.
- Irreversible operation: none.
- No open design choice, no reserved choice.
- Checks failing on the base: none.

## Working copies (word for word from the cycle)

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

## What to read

- Foundation, decisions (read by "Reading the foundation" in `.the-way/elements/common/way_of_working.md`): D-05, D-10, D-99, D-102, D-103, D-105, D-109, D-111, D-114, D-137, D-157, D-159, D-204, D-207, D-209, D-222, D-223, D-228, D-230, D-248, D-252, D-286, D-323, D-355, D-399, D-402, D-425, D-546. Open more where the work shows a need and name the reach.
- Invariants: account-attempt-limits, account-attempt-tracking, account-message-limits, password-reset-verified-email, password-reset-link, account-startup-configuration, account-save-sqlite-access, account-database-schema, previous-save-slot, saved-state-http-exchange, account-client-outcomes, public-file-access, account-server-express-http, function-and-file-size — and others of the parts account-server and browser-view that your work reaches.
- Part map: the entries of account-server, browser-view, agent-workflow, product-foundation. Glossary: the terms the work uses. Environment facts: `mikrus-tunnel-outbound-tcp`, `local-storage-lasting`.
- Guidelines, each whole when your work reaches its part or kind: `guidelines/coding.md`, `guidelines/coding-http-application.md`, `guidelines/coding-database-access.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-account-policy.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (before changing a file of the part browser-view). The styleguide's example of the order of work is an example, not a rule for your order.
- To run the game in a browser: `.claude/skills/loop2-play/SKILL.md`.

## Rules of this run

- **Numbers of new decisions:** from D-660 to D-679, no other. Sessions of other tasks run in parallel (crafting, spells, a review page, landscapes, mage and wolf) and share `foundations/decisions.md`; keep your edits of that file to the entries the task needs.
- **Fact from the day advisor, 2026-12-23:** the people who play loop2 are Mariusz and one person besides him (Mariusz's words: „jedna osoba poza mną jak na razie”). Write the rationale of D-137 and D-223 by this fact. At the owner panel keep the sentence that the day advisor accepted the risk and that Mariusz has not confirmed it: he gave the number of players, not an acceptance of the risk.
- **Production server:** change nothing and run nothing on it, reading included. The reading of the public address after the deployment is left to the advisor; do not do it.
- **Tests:** you may run Node tests in the background without asking, one run at a time. Do **not** run the whole gate (`npm test`) on this computer; CI on the request is the gate. Focused tests and the checks of your own files are yours to run.
- **Memory is scarce on this computer:** one browser at a time, only with at least 6 GB of memory free (check before opening), closed at once after use. Long runs go through `run_in_background`.
- **Questions:** return them to the orchestrator; you do not ask the human and you message no other session.
- Item 10 of the task asks you to check the sentence about scrollbars in a browser before writing it, and to write what you saw where the check shows otherwise.
- Item 11 changes the user interface: check the states in a browser and report them as the method gives.
- Item 15: every change of a skill stands the same in `.claude/skills/` and `.agents/skills/`.
- Commit messages in English, in the style of the repository's history; stage files by path (`git add <file>…`), never `-A` or `.`. Do not push.

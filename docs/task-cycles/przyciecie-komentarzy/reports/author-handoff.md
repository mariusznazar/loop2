# Handoff — one author, task przyciecie-komentarzy

You are the one author of this change (`the-way-author`), stage `make-change`, variant "the whole change as the one author". The person who requested this cycle has delegated intermediate choices to the orchestrator; never label an answer as that person's approval. Questions go back to the orchestrator as `questions` in your return; there is no human in this cycle until the request.

## Where and what

- Worktree (work only from its root): `the root of the task's worktree`, branch `task/przyciecie-komentarzy`, base `90de073b`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole, then each file it names only when its step or variant comes. Also read `.the-way/task-cycle/skill/foundation_step.md` whole for the foundation entries (the change of D-82; use the project skill `the-way-record-decision` method, i.e. `.the-way/elements/decisions/SKILL.md` as foundation_step.md gives the path).
- Frozen task, read whole: `.runs/task-cycles/przyciecie-komentarzy/frozen-task.md` (original path inside the record only; the document is in Polish, answer in English). It holds items 1–5 of *To do*, the acceptance criteria, Q0–Q3 with their answers, *Settlements to record* rows 1–3.
- Report path (write your full report there; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it): `.runs/task-cycles/przyciecie-komentarzy/reports/author-report.md`. Do not read `cycle.md` or other files of the record directory.
- Your directory for working copies: `.runs/author/`.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

## Reads (named by the orchestrator)

- Foundation entries by identifier, from `foundations/decisions.md`: D-28, D-82, D-362, D-425, and the pattern decisions D-34, D-35, D-36, D-37, D-113, D-114, D-115, D-116, D-117, D-162, D-213, D-437, plus D-44, D-411, D-507 for item 5. Select the rest of the foundation for the parts you touch as "Reading the foundation" in `.the-way/elements/common/way_of_working.md` gives (parts: browser-view, simulation, account-server, balance-tools, product-foundation; `foundations/part_map.md`).
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`, and the guideline of each pattern kind you edit: `guidelines/coding-simulation-module.md`, `coding-saved-game.md`, `coding-content-data.md`, `coding-browser-module.md`, `coding-http-application.md`, `coding-password-hashing.md`, `coding-database-access.md`, `coding-session-store.md`, `coding-account-policy.md`, `coding-browser-api-client.md`, `coding-mail-sending.md`, `coding-balance-instrument.md`. Also `.the-way/product-guidelines/coding/template.md` (the "Comments" rule of the template; point "Comments" of "What each section carries") — the wording of `### Comments` follows it.
- Also read before any script: `the author's own rule file on writing scripts` (line endings, console encoding).

## What to make

All of items 1–5 of *To do* in the frozen task, with the acceptance criteria:
1. `### Comments` in `guidelines/coding.md`, with the fields the task gives (Decision D-28, Invariant `none`, Good/Bad sentences word for word from the task, template text in Polish as the task says, loop2 sentence).
2. D-82 narrowed as the task lists, and `guidelines/testing.md` "Where the expected value comes from" changed as the task lists. Run `python -B .the-way/elements/common/foundation_check.py` and fix the `decision:` lines of tests it reports for a sentence that no longer exists.
3. The comments of the 12 pattern files, 4. of the five most-changed files, 5. the three small items of the PR — comments only; code stands character for character (verify with a comparison of the code with comments stripped, or of the compiled output, and report the method). Do not remove a reasoning (“why”) comment; keep short why-comments inside function bodies that already satisfy the rule; keep the comments the task names as exemplary in `maps-screen.tsx`. A comment may not refer to a task document of a plan, a note outside the repository (D-362).
- The five guideline files together stay at or under 120 000 tokens (characters ÷ 2.5) — at base they stand at about 119 916 — so measure; find the check/limit in the repository (search `120 000` / `slice_size`), and make the new rule short enough, or tell the orchestrator what you found.
- Size gate D-425 does not count comments; no code change.

## Checks you run and do not run

- Run focused checks only: `node --check` / `npx tsc` or `npm test -- <file>` on the touched test files and the checks of foundation (`foundation_check.py`, `.the-way/instruction-files/check_instructions.py`), lint on touched files. If `node_modules` is missing, `npm ci` in the worktree first.
- Do NOT run the full gate (`npm test` as a whole); its run is the orchestrator's and waits for a signal.
- Commit by path (`git add <path>...`, never `-A`, `.` or `-a`), English messages in the style of `git log`, commits in sensible steps (rule+decision+testing guidelines; then files by groups). Commit the final state; leave a clean worktree.

## Report

Per `change/SKILL.md`: status, commits, checks with command and exit code, own-work check, **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, working copies line. Return status, commits, one-line check result and the report path.

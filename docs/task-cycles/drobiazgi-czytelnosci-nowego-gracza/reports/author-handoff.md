# Handoff — the one author of the change (stage: the whole change as the one author)

You are the one author (`make-change`, variant: **the whole change as the one author**) of one task of
the task cycle of the-way, for the product loop2. The person who requested this cycle delegated the
intermediate choices to the orchestrator; the orchestrator's answers below are not the human's approval.

## Where and what

- Worktree (work only here, from its root): `the task's worktree (the repository root)`, branch `task/drobiazgi-czytelnosci-nowego-gracza`, base commit `214ed124e42e8e5c03ba7a1c0131da8728fe823d` (origin/main). `node_modules` is installed (`npm ci`) in the worktree; `.the-way` is populated at the pinned commit `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`.
- Method of your stage: read `.the-way/task-cycle/change/SKILL.md` whole. Read a file it names (for example `.the-way/task-cycle/change/ui_check.md`, `.the-way/task-cycle/change/walkthrough.md`) only when the step or variant that names it comes.
- The task (frozen, read it whole): `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/task.md`. It is the change's required outcome: five points under *To do*, one acceptance criterion, four settled questions, seven *Decisions in play*, four *Settlements to record*.
- No spec and no plan exist: the orchestrator judged that the task leaves no open design choice. Point 5 names the ways open to you (position of the hint, order of layers, hiding the hint while the field is open); choose by the foundation's own rules (D-482: the hint lies in a frame over the screen, at the element it speaks of, and moves nothing) and name the choice in your report. The hue of the new background role of point 1 is yours to choose inside the settled bound (outside every signal colour, contrast of D-42 checked by the invariant's test).
- If you meet an open design choice that the task and the foundation do not settle, or the change proves too large for one agent, return `returned` with a report and no code, as `make-change` gives.
- The foundation step is yours: you write the entries the task carries, with the code, as `.the-way/task-cycle/skill/foundation_step.md` gives (read it whole; read the `SKILL.md` of an element, at the path it gives, when you write an entry of that element; write the entries only through the-way's element skills as that file and the product's AGENTS.md require, read from `.the-way/…` by path, never as personal skills). The return step comes later and is not yours now.
- The product's order of work for a user-interface change is the styleguide's example of the order of work in `guidelines/styleguide-browser-view.md`; read it as an example.

## Answers of step 4 of the cycle

- Trust boundary: no (none of the files the change touches is on the trust-boundary list of `browser-view` or `simulation` in `foundations/part_map.md`).
- Irreversible operation: no. Check that no saved-game format changes; an Understanding key that was never revealed before stays what it was.
- Class: you are the one author of class `same`.

## What you read (selected by the orchestrator)

Guideline files, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`. Also, for the walk through the running game: `.claude/skills/loop2-play/SKILL.md`.

Foundation: the parts you touch are `browser-view` and `simulation` (`foundations/part_map.md`, whole). Run `python -B .the-way/elements/common/decision_index.py --output .runs/author/index.md` with `--section` for each of "Look of the browser view: styleguide, controls, pictures and fonts", "Browser view: screens, navigation and their code", "Discovery and the Understanding", "Screen of a map run and the end-of-run window", "Tutorial", "Screen Mapy and Siedziba" (the exact headings are those of `--sections`), `--part browser-view` and `--part simulation`, and `--decision` for D-40, D-42, D-120, D-121, D-122, D-128, D-195, D-280, D-287, D-312, D-313, D-331, D-368, D-447, D-480, D-482; read the index and open whole the entries the change touches, goes against or answers otherwise (with their *Rejected*), the entries your tests alter, and the ones the task names. Invariants: `design-token-contrast`, `browser-view-token-values`, `design-token-sources`, `first-exploration-discovery`, and every other invariant whose *Part* names `browser-view` or `simulation` that a test you alter cites or that the change reaches. Glossary entries of the terms you use. After the code is settled, make the search of the foundation (step 2 of "Reading the foundation" in `.the-way/elements/common/way_of_working.md`) for every place that still says what the change altered: the button "Dodaj regułę z tym", `ADD_RULE_REASON`, the Understanding's "Wytwórz", the hint's colour, the screen Postać's frame.

## Working rules of this cycle

- Do not run the product's whole gate (`npm test`) — on this computer only one full gate runs at a time and the day advisor gives its start; the gate is the orchestrator's and CI's (WAY-160). Run focused checks: the affected `node --test` files (for example `tests/view/*.test.mjs`, `tests/sim/*.test.mjs`, the files that name the removed button), `npm run build`, `npm run typecheck`, ESLint and Prettier on the changed files, `node tests/quality/eslint-size-rules.mjs`, the Python invariant tests your change touches (`python -B -m unittest` or as `guidelines/testing.md` gives), `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`. Each check in your report carries its command and exit code.
- A test that fails on the base too and is not yours is named with its result on the base (`make-change`).
- Write the screenshots you show the human to the place the product's foundation settles for screenshots (the section "The gate, test tools and the local start" of the decision log gives it), never into the repository; name the place in your report. Close the browser you opened.
- Commits: English messages in the style of the repository's log, files added by path (`git add <path> …`, never `git add -A`, `.` or `git commit -a`); commit all your work before returning; leave no uncommitted file. Do not push. Do not touch the task's line in the backlog or anything outside the worktree.
- The files of the cycle's record other than this handoff and the frozen task (`cycle.md`, other agents' handoffs, reports and findings) are not yours to read.
- The acceptance criterion of the task asks the request's description to say what the earlier "Wytwórz" changes in the course of the game (which trees of crafting skills and at which discovery they come now). Collect that in your report: run the game's data or the Understanding's code to find, for each crafting skill tree the Understanding knows, the game minute and the discovery at which it enters now and at which it entered before (on the base), and put the comparison in your report.

## Report

- Write your full report to `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-report.md` (its name begins with the role, as the cycle requires; this file is the input of the cycle's scripts — `task-cycle/remarks_check.py` reads it — so the note of Claude Code on files named `report…` does not apply to it). If the harness refuses the write all the same, return the whole report as your answer.
- The report's sections as `make-change` gives them, including your own-work check, **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, **Defects left uncorrected** where the method names it, and the working copies line.
- Your return: status, commits, a one-line check result naming what failed or did not run, the report's path.
- Your directory for working copies: `.runs/author/` directly under the ignored `.runs/` of the worktree.

## Working copies (word for word from the cycle's skill)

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

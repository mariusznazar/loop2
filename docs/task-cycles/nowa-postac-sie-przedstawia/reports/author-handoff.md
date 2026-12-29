# Handoff — the one author

The person who requested this cycle delegated intermediate choices to the orchestrator. You are the one author of this change.

- **Worktree (work only here, from its root):** `the task's worktree`, branch `task/nowa-postac-sie-przedstawia`, base `a763c37425c2256070c8657d685d91ee9dce588f` (current `origin/main`, the cook included).
- **Method:** `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole.
- **Stage and boundary:** make the whole change with its foundation entries and tests, commit, return before review. No push, no request. The return step comes later.
- **Foundation step:** `.the-way/task-cycle/skill/foundation_step.md`, read whole.
- **Frozen task (read whole):** `.runs/task-cycles/nowa-postac-sie-przedstawia/task.md`. Its *Settlements to record* and *Decisions in play* bind. No spec, no plan.
- **Report:** `.runs/task-cycles/nowa-postac-sie-przedstawia/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- **Your directory for working copies:** `.runs/author/`.

## Answers of step 4

- Trust boundary: yes, as a precaution — the saved game's list of shown hints (`hints.shown`, `src/browser/sim/saved-game.ts`) gains accepted values. Keep its check against the data; the review checks crafted input there.
- Irreversible operation: no.
- No open design choice stands. Cook window, point 1: the dishes are not in the game, so the sentence is „**Tylko on** będzie gotował. Potrawy dojdą w jednej z następnych zmian gry.”

## What to read

- Foundation entries, each whole (`foundations/decisions.md`): changed by this work D-482, D-272, D-329, D-528; bearing on it D-120, D-122, D-126, D-127, D-206, D-310, D-520, D-521, D-523, D-524, D-526, D-529, D-530, D-536, D-541, D-560; and the *Rejected* of the four changed ones.
- Invariants (`foundations/invariants.md`, by heading): map-run-repeatability, simulation-randomness, simulation-isolation, simulation-inputs, content-identifiers, program-rule-pick, rule-state-from-pick, save-version, saved-game-reader, former-identifiers, player-save-isolation, browser-view-framework, browser-view-token-values, browser-view-focus-outline, design-token-contrast, design-token-sources, cross-part-imports, function-and-file-size, scene-picture-coverage, tracked-file-private-paths, tracked-file-private-names.
- `foundations/part_map.md`, parts `browser-view` and `simulation`; `foundations/glossary.md` whole.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `guidelines/coding-saved-game.md` if you touch the saved game. `src/browser/AGENTS.md`.
- Code to start from: `src/browser/sim/data/hints.ts`, `src/browser/sim/hints.ts`, `src/browser/view/tutorial-layer.tsx`, `tutorial-tracker.ts`, `tutorial-moments.ts`, `src/browser/sim/understanding.ts` (`outsideReason`, `reachOf`), `src/browser/sim/program.ts` (`judgeProgram`), `rule-conditions.ts`, `src/browser/view/send-card.tsx`, `send-lines.ts`, `maps-phone-bar.tsx`.
- UI check: `.the-way/task-cycle/change/ui_check.md` and `.claude/skills/loop2-play/SKILL.md`, on the computer and the phone layout.

## Running things on this computer (three sessions work at once; these bind, also for any run a script of yours starts)

- Before every test run and every build check the free memory; at least 5 GB must be free.
- Tests run in 2 processes at most (`node --test --test-concurrency=2`, the equivalent for other runners). Do not use `--free 10` and do not go to 6 processes.
- Every bigger batch of tests, `tests/quality`, `npm ci` and builds that take long go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for the result with a loop that checks for the end, never a fixed sleep.
- Do not run the full gate (`npm test`) locally: CI on the pull request is the final gate. Run the focused checks of what you changed.
- One browser at a time, headless (no window), only with at least 6 GB free; close it when done.

## Other work in flight

Two other branches (the pick of a thing in a rule, the things of the furnace) finish in parallel. Do not merge or read them; the orchestrator merges the target branch before the request and renumbers decisions then. Give new decisions the next free numbers of this branch's log.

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

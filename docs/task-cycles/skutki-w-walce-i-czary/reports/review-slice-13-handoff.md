# Handoff — review of slice 13

You review one slice of a task cycle of the-way, read-only, as an agent that did not make it. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, detached at 6971acd7, with `node_modules` installed. Other agents change other worktrees of the task at the same time.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole. Range: `8d514017..6971acd7` (slice 13 alone).
- Trust boundary: `assets/icons/**` — files taken from outside; check their content, source and licence.
- The executor's report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-13-report.md`. Its selection — the slice's section of the plan and what its *Read* names — stands below. The plan assigns: the environment facts and `icon-credits` (rows 22, 23) to the foundation stage made at the same time, the other stale pick lists to slice 12, made at the same time. Judge them as your method gives.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`, the ranges the section names.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-slice-13-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-slice-13/`.
- Memory: Node tests with at most 3 processes; 6 GB free before a whole test directory or a browser.

## Working copies (copied word for word)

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

## The slice's section of the plan (word for word)

### Slice 13 — „Żar” and „Szron” have their icons, their credits and their places in the pick of a rule

- **Goal:** Stage 3; waits for the merge of part 33 of `wytwarzanie-rzemieslnika` into this branch. `assets/icons/burning-embers.svg` (`https://game-icons.net/1x1/lorc/burning-embers.html`, „Burning embers icon”) and `assets/icons/frozen-orb.svg` (`https://game-icons.net/1x1/lorc/frozen-orb.html`, „Frozen orb icon”), both by Lorc, CC BY 3.0, are prepared as `assets/icons/whirlwind.svg` is: no black background, the shape in `#f4f4f5`, nothing that runs or refers outside. The data of „Żar” and „Szron” name them in place of the borrowed `whirlwind`. Each has its credit in `ICON_CREDITS` with the change „zmienione (bez tła, jasny kolor)”, and its line in the tests that hold authors, titles and icons by hand. In the pick of the editing of a rule the two cells stand after „Zawierucha” and before „Ucisk”, each with its price in brackets, and their descriptions under them; the order comes from the data, so the pick needs a test and no code. A file that cannot be fetched from its page is reported, never drawn. The walk, in both layouts: the cells, their descriptions, a rule with each spell, both icons on Wiedza and both credits.
- **Change:** `assets/icons/burning-embers.svg` · `assets/icons/frozen-orb.svg` · `src/browser/view/credits.ts` · `src/browser/sim/data/actions.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/view/spells-pick.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1517-1543` Program editor and the editing of a rule · `guidelines/testing.md:197-197` Trust boundaries, assets/icons/ · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:39-44` To do, point 2, the icons and the pick · `foundations/decisions.md:5284-5358` D-27 · Foundation entries, rows 20, 22 and 23 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-340` icon-credits · `assets/icons/whirlwind.svg` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` · `npm test -- tests/view/spells-pick.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · the walk · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · the merge of part 33 of `wytwarzanie-rzemieslnika` · Foundation entries, rows 20, 22 and 23

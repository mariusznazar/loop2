# Handoff — review of slice 13

You are the reviewer of one slice of a the-way task cycle, an agent that did not make the change. Your questions go to the orchestrator.

- Worktree (work from its root, read-only for the product: you change and commit nothing): `the task worktree`, branch `task/zaklinanie`.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of a slice. Read it whole, and a file it names only when its step comes.
- Range to review: `1cdf6fb6..7d2512cf`, slice 13 of `.runs/task-cycles/zaklinanie/plan.md`.
- The author's report: `.runs/task-cycles/zaklinanie/reports/executor-13-report.md`. The frozen task: `.runs/task-cycles/zaklinanie/task.md`.
- A junction you make to `node_modules` is removed (the junction alone) before you remove a worktree.
- Trust boundary: yes. Check crafted input at the boundary the slice touches (a saved game read from outside).
- Report: `.runs/task-cycles/zaklinanie/reports/review-slice-13-report.md`, its first line `PASS <sha>`, `FAIL <sha>` or `questions`. That file is the input of the cycle's scripts, so write it, with **Unread material** and **Searches not found or unclear**. Return to me only that first line, one line of checks and the path.
- Your directory for working copies: `.runs/review-slice-13/`. Other files of the record directory are not yours to read.

## Limits of this computer

- Before any test or build at least 5 GB of memory must be free; at most 2 test processes; never `npm test` whole. `npm run build` and `npm run typecheck` run directly once 5 GB is free; `tests/quality`, `npm ci`, Stryker and larger batches go through `python .runs/heavy/heavy.py -- <command>` in the background; a single test file runs directly.

## The executor's selection (what its handoff named)

## Your slice (copied word for word from the plan)

### Slice 13 — the four actions have their icons and their credits

- **Goal:** Four files in `assets/icons/`, all by Lorc, CC BY 3.0, prepared as `assets/icons/frozen-orb.svg` is — no black background, the shape in `#f4f4f5`, only `svg` and `path`, nothing that runs or refers outside: `candle-flame.svg` „Candle flame icon” (`https://game-icons.net/1x1/lorc/candle-flame.html`) for „Zaklnij płomykiem”, `flaming-arrow.svg` „Flaming arrow icon” (`https://game-icons.net/1x1/lorc/flaming-arrow.html`) for „Zaklnij żarem”, `ice-spear.svg` „Ice spear icon” (`https://game-icons.net/1x1/lorc/ice-spear.html`) for „Zaklnij szronem” and `sun.svg` „Sun icon” (`https://game-icons.net/1x1/lorc/sun.html`) for „Zaklnij ciepłem”. The data of the actions `enchantFlame`, `enchantEmber`, `enchantFrost` and `enchantWarmth`, in this order, name them with their titles in place of the icon of „Odnów”, which slice 6 lent them. Each has its credit in `ICON_CREDITS` of `src/browser/view/credits.ts` with the change „zmienione (bez tła, jasny kolor)”, taken from the source repository at the commit that file names. A file that cannot be fetched is reported, never drawn. The tests that hold titles, authors and icons by hand follow, and in `tests/view/spells-pick.test.mjs` the group „Czary” ends with the four cells after „Odnów”, each with its price „1 kieł wilka, 40 energii natury” in brackets and its description, with no note at the targets of the second step. `src/browser/view/scene-gathering.ts` holds the four kinds in its list of the actions whose end takes pieces out of the backpack, since each takes a fang. Quotations of D-290 and D-306 in the tests this slice changes follow the entries. The walk, in both layouts: the cells of the pick, the icon over the mage's head and in the rule, the four on Wiedza and the four credits.
- **Change:** `assets/icons/candle-flame.svg` · `assets/icons/flaming-arrow.svg` · `assets/icons/ice-spear.svg` · `assets/icons/sun.svg` · `src/browser/view/credits.ts` · `src/browser/sim/data/actions.ts` · `src/browser/view/scene-gathering.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs` · `tests/view/spells-pick.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:198-198` Trust boundaries, assets/icons/ · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening rules and the roles · `guidelines/styleguide-browser-view.md:1571-1596` Program editor and the editing of a rule · `.runs/task-cycles/zaklinanie/task.md:37-46` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:50-52` To do, point 2 · Foundation entries, rows 18, 19, 29 and 30 · `foundations/decisions.md:5320-5394` D-27 · `foundations/decisions.md:11568-11600` D-291 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-340` icon-credits · `assets/icons/frozen-orb.svg` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/`, files from outside the repository
- **Checks:** `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` · `npm test -- tests/view/spells-pick.test.mjs` · `npm test -- tests/view/scene-gathering.test.mjs` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 12 · Foundation entries, rows 18, 19, 29 and 30

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 18 — 18. D-306: the four actions among those whose target has no note — D-306
- Foundation entries, row 19 — 19. D-290: the four actions at the end of the group „Czary” — D-290
- Foundation entries, row 29 — 29. The titles of the icons `candle-flame`, `flaming-arrow`, `ice-spear` and `sun` on their pages
- Foundation entries, row 30 — 30. `icon-credits`: *Rests on* gains the four facts of row 29

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-290: `foundations/decisions.md:11599-11633`
- D-306: `foundations/decisions.md:11707-11725`
- D-27: `foundations/decisions.md:5322-5397`
- D-291: `foundations/decisions.md:11634-11667`

## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

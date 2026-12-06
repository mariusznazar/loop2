# Handoff — executor of Slice 1 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 8d62b254b5c2580dc39a080912bc2d7255695e2a. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-1/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-1-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- The two icon files of *Change*, `<file-of-row-20>` and `<file-of-row-21>`, are `trash-can.svg` (the icon of „Wyrzuć”) and `knapsack.svg` (the item of „Plecy”); their pages and titles stand in the report `.runs/task-cycles/sciany-drabiny/reports/foundation-report.md`, section "Facts of rows 20 and 21", which you may read, and in `foundations/environment_facts.md` (facts game-icons-trash-can-title and game-icons-knapsack-title).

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 1 — Tests of the two new icons and their credits

- **Goal:** The tests of the icons and of their credits hold the two icons the foundation step picked (rows 20 and 21 of Foundation entries: the icon of „Wyrzuć — {rzecz}” and the icon of the item of „Plecy”, whose files are named after their pages on game-icons.net), failing until Slice 6:
  - `tests/invariants/test_icon_credits.py`: the two files in its table of titles, each with the title its fact quotes, and in its table of authors where the page's author folder is not the author's name;
  - `tests/view/icons.test.mjs`: the two titles in `TITLES`; the changes of the two files in `CHANGES_OF` where they were taken from their pages with no background (as `hatchet.svg` was), else the common words; in `ITEM_ICONS` the item of „Plecy”, named „nosidło ze skóry”, last, after the toporek, and in `ACTION_ICONS` „Wyrzuć” with its icon right after the icon of „Zbierz” and „Obchód”, as the data will order them (Choice C10: „the item of „Plecy” is the last row of the items' data, after the toporek; the action `drop` stands right after `patrol` in the actions' data; the place and the slot `back` stand after the pockets”).
  This slice leaves `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs` failing; Slice 6 makes them pass, after Slice 2 adds the files and their credits and Slices 4 and 6 the data rows that name them.
- **Change:** `tests/invariants/test_icon_credits.py` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · Foundation entries, rows 20, 21 and 22 · `foundations/decisions.md:5024-5078` D-27 · `foundations/decisions.md:10670-10703` D-291 · `foundations/invariants.md:319-330` icon-file-content · `foundations/invariants.md:331-342` icon-credits · `foundations/environment_facts.md:427-432` game-icons-hatchet-title · `foundations/part_map.md:3-33` browser-view · `tests/view/icons.test.mjs:120-310`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_icon_credits.py` and `npm test -- tests/view/icons.test.mjs` run and fail only for the two icons, their credits and the two rows of data not standing yet · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries rows 20, 21, 22


## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 20. Environment fact `game-icons-<file>-title` of the icon of „Wyrzuć — {rzecz}”: the title its page on game-icons.net gives, quoted with the date read; the page picked as Choice C4 gives | environment fact — the cycle's | Choice C4; D-27; invariant icon-credits | Slices 1, 2 |
| 21. Environment fact `game-icons-<file>-title` of the icon of the item of „Plecy”, the same way | environment fact — the cycle's | Choice C4; D-27; invariant icon-credits | Slices 1, 2 |
| 22. Invariant icon-credits — *Rests on* gains the facts of rows 20 and 21; its check is `tests/invariants/test_icon_credits.py` | invariant (change) — the cycle's | Choice C4 | Slices 1, 2, 6 |

Where each row's entry stands:

- Foundation entries row 20 — environment fact game-icons-trash-can-title (file `assets/icons/trash-can.svg`)
- Foundation entries row 21 — environment fact game-icons-knapsack-title (file `assets/icons/knapsack.svg`)
- Foundation entries row 22 — invariant icon-credits

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:5024-5078 D-27`
- `foundations/decisions.md:10670-10703 D-291`
- `foundations/invariants.md:319-330 icon-file-content`
- `foundations/invariants.md:331-342 icon-credits`
- `foundations/part_map.md:3-33 browser-view`
- `foundations/environment_facts.md:427-432 game-icons-hatchet-title`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.

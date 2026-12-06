# Handoff — reviewer of Slice 2 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/review/SKILL.md`; read it whole, and a file it names only when its step comes. You made none of this change.
- What you review: Slice 2, range 18c211fb7003269d1fc6d6add5668a26b4061f45..39f88cd3fe20fad990c655171a778dd6ff874bc1.
- The author's report: `.runs/task-cycles/sciany-drabiny/reports/executor-2-report.md` (a set of claims to verify).
- Answers of the two questions at start: trust boundary yes — `src/browser/sim/saved-game.ts` and `assets/icons/**`: check crafted input at the boundary this slice touches, and the origin of any file taken from outside; irreversible operation none.
- No run of the product's full gate (`npm test` with no file). Focused runs are allowed. Put no file into the session's scratch directory or the system's temporary directory.
- Your directory for working copies: `.runs/review-2/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/review-2-report.md`; its first line is `PASS <sha>`, `FAIL <sha>` or `questions`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

Below stands the selection the slice's executor got, copied from its handoff; its working-copies paragraph binds you too, with your own directory.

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

### Slice 2 — The two icon files and their credits

- **Goal:** `assets/icons/` holds the two SVG files of the pages that the facts of rows 20 and 21 of Foundation entries name, each a light shape with no background drawn as the other files are (`path` elements, the attributes `xmlns`, `viewBox`, `d` and `fill` alone, the fill `#f4f4f5`), taken from the page's download as `hatchet.svg` was, and `ICON_CREDITS` in `src/browser/view/credits.ts` holds a credit for each: its author, its page on game-icons.net and its changes (`COLOUR_CHANGED` where only the colour changed). No data row names them yet: Slice 4 names the icon of „Wyrzuć” and Slice 6 the icon of the item of „Plecy”. The tests of Slice 1 keep failing until Slice 6; this slice's checks are those of the files at the trust boundary.
- **Change:** `assets/icons/<file-of-row-20>.svg` · `assets/icons/<file-of-row-21>.svg` · `src/browser/view/credits.ts` — each SVG named as the page of its fact names its file
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · Foundation entries, rows 20, 21 and 22 · `foundations/decisions.md:5024-5078` D-27 · `foundations/invariants.md:319-330` icon-file-content · `foundations/invariants.md:331-342` icon-credits · `foundations/part_map.md:3-33` browser-view · `assets/icons/hatchet.svg` · `src/browser/view/credit-lines.ts`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/invariants/test_icon_file_content.py` · `npm test -- tests/view/account-screen.test.mjs`, the section of credits still drawn · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1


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
- `foundations/invariants.md:319-330 icon-file-content`
- `foundations/invariants.md:331-342 icon-credits`
- `foundations/part_map.md:3-33 browser-view`

## What to return

As the method gives: the report's first line, findings with grades, the checks you ran with command and exit code, **Unread material** and **Searches not found or unclear** (each `none` where nothing), working copies, and the report's path.

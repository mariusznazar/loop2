# Handoff — correction 1 for the human's remarks on the request, task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Branch `task/katalog-przedmiotow`, head `d1a226367e12fbae5ef695a9086269d427a1a1d0`, the head of the open request https://github.com/mariusznazar/loop2/pull/194.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole; your variant, in the words of its table: "a correction for the human's remarks".
- The remarks: `reports/correction-1-remarks.md` of the record directory, `.runs/task-cycles/katalog-przedmiotow/reports/correction-1-remarks.md`. The remarks that ask for a change are those numbered 2 and 3 under **Fix or let through**; they bind. Remarks 1, 4 and 5 and the line on 6–14 ask for no change.
- You made none of the change before. Never rewrite or amend a commit; add commits.
- Entries of the foundation are written by following `.the-way/elements/decisions/skill/SKILL.md`; run `python -B .the-way/elements/common/foundation_check.py` after.

## The orchestrator's choices on the reach of the remarks

- Remark 2: every line that gives the wear of a worn piece as a number out of its limit takes a form whose words do not depend on the number, `{n}/{limit}` as the remark's examples give it („610/610 min”, „13/16 ciosów”): the weapon counted in pieces and every piece kept piece by piece, wherever those words stand. The sentence of the decision that fixes the words changes with it, and every other place that states the old form as what holds today. The refusal of a repair „za małe zużycie: {n} z 10 ciosów” (D-380) and counts with „z” that are no wear of a worn piece stay as they are.
- Remark 3: the preview of the branch „Szybki posiłek” reads its value with „do ” before it where the value is above 0, as „do 3 min skrócenia”; at no bought rank it reads „0 min skrócenia” as now. No other branch changes, the one about shortening the making included.

## Sources

- The frozen task `.runs/task-cycles/katalog-przedmiotow/task.md`: read the passages on the screen Postać, the chest and the branch about shorter eating, found by search.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md` and the other reports and handoffs of the record directory are not yours to read.
- Foundation entries, by identifier with their current ranges, each whole:

- D-199: `foundations/decisions.md:7745-7782`
- D-455: `foundations/decisions.md:13480-13491`
- D-461: `foundations/decisions.md:13564-13577`
- D-467: `foundations/decisions.md:13609-13622`
- D-471: `foundations/decisions.md:13707-13724`
- D-475: `foundations/decisions.md:13765-13778`

- D-379 (`foundations/decisions.md`, heading `### D-379`): the passages on „Szybki posiłek” and on the preview of a branch, found by search.
- `foundations/part_map.md`: the entry of the part `browser-view`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`.
- A search of the orchestrator, a starting point and not the full list: the words stand in `src/browser/view/gear-lines.ts`, `src/browser/view/character-gear.tsx`, `src/browser/character-screen.css`, `src/browser/sim/data/skills.ts`, `src/browser/view/character-skills.ts`; in tests under `tests/view/` (character-gear, character-gear-pick, character-gear-pieces, chest-pieces, gear-lines, hand-piece-words, team-lines, wearable-words, world-area, character-skills) and `tests/sim/` (actions, piece-wear); in `guidelines/styleguide-browser-view.md`.

## Answers of the start of the cycle

- Trust boundary: yes for the task — the load of a saved game, the reader of previous programs and `assets/icons/**`; the remarks ask for no change there. Irreversible operation: no.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): this computer is short of memory. Run the focused checks of what you change, one at a time and in the foreground.
- Do not push, open or edit a request, or deploy. No screenshot is pushed anywhere.

## Working copies

Your directory for working copies is `.runs/correction-1/` of the worktree. The rule, word for word:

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

## Report

Write your report to `.runs/task-cycles/katalog-przedmiotow/reports/correction-1-report.md` (an input of the cycle's scripts, so a file), as your method gives it for a correction: each remark as made and how, with the check that shows it; commits; **Defects left uncorrected**, **Other places that state what changed**, your own-work check, **Unread material** and **Searches not found or unclear**; your working copies. Return your status, your commits, a one-line check result and the path of the report.

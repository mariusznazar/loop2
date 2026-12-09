# Handoff — correction 1, for the human's remarks

You are the one author of this change, resumed for correction 1 of its open request (https://github.com/mariusznazar/loop2/pull/207). The delegation, the worktree (`.runs/worktrees/opisy-czynnosci-i-przedmiotow`, branch `task/opisy-czynnosci-i-przedmiotow`, head `7e924e040d53746564887455fab4fa047c3396b4`; the tree of its files is that of `acda13e7`, since the two commits after it only add and remove the record's copy), the answers of step 4 (trust boundary yes at `src/browser/view/descriptions-setting.ts`; no irreversible operation) and the rules of your first handoff (`reports/author-handoff.md`) stand. The remote target branch `main` stands still at `519f2329`, so nothing is merged. Your directory for working copies: `.runs/author-correction/`.

Stage: a correction for the human's remarks. Method: `.the-way/task-cycle/change/SKILL.md`, variant "a correction for the human's remarks" (read it whole, and `fix.md` or the file it names for the variant when the step comes).

The remarks bind and stand word for word in `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/correction-1-remarks.md` (read it whole). What they ask of the code, in short:

- Item 2 of the remarks is the only one that asks for a change: the picture of the scene in a map run, which your own walk found on a phone at 360 px "wider than its frame" (your report, the side observation under "Walk through the running product": `div.world-area` content 330 against a box of 318, `div.scene` 339 against 336, `div.scene-sheet` and the `img` of the scene spanning 287..543), is to be fixed in this request, though it is outside the task: "the picture must fit its frame at every width the game supports, the phone width of 360 px included, with no horizontal scroll and no clipped edge that the player would notice. Add a check that fails at 360 px without the fix (a measured width in the walk or a test, whichever the guidelines ask for)."
- Items 1 and 3 are let through and items 4–9 accepted: nothing to change for them.

How to go about it, as the orchestrator's selection (do not widen the correction to anything else):

1. Find first what is actually wrong, by measuring in the running game as `.claude/skills/loop2-play/SKILL.md` gives (read it again for the phone layout with touch): which element is wider than its frame, whether the page scrolls to the side, whether an edge of the picture is clipped, at 360 px and at the other widths the game supports (D-396 names them; the styleguide's rules on the layouts too). The play skill calls such a measurement "a sign rather than a verdict": judge what the player would notice, and say in your report what you found and from what the numbers come, before you change anything. If the numbers come from the picture's own design (a sheet wider than its frame by intent), say that and still meet the human's requirement: the picture fits its frame, no side scroll, no clipped edge a player would notice.
2. Before you change a picture or an effect of the scene, read `.claude/skills/loop2-scene-art/SKILL.md`. Read whole the rules of `guidelines/styleguide-browser-view.md` about the scene of a map run and the layout of the screen of a map run (the rule "The scene of a map run", which your first report says you read only by headings and by a search, and the rules about the phone layout the screen of a map run follows), and `src/browser/AGENTS.md`; read the decisions of the section "Scene" and of "Screen of a map run and the end-of-run window" through `.the-way/elements/common/decision_index.py` as your first handoff gives, each decision whole that the change alters or goes against; `guidelines/coding-browser-module.md` and `guidelines/testing.md` whole again where you write code or a test.
3. The check: `guidelines/testing.md` says which kind of check holds a layout; a test on a document imitation does not show widths (D-88 puts layout and touch with the browser check). Choose by the guidelines, say why, and make it fail at 360 px without your fix and pass with it (a measured width in the walk, recorded with its method and numbers in your report, or a test, or both where the guidelines ask for both). Show the fixed screen in a screenshot at 360 px and at the computer width where the product's foundation settles a place for it, as `.the-way/task-cycle/change/ui_check.md` gives.
4. A fix that changes what a foundation entry or a rule of the styleguide says about the scene's size or fit is made in the same correction with its entry, through the element's `SKILL.md` as `.the-way/task-cycle/skill/foundation_step.md` gives; an entry the cycle writes goes to the report marked `the cycle's`. Where the fix needs a choice that no source settles and that the foundation would need as an entry, return `returned` with no code, as your first handoff says.
5. The gate: CI on the request is the final gate; run no full `npm test`. Focused checks: the node tests of `tests/view`, `tests/sim` and `tests/balance`, typecheck, build, ESLint and Prettier on the changed files, the size run, the foundation check and the instruction check, and by name the tests of `tests/quality/` and `tests/invariants/` whose subject a changed file belongs to (including every list of test files the new test must join — the correction before this one missed one); each with its command and exit code.

## Working copies (first paragraph of the cycle's rule, word for word)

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

Report: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/author-correction-report.md`; this file is the input of the cycle's scripts (`task-cycle/remarks_check.py`). It holds, as the method gives, what you did for each remark, the checks with command and exit code, your own-work check, **Defects left uncorrected**, **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the walk through the running game with its numbers, the screenshots' address and the working copies line. Return the status, the commits, a one-line check result and the report's path.

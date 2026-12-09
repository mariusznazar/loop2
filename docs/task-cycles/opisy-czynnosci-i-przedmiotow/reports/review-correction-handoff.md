# Handoff — the review of correction 1

You are the reviewer of the whole change, resumed for the review of correction 1 of its open request (https://github.com/mariusznazar/loop2/pull/207). The delegation, the worktree (`.runs/worktrees/opisy-czynnosci-i-przedmiotow`, head `7e924e040d53746564887455fab4fa047c3396b4`, whose files are those of `acda13e7`), the answers of step 4 and the rules of your earlier handoffs stand. Your directory for working copies: `.runs/review-correction/`.

Stage: the review of a correction, with `.the-way/task-cycle/review/SKILL.md`, "the remarks in place of a findings file". The remarks bind and stand word for word in `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/correction-1-remarks.md`. The author's report of the correction: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/author-correction-report.md`.

What is unusual: the correction has **no commit and no range**. The only remark that asks for a change, item 2, asks that "the picture of the scene in a map run" be made to fit "its frame at every width the game supports, the phone width of 360 px included, with no horizontal scroll and no clipped edge that the player would notice", with a check that fails at 360 px without the fix. The author measured the running game and answers with evidence that there is no fault in the picture: the numbers "339 against 336" that its first walk reported come from the transparent frame of the mage standing at the right edge of the forest, the picture is whole in its place at 19 widths from 360 to 1920 px, nothing scrolls to the side, and the check it offers is the 360 px measurement of the walk (its script stands in the report), which it showed to catch a crop of 9 px on each side when it broke the phone margin of `.scene-place` for a moment. So the author changed no file, and this review's whole question is whether that answer holds — not whether code is correct.

Judge from your own measurement, not from the report's: in the running game as `.claude/skills/loop2-play/SKILL.md` gives (`npm run local`, a made-up account, a map run; Playwright CLI, the phone session at 360 × 740 with touch and a computer session), measure at 360 px and at least four other widths the author names (375, 706, 707, 1280): whether the page scrolls to the side, whether any edge of the scene's picture or of anything the player would see is clipped or crosses its frame, and what is wider than its frame at the moment the first walk measured it (`div.world-area`, `div.scene`, `div.scene-sheet`, the `img` of the scene); read the sprite sheet of the mage as the report says to confirm the figure itself is not cut; and run the author's 360 px script once on the code as it stands and once with the phone margin of `.scene-place` in `src/browser/run-screen.css` set to 0 (restore the file afterwards, and say that `git diff` is empty), to confirm that the check fails without a fit. Read the rule "The scene of a map run" of `guidelines/styleguide-browser-view.md` whole and D-349 whole to judge whether "slight crop of the sides only where pixels are missing" covers what you find. Say in your report: whether there is a fault the human's remark means (a picture wider than its frame that a player would notice); whether the check is adequate as "a measured width in the walk", given that `guidelines/testing.md` and D-88 put layout with the browser check; and whether anything in the first request description that you can see (it said "the picture of the scene in a map run is a few pixels wider than its frame (339 against 336 pixels)") needs correcting. The report's first line is `PASS <head sha>` where the author's answer holds, `FAIL <head sha>` where there is a fault the remark means or the check does not do what the remark asks, with the finding graded as the method gives.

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

Report: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/review-correction-report.md`; this file is the input of the cycle's scripts (`task-cycle/remarks_check.py`). Include your checks (command and exit code), measurements with their numbers, **Unread material**, **Searches not found or unclear** and the working copies line. Return the first line, status, a one-line check result and the path.

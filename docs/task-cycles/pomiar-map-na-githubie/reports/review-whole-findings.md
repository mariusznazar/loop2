# Findings of the review of the whole change (head 6e92fb956), in the reviewer's words

## Blocking
## Important

1. **The 15-minute rule closes the fallback for a day when GitHub does not work, and the author's report says a qualification stands there that does not** — `.claude/skills/loop2-balance/SKILL.md:590-591` (and the byte copy in `.agents/skills/loop2-balance/SKILL.md`). Blocking, within the task (To do 3.2). Slice: none (no plan).
   - What is wrong: line 585 sends a measurement to this computer "where GitHub does not work". Lines 590-591 then say, with no exception, "A measurement on this computer that runs longer than 15 minutes is stopped by the session and ordered on GitHub." On a day GitHub is down, a session that obeys both stops its run after 15 minutes and orders it on the service that does not work.
   - Why it matters: the local route is kept as the second way for that case, and there it cannot finish the usual measurement. The task's own figure for a short check of changed maps on this computer is up to 28 min 57 s, and the merge of a new or changed map waits for that check.
   - Evidence: `grep -n "GitHub works\|does not work"` on the skill gives line 585 alone, and `git log -S"where GitHub works"` finds no commit that ever held the words. The author's report lists under "Choices" the addition "'where GitHub works' on the 15-minute rule", so the author saw the gap and believes it closed.
   - The task's sentence has the same gap when read literally; that makes the defect mandated, not absent. Smallest fix: "... is stopped by the session and ordered on GitHub, where GitHub works."

## Minor

1. **A full measurement when GitHub is down has two answers** — `.claude/skills/loop2-balance/SKILL.md:585` and `:589`. "Counted on this computer where GitHub does not work" and "A full measurement always goes to GitHub" meet with no word on which wins. The author names it under "Concerns", the skill does not. Both sentences are the task's. Half a sentence, such as that the full one waits, would settle it. Within the task.
2. **Nothing says that an overlay file lying only on the computer cannot be used on GitHub** — `.claude/skills/loop2-balance/SKILL.md:603-605`. The field "takes the flags of `progression`, written as on the command line", and `--overlay` is one of them, while the skill's own overlay files stand under `.runs/`, which git ignores. Such an order fails on GitHub, after the setup, because the file is not there. The failure is loud, hence Minor. Within the task.
3. **Lines left unwrapped by the edits** — `.claude/skills/loop2-balance/SKILL.md`, the paragraph of `measurement.txt` in "A measurement on GitHub" and two lines of "A rebuild of the simulation" ("branch that stands on the base, ...", "where this computer runs the version GitHub ran; ..."). They run well past the width of the text around them. Within the task.


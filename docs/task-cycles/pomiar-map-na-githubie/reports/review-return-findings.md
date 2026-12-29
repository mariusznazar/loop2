# Findings of the review of the return step (head 7ccfcb384), in the reviewer's words

## Blocking
## Important

1. **The workflow still states the sentence this step found false** — `.github/workflows/measure-progression.yml:9-10`. Blocking, within the task.
   - What is wrong: the comment says the text of the field reaches "the instrument only as a list of arguments, never as text of a script". The step corrected exactly these words in `measurement-workflow-input`, because `npm run` builds a script for `sh` out of the arguments and quotes them. The comment keeps the old, broader claim without the qualification.
   - Why it matters: the file is the trust boundary, and its comment is what the next author of the file reads. It says no shell sees the text, while safety rests on npm's quoting. WAY-420 has the return step correct every other place, a comment included; WAY-263 grades a file of the change that restates an entry more broadly or without its qualification as Important.
   - Evidence: `git grep -n -i "text of a script" -- ':!.the-way' ':!docs'` gives the line. The author's report says "No other place states the old sentence"; its search used names (`measure-progression`, `D-1023` and such), not the distinctive words of the rule.
   - Smallest fix: use the words of the entry, such as "and is pasted into no script of this workflow; `npm run` quotes each argument for the shell it starts".


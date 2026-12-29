# Handoff: reconcile the task document with the current code

Read-only on product files. The user who requested this task cycle asked for it: the task document
was accepted before the merges of the cook (PR 287), the pick of a thing by kind in a rule (PR 288)
and PR 289 (the send card says which rules the character will not carry out). Before the cycle goes
on, compare the document with the code and foundation of the worktree (HEAD b36ae9aa2, equal to
origin/main) and report what no longer matches.

- Worktree (your working directory): the task's worktree
- Task document (frozen copy): .runs/task-cycles/czekaj-na-komplet/task.md — read it whole.
- Old base of the document's code references: commit e93e1c49.
- Your directory for working copies, if you need one: .runs/reconcile/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/reconcile-report.md

Check, and give for each the current path:line:
1. Every code reference of the document's "Context" section and point 15 (function and file names,
   what they are said to do).
2. Every decision the document names under "Decisions in play" (both lists) and in "Settlements to
   record": read the current entry in foundations/decisions.md; say where its quoted words or the
   document's account of it no longer match, and name decisions added since e93e1c49 that bear on
   this task (camp work, the send card, the unusable-rules list, waiting/loop, saved game version).
   Find them with `git diff e93e1c49 HEAD -- foundations/` and by searching, not by reading the
   whole log.
3. What "praca w obozie", the cook and the lantern really put in the code that the document did not
   foresee and that touches a waiting character (for example a camp lantern, the common campfire,
   whose items the camp uses, what „zostaw co najmniej N” does).
4. Point 15: how the send card is built now (with the list of rules the character will not carry
   out) and whether its figures can still be expected to hold. Do not measure in a browser and run
   no tests or builds.
5. Contradictions inside the document, or places where a required behaviour is left open and the
   code does not settle it. Report them; do not settle them.

Keep the report short and factual: a numbered list of corrections, then open points. Return the
status (`done` or `questions`), one line, and the report path. End the report with the sections
**Unread material** and **Searches not found or unclear** (each `none` if so).

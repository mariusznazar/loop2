# Handoff: fix of the findings of the review of the whole change — task "Scena na three.js"

You are the agent of a fix in a the-way task cycle. Questions go to the orchestrator, never to a human.

- Worktree (work from its root): , branch task/scena-na-three-js, base of your work ca785791. Task base: 32172129. origin/main is merged in.
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; you fix a review's findings. Read a file it names only when the step or variant that names it comes.
- The findings: `.runs/task-cycles/scena-na-three-js/reports/findings-whole.md`. Fix the blocking finding and each Minor one. A finding you hold wrong you answer with evidence.
- The task, frozen: `.runs/task-cycles/scena-na-three-js/task.md`; the spec `spec.md` (decisions 4 and 6 for the blocking finding); the plan `plan.md` (same directory).
- The reviewer's probe of the blocking finding: `.runs/task-cycles/scena-na-three-js/reports/review-whole-probe/probe.test.mjs` (its imports are relative to a directory one level under `.runs/`). The blocking finding takes a test at the run screen that fails first.
- Guidelines: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`; `src/browser/AGENTS.md`; the styleguide before a file of the part browser-view; `.claude/skills/loop2-scene-art/SKILL.md` before a change of an effect.
- A change of a shader or of what the stage draws is checked in a browser that draws with the graphics card (`.claude/skills/loop2-play/SKILL.md`): the picture at a held clock before and after, and the console.
- Trust boundary: `assets/sprites/**`.
- Commit your work (one or more commits); do not push.
- Report: `.runs/task-cycles/scena-na-three-js/reports/fix-whole-report.md`: status, commits, each finding with what was done, checks with command and exit code, own-work check, working copies, unread material, searches not found, defects left uncorrected.
- Your directory for working copies: `.runs/fix-whole/`; remove it when done.

## Limits on checks

Run no full gate and no `progression` measurement; CI of the request is the final gate. Focused tests, typecheck, eslint, prettier, the size test and the foundation check are yours to run, one test run at a time. The worktree (the trial's worktree) is read only.

# Handoff: the return step — task "Scena na three.js"

You take the return step of a the-way task cycle on the planned route. Questions go to the orchestrator, never to a human.

- Worktree (work from its root): , branch task/scena-na-three-js, base of your work 65548c12. Task base: 32172129. origin/main is merged in (its last: fd2272d1), so the change is `git diff fd2272d1..65548c12`.
- Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and `.the-way/task-cycle/skill/return_step.md` (what you compare and write).
- A decision is written or changed by following `.claude/skills/the-way-record-decision/SKILL.md` (you have no skill tool: read the file and what it names). The other foundation files likewise by their `.claude/skills/the-way-*` skills.
- The task, frozen: `.runs/task-cycles/scena-na-three-js/task.md`; `spec.md` and `plan.md` (same directory). The foundation step's report: `reports/foundation-report.md`.
- Also read: `src/browser/AGENTS.md` and the guidelines before a file they govern.
- Commit your work; do not push.
- Report: `.runs/task-cycles/scena-na-three-js/reports/return-report.md`: status, commits, each settlement and the place it went to, the invariants and decisions whose sentences changed, checks with command and exit code (foundation check and instruction check at least), own-work check, other places searched, unread material, searches not found, defects left uncorrected.
- Your directory for working copies: `.runs/return/`; remove it when done. Run no full gate and no `progression` measurement. (the trial's worktree) is read only.

## Notes the orchestrator kept during the cycle (verify each against the files)

- D-349 *Verification* says the frame of the scene is sized by its picture alone; in the new scene the stylesheet rule .scene-view gives the size (slice 23). For the return step, through the-way-record-decision.
- D-421 (decisions.md near line 5066) says the shared stylesheet holds the frames of the scene's sprites; comments headquarters.css:5-9 and character-screen.css:277 say the same (slice 24).
- D-349 (decisions.md:12677, 12695) and .claude/.agents loop2-scene-art SKILL.md:16 speak of the scene's picture of 336x152, now the frame's size (slice 25).
- D-372 Verification says tests hold the frost over the layer of the tint; no test can since slice 18, checked in the browser (slices 32).
- D-415 Rationale (apply before the request, through the-way-record-decision), from the day's advisor's second, more exact wording relayed 2026-12-23, taking only what this cycle writes (no weather, no landscapes, no things without pictures): the sentence "it follows from answers an agent gave as the human's stand-in, and the human has not confirmed it" becomes: it follows from answers the day's advisor gave for the human; the human confirmed on 2026-12-23 that the maker judges the colours of the light and of the effects and that what the human does not like in the game is corrected afterwards; that the maker also picks the frost, the human has not confirmed. In the request, do not call the confirmed points unconfirmed.
- In the Rationale of D-415 "the human" is how the log names the person; do not write the person's name there.
- The foundation check at slice 12 listed, for invariants trip-run-end and understanding-order, a sentence changed with no citing file changed: these came with main, not with this change; ignore unless the check still lists them.

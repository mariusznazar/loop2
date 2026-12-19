# Handoff — reviewer of slice 10 (trust boundary), task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval.

- Worktree: `the worktree's root` (every path you use starts with it; read-only for you except your report and your working directory).
- Your stage: review of one slice with `review-change`: read WHOLE `.the-way/task-cycle/review/SKILL.md` and follow it; read the files it names only when the step that names them comes. You are not a skill.
- Range: base `e7cb6880` (head of slice 9) to head `3b46d333`. The slice's executor report: `.runs/task-cycles/edycja-reguly/reports/executor-10-report.md`.
- Why this slice has a review of its own: its file `src/browser/view/descriptions-setting.ts` is a TRUST BOUNDARY of the part map (it reads the browser's lasting storage). Check crafted input at that boundary: what the reader does with any value under the key `loop2-descriptions-1` (missing, other strings, very long, non-string, storage throwing), and that the change leaves the reading and the writing and the key exactly as they were (comments and one test quotation only), as the invariant `descriptions-setting-reading` requires.
- Report: `.runs/task-cycles/edycja-reguly/reports/review-10-report.md`. Its first line is `PASS <sha>` or `FAIL <sha>`. Mandatory sections as the method gives, including **Unread material** and **Searches not found or unclear**.
- Directory for working copies: `.runs/review-10/`. Task: the frozen task is `.runs/task-cycles/edycja-reguly/task-frozen.md`; read the passages below by line.
- The full gate is held back by the cycle and is not yours; focused checks only.

## The slice, copied word for word from the plan

### Slice 10 — The setting of „Objaśnienia” at its trust boundary

- **Goal:** The comments of `src/browser/view/descriptions-setting.ts` and of `src/browser/view/game-view.ts` name the switch „Objaśnienia” in the header of the program; the key `loop2-descriptions-1`, the reading and the writing do not change, so a player who turned „Opisy” off has „Objaśnienia” off. The test of the invariant of Foundation entries, row 20 keeps every case of the reading and quotes the invariant's new wording; the part map's sentence of the setting, Foundation entries, row 34, is the work of the agent of the foundation. The file is a trust boundary of the part map, so this slice gets a review of its own.
- **Change:** `src/browser/view/descriptions-setting.ts` · `src/browser/view/game-view.ts` · `tests/view/descriptions-setting.test.mjs`
- **Read:** `.runs/task-cycles/edycja-reguly/task-frozen.md:89-92` To do · `.runs/task-cycles/edycja-reguly/task-frozen.md:286-287` Decisions in play · Foundation entries, row 20 · Foundation entries, row 8 · Foundation entries, row 34 · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/view/descriptions-setting.ts`
- **Checks:** `npm test -- tests/view/descriptions-setting.test.mjs` · `npm test -- tests/view/descriptions-game.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` — no failure of a citation in a file of this slice's *Change* · `npx eslint src/browser/view/descriptions-setting.ts src/browser/view/game-view.ts tests/view/descriptions-setting.test.mjs` · `npx prettier --check src/browser/view/descriptions-setting.ts src/browser/view/game-view.ts tests/view/descriptions-setting.test.mjs`
- **Depends on:** Slice 9 · Foundation entries, rows 20 and 34

## Foundation entries named in your section (read each whole, by its range at the current head)

- Foundation entries row 8: D-486 — How does the player read what the colours of a program's rules mean and what an action, a condition and an item are before picking one? — written; now at `foundations/decisions.md:11342-11360`
- Foundation entries row 20: descriptions-setting-reading — written; now at `foundations/invariants.md:1488-1497`
- Foundation entries row 34: browser-view — find its entry by its name in `foundations/` (not a decision of the log)


## Choices of the plan your Goal names (copied)

(none)

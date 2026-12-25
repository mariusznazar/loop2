# Planner report — zbiorcze-poprawki

Status: done with concerns.

- Plan: `.runs/task-cycles/zbiorcze-poprawki/plan.md`
- Final size report: `.runs/task-cycles/zbiorcze-poprawki/plan-size.md` — 8 of 8 slices fit, none too large or unchecked; Slice 2 fits by ranges of `README.md`, Slice 6 by ranges of `src/browser/run-screen.css`.
- Base checked: HEAD of the worktree is b4980988; `.the-way` stands on the pinned commit 41f4444.
- No test, build or browser was run.

## Concerns

1. **Departure from the human's limit of three slices: eight slices.** The three groups and their order are kept. Group 1 (To do 1–8) changes about 27 files and group 2 (To do 9–14) about 21, against a limit of 10 a slice, so each needs at least three slices; group 1 needs a fourth because of the limit of reading. Group 3 is one slice. Slices: 1–4 = group 1, 5–7 = group 2, 8 = group 3.
2. **Guidelines by ranges.** `product-guidelines/reading.md` gives each guideline file whole. `guidelines/testing.md` and the styleguide together are about 170 000 estimated tokens, over the limit of 150 000 a slice before any code, so the plan gives ranges of them (and of the skill `loop2-play`), as the earlier cycle of `ubrania-na-postaci` did. `coding.md`, the kind files and `src/browser/AGENTS.md` stay whole. The reviewer of the whole change should select for itself.
3. **D-379, To do 16.** Replacing „six” with „eight” alone makes the sentence false: it reads „the six spell trees ... standing ... before those of „Żar” and „Szron””, and eight counts those two. The recording agent has to reword the clause. „twenty-one character skills” is right (21 rows in `skills.ts`).
4. **D-311, To do 18, confirmed by reading:** `tests/view/run-header.test.mjs:249-251` holds „Zakończ” in `danger` and the main button being „Pauza”/„Wznów”.
5. **Item 4 is not explained by the data.** `tests/view/scene-props.test.mjs` already asserts the figure whole inside the frame at both places. The cause (a held thing the test does not count, or the cropped frame) is an unverified hypothesis; Slice 1 reproduces first.
6. **Item 11 and D-536.** D-536 allows „each zone the screen gives the step”, so no decision change is planned. D-536 is not among the decisions the task names; Slice 6 reads it.

## Guidelines missing or uncertain
None missing. The one uncertainty is concern 2.

## Order of work
The styleguide's „Plan of a user-interface change” gives environment, then values at their source, then one screen, then its states. No slice needs a new environment, library or design token (4 px is `--space-xs`, 16 px is a step of the spacing scale as far as the task states; the slice checks the token file), so the order follows the human's groups.

## Reach beyond the dispatch
- Entries and passages the handoff did not list, put into *Read*: D-271, D-366, D-536.
- Files found by the plan beyond the task's text: `tests/view/drawings-page.test.mjs` looks for `.drawings-foot` twice (Slice 8 changes it); `tests/sim/clothing.test.mjs` and `tests/sim/shield.test.mjs` quote the sentence of D-481 that changes (Slice 7), so the foundation check fails between the foundation step and Slice 7. Slices 1–6 name that check among their *Checks*: a failure from those two files' quotations there is expected and belongs to Slice 7. A change of D-831 or D-370 wording that removes a quoted sentence would fail the same way before Slice 4 or Slice 6; keeping quoted sentences word for word avoids it.
- Read outside the worktree: `.runs/project-refinement/zbiorcze-poprawki.md` (read-only, as the handoff allows) and the plan and size report of another cycle's worktree and of earlier cycles in git history, to see how guidelines are given in *Read*.

## Working copies
Scripts stood in `.runs/planner/` of the worktree (`ranges.py`, `build_plan.py`, `sizes.py`, `revise.py`, `fix.py`); all removed, with the directory. No worktree or clone was made. Nothing was committed.

## Unread material
- Read only as computed ranges or headings, not as text: D-320, D-349, D-601, D-271, D-833, D-317, D-288, D-529, D-431 and every invariant entry named in *Read*. D-311, D-482 and D-536 were read in part.
- `.claude/skills/loop2-play/SKILL.md`: headings only.
- Code named in *Change* or *Read* and read in part or by search only: `scene.ts`, `scene-landscape.ts`, `scene-timeline.ts`, `scene-fight-plan.ts`, `scene-fight.ts`, `end-window.tsx`, `run-screen.tsx`, `run-screen.css`, `rule-list.tsx`, `react-tutorial-step.tsx`, `body.ts`, `game.ts`, `combat-line.ts`, most test files. So the lists in *Change* are what the plan expects, not verified file by file; `run-screen.tsx` and `end-window.tsx` in particular may stay unchanged.

## Searches not found or unclear
- No script that builds `assets/sprites/login-backdrop.png` was found.
- D-614 was not found in `foundations/decisions.md` (not needed).
- `tests/view/account-screen.test.mjs` does not exist at the base.

## Open questions
None.

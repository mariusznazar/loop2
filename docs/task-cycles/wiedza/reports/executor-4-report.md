# Executor report — slice 4 (bringing the hints back takes the mark of the tutorial's pause off the map run)

**Status:** `done with concerns`

**Concerns (for the orchestrator):**
1. D-519, second paragraph, says the mark is taken out "until „Wznów” or a game minute passed". After this slice, bringing the hints back also takes it out. The code follows the task's Choices; the decision text in `foundations/decisions.md` (D-519, second paragraph) now states less than the code does. It needs an amendment through `the-way-record-decision`, which I did not write.
2. Screenshot of the changed states (`ui_check.md`) not taken. The states were checked by reading the page's text, which the walk takes as its verdict basis. The screenshot route is in `.claude/skills/loop2-play/SKILL.md`, section "Show a screenshot to the human". Unchecked; the orchestrator may dispatch it.
3. The version raise of Slice 1 (saved game version 24, commit `f5225cf9`) is in the base, not in this commit. The plan wants the two in one change so that saved games are refused once; this holds only if the cycle merges Slice 1 and this slice together, with no release between them.

## Commits

- `d958bc31` on branch `task/wiedza` (base `382f7c99`): `fix: :bug: take the tutorial's mark off a first map run when the hints are brought back, the pause stays`

## Files changed

- `src/browser/sim/hints.ts`: +7 −1 (restoreHints takes `pausedForTutorial` off a run that carries it, doc comment updated)
- `tests/sim/hints.test.mjs`: +37 −0 (two cases, plus imports for `createCharacter`, `send`, `sendPlayer`, the understanding fixture)

Total as committed: 2 files, 43 insertions, 2 deletions.

`src/browser/view/tutorial-tracker.ts` is not changed, as the Goal requires.

## Checks

Test written first (red, before the change in `hints.ts`):
- `npm test -- tests/sim/hints.test.mjs` exit 1. The new case „restoring the hints takes the tutorial's mark off a first map run waiting in its pause, and the pause stays” fails at its assertion `restored.run.pausedForTutorial`, `true !== false` (test line 606). The other 17 pass.

Green (after the change, and after Prettier):
- `npm test -- tests/sim/hints.test.mjs` exit 0, 18 of 18 pass.
- `npm test -- tests/sim/tutorial.test.mjs` exit 0, 23 of 23 pass.
- `npm test -- tests/view/tutorial-tracker.test.mjs` exit 0, 16 of 16 pass.
- `npm test -- tests/invariants/test_simulation_inputs.py` exit 0.
- `npx prettier --check` on both changed files: base was clean; my first edit was flagged; `prettier --write` applied to my additions only; re-check exit 0.

Not run:
- The full gate (`npm test` with no file), held back by the human's instruction.
- `foundation_check.py`: not in this slice's *Checks*, and the full gate is held back.

Each run was made before or after the commit, as listed. Each check ran on the worktree at `382f7c99` plus my change.

## Own-work check (section 3)

- Requirement: `restoreHints` takes the tutorial's mark off a run that carries it, keeps the pause, changes nothing given; a run with no mark stays as it was.
- Check: the first test case above (red, then green), the second case (no mark), plus the existing tests of `sendPlayer` and `restoreHints` in `tests/sim/tutorial.test.mjs`.
- Mutations in my head: removing the spread (no mark taken off) fails case 1; clearing `paused` too fails case 1 (`restored.paused` asserted true); mutating the input fails the snapshot check in case 1.
- Result: all green.

## Walk of the running product (walkthrough.md)

The change alters what a user sees after a reload, so the walk was made. Game started with `npm run local` (`Local game: https://127.0.0.1:52362`). Driven through Playwright CLI 0.1.22.

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| 1280 × 720: new game, first map run waits in its pause with the window „Jak myśli Ala”, line `Minuta 0 (pauza)` | browser, desktop page area, no touch | checked: pass |
| Skip „Pomiń samouczek”, bring hints back from „Konto” („Pokaż podpowiedzi od nowa”), reload | browser | checked: after reload the window is gone from that map run; line still `Minuta 0 (pauza)` with „Wznów”; pass |
| Next map run started by the player brings the window back, paused | browser: „Zakończ”, then „Wejdź jako Ala →” | checked: window „Jak myśli Ala” present, `Minuta 0 (pauza)`; pass |
| 360 × 740 with touch: same steps, by tap | browser, phone config `.playwright/cli.phone.config.json`, touch 1 | checked: same results at each step (first run window, skip, hints back, reload gives no window, pause kept, next run brings window); pass |
| Phone measurement on the map run with the window | `phone-measure.js` | ran: `scrollsToTheSide` false; see side observations |
| Console of both sessions | `console debug` saved to `.runs/checks/wiedza-slice4-desktop-console.txt` and `.runs/checks/wiedza-slice4-phone-console.txt` | checked: only the expected 401 of `/api/account` before sign-in; no `uncaught` or `saved-game-load` lines |
| Screenshot | — | not performed (see concern 2) |

Notes:
- The browser did not raise the window on the same map run before the reload after „Pokaż podpowiedzi od nowa”; the window appeared only on the next map run. The task's Goal describes the window returning after a reload, which is what I checked.
- On the phone, „Restart” and „Zakończ” are under „Więcej” (⋯) on the run screen; the desktop shows them directly.

Requirements left to a later slice: none named in my Goal.

Not checked:
- Screenshot states (concern 2).
- Behaviour across further reloads and saved games of an earlier version: the saved game path is Slice 1's (concern 3).

Side observations (no bearing on this slice, not compared with the base, not corrected):
- On the phone measurement, the run-scene sprites `mage-idle.png` and `mage-run.png` (`scene-sheet`) extend past the 360 px window (spans 156..412 and 156..540); `scrollsToTheSide` is false, so the sheet clips them.
- The phone button „Zwiń grupę” is 40 × 40 px, under the 48 px touch minimum of D-396.

## Working copies

- Worktree-internal: `.playwright-cli/` (session files, phone measure script) removed. `.playwright-mcp/` not created.
- `.runs/executor-4/` (logs and base copies used for the red/green runs) removed. Its results are in this report.
- `.runs/checks/` holds the two console files from the walk. Kept, as the play skill says they stay until the end of the cycle; they hold no tokens or passwords (the account was made with a made-up address).
- `.runs/local-start/` holds the local game's database of this walk. Not a leftover in the skill's sense; kept until the next start.
- `local` game stopped (`npm run local:stop`, 1 start).

## Other places that state what changed

Searched for places stating what `restoreHints` does or that a map run's mark survives bringing the hints back:
- `foundations/decisions.md`, D-519, second paragraph: "until „Wznów” or a game minute passed takes it out of that pause". Now incomplete (see concern 1). Named only, not changed (decisions are not mine to write).
- `foundations/decisions.md`, D-519, *Verification*: lists the tests of the mark; does not state the restore behaviour, so it is not stale.
- `src/browser/view/tutorial-tracker.ts`, `leftByReload` doc (lines 246–254) and the `restore` comment (lines 587–602): they describe the mark and the hint restore; they remain true (a reload after restore now finds no mark), and the file is not changed per the Goal. Named, not changed.
- `src/browser/sim/tutorial.ts`, `sendPlayer` doc: still true.
- `tests/sim/tutorial.test.mjs` line 110–113 and 188–194: existing cases that restore then start; still pass.

Repeats of code: none (the slice adds no code shared with another file).

## Reaches beyond the dispatch

- Read `src/browser/sim/tutorial.ts`, `src/browser/view/tutorial-tracker.ts` (lines 240–262, 580–602), `tests/sim/tutorial.test.mjs` (lines 1–120, 155–195), `foundations/decisions.md` (14615–14639), `.runs/task-cycles/wiedza/task.md` (lines 44–47), grep of `pausedForTutorial` and `restoreHints` across `src` and `tests`, to write and check the cases. Reason: the test cases need `sendPlayer` and the fixture, which the existing tests of the same behaviour use.
- Read `.claude/skills/loop2-play/SKILL.md` lines 282–330 (console section) beyond the named ranges, to save the console correctly.
- Read `a note in the author's private notes` and `git.md` (triggered by the rules hook on a heredoc and on the commit; both read before the next action).

## Unread material

- `.the-way/task-cycle/change/ui_check.md`: read after the walk, late; its screenshot requirement is unperformed (concern 2).
- Everything else named by the handoff was read whole or in the ranges given: `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `.claude/skills/loop2-play/SKILL.md` lines 1–103, 104–281, 599–615.

## Searches not found or unclear

- The foundation's decision D-519 quote in the test's `decision:` line reuses the sentence already quoted in `tests/sim/tutorial.test.mjs` line 189; I did not check that quote against the decision text beyond the copy in that file.
- The mapping of Slice 1's version raise into this change (concern 3): the handoff says "in the same change", the Slice 1 commit is in the base; I did not confirm whether the cycle merges them together.

## Own-work of the cycle's process

- Choices made: none beyond the plan's. The implementation follows the Goal's wording: `restoreHints` takes off the mark only; the pause (`paused`) is unchanged. Rejected: changing `tutorial-tracker.ts` to clear the mark, which the Goal forbids.
- Adaptations of section 4: none (the plan and the code agreed).
- Invariant tests changed: none. `test_simulation_inputs.py` passes unchanged.

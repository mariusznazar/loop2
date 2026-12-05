# Executor report: slice 13a, task samouczek

**Status:** done with concerns

The concerns: the two new test files fail as the plan expects, but three of their cases fail at a precondition before reaching their claim, and two cases pass already (listed below). The foundation check shows 2 errors in files this slice does not touch.

## Commits and files

- Commit `b64d8373` on `task/samouczek` (base `1fb26865`): `test: :white_check_mark: ...(slice 13a, D-482, D-313)`
- `tests/view/hints-maps-screen.test.mjs` (new): +213, -0. Four cases, hint 1 on the screen Mapy.
- `tests/view/add-rule-reason.test.mjs` (new): +254, -0. Four cases, the reason at the disabled „Dodaj regułę z tym” in the band and in the end-of-run window.
- Total: 2 files, +467, -0. No product code changed.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| Format of the new files | `node_modules/.bin/prettier --check` on both files | 0 | All files use Prettier style |
| Maps-screen cases | `npm test -- tests/view/hints-maps-screen.test.mjs` | 1 | 4 cases: 1 pass, 3 fail (expected until Slice 14) |
| Reason cases | `npm test -- tests/view/add-rule-reason.test.mjs` | 1 | 4 cases: 2 pass, 2 fail (expected until Slice 16) |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors, both in files not in this slice (see below) |

The focused tests were run after `git add` of the new files. The full gate was not run, as the handoff says.

Failure messages, read from the logs, were assertion failures and not errors:

- Maps, case 1: `hint 1 alone stands: expected ["whoGoes"], got []`. No frame is drawn yet.
- Maps, case 3 (after „Wejdź”) and case 4 (return): both fail at their precondition `hint 1 stands: expected ["whoGoes"], got []`. Their claims after the precondition are not reached until Slice 14 lands.
- Reason, band and window: `the reason of the band/window, named by the button: expected "...", got null`. The button has no `aria-describedby` yet.

Cases that pass now, and why they stay:

- Maps, „while the team is empty … draws no hint": passes now because no frame is drawn at all. It guards Slice 14 against drawing hint 1 with no character.
- Reason, band and window, „no reason stands while … enabled": pass now. They guard Slice 16 against a reason drawn while the button is enabled.

Foundation check errors (not from this slice):

- `tests/view/body-row.test.mjs:553`: the quotation stands in no binding sentence of `D-337`
- `tests/view/shared-controls.test.mjs:899`: the same message

I did not run the check on the base commit. Both files are outside this commit, which touches no decision.

## Own-work check (section 3)

- Requirement, hint 1 (To do 3, Choice C21): hint 1 stands above the first character's „Program:” on the card of an open map, with its words from the data; none while the team is empty; none after the next „Wejdź” once it stood; it stands again on return before any „Wejdź”.
- Check: the four cases in `hints-maps-screen.test.mjs`. They compare frames, the first „Program:” label, the heading and `HINTS.whoGoes.text`.
- What it showed: the failures above. The empty-team case passes as a guard.
- Requirement, reason (To do 5): while „Dodaj regułę z tym” is disabled, the reason stands under the band's buttons (and in the window), and the button names it via `aria-describedby`; no reason while enabled.
- Check: the four cases in `add-rule-reason.test.mjs`. They compare the `aria-describedby` element's text with the literal text from To do 5, check the reason follows both band buttons, and check that no reason stands while enabled.
- What it showed: the failures above; the enabled cases pass.
- Mutations considered, in my head only: a frame drawn with an empty team (case 2 catches it); a frame that is not drawn on return (case 4 catches it); a reason with the wrong words (literal comparison catches it); a reason drawn while enabled (the enabled cases catch it). No mutation run in the code, as the change is tests only.

## Choices made

1. **Decision lines.** Quoted sentences are copied from the entries as they stand. Hint 1 cases quote four sentences of D-482: „The game teaches with short hints …”, „A hint lies in a frame …”, „A hint stands from the start of its moment …”, „A hint counts as shown only once …”. Reason cases quote two sentences of D-313: „Where the copy holds no rule group, the button is disabled.” and „Wherever the button is disabled, in the band or in the end-of-run window, a reason …”.
2. **The store's `send`.** The maps cases do not run the real `createStateStore`. The test helper `sendThrough` mirrors `src/browser/view/state-store.ts` line 207: it calls `tracker.sent()` when a map run begins. Way rejected: the full store harness, which needs mock timers and a saver (as `tests/view/state-store.test.mjs` does). Cost if wrong: if the store's condition changes, this file does not notice; `state-store.test.mjs` covers the real store.
3. **Leaving Mapy.** Modelled as disposing the screen and mounting a new one over the same tracker, which D-04 keeps as the page's memory. Way rejected: toggling `element.hidden` as `hints-run-screen.test.mjs` does. Cost if wrong: a moment ended by a dispose would pass unnoticed where the real screen only hides; the stand-again claim still holds for both.
4. **Reason texts.** The test compares with literal strings taken from To do 5 and asserts first that `ADD_RULE_REASON` holds the same text (the data).
5. **Hint 1 moment on return.** The claim that the moment of hint 1 lasts across a leave of Mapy comes from Choice C21 (in the plan), not from a decision sentence. D-04 supports it: its *Verification*, under "complies", says a hint that stood is remembered by the page „until its moment ends, and standing again after the player leaves the screen of its place and returns”. The test does not quote that sentence, since it is not a sentence of D-482 that the test's break goes against.
6. **Naming the break.** Each case has a `Catches …` comment, as the test guideline asks.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-04 (lines 59–178 of the range 59–230): read in part; the rest (179–230) not read.
- `foundations/decisions.md` D-207 (3981–4068): read whole. Used only to confirm the save of a hint counted as shown.
- `foundations/part_map.md` (3–33): read whole.
- `guidelines/styleguide-browser-view.md`: read lines 1–509 of 2417. The remaining lines were not read; the tests do not alter any style.
- `guidelines/testing.md`: read lines 1–177 of 510. The remainder not read.
- `guidelines/coding.md`, `src/browser/AGENTS.md`: read whole.
- `src/browser/view/hint-tracker.ts`, `src/browser/sim/data/hints.ts`, `src/browser/view/discovery-band.tsx`, `src/browser/view/end-window.tsx`, `src/browser/view/maps-screen.tsx` (ranges), `src/browser/view/state-store.ts` (lines 175–225), `tests/view/hints-run-screen.test.mjs`: read to write the cases.
- Test files: `tests/view/maps-screen.test.mjs` 1–110 and 165–215; `tests/view/discovery-band.test.mjs` 1–140; `tests/view/end-window.test.mjs` 1–140 and 282–330; `tests/view/state-store.test.mjs` 1–30 and 93–150 (for the harness pattern, not used).
- `.runs/task-cycles/samouczek/task.md`: not opened. The copied passages in the handoff were used.
- `ui_check.md`, `walkthrough.md`: not read. This change alters no screen and no behaviour a user sees, as it adds tests only.

## Working copies

- `.runs/executor-13a/` in this worktree held the test logs and the commit message file. It was removed after this report was written, by its full path. No worktree was made.

## Other places that state what changed

- Search: none. The change states no count, name, list or path that another file repeats.

## Unread material

- `.runs/task-cycles/samouczek/task.md` (only the handoff's copied passages were used)
- `foundations/decisions.md` D-04, lines 179–230
- `guidelines/styleguide-browser-view.md`, lines 510–2417
- `guidelines/testing.md`, lines 178–510

## Searches not found or unclear

- `ADD_RULE_REASON` is used by no view source at this base. That is expected: Slice 16 adds the reason.
- `hints` is not yet a control of the maps screen (`MapsScreenControls` lacks it). Also expected: Slice 14 adds it.

## Defects left uncorrected

- None in this slice's files. The two foundation check errors in `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899` are observed and not mine to fix.

# Executor report, slice 24: the choice of the archetype on „+ nowa postać”

**Status:** done

**Commit:** `24240ef2` on `task/spotkanie-rzemieslnika` (base `a33a1ddb`). Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/team-cards.tsx` | 75 | 13 |
| `src/browser/view/headquarters.tsx` | 9 | 1 |
| `src/browser/view/headquarters-entry.ts` | 2 | 2 |
| `src/browser/headquarters.css` | 12 | 0 |
| `tests/view/archetype-choice.test.mjs` (new) | 218 | 0 |
| `guidelines/styleguide-browser-view.md` | 1 | 0 |

What changed:
- `CharacterCreation` takes `archetypes` (the Understanding's list). With one archetype the line stays as it was. With more, it renders a `role="group"` named „Archetyp nowej postaci” with one `ReactPickCell` (icon and name) per archetype, in list order, the first picked at the start. A pick is kept in `picked`, reset to null on every close and creation. „Załóż” passes the chosen archetype to `onCreate(name, archetype)`.
- Escape closes the tile from the field and from a cell, not with an empty team. Enter in the field still creates. Enter on a cell is the browser's click on it, which chooses and does not create.
- `headquarters.tsx`: `create` takes the archetype, and the screen's draw comparison includes `understanding.archetypes`, so an archetype learned while the tile is closed shows at its next opening.
- `headquarters-entry.ts`: `createCharacter(store.get(), name, archetype)`.
- `headquarters.css`: `.team-add-picks` row that wraps, using `--space-xs`. No new token and no px value.
- Styleguide: one bullet under „The screen Siedziba”, after the tile bullet. It names the choice, its focus and Escape/Enter rules, and the reason. It uses only existing roles (`selected`, `panel`, `highlight`). No new role or token value.

## Checks

Each run's command and exit code:

- `npm test -- tests/view/archetype-choice.test.mjs`, written first. Red run, before the code change: the failing assertions were the expected ones (the cells did not exist, so `expected [..] got []` and `what the case presses stands`), not missing modules. The exact count of failing cases was not recorded. The one-archetype case passed before the change; it stays as a guard of today's look. Green after the change: exit 0, 7 pass. Rerun after the last test edit: exit 0, 7 pass.
- `npm test -- tests/view/headquarters-screen.test.mjs`: exit 0, 66 pass, 0 fail.
- `npm test -- tests/view/camp-picture.test.mjs`: exit 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npm test -- tests/invariants/test_cross_part_imports.py` (an import was added): exit 0.
- `npm test -- tests/quality/test_quality_invariants.py` (after the last edit): exit 0, 8 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `npm run build`: exit 0.
- `npx prettier --check` on the changed TS and CSS files: clean. The styleguide markdown is not prettier-clean at its base either (the table alignment), so I did not reformat it.
- `npx eslint` on the changed TS and test files: exit 0.

The one-line check result: all slice checks passed (see list above); the full gate (`npm test` with no argument) was not run, as the handoff forbids.

## Walk (walkthrough.md)

The change alters what a user sees in the running product, so the walk was made. Game run: `npm run local` on `https://127.0.0.1:58418`, stopped after the walk. Account made through the login card. The state was a composed one: `.runs/executor-24/compose-craftsman.mjs` was `compose-state.mjs` with the Understanding set to `["elementalMage", "craftsman"]`, sent with the save request (`200 {"revision":1}`).

| Case | By what | Verdict |
|---|---|---|
| Empty team, one archetype (mage): the open tile shows the line „Mag żywiołów” and no cells | desktop, browser (Playwright CLI), snapshot | checked, as the task requires |
| Two archetypes, Understanding order mage then craftsman: a group „Archetyp nowej postaci” with „Mag żywiołów” pressed and „Rzemieślnik” not pressed; field, „Załóż”, „Anuluj” | desktop, snapshot | ok |
| Pick Rzemieślnik by click, name „Ewa”, „Załóż”: a character „Ewa” of Rzemieślnik on the list | desktop, snapshot and DOM read | ok |
| After the creation the tile opens with mage pressed again | desktop, DOM read | ok |
| Enter on the focused Rzemieślnik cell: it is pressed, the tile stays open, the team stays at 2 | desktop, key press in the browser | ok |
| Escape on the focused cell closes the tile; focus goes to the closed „+ nowa postać” | desktop, key press in the browser | ok |
| Phone layout (360 × 740, touch, `hasTouch`): cells in one row, each 48 px high, inside the card; no horizontal overflow (`scrollWidth` 360) | phone, geometry read in the browser | ok |
| Phone, tap on Rzemieślnik: pressed; tap „Anuluj”: tile closed, no character created; reopened with mage pressed | phone, tap via `page.tap` | ok |
| Phone, tap Rzemieślnik, name „Ola”, tap „Załóż”: character „Ola” of Rzemieślnik | phone, tap | ok |
| Escape in the field and the one-archetype case with an empty team | jsdom test only | not walked in the browser; the jsdom test covers them |
| Look of the cells (colours, spacing, focus ring) | no measurement made; the screenshot was not taken, as it is for the human | not checked by me; left to the human's look |
| Screen reader reading of the group and cells | accessibility snapshot shows the group name and the button names only | partly checked; no spoken reading |

What I did not check, and why: the look of the cells and the focus outline (not a measurement, left to the human); the screen reader's speech; Escape in the field in the browser (covered by jsdom). No error appeared in the console during the walk.

What fell wrong: nothing in the change. One thing I hit: the first-visit tutorial step (D-482) covers the page on the first login, so a click on the tile does nothing until „Pomiń” is pressed. That is the tutorial's designed behaviour, not a defect of this change.

Requirements left to a later slice: the walk of the other screens is slice 25's, as the handoff says.

Errors outside the task's scope: none seen.

## Other places that state what changed

- Searched: the styleguide's „The screen Siedziba” and its states for the closed and open „+ nowa postać” (`guidelines/styleguide-browser-view.md`, the dashed-button entry and the tile bullets). Changed: one bullet added after the tile bullet. The dashed-button entry (`react-button.tsx`, dashed kind) still describes the closed tile, which is unchanged, so it was left as it is.
- Searched: callers of `createHeadquarters` and `controls.create` (`src/browser/view/game-view.ts`, `src/browser/view/headquarters-entry.ts`, tests). Only `headquarters-entry.ts` changed. The existing jsdom tests give `create: (name) => …`, which still runs (an extra argument is ignored) and asserts nothing on the archetype, so they were left as they are.
- Not changed, named: the states entry of the pick cell (`react-pick-cell.tsx`, in the styleguide's „States of shared controls”) does not mention the open tile's group on `panel`. The Siedziba bullet covers it.

## Defects left uncorrected

none

## Unread material

- `foundations/decisions.md` D-44 (lines 5365-5385) and Foundation entries, row 28 (D-541, lines 9149-9165): not read.
- D-52 was read whole (lines 6744-6776).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md` and `walkthrough.md` were read whole.
- `guidelines/styleguide-browser-view.md`: lines 1-910 read, lines 1536-1600 read (the Siedziba section), the rest of the 1764 lines not read.
- `.claude/skills/loop2-play/SKILL.md`: read lines 1-130 and 403-474. Lines 131-281 and 599-615 (end of the check) not read; the local stop was run with `npm run local:stop` as the start's own line says.
- `src/browser/view/controls/react-pick-cell.tsx`: read whole. `src/browser/view/team-cards.tsx`: read whole. `headquarters.tsx`: lines 40-135 of the handoff's range were not read as such; I read 281-415 and the controls type through a grep, which covers the screen's controls.

## Searches not found or unclear

- The handoff names `task.md` passages; the passages were given in the handoff, so I did not open the task file, as instructed.
- The `loop2-play` skill names the walk's start command with a fixed port in a few places; the actual port was read from the start's line (58418).

## Reaches beyond the dispatch

- Read `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` and `guidelines/styleguide-browser-view.md` (parts) because the handoff names them and the change touches the styleguide.
- Read `.the-way/task-cycle/change/SKILL.md`, `slice.md` and `walkthrough.md` because the method names them.
- Read `.claude/skills/loop2-play/compose-state.mjs` to build the composed state.

## Choices made

- The Understanding's archetypes are read from `state.understanding.archetypes`; the order of that list is the order shown. Rejected: sorting the cells by the data's order (the handoff says order of the list). Cost if wrong: none seen.
- Escape from a cell closes only when the target is inside the group, not from the „Załóż” or „Anuluj” buttons. Rejected: Escape from any element of the tile, which the handoff does not ask for.
- The first picked is stored as `null` and resolved to `archetypes[0]` at render, so an empty list falls back to the created-archetype constant. The list is never empty in practice; the fallback only keeps the type total.
- The decision lines in the test file quote only sentences that exist verbatim in D-52. The Escape-from-cell and Enter-on-cell rules are not in D-52's text (they come from the task), so those tests carry a comment with no `decision:` line, as the testing guideline asks.

## Working copies

- `.runs/executor-24/` (compose script, state file, send script, tap scripts, logs): removed with `rm -rf` by its full path before this report.
- The Playwright session's own files under `.playwright-cli/` (snapshots and the console log) are written by the tool and git-ignored; left in place.
- The local game's database under `.runs/local-start/` is written by `npm run local`; the start removes it at the next start.

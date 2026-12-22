# Executor report: slice 17 — the texts of a death begin with the archetype's word

**Status:** `done`

Worktree: the task worktree (branch task/spotkanie-rzemieslnika).
Slice base: a651162040de110a6f43cd5a0b504f813bdd6225. `.the-way` pinned at 52807c1d, checked before work.

## Commits

- `a15e2654` feat: begin the texts of a death with the word of the character's archetype
- `89989e8f` test: give the chronicle's death fixture its team and pass the mage's words to the rows

Not pushed.

## Files changed (a651162..89989e8f, 8 files, 176 added, 17 removed)

| File | Added | Removed | Commit |
|---|---|---|---|
| `src/browser/view/now-lines.ts` | 45 total | — | a15e2654, 89989e8f |
| `src/browser/view/now-rows.tsx` | 3 | 1 | a15e2654 |
| `src/browser/view/chronicle-entries.ts` | 5 | 2 | a15e2654 |
| `src/browser/view/end-window-lines.ts` | 8 | 2 | a15e2654 |
| `tests/view/archetype-death.test.mjs` (new) | 116 | 0 | a15e2654 |
| `tests/view/chronicle.test.mjs` (outside Change, coordinator-approved) | 5 | 1 | 89989e8f |
| `tests/view/now-lines.test.mjs` (outside Change, coordinator-approved) | 9 | 1 | 89989e8f |
| `tests/view/gear-words.test.mjs` (outside Change, coordinator-approved) | 2 | 0 | 89989e8f |

## What the code does now

- `now-lines.ts`: `archetypeDeathText(cause, words)` gives `{capital} zamarzł` / `umarł z głodu` / `zginął w walce`. The old mage table stays, behind `deathText(cause)`, for the judging rows in `judging-lines.ts` only (not in my Change list; untouched). `nowRows(lines, program, inPause, words)` takes `words` as a required fourth argument, with no default.
- `now-rows.tsx`: passes `runnerWords(state)` to `nowRows`.
- `chronicle-entries.ts`: the `characterDied` entry uses `runnerWords(after)`.
- `end-window-lines.ts`: `endTitle` uses `runnerWords(state)`.
- `combat-line.ts` is not touched (slice 18 / outside this change list).

## Changes outside the Change list (approved by the coordinator)

- `tests/view/chronicle.test.mjs`, the test "a real encounter whose first strike takes a <item> into the empty hand …": its state is now `{ run, team: readyGame().team }` instead of `{ run }`, so the death entry can name the character's archetype. Nothing else in the test changed; its refill and break expectations are the same.
- `tests/view/now-lines.test.mjs`: imports `archetypeWords`, defines `MAGE = archetypeWords("elementalMage")`, and passes `false, MAGE` to the three `nowRows` calls. Expected texts unchanged.
- `tests/view/gear-words.test.mjs`: the one `nowRows` call passes `false, archetypeWords("elementalMage")`. Expected texts unchanged.

## Checks (exit codes read directly, final state)

- `npm test -- tests/view/archetype-death.test.mjs`: exit 0 (after the code). Before the code it was exit 1 on the assertion: actual `Mag zamarzł` / `Mag umarł z głodu` / `Mag zginął w walce` against the expected `Rzemieślnik …` for the rows, the title and the chronicle. Log: `.runs/executor-17/red.log`.
- `npm test -- tests/view/chronicle.test.mjs`: exit 0.
- `npm test -- tests/view/now-lines.test.mjs`: exit 0.
- `npm test -- tests/view/gear-words.test.mjs`: exit 0.
- `npm test -- tests/view/now-frame.test.mjs`: exit 0.
- `npm test -- tests/view/end-window-lines.test.mjs`: exit 0.
- `npm test -- tests/view/end-window.test.mjs`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0 (last run after the last edit).
- `npm run build`: exit 0.
- `npx prettier --check` on the eight changed files: exit 0.
- `npx eslint` on the eight changed files: exit 0 (a first run gave one unused-import error in `now-lines.ts`, fixed in the same commit window before the final run).
- Not run: the full gate (`npm test` with no file), and any full `progression` measurement, both forbidden by the handoff.

## Choices and their cost

1. **`words` is required in `nowRows`**, as the coordinator directed. The cost is the two test files above, which the coordinator approved. Those tests now name the mage explicitly through `archetypeWords("elementalMage")`, so a craftsman's death cannot fall back silently to the mage.
2. **Death words come from the run's team character, not from the run.** `RunCharacter` holds no archetype, so the word has to come from `state.team`. This is why the chronicle fixture needed its team.
3. **Judging rows keep the old mage table** through `deathText(cause)`, as the handoff asks. Slice 18 switches them.

## Other places that state what changed

Search: `Mag zamarzł`, `Mag umarł z głodu`, `Mag zginął w walce`, `zamarzł`, `zginął w walce`, `deathText`, `endTitle`, `eventEntry`, `nowRows`, over `src/` and `tests/` (rg, the files git lists).

- `src/browser/view/judging-lines.ts:61-63` (`deathWords`) still calls `deathText`, the mage table. Named, not changed: slice 18's place by the handoff and outside my Change list. Its expected texts (`mag zamarzł`, …) in `tests/view/judging-lines.test.mjs` and `tests/view/send-card.test.mjs` are unchanged.
- `src/browser/view/combat-line.ts:155` already uses `words.capital`; nothing changed there.
- Mage expectations in `tests/view/now-frame.test.mjs`, `end-window.test.mjs`, `end-window-lines.test.mjs`, `chronicle.test.mjs`, `world-area.test.mjs`, `run-screen.test.mjs`: unchanged; the mage's texts are the same.
- Foundation entries D-334, D-368, D-344, D-147 already carry the `{archetyp}` wording (the handoff says they were written ahead). Not edited by me.

Searches not found or unclear: none.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md`: read lines 1–913 of 1763. The rest holds the colour and layout rules, which this text-only change does not touch. Lines 914–1763 are unread; see below.
- `foundations/decisions.md` D-334, D-368, D-344, D-147, read whole at the ranges the handoff gives.
- `src/browser/view/archetype-words.ts`, read whole (slice 16 file, for `runnerWords`).
- `tests/view/chronicle.test.mjs:423-500`, read to find the failing test's fixture.

## Unread material

- `guidelines/styleguide-browser-view.md`, lines 914–1763 (not read; the read was truncated).
- Nothing else in the dispatch list is unread.

## Working copies

No worktree, clone or script was made. `.runs/executor-17/` holds only the logs of my checks (red.log, green.log, the check logs). They are output, not copies, and stay there.

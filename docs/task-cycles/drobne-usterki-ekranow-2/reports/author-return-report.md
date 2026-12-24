# Return step report — drobne-usterki-ekranow-2

## Status

done

## Commit

1938ba82de548ffa08ee9a4f4a9c7d20fa2762cf `docs: :memo: name the browser test of the credits window where the tests are listed`, on top of 3648af4d. Nothing pushed.

| File | + | - |
|---|---|---|
| foundations/decisions.md | 2 | 1 |
| .claude/skills/loop2-play/SKILL.md | 4 | 3 |
| .agents/skills/loop2-play/SKILL.md (identical copy) | 4 | 3 |

## Corrected

- D-27, *Verification*, clause `tests:`: the new browser test holds the sentence "The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it" by a line `decision:`, and the clause did not name it. Binding sentences unchanged.
  - `the cycle's`. EN: the tests of D-27 also hold that the list of the credits window scrolls in it where it is longer than the window. PL: testy D-27 trzymają też, że lista w oknie autorów przewija się w nim, gdy jest dłuższa niż okno.
- Skill `loop2-play`, the list of what the permanent browser tests hold: it now names the window „Autorzy grafiki” scrolled with „✕” on no text of its list.

## Places the settlements went to

- Rows 1, 2, 3 of *Settlements to record*: D-147, D-334, D-335, written by the foundation step; compared with the code, they match. No row and no projected entry was missed.
- Row 4: the styleguide, `guidelines/styleguide-browser-view.md`, rule "A block over the screen closes where the click lands"; it matches the code. No entry.
- No new choice that binds after the merge; no environment fact, glossary term or invariant written; no part-map change (the new test file is claimed, the check passes).

## Compared and left as they are

- Invariant rule-state-from-pick says „Teraz” reads „Walczy z …” "in the minutes of an attack", "as D-147 gives". The task keeps its content unchanged. D-309 defines those minutes as running to the resolving of the turns, and D-147, which it points to, now says where „Teraz” stops.
- D-335 "In the minutes of an attack the row names the combat rule the turn would choose, as D-309 gives": the same definition; the code has no combat turn left in the resolution minute.
- D-75 and D-88 list what the permanent browser tests hold. The new scenario is a measure of the layout of a window in both layouts, and both entries provide for a scenario that comes with the fix of a defect only a browser shows (D-75, last sentence; D-88, "A further automatic check comes as D-75 gives for a scenario"). Their binding sentences were not widened. `guidelines/testing.md`, "Not tested on purpose", says the same.
- D-396, D-272, D-690, D-691, D-503: no sentence altered by the change.
- Comment at the head of `src/browser/over-screen.css` ("The content scrolls inside the block, so the handle of the sheet and the „✕” stay in place") and the sheet paragraph of the styleguide: still true.

## Searches

- By the names the code adds (`credits-window`, `over-screen-content`, `activeCombat`, `lastCombat`, „Autorzy grafiki”) over the tracked files outside `.the-way`, and by the lists of the browser tests (D-75, D-88): the hits are the ones above; the scene and the balance instrument use `lastCombat` for their own purposes and are unaffected.
- Not found or unclear: none.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B scripts/test.py tests/quality/test_source_tool_scope.py` (queue) | 0 | 4 OK |
| `npx prettier --check .claude/skills/loop2-play/SKILL.md` | 1 | the warning stands on the file at HEAD before this edit too |

Not run: the full gate; CI on the request is the final gate.

## Working copies

One temporary edit script and one extract of entries in the cycle directory, both removed.

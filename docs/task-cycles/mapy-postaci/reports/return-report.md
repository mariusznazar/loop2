# Report of the return step: mapy-postaci

## Status

done

## Commits and files

Commit `db960cc21` docs: :memo: bring the entries of the picked character's screen to what the tests hold (on `328f7fc82`, base of the change `ed1ecbd5`).

| File | Added | Removed |
|---|---|---|
| foundations/decisions.md | 6 | 8 |
| src/browser/view/send-lines.ts | 3 | 2 |
| tests/view/maps-who.test.mjs | 50 | 5 |

## What no longer matched, and the correction

- **D-1013, *Verification*:** named a character in an earning loop or the manual map run as unchecked. A test now holds it with its `decision:` line, so the unchecked part and its pair of examples are removed; the field reads `none`.
- **D-134, *Verification*:** named the state circle of a solved map's row in „Postęp” as unchecked. A test now holds it; the field reads `none`.
- **D-1014, *Verification*:** did not name the dashed line, the roles of the state circle of a list row, or „from one place”. All three are named now.
- **Parts with no test and not named:** the place of the switch between the tabs and their content (D-1013), the maps not yet solved or opened standing as for the team, the mark and words in „Co daje” and the return to the team's marks (D-1013, D-1014), and the skip of a never-solvable map when the strip picks where to open (the old case passed with the skip removed). Each has a test now. With the skip removed from the built code, `maps-who.test.mjs` gives exit 1, 12 passed, 1 failed.
- **A comment left untrue:** `send-lines.ts`, on `firstPick`, said the card opens with the first character that takes a pick; this holds with the whole team picked alone.

## Parts and their checks

Tests are in `tests/view/maps-who.test.mjs` unless named; the case is given by what it shows.

| Part | Held by |
|---|---|
| D-1013: the switch from the second character, „Cała drużyna” then the team in order with picture and name | test of the switch |
| D-1013: under the bar of tabs, over the content of every tab | the same test |
| D-1013: any character can be picked | test of the card with a character away |
| D-1013: every tab shows own and others' completions; „Cała drużyna” shows the team's | test of the marks on the strip and in the lists |
| D-1014: circle of another's map, its „✓”, label; own map as a solved one | the same test |
| D-1014: frame dashed, roles of frame, „✓” and words | unchecked, named; `design-token-contrast` holds the contrast of the dimmed roles |
| D-1014: the reader's words | the marks test and the test of the order of the rows |
| D-1014: maps not yet solved or opened as for the team | the marks test |
| D-1014: list row „○”, words beside the name, order of rows | the marks test, test of the order of the rows |
| D-1014: roles of the state circle and words in the lists | unchecked, named |
| D-1014: never-solvable map carries no words | test of the never-solvable map |
| D-1014: no strip opens at it | test of the skip |
| D-1014: screen and card read it from one place | unchecked, named |
| D-1014: the opening place; where none stands | the two tests of the opening place |
| D-1014: every change opens every strip anew, then it stays | test of the strips opening anew |
| D-1015: each opening picks the character; the fallback | tests of the card |
| D-1015: a pick in the card lasts on the page and changes neither other pick | test of the card |
| D-325: counters and bar of the picked character, with its name | test of the counters and bar; the marks test |
| D-325: counters of the tabs and of „Co daje” stay the team's | test of the counters and bar |
| D-325: the screen opens with „Cała drużyna”, the pick lives with the screen | test of the pick's life |
| D-134: a picked character's mark in place of the team's | the marks test |
| D-134: the row's filled circle | the marks test |
| D-272: the picture on the switch's button | test of the switch |
| D-272: „da wprawę” a short label under the name | the marks test (its presence); shadow and `accent` unchecked, named („the labels on them”) |
| design-token-contrast: `text-secondary` in the dimmed circle | `tests/invariants/test_design_token_contrast.py` |

## Where each settlement row went

| Row | Place |
|---|---|
| 1 | D-1013 |
| 2 | D-1014 (its column named D-331, which cannot hold it within 600 words) |
| 3 | D-325 |
| 4 | D-1014 (the same reason) |
| 5 | D-1014 (the same reason) |
| 6 | D-1015 (its column named D-329, the same reason) |
| 7 | D-325 |

No settlement is new in this step, and it writes no new entry, environment fact or glossary term.

## Compared and left as they are

- The task's other named entries (D-280, D-329, D-330, D-331) are narrowed by D-1014 and D-1015 and still hold outside that area. D-39, D-40, D-44, D-54, D-149, D-327, D-396, D-489 and D-499 match.
- The part map: the entry of `browser-view` still matches; the new files fall under `src/browser/view/**`.
- The glossary: „completion” and „solved map” are used as their entries give. No source outside the product is rested on that the foundation does not hold.
- The tutorial's hint on the maps („zielone są już rozwiązane”) is true of both green circles. The head of `send-card.tsx` and the comments of `send-card.test.mjs` on the first pick hold for a screen built anew.

## Other places that state what changed

Searched tracked files outside `.the-way` and `foundations/decisions.md` for „first character that/who”, „pick lives/stands”, „picks the first”, „pierwsza postać”, „kółko”, „zielone są”, „„Cała drużyna””, „da wprawę”, `maps-who`, `card-pick`, `MapsWho`, „Czyje”; and `foundations/` for „maps-who”, „switch”, „picked character”. Changed: the comment on `firstPick`. Named only: `.maps-who-mark` and `.maps-who-mark-note` in `maps-screen.css` and `judging-result.tsx`, an older class of the judging beside the program, which the new class `.maps-who` of the switch resembles by name; no selector of one matches the other.

## Checks

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/view/maps-who.test.mjs` (13 of 13) | 0 |
| the same with the skip of never-solvable maps removed from `dist/` | 1 |
| `eslint src tests`, `prettier --check src tests`, `npm run typecheck` | 0 each |
| `foundation_check.py`, `check_instructions.py` | 0 errors |

Not run: the other tests, since this step changes one test file, one comment and three fields of the decisions; `npm test` is CI's. The new cases were written after the code.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/author/` (edit scripts, the extract of the entries, the breakage script): removed. The breakage was made in the built `dist/`, restored by the same script.

## Unread material

The review reports of the fix were not read; the handoff does not name them. Of D-325 the new paragraphs and the fields were compared; its older sentences are unchanged.

## Searches not found or unclear

none

## Choices

| Choice | Rejected way | Cost if wrong |
|---|---|---|
| hold the gaps by cases added to the existing tests | name them unchecked in *Verification* | longer cases |
| keep this branch's decision numbers D-1013 to D-1015 | renumber here | the orchestrator renumbers if `main` took them |

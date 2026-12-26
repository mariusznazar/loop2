PASS 074025d767fc0060f15a441795d9782347c3eda5

Review of the fix `958cf5986a491f9da051b4ce259bb75a0c415ec3..074025d767fc0060f15a441795d9782347c3eda5`: one commit, `guidelines/styleguide-browser-view.md` alone, +6 -4.

## The findings of the findings file

1. **Fixed.** The rule "A picture of a character and the dot before its line name no one" has its sentence and its reason again (line 938). The sentence is general now, so I checked it against the code: `src/browser/view/character-portrait.tsx` sets `aria-hidden` for all three places that use it (`team-cards.tsx`, `character-screen.tsx`, `send-card.tsx`), `standing-figure.tsx`, `camp.tsx` and `scene-view.tsx` set it for the other figures, and the dot has it at both places that draw it before the line of what the character does (`team-cards.tsx:79`, `character-screen.tsx:222`). The sentence is true.
2. **Fixed.** Every identifier the finding names is added: D-274, D-329, D-331 and D-533 at the row `accent`, D-515 and D-502 at the main button, D-181 at the program editor, D-539 at the style of the mage and of the wolf. No identifier is removed. I read the passages that bear on the removed sentences: D-274, D-329, D-331, D-533, D-515, D-502 and D-539 hold what the list of removals gives them. For D-181 see the new Minor below.
3. **Answered, nothing to change.** The finding concerned a report, not the product. I keep it as an observation; nothing remains to do. The main checkout stays unchecked by me and by the agent of the fix.

## New findings

### Critical

none

### Important

none

### Minor

1. `guidelines/styleguide-browser-view.md`, *Decision* of "Program editor and the editing of a rule". The removed words "z liczbą, strzałkami i przyciskiem usunięcia" (`removed-sentences.md:519`) stand only in part in D-181, which gives the count and the deletion of such a position. The arrows, with "Usuń", stand in D-180, which this rule does not name. The list of removals names D-181, and my earlier finding repeated it without this check, so the fix did what the finding asked. Nothing is lost: D-180 is binding, and the list also names the case "gone positions move and are removed in their order, as any position is" of `tests/view/gone-part-trip.test.mjs`. Adding D-180 to the field and to that line of the list would complete it. It blocks nothing.

## Declined to judge

none

## Other places that state what the fix altered

The length of the file is now 130 852 characters, not 130 638. D-931 and its test state only the limit of 170 000. Earlier reports of the cycle give the old length for their own commits. The description of the request must use the new length, as the fix report says. A search of `guidelines/`, `foundations/`, `.claude/skills/` and `src/browser/AGENTS.md` for the restored sentence's words found no place that contradicts it.

## Checks run

- `git rev-parse HEAD`: 074025d7, the head of the range; `git status --short`: clean.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `npm test -- tests/quality/test_guideline_tables.py` through `heavy.py`, 18.4 GB free: exit 0, 2 tests.
- `npm test -- tests/quality/test_styleguide_length.py` through `heavy.py`: exit 0, 2 tests.
- The diff, read whole: no heading, no *Good*, *Bad* or *Invariant* field and no other sentence changes.

Not run: the full `npm test`, left to CI, whose result I have not seen; a browser, which the handoff forbids and which this change of text does not need.

No check took more than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/`: `character-portrait.tsx` whole, parts of `standing-figure.tsx`, `camp.tsx` and `scene-view.tsx`, and a search for the portrait and the dot, to check that the restored sentence is true.
- D-180, whose binding text holds the arrows of a position of the trip plan.

## Working copies

`.runs/review-whole/` held one index of decisions; removed. No copy of the repository was made.

## Unread material

The styleguide was not read whole again: I read the diff and the changed rules, and had read the file whole at 958cf598. Of the decisions the fix names, the binding passages that bear on the removed sentences were read, not the rationale, save D-181, read whole.

## Searches not found or unclear

none

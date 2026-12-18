done

# Slice 28 report

- Commit: see `git log -1` on `task/ekran-wyprawy` (base bf05f488). One file changed: `guidelines/coding-browser-module.md` (+3 -3 lines; ~+1 400 characters).
- Change: in the example "Kontrolki i ich aktualizacja" the list of shared controls now ends `ReactPickCell`, `ReactHints`, `ReactJoinedSwitch`, `ReactMoreMenu` i `ReactItemBadge`; after the `ReactTabBar` sentence come one sentence each for the three controls (D-501, `ReactMoreMenu` also D-285) and one for the description of a tab (`counter.description` of `ReactButton` kind `tab`, D-276). The rule "Wspólna kontrolka w jednej postaci" is generic and holds them without edit.

## Checks
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings (126 info).
- Size command — prints `313712 125484.8` (limit 127 000: passes; before the slice 125 135 per the handoff).

## Own-work check
Requirement: every state of the three controls has a case in `tests/view/shared-controls.test.mjs`. Read the four source files and the test titles: ReactJoinedSwitch (group/selected at 4507, click at 4556, locked at 4583), ReactItemBadge (4606), tab description (4635, 4680), ReactMoreMenu (closed 4768, open with lines/warning/destructive 4792, line click 4820, Escape 4837, click outside 4854/4883, second click 4923, pick 4939, pick with takesFocus 4957, `shut` 4982, closed takes no focus 5014). No state without a case.

## Walk
Alters no behaviour a user sees (guideline text only).

## Other places that state what changed
Searched the control names in guidelines/: no other list of the shared controls found beyond the one edited (not exhaustively beyond that list). The table "Files of this kind" has no rows for `react-switch.tsx`, `react-tab-bar.tsx` or the three new files; the file says a file added after the last audit takes no row, so I added none (named, not changed).

## Unread material
`.the-way/product-guidelines/coding/` files other than SKILL.md and template.md (starting_set, settle etc.) not read: the slice adds no rule, only an example sentence.

## Searches not found or unclear
none

## Working copies
none made.

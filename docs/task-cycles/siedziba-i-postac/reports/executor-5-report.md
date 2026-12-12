done

# Report — executor of slice 5, task `siedziba-i-postac`

## Summary

Slice 5 (the quotations of D-282 in the program editor and the rule editor, and the quotations of D-217 added at the foundation step in the maps screen and the team lines) is done. Only the wording of comment lines `// decision:` changed; no assertion, no case and no code changed. Four files, 14 lines replaced.

## Commits

- `4d2208c4` test: :white_check_mark: quote the written wording of D-282 and D-217 in the tests of the program editor, the rule editor, the maps screen and the team lines, where the foundation check reports the old one

Files changed (numstat, from the commit):
- `tests/view/program-editor.test.mjs` 4 added, 4 removed (the four D-282 lines at 1162, 1492, 1937, 1977)
- `tests/view/rule-editor.test.mjs` 2 added, 2 removed (D-282 lines at 1515, 1693)
- `tests/view/maps-screen.test.mjs` 2 added, 2 removed (D-217 lines at 1087, 1141)
- `tests/view/team-lines.test.mjs` 6 added, 6 removed (D-217 lines at 105, 113, 121, 129, 139, 173)

Working tree after the commit: clean.

## The wording taken

- D-282 (foundation entry, `foundations/decisions.md:4667-4706`): the quotation is the whole written sentence beginning "Each column of a screen is an area of its own that a narrower layout can rearrange, Siedziba holds the team in a tab of its own, „Drużyna”, beside which a further section of Siedziba takes a tab of its own, and the rule panel offers its pick in steps, the action first and its target after it". The requirement the four cases check is the pick in steps, the action first and its target after it. The first attempt quoted only the tail of this sentence, and the foundation check reported that it does not begin a sentence; the whole sentence was then used.
- D-217 (foundation entry, `foundations/decisions.md:6752-6784`): the quotation now begins "A character in the section „Kto idzie” of the card of a map shows, from its creation, …", in place of "The screen of a character, and that character in the section „Kto idzie” of the card of a map, show, from its creation, …", with the rest unchanged. In `maps-screen.test.mjs` (lines 1087 and 1141) the closing period inside the quotation was removed, since the written sentence continues with ", its minutes rounded up …" and the check reported the quotation as standing in no binding sentence with the period.

## Checks

Each check with its command and exit code:

1. `python -B .the-way/elements/common/foundation_check.py`, before the change: exit 1, 68 errors. Four of them in my files were in these lines: 6 for D-282 (`program-editor` 1162, 1492, 1937, 1977; `rule-editor` 1515, 1693) and 8 for D-217 (`maps-screen` 1087, 1141; `team-lines` 105, 113, 121, 129, 139, 173).
2. Same command, after the change: exit 1, 54 errors. None of the four files is reported any more. The errors that remain are outside my Change: `tests/view/team-lines.test.mjs:34` (D-475, not named by this slice), and the quotations in `account-screen`, `character-screen` and `headquarters-screen` (other slices of the task, see below). The foundation check as a whole is not a pass; the remaining errors belong to other slices.
3. `npm test -- tests/view/program-editor.test.mjs`: exit 0, 66 pass, 0 fail.
4. `npm test -- tests/view/rule-editor.test.mjs`: exit 0, 92 pass, 0 fail.
5. `npm test -- tests/view/maps-screen.test.mjs`: exit 0, 0 fail.
6. `npm test -- tests/view/team-lines.test.mjs`: exit 0, 0 fail.
7. `node node_modules/prettier/bin/prettier.cjs --check` on the four files: exit 0, "All matched files use Prettier code style!".

The failing test of each kind: none. This change alters comments only, so no test failed first. The failing check of this slice was the foundation check, run before and after as above. The run on the base is therefore not needed for any test; no test failed after the change.

Checks not run: the product's full gate `npm test` with no file, held back by the cycle's start argument. The foundation check's errors outside this slice's files are not this slice's to fix.

## Own-work check (section 3)

- Requirement: each quotation of D-282 and D-217 in my four files is a passage of the written entry that holds the requirement the case checks, and nothing else of the files changed.
- Check: `git diff HEAD~1 HEAD` restricted to the four files shows only `// decision:` comment lines changed (14 added, 14 removed); a grep of the added lines shows only the D-282 and D-217 quotations; the foundation check reports none of the four files afterwards; the four test files pass.
- Result: as stated. The tests were not run before the change, since no assertion changed.

## Reach beyond the handoff

None, beyond the foundation entries and the test files named in the handoff. I read the `Changing an existing test` section of `guidelines/testing.md` (lines 129-140) to see the cause the change needs; the cause is the wording the foundation step wrote for D-282 and D-217.

## Working copies

I made the outputs of the foundation check and of the four test runs as text files in `.runs\executor-5\`. They are removed; the directory is empty now.

## Other places that state what changed

Searched all tracked files outside `.the-way` with `rg -U` over the old wording ("Siedziba draws the team" and "The screen of a character, and that character in the section „Kto idzie” of the card of a map, show") and over the D-282 and D-217 decision lines. The hits outside my Change, not changed by me:
- `tests/view/account-screen.test.mjs` lines 3328-3329 and 5325-5326: D-217 quotations with the old wording (foundation check reports them)
- `tests/view/character-screen.test.mjs` line 258: D-217 quotation with the old wording (reported)
- `tests/view/headquarters-screen.test.mjs` line 169: D-282 quotation with the old wording (reported); line 459: D-217 quotation with the old wording (reported)

No other place in the repository states the old wording of D-282 or D-217 as what holds today.

## Unread material

- `guidelines/coding.md` (416 lines): not read; the change is comments in test files, which the handoff's Read names, but the handoff asked for it whole. I did not read it.
- `guidelines/testing.md` (510 lines): read only lines 129-140 ("Changing an existing test"). Not read whole.
- `.runs/task-cycles/siedziba-i-postac/task.md` line 97 (To do 14): read; the rest of the task not read, as the slice does not need it.
- The four test files: read at the named cases (program-editor 1158-1190, 1488-1520, 1933-1990; rule-editor 1511-1545, 1689-1720; maps-screen 1087 and 1141 lines; team-lines 105-173) and at the lines the grep reported. Not read whole.
- The foundation entries D-282 and D-217: read whole.

## Searches not found or unclear

- The foundation check reports `tests/view/team-lines.test.mjs:34` as a quotation of D-475 that stands in no binding sentence. It is not one of this slice's lines and not named in its Change or Goal. Not changed; the orchestrator should carry it to the slice that owns D-475.

## Questions

None.

## Status

done

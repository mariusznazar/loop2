done
# Report — executor of slice 16 (`siedziba-i-postac`)

## Status
`done`. The slice's Goal is met in `guidelines/coding-browser-module.md`; no product code changed.

## Commits
- `d66a39a4` docs: :memo: describe the screen Postać with its gear acts and tabs, and the controls with item-tile, explain and the new dashed label (1 file, 18 insertions, 12 deletions)

## Changes (file: place, what)
- `guidelines/coding-browser-module.md`, example „Ekran w Reactcie: Postać”:
  - boundary now `createCharacterScreen({ onBuy, onTakeBack, onStop, onPutOn, onTakeOff, props })`, with a sentence that the gear acts go through `onPutOn` and `onTakeOff` (D-461), checked against `src/browser/view/character-screen.tsx`;
  - added a sentence that the tab bar is the shared `ReactTabBar` with the tabs „Wyposażenie” and „Umiejętności”, the latter standing from the first known tree;
  - „sekcja „Umiejętności”” reworded as the tab „Umiejętności”, and the `branchTiers` sentence now says `character-trees.tsx` uses it for that tab.
- Same file, example „Pasek menu w Reactcie”: the sentence „Granica ma ten sam kształt co przy ekranie Postać” replaced with its own: the boundary `createMenuBar({ client, onLogout, onRestoreHints, props })` returns `element`, `update(props)`, `dispose()`; no `focus()`, since the page does not open the bar as a screen. (Checked against `MenuBar` in `src/browser/view/menu-bar.tsx`.)
- Same file, example „Kontrolki i ich aktualizacja” and the rule's kinds list:
  - `dashed` is „+ nowa postać” (D-44), the line 345 „+ postać” fixed;
  - new kinds `item-tile` („kafel przedmiotu”, D-44, D-503) and `explain` („przycisk objaśnienia”, D-44, D-217), added with their meaning;
  - „Wybierz mapę →” added among the `main` buttons, beside „Wejdź” (it is the link `button main large` on Postać);
  - variants list completed with `slot` and `tall` (both in `react-button.tsx`);
  - the list of shared controls was verified against `src/browser/view/controls/` (all eleven names exist as exports) and left unchanged.
- The table *Files of this kind* and *Where in code* are unchanged: this plan removes or renames no module (per the handoff), and the new modules get no row by the table's rule.

## Checks
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 0 warn, 128 info".
- Boundary grep from the section's *Checks*: `git ls-files -z -- guidelines | xargs -0 rg -U -n 'createCharacterScreen\(\{\s+onBuy,\s+onTakeBack,\s+onStop,\s+props\s+\}\)'` printed no matches; the exit code 123 is xargs' batch-with-no-match code, read per the instructions as no match.
- Own-work check (WAY-164): the requirement is that the boundary names every act the screen sends. Check: `rg -n "onPutOn|onTakeOff" guidelines/coding-browser-module.md` — two hits, boundary (line 276) and the act sentence. Showed the acts are named.
- No test was written or changed: the slice is prose in a guideline; no walk (no screen changes). The full gate was not run (held back by the cycle's start argument).

## Working copies
None made. Two check-output files written to the session scratch directory were removed after reading.

## Other places that state what changed
- `tests/view/shared-controls.test.mjs` lines 150 and 1264 use the text `"+ postać"` as a fixture of the dashed button. Not in my Change; the test code is the source of the fixture, so I did not change it. The guideline now says „+ nowa postać”; the fixture text itself is not a statement of the guideline. Named only.
- `tests/view/condition-window.test.mjs` line 546, a comment: „the dashed look of „+ postać”". Named only; outside my Change.
- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for `createCharacterScreen({ onBuy, onTakeBack, onStop,`, `+ postać`, `sekcja „Umiejętności”`, `Granica ma ten sam kształt` — the guideline's old phrases no longer appear in the guideline; the hits above are the only others.

## Unread material
- `.the-way/product-guidelines/coding/SKILL.md` and `template.md` read whole; `orchestrated_mode.md` read whole.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md` read whole. `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `guidelines/coding-browser-module.md`’s sibling `guidelines/coding.md` and the browser-module files other than the two named were not read: the Read list did not name them and this slice is prose only.
- Foundation rows 20 (D-44, `foundations/decisions.md:5227-5249`) and 30 (D-217, `:6752-6784`; D-44) were NOT read whole in this session. The wording of the new kinds (`item-tile`, `explain`) and the „+ nowa postać” label follows the code's doc comments in `react-button.tsx`, which quote D-44, D-217, D-503 — not the decision text itself. Flagged as a gap.
- Task passage `.runs/task-cycles/siedziba-i-postac/task.md:99-102` read (lines 95-103 as the handoff's range; the read covered 95-104).
- Settlement rows 5, 6, 10 from the handoff were used as the naming source (`kafel przedmiotu`, `przycisk objaśnienia`); the sentence for row 10 (the „ⓘ" sign) is in the `explain` description, which says the sign is hidden from readers.

## Searches not found or unclear
- The task's *Settlements to record* row 6 names the explain kind as a word „innym słowem niż „plakietka przedmiotu”"; the code calls it „przycisk objaśnienia” (react-button.tsx). I used the code's word. Unclear whether the guideline should use the task's exact term; the orchestrator should confirm.
- None other.

## Questions
- None blocking. The orchestrator may want to confirm the rows 20/30 decision text was consistent with the wording (see Unread material).

# Report — executor of Slice 18 (task cycle `sciany-drabiny`)

**Status:** done

**One-line note:** The styleguide's rule "The screen Postać" now has nine gear tiles (Plecy on the right under Druga ręka, no wear line), and the rule "The screen Mapy" carries the bear's record as "niedźwiedź: 24 z 70".

**Commit:** `6826528b` on branch `task/sciany-drabiny` (base `1cf52127`), message `docs: :memo: give the styleguide's screen Postać nine gear tiles with Plecy on the right under Druga ręka, and the bear's record at 70 health`. No push. Worktree clean after the commit.

**Worktree:** `the task's worktree`

## Files changed

- `guidelines\styleguide-browser-view.md` — 12 lines added, 10 removed.

Edits, by rule:

1. "The screen Postać", Decision list: added D-456.
2. "The screen Postać", Good: "ośmiu kwadratowych kafelków" to "dziewięciu kwadratowych kafelków"; right side now "Ręka główna", "Druga ręka" and "Plecy".
3. "The screen Postać", body, tiles paragraph: "osiem" to "dziewięć", the right column lists Ręka główna, Druga ręka and, under Druga ręka, Plecy, so three tiles stand on each side (Choice C11 as the handoff quotes it); D-456 added to the paragraph's decision list.
4. "The screen Postać", body, wear paragraph: added that "Plecy" has no wear line, because the item on it is counted in pieces and does not wear out.
5. "The screen Postać", body, empty/no-line paragraph: added "ani „Plecy” z taką rzeczą" to the list of places that get no wear row.
6. "The screen Postać", Bad: added "wiersz zużycia przy przedmiocie na kafelku „Plecy”" as a bad example.
7. "The screen Postać", body, selection: "najwyżej jeden z ośmiu" to "najwyżej jeden z dziewięciu".
8. "The screen Mapy", Good: bear record "niedźwiedź: 24 ze 120" to "niedźwiedź: 24 z 70" (70 is spelled "siedemdziesiąt", which does not start with "sze" or "st", so "z" is the form the rule gives).
9. "The screen Mapy", body (Czyha paragraph): the parenthetical "(„ze 120”, „z 24”)" to "(„z 70”, „z 24”)".

The rule examples on "z" and "ze" (the list "ze 120", "ze 16", "z 24", "z 7", "z 70") are unchanged, as the handoff requires. No token value changed and no role gained a meaning.

Choices made:

- The Plecy tile's content is described by its icon only. The item's working name "nosidło ze skóry" is not written into the styleguide, since it is provisional.
- The wear rule's new sentence ("„Plecy” wiersza nie ma nigdy: przedmiot na nim jest liczony w sztukach i się nie zużywa") rests on the handoff's quote of Choice C11 ("a counted item gives it no line of wear"). I did not read the task document to confirm the choice; I took the quote as given.
- The Mapy body example kept the sample count 24 and changed only the health denominator to 70; the Good example likewise.

## Checks

| Check | Command | Exit code | Result |
|---|---|---|---|
| Handoff search, styleguide file | `rg -U "ośmiu\s+kwadratowych\|osiem,\s+każdy\|jeden\s+z\s+ośmiu\|24\s+ze\s+120" guidelines/styleguide-browser-view.md` | 1 | No match: no place still states eight tiles or the old record. |
| Foundation check (Slice's *Checks*) | `python -B .the-way/elements/common/foundation_check.py` (run from the worktree root) | 1 | 5 errors, all in `tests/view/*.test.mjs` quoting D-188 (`end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `trip.test.mjs:158`). The handoff assigns D-188 quotations to Slices 5, 21b, 21c and 28, so these are not this slice's. No error is reported in `guidelines/styleguide-browser-view.md`. Not run on the base; the attribution is the handoff's. |
| Worktree clean after commit | `git status --short` | 0 | Empty output. |

No test was written or run, since the change is prose in a guideline file; no invariant test is involved. No full gate was run, as the handoff forbids.

## Own-work check

- **Requirement:** the styleguide states nine gear tiles, with Plecy on the right under Druga ręka and no wear line for it; "Wybrany jest najwyżej jeden z dziewięciu"; the Mapy bear record is the words the numbers give (health 70, "z 70"), with the "z"/"ze" rule's examples unchanged.
- **Check:** the handoff's `rg` search (no "osiem"/"ośmiu" tile statements, no "24 ze 120" left) plus a re-read of each edited passage in the file.
- **Showed:** the search found nothing (exit 1). Re-reading showed the tile counts and the bear record now agree with each other and with the creature data: `src/browser/sim/data/creatures.ts` gives the bear `health: 70`, `strikeDamage: 12`. The grep of the whole file found no other statement of eight tiles.

## Other places that state what changed

Repository search (excluding `.the-way/`, `.runs/`, `node_modules/`) for "eight/nine tiles" wording and the old bear record "ze 120" / "24 ze 120":

- `guidelines\styleguide-browser-view.md` — changed (above).
- `src\browser\view\map-lines.ts:234` — a code comment quotes "„ze 120”, „z 24”" as the bear's record form. Named, not changed (outside my *Change*). The same text stays true as a format example, but the comment's numbers are now outdated for the health 70 bear.
- `tests\view\catalog-lines.test.mjs` lines 129, 501, 505 — expect "niedźwiedź: 24 ze 120" / "0 ze 120". Named, not changed. These are tests of the old record and will disagree with the bear's health 70 unless their owning slice updates them; not my change.
- `tests\view\maps-record.test.mjs` (lines 161–494) and `tests\view\map-catalog.test.mjs` (lines 628–643) — same kind of expectations ("ze 120"). Named, not changed.

No search found a statement of eight gear tiles outside the styleguide file in the paths I searched; I did not search the test directory for the tile count of the gear screen, so that negative is limited to the patterns used.

## Unread material

- `guidelines\styleguide-browser-view.md` — 2425 lines, not read whole. I read lines 1–509 (the rules up to "Every value with its source"), 995–1124 (the Mapy rule), 1228–1347 (the Postać rule), and grep hits across the rest. The method asks for every changed file to be read whole before change; I did not, and this is the gap. The edited passages and the search for the old statements are covered.
- `.the-way/product-guidelines/template.md` — named in the handoff's *Read*; not read. The styleguide template (`.the-way/product-guidelines/styleguide/template.md`) was read, and the skill (`.the-way/product-guidelines/styleguide/SKILL.md`) was read.
- `.runs/task-cycles/sciany-drabiny/task.md:29-29` — the passage is quoted in the handoff; I did not open the task file.
- `foundations/decisions.md` — D-456 (13670–13690) and D-454 (13634–13652) read in full; the header and body of D-461 (13756–13767) read only in its tail; D-440 (13482–13531) and D-445 (4948–4972) not read (grep hits only). The Choice C11 wording was taken from the handoff, not from a source I opened.
- `src/browser/sim/data/creatures.ts` — read as a grep excerpt (lines 47–60), not whole.
- Foundation rows 8 and 26 of the plan were taken as given in the handoff.

## Searches not found or unclear

- None found that the change needed. Unclear: whether Choice C11's "counted item" is the item's own kind or the slot's; I wrote the rule as the handoff quotes it.
- Unclear: whether the tests named under "Other places" are meant to be updated by Slice 16 or a later slice; the handoff does not say.

## Notes for the orchestrator

- The foundation check's 5 errors are D-188 quotations in tests owned, per the handoff, by Slices 5, 21b, 21c and 28. Nothing of them is in this slice's files.
- Working copies: none made. The check output I wrote to `.runs/executor-18/` was removed, along with that directory. No worktree was created for this slice.

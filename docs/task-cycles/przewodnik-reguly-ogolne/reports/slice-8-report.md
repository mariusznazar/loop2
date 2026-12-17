# Slice 8 report — the screen Postać

**Status:** done with concerns (the foundation check exits 1 on 70 errors that are none of this slice's; see Checks)

## Commits and files

- `3f509d9d` — `guidelines/styleguide-browser-view.md`: +45 / −240 lines.
- Worktree ``, base `0fe9a41b`.

What changed in the file:
1. „The screen Postać” is now the short form (Decision, Invariant `none`, one line of files, a list of rules, one-line Good and Bad; the description is gone) and stands right after „The screen Siedziba”, before „The screen Mapy”. Order checked: Siedziba (1433), Postać (1468), Mapy (1504).
2. Decision list: the old list plus D-513, D-42, D-47, D-281. D-447 and D-513 (moved sentences), D-39, D-40, D-44 stay.
3. A new general rule „A picture of a character and the dot before its line name no one” (line 1424, before „The screen Siedziba”). It takes the rule that both screens held: the picture of a character on a card and the dot „●” before the line of what it does are hidden from the screen reader. It left the Siedziba list (the bullet „Obrazek postaci na karcie i kropka …”) and Postać's list does not hold it.
4. Good and Bad of Postać kept as they were (already one line each).

## Rules of the list that stayed

Each has a reason; 23 rules (list in the section). Reasons I wrote where the old text gave none, or gave a different one (Mariusz-visible, please check):
- Liczba drzew odmieniona („1 drzewo”, „4 drzewa”, „5 drzew”): old text gave no reason; I wrote „polska liczba bierze po liczbie trzy formy rzeczownika” (my own, not from a source).
- Obrazek w polu o promieniu 8 px: the radius has no source reason; the reason written is for the fractional scale (old text: the picture does not move, so it does not jitter). No reason for the 8 px itself was found.
- Przycisk karty w telefonie na całą szerokość: old text gave no reason; I wrote „karta służy wysłaniu gracza dalej, a jej przycisk jest jej jedyną kontrolką” from D-447 and the Main button rule; it is my reading.
- Kafelek gałęzi: reason „niesie dwa przyciski i nie jest sam klikany” is my inference from the old text („blok obrysowany, nie kontrolka”).
- Druga kolumna (order of sentence, rows, pick): reason taken from D-461 („gracz czyta liczby, zanim zmieni”), which speaks of the header of the pick only.
- The general rule's Bad („tekst alternatywny … czytany przed imieniem”) is my example; the sources say only „hidden from readers of the screen”.

## Rules dropped because stated elsewhere (with where)

- One column, order of areas, tabs below the card, tab content straight under the bar with no card: D-446, D-282, D-396; rules „Section headings, group headings and cards” (tab content without a card) and „Two layouts and one threshold between them”.
- „← Siedziba” is a link, 36 px: D-280, rule „Main button, secondary action and tab” (36 px). Its look stayed as a rule.
- Header card: name as screen heading, 24 px, title: rule „Section headings…” (screen title); breaking of the name: „A name typed by the player breaks in its row”; picture field 96 px, scale 2.25, still, picture on `highlight` in `divider`: D-446, D-40; „pokolenie {n}”: D-218; archetype icon as a mask in the name's colour: D-446; line of what the character does and its roles, the dot: D-447, D-39; line „Pętla zatrzymana …”: D-245; plaque, one for the team, „ⓘ”, explanation: D-217, rules „States of shared controls”, „A block over the screen closes where the click lands”.
- „Wybierz mapę →”: a link, main button, look, 52 px / 17 px, no `highlight` under the pointer, in a manual run and loop: D-447, D-274, rule „Main button…” (52 px, both layouts) and „States of shared controls” (same states); „Zatrzymaj” and focus moving to „Wybierz mapę →”: D-447, D-44, rule „Focus does not fall to the page”.
- Tabs, counters „{n} z {m} miejsc”, „{k} pkt do wydania” in `accent`, tab look: D-446, D-199, D-276, D-499, rule „Main button…” (tab, 52 px, 20 px padding); entering opens „Wyposażenie”, trees folded: D-446, D-199. No section heading in a tab; sentence of D-287 at the top: D-287, „Section headings…”.
- The two top sentences of „Wyposażenie”, tiles disabled in a manual run: D-462, D-287.
- Figure: same picture, twice the size, still under reduced motion, no clearing, a picture not a control, hidden from the reader, no text: D-445, D-272, D-389.
- Tiles of slots: shown even when empty: D-454; nine slots and their places: D-456; tile look (`highlight`, `control-border`, no change under the pointer, selected frame `selected`, `aria-pressed`, one selected, disabled text, empty state, shared control, touch target, square): D-40, D-44, D-461, rules „States of shared controls” (tile of a slot), „Everything is done by touch…”; icon as a mask in `text-strong`: D-43, „States of shared controls”.
- Wear rows in the phone layout under the tiles: D-467. Numbers of a piece belong to the piece, not the kind: D-471.
- Pick: opens beside / under the tiles, one cell per piece, order of arrival, the piece moves: D-461, D-474; the pick cell is the shared one on `panel` in a block on `highlight`: „States of shared controls” (pick cell); grey cell with reason: D-289 and the same rule.
- „Umiejętności” tab absent before the first tree, sentence of D-287 only for the manual-run character: D-199, D-287, D-200, D-492. Row of a tree: columns' contents, collapser, click on the row, keyboard, `aria-expanded`, folded on entering, phone: no level, no numbers, bar under the name, collapser 40 px: D-199, D-500, D-44, rules „States of shared controls” (collapser), „Main button…” (40 px). Bar: track `text-disabled` at 2:1, fill `text`, no green: D-513, D-42.
- Branches: tiers, headings „od poziomu {n}”, `text-strong`, no bar: D-199, D-496, „Section headings…”; side by side / one under another in the phone layout: D-199; „Kup” as the action of a section, disabled loses `accent`, „Cofnij” plain, at every branch: D-199, D-274, D-492, „Main button…”; „Kup” disabled when no points / full / level not reached / manual run going: D-199, D-200, D-287, D-494; rows not reached greyed with the heading as reason: D-199, D-494 (the look stayed as a rule); touch target of „Kup” and „Cofnij” in the phone layout: D-396, „Everything is done by touch…”.
- Last rule „Ekran nie wnosi nowej roli… długości stoją w pliku tokenów”: rules „Each role in its meaning” and „No value in place of a design token”.
- Rule moved to the general rules and out of both lists: the picture of a character and the dot hidden from the screen reader (Siedziba list and Postać text).

## Rules removed outright

None. Nothing was removed for length; all removals above are „stated elsewhere”.

## Rules for the project's notes

None (no rule concerning a thing the rebuild of tasks 4–7 does not change was removed).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 70 errors, none at `guidelines/styleguide-browser-view.md` (searched the output for the file: no line). All errors are quotations of `decision:` lines in `tests/view/*.test.mjs` that "stand in no binding sentence" of D-44 / D-40 etc. (e.g. `tests/view/shared-controls.test.mjs:4252`, `tests/view/world-area.test.mjs:750`). I did not run it on the base to confirm they are not caused by earlier slices; they concern test lines, which this slice does not touch (guess: they follow the decisions stage's moved sentences; the task's point 7 gives those lines to a later step). Output at `.runs/executor-8/fc.txt`.
- `rg -n '^### ' guidelines/styleguide-browser-view.md` — exit 0; order Siedziba, Postać, Mapy.
- Full gate / `npm test`: not run (held back by the handoff).

## Own-work check

Requirement most likely missed: „A rule a decision or a general rule already states does not stay” — I checked each remaining rule against the 46 decisions the section names (index at `.runs/executor-8/index.md`) and against the general rules on tiles, pick cell, collapser, tab, main button, touch, layouts. The remaining risk is rules that are partly stated (counter, sentence order, pick open/close); I kept them as rules because the decisions do not state the whole of them. Check: re-read of every kept rule against the index; result: none found stated word for word.

## Other places that state what changed

Searched `The screen Postać` and `The screen Siedziba` over the repository (outside `.runs`, `.the-way`, `foundations`): comments `src/browser/character-screen.css:12` and `:299` and the guidelines line „Main button…” name the rule „The screen Postać”/„The screen Siedziba” by name; the names stay, so no place is left stating the old. The picture/dot rule: no other place states it. Outside my *Change*, named only: `src/browser/character-screen.css:299` says the header card is described by the rule „The screen Postać”; the rule no longer describes the card, only keeps what no decision states. Nothing changed there.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (make-change names it for a slice) — read.
- `guidelines/styleguide-browser-view.md` outside the named ranges: the rules „Sections of screens”, „States of shared controls” (500–635), „Two layouts…”, „Nothing scrolls…”, „Main button…”, „Focus does not fall to the page”, to decide which rules are stated elsewhere, and the Siedziba section (to find the rule held by both screens). Also `src/browser/view` file names (listing) for the files line.
- Decisions beyond the section's list, read through the index: D-47, D-42, D-281, D-513 (added to the Decision list), D-246, D-502, D-503.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md`: not read (the slice changes no code and no test; handoff's *Read* names them).
- `foundations/decisions.md:5005-5031` (D-447): read through the decision index, not by line range.
- `task-frozen.md` items 2–4 and the criteria: read whole (lines 26–61).
- `template.md:151-177`: read whole.

## Searches not found or unclear

- Whether the 70 foundation-check errors also occur on the base: not checked (see Checks).
- A source reason for the 8 px radius of the header-card picture and for the full-width phone button: not found.

## Working copies

None made except `.runs/executor-8/` (index.md, rules.md draft, fc.txt) inside the ignored `.runs/` of the worktree; left in place for the orchestrator to read, full path `.runs\executor-8`.

## Choices

- A new general rule for the shared picture/dot rule, placed after „Section headings, group headings and cards” and before the screens; rejected: folding it into „A name typed by the player breaks in its row” (different subject). Cost if wrong: the rule sits as a one-paragraph general rule that only two screens use.
- Kept Good and Bad of Postać unchanged (one line each); rejected shortening, since the task asks no length cut for a finished screen.
- Kept the Postać rules in groups (several facts per bullet, one reason) rather than one fact per bullet, to keep reasons short.

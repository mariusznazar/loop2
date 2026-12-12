done with concerns

# Report — the plan's *Foundation entries*, part A (rows 1-15), task `siedziba-i-postac`

Method: `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md`, each
entry written by `.the-way/elements/decisions/skill/SKILL.md` (with `read.md`, `decide_entry.md`,
`template.md`, `examples.md` and WAY-03 of the-way's log, `elements/common/rules.md`,
`elements/common/way_of_working.md`). No invariant, glossary term or part of the map was written.
`.the-way` stands at c81d2fa3fe762e2ae70ba583d6997a361b1c0e72, the commit the gitlink records. The
task document matches sha256 f674594db1fd and the project definition f907e34173fe.

## Files changed and commits

`foundations/decisions.md` only: +230 −118 lines in all.

- `a4cb3d30` docs: :memo: record D-502, what stands on Siedziba and in what order, and D-503, how
  Siedziba shows the items of the chest, ... (+52 −1)
- `4455be09` docs: :memo: put the team and the chest of Siedziba in tabs in D-282, D-184, D-246,
  D-389, D-474 and D-475, the chest as a grid of tiles, and open the credits on Siedziba in a
  window from the link „Autorzy grafiki” in D-27 (+91 −61)
- `c3e0bce1` docs: :memo: give the screen Postać its header card with the picture of the character
  at fractional scales, the tabs „Wyposażenie” and „Umiejętności”, „Wybierz mapę →” as the main
  button and „Podejrzyj wyprawę” in D-445, D-446, D-447, D-199, D-201 and D-461 (+87 −56)

Nothing under `.runs/` was committed; every file was staged by explicit patch of
`foundations/decisions.md` (`git apply --cached`), never `git add -A`, `.` or `commit -a`.

The two new decisions took the next free numbers, D-502 and D-503 (the log ended at D-501, and no
withdrawn number holds either). Both stand at the end of the section „Screen Mapy and Siedziba”,
after D-389; that section's sentence now reads „What the screen Mapy shows of maps and characters,
and what Siedziba shows and in what order, from the picture band at its top to the tiles of its
chest.” The request names that section.

## The entries

| Plan row | Entry | Mark | Meaning (English) | Meaning (Polish) |
|---|---|---|---|---|
| row 1 | D-502 — What stands on Siedziba, and in what order? (new) | projected | Siedziba holds, from the top, the band of the camp, the heading with one sentence, the report's row, the tabs „Drużyna” (with the count of characters, the plaque, the cards and „+ nowa postać”) and „Skrzynka” (with the capacity counter and the chest), and the link „Autorzy grafiki” last; each entering opens „Drużyna”. | Siedziba ma od góry obraz obozu, tytuł ze zdaniem, wiersz raportu, zakładki „Drużyna” (licznik postaci, plakietka, karty, „+ nowa postać”) i „Skrzynka” (licznik pojemności, skrzynka), a na końcu odnośnik „Autorzy grafiki”; każde wejście otwiera „Drużynę”. |
| row 2 | D-503 — How does Siedziba show the items of the chest? (new) | projected; Settlements to record, row 12 | The tab „Skrzynka” shows the chest as a grid of square item tiles (one per counted item with its count, one per piece), each opening its details in a window on a computer and a sheet from the bottom on a phone, framed in `accent` while open; the details' „w skrzynce: {n}” counts the pieces of the item in the chest, also in the details of a piece. | Zakładka „Skrzynka” pokazuje skrzynkę jako siatkę kwadratowych kafli (przedmiot liczony z liczbą, każdy egzemplarz osobno), które otwierają szczegóły w okienku na komputerze i w arkuszu od dołu na telefonie; „w skrzynce: {n}” liczy sztuki tego przedmiotu, także w szczegółach egzemplarza. |
| row 3 | D-27 — Where do the game's icons come from? | projected; Settlements to record, row 3 | The one section of credits stays folded at the end of the login card and opens on Siedziba in a window over the screen from the link „Autorzy grafiki”, the last thing of the screen: in the middle of the screen on a computer, its list scrolling inside, and as a sheet from the bottom on a phone, closed by „✕”, a click outside and Escape. | Jedna sekcja autorów grafiki stoi złożona na końcu karty logowania, a na Siedzibie otwiera się z odnośnika „Autorzy grafiki” w oknie nad ekranem — na środku na komputerze, arkuszem od dołu na telefonie — zamykanym „✕”, kliknięciem poza nim i Escape. |
| row 4 | D-282 — What do the screens leave room for from the start? | projected | Siedziba holds the team in a tab of its own, „Drużyna”, and every further section of Siedziba takes a tab of its own; columns as areas and a pick in steps stay. | Siedziba trzyma drużynę w zakładce „Drużyna”, a każda kolejna część Siedziby dostaje własną zakładkę; obszary w miejscu kolumn i wybór w krokach zostają. |
| row 5 | D-475 — How do the chest of Siedziba, the end-of-run window and the lists of the trip plan show pieces? | projected | In the chest of Siedziba each piece is a tile of its own with no count, its numbers in its name and details, in order of arrival, and a counted item one tile with its count; the end-of-run window and the trip plan still count pieces by kind. | W skrzynce Siedziby każdy egzemplarz to osobny kafel bez liczby, z liczbami w nazwie i szczegółach, w kolejności przybycia, a przedmiot liczony — jeden kafel z liczbą; okno końca przejścia i plan wyprawy dalej liczą po rodzaju. |
| row 6 | D-446 — What does the screen Postać show of a character in its header card, and what stands under that card? | projected; Settlements to record, row 11 | The screen Postać opens with a header card (picture, name as heading, generation, archetype icon and name, what it does, the plaque, the button at the right) and under it the tabs „Wyposażenie” and „Umiejętności”, „Wyposażenie” open at each entering; the same still picture stands on the card on Siedziba without the archetype icon, in a 56 px field at 1.3125 there and a 96 px field at 2.25 in the header card. | Ekran Postać zaczyna karta nagłówka (obrazek, imię, pokolenie, ikona i nazwa archetypu, stan, plakietka, przycisk po prawej), pod nią zakładki „Wyposażenie” i „Umiejętności”; ten sam nieruchomy obrazek stoi na karcie w Siedzibie bez ikony archetypu, w polu 56 px w skali 1,3125, a w karcie nagłówka w polu 96 px w skali 2,25. |
| row 7 | D-447 — What does the screen Postać say of what the character does now? | projected | The line of what the character does stands in the header card after the archetype's name and on the card on Siedziba; a character at the camp has the main button „Wybierz mapę →” to `#/mapy` at the right of the header card and at the foot of its card on Siedziba, and the card of the character of a manual map run has „Podejrzyj wyprawę”. | Linia stanu stoi w karcie nagłówka po archetypie i na karcie w Siedzibie; postać w obozie ma główny przycisk „Wybierz mapę →” w karcie nagłówka i na dole karty w Siedzibie, a karta postaci przejścia ręcznego ma „Podejrzyj wyprawę”. |
| row 8 | D-199 — What does the screen Postać show of character skills? | projected | „Umiejętności” is a tab, absent before the first known tree, with „{k} pkt do wydania” in `accent` under its name while points wait and the number of known trees otherwise; in the phone layout the row of a tree leaves out level, practice numbers and points and sets the bar under the name. | „Umiejętności” to zakładka (od pierwszego drzewa) z licznikiem „{k} pkt do wydania” w akcencie albo liczbą drzew; na telefonie wiersz drzewa nie ma poziomu, liczb wprawy i punktów, a pasek stoi pod nazwą. |
| row 9 | D-184 — How does the headquarters show the chest's capacity? | projected | The capacity stands as „{pieces} / {cap}” under the name of the tab „Skrzynka” and as a bar of fullness filled in `accent` at the top of the tab; an empty chest reads „0 / 60” with „Skrzynka jest pusta.” in place of the grid. | Pojemność skrzynki to licznik „{sztuki} / {pojemność}” pod nazwą zakładki „Skrzynka” i bursztynowy pasek zapełnienia na górze zakładki; pusta skrzynka ma „0 / 60” i „Skrzynka jest pusta.”. |
| row 10 | D-246 — What does the player read after being away? | projected | The row that counts the lines of the report stands above the tabs of Siedziba, whichever tab is open, while the lines stay in the cards of „Drużyna”. | Wiersz liczący linie raportu stoi nad zakładkami Siedziby, widoczny przy każdej z nich, a linie zostają w kartach „Drużyny”. |
| row 11 | D-445 — How does the figure of a character stand on the screen Postać? | projected | The moving figure stands among the tiles of the gear in the tab „Wyposażenie”, not in a left area and not in the header card. | Ruchomy ludzik stoi pośrodku kafli wyposażenia w zakładce „Wyposażenie”, nie w lewym obszarze i nie w karcie nagłówka. |
| row 12 | D-461 — How does the player change the gear on the screen Postać? | projected | The pick of a slot opens beside the tiles of the slots in the computer layout and under them in the phone layout. | Wybór przedmiotu do miejsca otwiera się obok kafli miejsc na komputerze i pod nimi na telefonie. |
| row 13 | D-201 — What does the map-run view show of its practice? | projected | Unchanged in its binding sentences; its rationale names the tab, not the section, „Umiejętności”. | Bez zmiany części wiążącej; uzasadnienie mówi o zakładce, nie sekcji, „Umiejętności”. |
| row 14 | D-389 — What does the picture band at the top of Siedziba show, and how does it stand and move? | projected | The characters the band does not hold are listed by the tab „Drużyna”. | Postacie, których pas nie mieści, wymienia zakładka „Drużyna”. |
| row 15 | D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks? | projected | The pick of a slot and the chest of Siedziba show the pieces of one kind in order of arrival. | Wybór miejsca na ekranie Postać i skrzynka Siedziby pokazują egzemplarze w kolejności przybycia. |

No entry is marked `the cycle's`. Each *Rejected* sentence a settlement row adds holds only the
ways its source keeps (D-503: Q8, case 5, ways b and c, with b2 left out as a reading of the
process; D-446: Q8, case 4, ways b and c; D-27: Q2, case 3, way b).

### Pairs of examples added

Every pair below is a pair carried only until a test of this change holds the sentences, as
`elements/decisions/skill/SKILL.md`, step 3, gives: the later slices write the tests the
projected *Verification* assigns to the task that brings Siedziba and the screen Postać, and the
return step turns each pair's part into the clause `tests:`. They are not marked `the cycle's`.
Their full wording, word for word, is the field *Verification* of each entry in
`foundations/decisions.md` at `c3e0bce1`; it is appended at the end of this report.

## Choices, with the way rejected and the cost if wrong

1. **Passages that tests quote were kept word for word where their meaning holds** (the plan's
   choice „quoted passages”):
   - in D-246 the first sentence keeps „in „Drużyna”” instead of the projected „in the tab
     „Drużyna””;
   - in D-199 the sentence „Each known tree stands as a row in columns: its name, …” stays, and the
     projected „the phone layout leaving out the level, …” is its own paragraph;
   - in D-199 „The trees stand folded, … the row of a tree starts with its collapser (D-500), at
     which the keyboard stops.” from task 1 stays in place of the projected wording, as does the
     sentence „„Kup” is the action of its section (D-274).”; D-500 already defines the collapser;
   - in D-27 „A section of credits, folded and opened with one click, stands on the login card” stays
     at the start of the sentence.

   Five projected sentences therefore do not stand word for word in the log (the own-work check
   below lists them), each with its meaning kept. Way rejected: the projected wording word for
   word. Cost if wrong: 48 more quotations to re-point:
   - 33 of D-246;
   - 14 of D-199: 7 of „Each known tree …”, 4 of „Within a tier …” and 3 of task 1's sentences on
     the collapser and on „Kup”;
   - 1 of D-27.

   A later reader comparing the log with the definition also sees different words with the same
   meaning.
2. **Only the part the code makes true where the projected text describes screens of tasks 3 and 4**
   (WAY-126):
   - D-282's *Verification* keeps its present examples about the phone layout of the screen of a map
     run („the world, the program and the area with the tabs „Kronika” and „Teren””) and the list of
     maps and the card of a map of Mapy. It does not take the projected examples, which name the
     tabs „Program”, „Kronika” and „Plecak”, „Teraz / Potem”, the page of a map and the card
     „Wyślij na wyprawę”. None of these exists in the code today: no file under `src/` holds
     „Wyślij na wyprawę”.
   - D-474's *Rationale* keeps „where the line of the backpack names kinds with counts”, where the
     projected text reads „the badges of the backpack”, which task 4 brings.

   Way rejected: writing the end state now. Cost if wrong: tasks 3 and 4, which write neither entry
   (both are "Written by" task 2), must edit these places when their screens arrive; see the
   concern below.
3. **D-461 *Verification*:** the projected clause `tests:` still reads „the tile of a slot opening
   under it the pick”, which goes against the new binding sentence (beside the tiles in the computer
   layout). The clause now reads „the tile of a slot opening the pick”, and where the pick stands is
   held by a pair. Way rejected: the projected words. Cost if wrong: none to the product.
4. **D-27, task 1's paragraph on the collapser** („Each section of credits stands folded under the
   row of its collapser (D-500) …”) became „On the login card the section of credits stands folded
   under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”.”. On Siedziba the
   section no longer stands folded under a collapser. Row 3's sentence is the second sentence of
   that paragraph. This change forces 4 of the broken quotations.
5. **Placement of D-502 and D-503** in the section „Screen Mapy and Siedziba”, with the section's
   sentence widened. Way rejected: D-503 in „Trip plan, chest and items”, beside D-184. Cost if
   wrong: moving an entry.
6. **Commits split by group** with `git apply --cached` of parts of one diff: the new entries, the
   Siedziba entries, the Postać entries. The new entries come first, since D-27 refers to D-503.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, „49 errors”: every error is a
  broken quotation (listed below), and nothing else. No error of the number of sentences or words,
  no decision that nothing holds, and no field error. Run before and after the commits with the same
  output.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (step 4.3 of
  `way_of_working.md`) — exit 1, the same 49 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, „0 error, 0 warn, 141 info”.
- Not run: `npm test`, the full gate. It is the cycle's run, as the handoff gives. No test was
  written or changed, and no code.

I did not run the foundation check at the base, but every one of the 49 errors cites a decision my
commits changed.

## Broken quotations (file:line — entry that forced it)

49 lines, against the 94 that task To do 14 counts at a2d43a64.

- D-27 (13; forced by D-27 and Settlements to record, row 3: the credits on Siedziba no longer stand
  folded at its bottom; 4 of them quote task 1's paragraph on the collapser, now limited to the
  login card): `tests/invariants/test_icon_credits.py:414`, `tests/view/account-screen.test.mjs:5565`,
  `tests/view/account-screen.test.mjs:6208`, `tests/view/headquarters-screen.test.mjs:238`,
  `tests/view/headquarters-screen.test.mjs:239`, `tests/view/icons.test.mjs:375`, `:392`, `:429`,
  `:444`, `:459`, `:483`, `:499`, `:592`
- D-282 (7; the team in a tab, not a section with a heading):
  `tests/view/headquarters-screen.test.mjs:169`, `tests/view/program-editor.test.mjs:1162`, `:1492`,
  `:1937`, `:1977`, `tests/view/rule-editor.test.mjs:1515`, `:1693`
- D-246 (6; the row above the tabs of Siedziba): `tests/view/away-report.test.mjs:85`, `:367`,
  `:435`, `tests/view/headquarters-screen.test.mjs:746`, `:791`, `:841`
- D-461 (6; the pick beside the tiles, under them on a phone):
  `tests/view/character-gear-pick.test.mjs:119`, `:185`, `:209`, `:268`,
  `tests/view/character-gear-pieces.test.mjs:237`, `tests/view/character-gear.test.mjs:300`
- D-447 (6; the header card in place of the frame, „Wybierz mapę →” as the main button):
  `tests/view/character-screen.test.mjs:533`, `:978`, `:979`, `:980`, `:981`,
  `tests/view/headquarters-screen.test.mjs:539`
- D-475 (4; tiles in place of the chest list): `tests/view/chest-pieces.test.mjs:69`, `:128`,
  `tests/view/team-lines.test.mjs:34`, `tests/view/wearable-words.test.mjs:292`
- D-446 (2; the header card, the picture on the card on Siedziba in place of the archetype icon):
  `tests/view/character-screen.test.mjs:205`, `tests/view/headquarters-screen.test.mjs:341`
- D-199 (2; the tab with its counter in place of the section):
  `tests/view/character-screen.test.mjs:371`, `:1249`
- D-184 (2; the counter under the tab's name in place of the heading):
  `tests/view/headquarters-screen.test.mjs:170`, `:414`
- D-445 (1; the tab „Wyposażenie” in place of the left area):
  `tests/view/character-screen.test.mjs:865`

The quotations of D-201, D-389 and D-474, and all other quotations of D-27, D-199, D-246, D-445,
D-446, D-447 and D-461, still match.

Slice 3 was planned for 39 lines of D-246 and finds 6. Slice 4 was planned for 13 of D-27 and 14 of
D-199, and finds 13 and 2. Slice 5 finds the 7 of D-282 it was planned for.

## Own-work check (WAY-164)

- **The requirement I most likely did not meet:** each projected entry written whole as the human
  approved it.
- **The check:** a comparison of each projected binding sentence, from the definition at
  f907e34173fe, with the binding sentences of its entry in the log, whitespace made one space. The
  script lay at `.runs/foundation-a/compare.py` and has been removed.
- **What it showed:** all 15 headings are equal. D-502, D-503, D-282, D-475, D-446, D-447, D-184,
  D-445, D-461, D-201, D-389 and D-474 hold every projected sentence word for word. Five projected
  sentences are not there word for word, all chosen under choice 1:
  - 1 of D-27 (the start „One section of credits stands folded, …” kept as „A section of credits,
    folded and opened with one click, stands on the login card as its last part, and the same section
    opens on Siedziba …”);
  - 3 of D-199 (columns with the collapser, the click anywhere on the row with the collapser
    described, „Kup”, the action of its section, inside the tile's list);
  - 1 of D-246 („in the tab „Drużyna””).

  Each one's meaning stands in the kept sentences, in the added sentence or paragraph, and in D-500.
- **Sentence and word limits:** the foundation check reported none (D-199 is the longest entry I
  changed).

## Reaches beyond the handoff

- `.the-way/foundations/decisions.md`, WAY-03, the example `elements/decisions/examples.md` names,
  which the method requires.
- D-499, D-500 and D-501 in `foundations/decisions.md`, whole. They show how task 1 turned the
  projected `tests: TODO — …` into fields, and D-500 defines the collapser that D-199 relies on.
- `git diff a2d43a64 HEAD -- foundations/decisions.md`, to separate task 1's changes to D-27, D-199
  and D-389 from the projected wording that was made at a2d43a64.
- `.the-way/elements/common/foundation_check.py`, lines 60–119 and 750–790: what reads as a
  `TODO` in *Verification* and what holds a decision.
- `foundations/invariants.md`: the entries icon-file-content, icon-credits, loop2-container-icons,
  loop2-container-sprites and loop-practice-payment, whose *Derives from* names a decision I
  changed. Each holds as written.

## Unread material

- `foundations/part_map.md` was not read. The *Scope* of each entry is taken from the projected
  entry or the current one, and the foundation check found every part.
- `foundations/glossary.md` was read only in part: „headquarters”, „at the camp” and the terms from
  „overlay” to the end.
- `.runs/orchestrator/index-browser-view.md` was read only at its head. Each decision of my rows was
  read whole in the log instead.
- The project definition was read only in part: its list of headings, its line 176 onward to the
  first heading, and the sections of my 15 entries.
- `plan.md` was read only in *Foundation entries*, *Coverage* and *Choices*, as named; the slices
  were read by heading alone.
- `task.md` was read whole.

## Searches not found or unclear

- Unclear: the projected *Verification* of D-282 and the projected *Rationale* of D-474 describe the
  screen of a map run and the page of a map as tasks 3 and 4 will make them. Both decisions are
  "Written by" task 2, so no later task is set to write those words. I kept today's wording (choice
  2); whether the plans of tasks 3 and 4 carry these two places is for the orchestrator to see.
- Unclear: the projected *Verification* of D-461 says „opening under it”, which goes against its own
  new binding sentence (choice 3).

## Other places that state what changed

The search covered:

- the whole foundation, for the old shapes: „section „Drużyna””, „section „Skrzynka”, „section
  „Wyposażenie””, „section „Umiejętności””, „left area”, „frame of what the character does”, „link
  „Wybierz mapę”, „chest list”, „bottom of Siedziba”, „„+ postać””, „line of the resurrection”;
- the decisions that derive from or narrow a decision I changed;
- the repository outside `.the-way` and `foundations`, by the same phrases and their Polish forms,
  with `rg -U` and `\s+`.

**In `foundations/decisions.md`, outside my entries** (not changed: they belong to part B's rows or
to another task):

- D-44, lines 5238 and 5251: „the closed „+ postać”” — part B, row 20;
- D-280, line 4590 (*Rationale*): „no button leading to the maps stands at a character on Siedziba
  … the link „Wybierz mapę →” of the frame” — part B, row 25;
- D-274 („„Wybierz mapę →” on the screen Postać, a link to the catalog of maps (D-447)”) — part B,
  row 21;
- D-287, line 11831: „at the section „Umiejętności” of the screen Postać” — part B, row 27;
- D-467, line 14343 onward: the words of a hatchet on its tile of the chest (D-475) — part B, row 28;
- D-329, lines 11587 and 11601: „the line of the resurrection” at each character in „Kto idzie” —
  the screen Mapy, task 3, outside this task.

Checked and still true: D-47 (the folded section of credits on the login card), the invariant
icon-credits („the game's section of credits”), and the dependants of D-474, D-461, D-282 and
D-201 (D-23, D-179, D-457, D-458, D-440, D-463, D-416, D-311 and D-244), whose sentences do not
name what changed.

**Outside the foundation** (not changed: each belongs to a slice of the plan), as counts of matches:

- `guidelines/styleguide-browser-view.md` (13) — Slices 1 and 2;
- `tests/view/character-screen.test.mjs` (17), `src/browser/character-screen.css` (8),
  `tests/view/icons.test.mjs` (7) and `tests/view/headquarters-screen.test.mjs` (5);
- 4 each: `tests/view/wearable-words.test.mjs` and `tests/view/chest-pieces.test.mjs`;
- 3 each: `tests/view/character-gear-pieces.test.mjs`, `tests/view/away-report.test.mjs` and
  `src/browser/view/character-screen.tsx`;
- 2: `src/browser/view/character-trees.tsx`;
- 1 each: `tests/view/team-lines.test.mjs`, `tests/view/maps-screen.test.mjs`,
  `tests/view/gear-lines.test.mjs`, `tests/view/character-gear.test.mjs`,
  `tests/view/character-gear-pick.test.mjs`, `tests/view/camp-picture.test.mjs`,
  `tests/view/account-screen.test.mjs`, `src/browser/view/team-cards.tsx`,
  `src/browser/view/headquarters.tsx`, `src/browser/view/gear-lines.ts`,
  `src/browser/view/credits-section.tsx`, `src/browser/view/character-gear.tsx`,
  `src/browser/view/character-figure.tsx`, `src/browser/sim/data/scene.ts` and
  `src/browser/headquarters.css`.

These are comments, test names and rules that describe the old Siedziba and Postać, which the code
slices and Slices 1, 2 and 17 rewrite.

## Problems and concerns

- **Projected text that describes screens of tasks 3 and 4:** D-282's *Verification* examples and
  D-474's *Rationale* still describe today's screens of a map run and of Mapy (choice 2). Since no
  later task writes D-282 or D-474, the plan or task documents of tasks 3 and 4 need to carry those
  two places, or this choice should be reversed. Recommendation: keep today's wording and add a line
  to the documents of tasks 3 and 4.
- The 49 broken quotations wait for Slices 3, 4, 5 and the code slices, as planned.

## Working copies

The directory `.runs/foundation-a/` held the outputs of the checks (`check1.txt`, `check2.txt`,
`check3.txt`, `instr.txt`), the index outputs (`sections.md`, `way03.md`), the split patches
(`patches/all.diff`, `A.diff`, `B.diff`, `C.diff`), the scripts `split.py` and `compare.py` with
`compare.txt` and `verif.txt`. All were removed with the directory once this report was written.
The report keeps the text of the *Verification* fields below.

## Appendix — the *Verification* of each entry written, word for word (`c3e0bce1`)

```text
[D-502] - **Verification:** an agent compares a change with the decision:
  - complies: Siedziba holding from the top the picture band, the heading „Siedziba” with one
    sentence under it in `text-secondary`, the row of the report while it stands, the tabs
    „Drużyna” and „Skrzynka”, the content of the chosen tab and the link „Autorzy grafiki” last;
    „2 postacie” under the name of „Drużyna” at a team of two and „0 postaci” at an empty one; the
    tab „Drużyna” holding the plaque of the resurrection above the cards and „+ nowa postać” after
    them, and the tab „Skrzynka” the chest; „Drużyna” open when the player comes back to Siedziba
    from another screen, or reloads the page, after leaving it on „Skrzynka”
  - violates: the chest standing under the team on one page with no tab; the link „Autorzy grafiki”
    standing above the tabs or inside the content of one tab alone; the plaque of the resurrection
    in the card of each character; „Skrzynka” still open when the player comes back to Siedziba from
    another screen; the heading „Siedziba” with two sentences under it
[D-503] - **Verification:** an agent compares a change with the decision:
  - complies: a chest with sticks and two clubs showing a tile of the sticks with their count in
    its corner and a tile for each club, in the order of the data and the clubs in the order they
    came into the chest; the name of the item under the pointer; a
    click on a tile opening its details in a window beside it in the computer layout and in a sheet
    from the bottom in the phone layout, with the icon, the name, „w skrzynce: {n}”, the
    description, where the item comes from and its base values as Wiedza gives them, and at a club
    its numbers, the tile framed in `accent` meanwhile; „✕”, a click outside them and Escape closing
    the details; the details of each of two clubs reading „w skrzynce: 2”
  - violates: the chest as a list of lines; two clubs on one tile with the count 2; the details of
    a club reading „w skrzynce: 1” or no count; a click on a tile that opens no details; the details
    of an item saying where it comes from in other words than the screen Wiedza says it; the details
    staying open after Escape
[D-27] - **Verification:** invariants: icon-file-content · icon-credits · loop2-container-icons. tests:
  every icon the game's data names, the actions' and the campfires' included, standing as an SVG
  file in `assets/icons/` with a credit whose page is on game-icons.net; the magnifying glass of
  the search of the catalog of maps, which no thing of the data names, standing as an SVG file in
  `assets/icons/` with its credit in the same section, after the credits of the data's icons; the section of credits
  folded under the row of its collapser, „Autorzy grafiki”, standing as the last part of the login
  card in each of its states, the game holding that one section.
  For where
  the icons' source files stand and where the game draws its icons from, and for the link „Autorzy
  grafiki” on Siedziba and its window, an agent compares the change with the part no invariant and
  no test holds:
  - complies: a campfire icon taken from game-icons.net into `assets/icons/`, reaching the
    directory the server serves only through the build's copy; the link „Autorzy grafiki” as the
    last thing of Siedziba, under the content of either tab, opening the same section of credits in
    a window in the middle of the screen in the computer layout and in a sheet from the bottom in
    the phone layout, the window closing with „✕”, with a click outside it and with Escape
  - violates: an icon file placed straight in the directory the server serves; an icon drawn from
    an emoji, or loaded from another site while the game runs; the section of credits standing
    folded at the bottom of Siedziba; a second list of credits for Siedziba apart from the section
    of the login card; the window of the credits on Siedziba with no „✕”
[D-282] - **Verification:** tests: the world, the program and the tabs of the screen of a map run, and the
  list of programs and the program editor of Programy, each an area of its own; the rule panel
  offering the action „Zbierz” as one cell and its target in a field after it. An agent compares a
  change with the part no test holds:
  - complies: the phone layout placing the world, the program and the area with the tabs „Kronika”
    and „Teren” of the screen of a map run one above the other in that order; on Mapy the list of
    maps and the card of a map each an area of its own; the team on Siedziba in the tab „Drużyna”
    beside the tab „Skrzynka”; a further section of Siedziba, such as its buildings, standing as a
    third tab
  - violates: the list of maps and the card of a map of Mapy drawn as one block that the phone
    layout cannot set apart; the chest of Siedziba set under the team on one page with no tab of its
    own; areas of a screen whose places the phone layout cannot change
[D-184] - **Verification:** an agent compares a change with the decision:
  - complies: „12 / 60” under the name of the tab „Skrzynka” where the chest holds 12 pieces of all
    its items together and its cap is 60; at the top of the tab the bar of how full the chest is,
    its fill in `accent` over a fifth of its track; for an empty chest „0 / 60” under the name of
    the tab and „Skrzynka jest pusta.” in the tab in place of the grid
  - violates: the counter counting kinds of items in place of pieces; the heading „Skrzynka 12/60”
    over the chest in the tab; the fill of the bar in `positive`; an empty grid with no sentence for
    an empty chest
[D-246] - **Verification:** invariants: loop-practice-payment. tests: one line for each character that had
  an earning loop, a later earning loop of a character whose earning loop a death stopped opening a
  line of its own; each line in the card of its character on Siedziba, under the character's own
  lines, with no name before it, the line of an earning loop a death stopped before a later line of
  the same character; the lines of earning loops a death stopped in `danger`, naming no practice
  and with no „Odbierz”, with the game minutes the catch-up passed, or with no minutes for a stop in
  the open game, also on a line that held minutes of an earlier return, and with the generation;
  the others with the game minutes the catch-up passed, the character's own signed change of the
  chest, the practice waiting and „Odbierz” in `positive` beside it, which opens no screen, what is
  empty left out, and „ · wskrzeszenie zużyte” where a resurrection covered a death in the
  catch-up; the row above the tabs of Siedziba while the report holds a line, with the sentence counting the
  loops that stopped and those that went on, declined by each count, a part of zero left out, „Bez
  ciebie” only where every line is one of a return, in `danger` where a loop stopped and in
  `positive` otherwise, „Skrzynka jest pełna.” after it where the chest is full, and one „Zamknij”
  emptying the whole report; no such row with no line; the practice waiting read from the
  character's own earning loop, its map run going on included, whenever the report is drawn, gone
  with its button after „Odbierz” and back when the earning loop gathers more; the report in the
  game state, surviving a reload, a further return adding to it, the report opening from one whole
  game minute of the catch-up and at a stop in its first game minute; the report hidden on the
  screen of a manual map run and on Postać and read on reaching Siedziba; the loop record at the end
  of the line of an earning loop that goes on, after its other parts, as „ · najdłużej bez śmierci:
  {n} przejść z rzędu” with „przejście” declined by the number, read from that character's earning
  loop at each drawing, and none at zero, at a character with no earning loop or on a line of an
  earning loop a death stopped. For the roles of the lines that went on and of the sentence of a full
  chest, for a later earning loop of a character whose earning loop „Zatrzymaj” stopped, and for the
  role of the loop record and what stands beside it, an agent compares a change with the part no
  invariant and no test holds:
  - complies: the lines of earning loops that went on in `text`, the loop record at their end
    included, and „Skrzynka jest pełna.” in `warning`; „Zatrzymaj” leaving the character's line
    open, so the next return of a later earning loop of that character adds to it
  - violates: „Skrzynka jest pełna.” in `text` or `danger`; a line of an earning loop that went on in
    `text-secondary`; a later earning loop after „Zatrzymaj” opening a second line of that character;
    the loop record in `positive` or beside the record of an earlier earning loop
[D-389] - **Verification:** invariants: loop2-container-sprites. tests: the band over the title and the cards
  of Siedziba, the heading „Siedziba” under it, 96 px high, its clearing, a picture of 672 × 48, drawn at twice its
  pixels; the characters that stand in it, those neither in a manual map run, going, paused or ended,
  nor in an earning loop, in the order of creation, as many as the widest band holds, „Drużyna” listing
  them all, and the fire and the chest alone where none is at the camp, the band following at once
  every change of the map run and of the earning loops; the fire in the frames of its burning flame
  whatever campfire the game state holds, and each character in the frames of its idle sheet; the band
  a picture, with no control, no stop for the keyboard, no response to a click and no text, hidden from
  readers of the screen. For where the band stands under the menu bar, its clearing, the place of its
  fire, its cropping and its motion, an agent compares a change with the part no invariant and no test
  holds:
  - complies: the picture band under the row of warnings below the menu bar, with the sentence of the page above
    the screen still above it; the clearing in full light with no tint, composed of the pictures the
    forest of the scene is composed of; the fire in the middle at every width of the window; in the phone
    layout at a page area 360 px wide the clearing cropped at the sides around the fire and as many whole characters as the
    band holds; the frames of the fire and of the characters changing at the scene's beat by CSS and
    standing still under the setting for reduced motion
  - violates: the picture band over the row of warnings; the clearing scaled down in the phone layout; a character
    cut in half at the edge of the band; a loop of drawing that moves the band; a picture band that moves under
    the setting for reduced motion
[D-474] - **Verification:** tests: the pieces of a kind kept piece by piece standing in the order they came into the chest and the backpack, a piece that comes in standing last — a club made, a club taken off, the club of the hand put back by „Załóż”; a strike at an empty hand, „Załóż — tłuk”, „Zabierz” and „Wyrzuć — tłuk” taking the piece that came first, whatever its numbers; „Wynieś” bringing to the chest the pieces that came first to the backpack and losing the newer; the pick of a slot showing the pieces of a kind in that order, not in the order of their numbers. For „Wyrzuć — {rzecz}” between pieces of unequal wear and for the tiles of the chest of Siedziba, which no test holds yet, an agent compares a change with the part no test holds:
  - complies: „Wyrzuć — Tłuk” with two clubs in the backpack throwing away the one that came first, though the other is more worn; the tiles of two clubs in the chest of Siedziba standing in the order the clubs came into the chest, the more worn first where it came first
  - violates: „Wyrzuć — Tłuk” throwing away the more worn club though the other came first; the tiles of the clubs in the chest of Siedziba sorted by their damage or their wear
[D-475] - **Verification:** an agent compares a change with the decision:
  - complies: a chest with sticks and two clubs showing the sticks as one tile with their count and each club as a tile of its own with its numbers in its name and in its details, the clubs in the order they came into the chest, and a tile for each counted item held, in the order of the data; the line „Do skrzynki: tłuk 2, …” and the lists of the trip plan naming two clubs as „tłuk 2”
  - violates: the end-of-run window naming the two clubs apart with their numbers; two clubs of equal numbers in the chest as one tile with the count 2; a tile of a club with a count in its corner
[D-445] - **Verification:** tests: the figure in the tab „Wyposażenie”, drawn
  from the same idle sheet as that character in the picture band of Siedziba and at twice the size
  the band draws it; the figure standing in the camp, in a manual map run going and
  ended, and in an earning loop; the figure a picture with no control, no stop for the keyboard and no
  text, hidden from readers of the screen. For its motion and its place among the tiles, an agent
  compares a change with the part no test holds:
  - complies: the frames of the figure changing at the beat of the frames of the picture band by CSS,
    and standing on the first frame under the system's setting for reduced motion; the figure
    standing in the middle of the tiles of the slots of the gear, at twice the size of the figure of
    the band
  - violates: a loop of drawing that moves the figure; a figure that moves under the setting for
    reduced motion; the figure moving in the header card beside the character's name in place of the
    middle of the slots, or at the size of the band's
[D-446] - **Verification:** tests: the icon the elemental mage's data names a file of `assets/icons/`
  credited with its page on game-icons.net. For where the view takes the name of the icon file from
  and for the parts no test holds, an agent compares a change with the decision:
  - complies: the view reading the name of the icon file of an archetype from the archetype's data;
    under „← Siedziba” the header card with the picture of the character, the name as the heading,
    under it the line of the generation from 2 up, the archetype's icon drawn as the mask of the
    file the archetype's data names, the archetype's name and what the character does, the plaque
    of the resurrection under that line and the button of D-447 at the right; the same picture on
    the card on Siedziba, with no icon of the archetype; the picture standing still, in a field of
    56 px on Siedziba and of 96 px in the header card, the same part of the frame in both; the tabs
    „Wyposażenie” with „3 z 9 miejsc” and „Umiejętności” from the first known tree, „Wyposażenie”
    open at each entering, also after the player left the screen on „Umiejętności”; the picture of
    the craftsman cut from the frames of its own figure once that archetype has them; the phone
    layout setting the button under the facts across the card
  - violates: the name of the icon file of an archetype written in the code of the view; the name,
    the line of the archetype or the plaque standing outside the header card; the picture of one
    archetype standing at a character of another; the icon of the archetype before the name on the
    card on Siedziba; the picture moving in its frames on the card on Siedziba or in the header
    card; the tab „Umiejętności” still open when the player enters the screen of another character
[D-447] - **Verification:** tests: the same line at every card on Siedziba, „W obozie” with the line of the
  stop under it after a stop, and the card drawn anew at each minute, death and completion of its
  character's map run. For the parts no test holds, an agent compares a change with the decision:
  - complies: the line standing at every character in its header card, after the archetype's name;
    „W obozie” at a character in neither a manual map run nor an earning loop, also where another
    character's map run stands; „Przejście: {mapa} · minuta {m}” while the map run goes on and while
    it waits in a pause, with „ · postać zginęła” after a death and „ · mapa rozwiązana” after a
    completion, at the minute of its end; the line of the earning loop with „Zatrzymaj” at the right
    of the card; „W obozie” with the line of the stop under it after a stop; no button in the card
    but „Zatrzymaj”, „Wybierz mapę →” and the plaque; the main button „Wybierz mapę →” to `#/mapy`
    in the header card and at the foot of the card on Siedziba of a character at the camp, also
    after a stop; „Podejrzyj wyprawę” at the foot of the card on Siedziba of the character of a
    manual map run, going, paused or ended, leading to the screen of that map run
  - violates: „Wybierz mapę →” as a link in a frame of the state; „Wybierz mapę →” in the header
    card or on the card on Siedziba of a character in a manual map run or in an earning loop; the
    card on Siedziba of the character of a manual map run with no „Podejrzyj wyprawę”; a button in
    the header card that starts an earning loop
[D-199] - **Verification:** tests: the tab „Umiejętności” absent before a tree is known, then holding a row for each
  known tree in its columns, its name, „poziom {p}”, the bar's share, „{wprawa} / {próg}”, the full
  bar and „najwyższy” after the last threshold and „{k} pkt” only where points wait; „+{n} pkt czeka
  w pętli” after the name where the practice waiting in the earning loop gives new points, the
  practice of the map run going on included, and nowhere where it gives none or the character is in
  no earning loop; the trees folded at each building of the screen and opened and folded again by a
  click on the row of a tree; the tiles of an open tree in tiers from the lowest, each tier under
  „od poziomu {n}”, a tier the level does not reach greyed with that heading as its reason until the
  level reaches it; the parts of a branch's tile, its name, ranks, description, „teraz → po kupnie”
  and „cena {cena}”, as the view computes them, and the drawn tile with its ranks as dots read as
  the count, „Kup” and „Cofnij”; the price alone for „Obchód”, „Zwiad”, „Ucisk”, „Druga skóra”,
  „Rozbłysk”, „Zawierucha” and „Naprawa” with no before-and-after value; „Kup” disabled for too few points,
  for a full branch and for a tier not reached; a full branch keeping its present value alone;
  „Cofnij” beside „Kup” at every branch, disabled with no rank bought and while a manual map run
  goes on, and taking the rank back; „Kup” the action of its section and „Cofnij” a plain button; each
  tree folded and unfolded by the collapser at the start of its row, with no small sign in its place;
  each of the five
  spell trees standing as a row at level 1 with its first threshold, a level and a point for each
  threshold reached and „najwyższy” after the last, and „+{n} pkt czeka w pętli” on a spell tree
  where the practice waiting reaches a threshold and nowhere else; the unit of a numerical branch
  after its value in the form that value takes, the one form at 1, the few form at 2 to 4 but not at
  12 to 14, the many form otherwise, the value taken after the floor of the data and not from the
  rank, „Cięższy kop” reading „3 obrażenia”, „4 obrażenia”, „5 obrażeń” and „Głębsza odnowa” „4
  ciosy”, „6 ciosów”, and a unit that does not inflect, „min” or „energii natury”, staying as it is;
  the forms standing in the data, three non-empty forms and only whole numbers beside them; the
  preview of „Szybki posiłek” with „do ” before each value above 0 and „0 min skrócenia” with no
  rank bought. For the
  name and the counter of the tab, the row of a tree in the phone layout, the keyboard on the
  collapser of a row in a real browser and the price alone of „Czysty płomień”, an agent compares a
  change with the part no test holds:
  - complies: the tab named „Umiejętności”, with „3 pkt do wydania” under its name in `accent`
    while the character has 3 points to spend and „4 drzewa” at four known trees and none to spend;
    in the phone layout the row of a tree holding the collapser, the name and the bar under the
    name, with no level, no numbers of the practice and no points; Enter and Space on the collapser
    of the row of a tree opening the tree in the browser, as the browser's own click of a native
    button; „Czysty płomień” at rank 0 reading its description and „cena 3” with no
    before-and-after values
  - violates: the tab standing with no name „Umiejętności”; the counter of the tab in `text-label`
    while points wait; a key handler on the collapser that stops Enter or Space; the small sign „▸”
    in place of the collapser; „false → true” beside „Czysty płomień”

  For the layout of the tiles within a tier, which no test holds, an agent compares a change with
  the part no test holds:
  - complies: the three tiles of a tier standing side by side in a wide window and one under another
    in the phone layout
  - violates: the tiles of a tier standing side by side in the phone layout, or the screen scrolling
    to the side there
[D-461] - **Verification:** tests: the tile of a slot opening the pick of the fitting items of the chest, each with its icon, name and number of pieces, and „Zdejmij” where the slot holds something; the choice of an item moving a piece from the chest into the slot and the piece the slot held into the chest; „Zdejmij” moving the piece of the slot into the chest; a piece the map run going on of an earning loop holds going into no chest by the choice and needing no room in it; two clubs in the chest standing in the pick of the main hand as two cells, each with the icon and the damage and the blows of its own club, in the order the clubs came into the chest, and a touch on the second cell putting that club into the hand while the first stays in the chest; the act that a touch on a cell sends carrying the piece the cell showed beside its place, so that where the chest has changed since the pick was drawn, a club taken from its front, the club the cell showed goes into the hand, found at its place where it stands there and otherwise as the first equal club, and where no club of the chest equals it nothing is put on, the act is refused as not in the chest and no gear change is counted; the club of the hand going into the chest as its last piece, and a club taken off going there with its wear; a stick and a bandage of the chest keeping one cell each with its count; above the pick of a hand that holds a club standing the numbers of that club, with its own wear. For
  where the pick stands, an agent compares a change with the part no test holds:
  - complies: in the computer layout the pick standing beside the tiles of the slots and the figure,
    in the tab „Wyposażenie”; in the phone layout the pick standing under the tiles
  - violates: in the computer layout the pick opening under the tile touched, among the tiles of
    the slots; in the phone layout the pick standing beside the tiles, the screen scrolling to the
    side
```

## Changed outside the plan's *Change*

On the orchestrator's message, which settled the "Other places that state what changed", three comment lines that no slice's *Change* holds were changed. No other code and no test assertion changed. Commit `f86dd1c2`, docs: :memo: say tab, not section, in three comments that name the tab „Wyposażenie” and the counter of the tab „Skrzynka” (+3 −3):

- `tests/view/camp-picture.test.mjs:92` — „how much it holds is told by the section „Skrzynka {n}/{cap}”” now reads „… told by the counter under the name of the tab „Skrzynka””, the rest of the sentence kept (D-184 stands in the line above).
- `src/browser/view/character-figure.tsx:2` — „in the section „Wyposażenie” of the screen Postać” now reads „in the tab „Wyposażenie” of the screen Postać” (D-445).
- `src/browser/sim/data/scene.ts:367` — the same words, the same change, a comment only.

`tests/view/maps-screen.test.mjs:1523` was left as it is: it quotes D-287, which belongs to part B.

Checks after the commit:

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, the same 49 broken quotations as above, nothing new.
- `npx prettier --check` — not run, so left unchecked: `node_modules` is absent in this worktree.

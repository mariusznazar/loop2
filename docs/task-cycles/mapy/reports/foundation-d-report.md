# Report — foundation agent D (rows 35–47), task `mapy`

Status: done with concerns

## Commits

All on `task/mapy`, after agent C's head `a2479def`; files `foundations/decisions.md` and `foundations/invariants.md` alone.

- `a021b393` docs: write D-499 (the accent on the screen Mapy), D-42 (short labels on a darkened picture judged by eye) and D-40 (the picked tile among the cells framed in `selected`, in *Verification*)
- `1357edd4` docs: write D-274, D-276, D-272 and D-396
- `e33a9515` docs: write D-440, D-132 and D-64
- `d5615f71` docs: write D-271 (row 1) and change the invariant `design-token-contrast`, named in the *Verification* of D-325

## Entries

Row numbers are those of the plan's *Foundation entries*; „row <n>” in a mark is a row of the task's *Settlements to record*.

35. **D-499**, in part — mark: `projected`.
    - EN: The accent also stands as text on a picture where D-272 lets text lie, as the tag „● czeka”, and, on the screen Mapy, around the circle of a map that waits and as its icon or „●”, around the card „Wyślij na wyprawę”, as the dot in the round mark of the pick on the picked character's tile, and as the line at the top of the phone's bar.
    - PL: Akcent stoi też jako tekst na obrazie tam, gdzie D-272 pozwala, jako znacznik „● czeka”, a na ekranie Mapy wokół kółka czekającej mapy i jako jego ikona albo „●”, wokół karty „Wyślij na wyprawę”, jako kropka w znaczniku wyboru kafelka wybranej postaci i jako linia u góry paska telefonu.
    - Written as two new sentences beside the quoted ones, so every quotation of D-499 still finds its sentence. The projected „the dot of the option chosen in a choice of one” is written only for the tile, the part this change makes true. „Wejdź jako {imię} →”, „Wejdź →”, the actions of the card and the counter and line of the tabs of Mapy were already held by the sentences of the main button, the action of a section, the counter of a tab and the line of the chosen tab.
36. **D-40**, in part — mark: `projected`.
    - EN: The tile of the character picked in the card „Wyślij na wyprawę” is among the cells chosen in a picker that stand framed in `selected`; the sentence of task 2 on the tile on a standing `highlight` framed in `control-border` is kept and not written again (row 14).
    - PL: Kafelek postaci wybranej w karcie „Wyślij na wyprawę” należy do komórek wyboru w ramce `selected`; zdanie zadania 2 o kafelku na stałym tle `highlight` z ramką w `control-border` zostaje i nie jest zapisane drugi raz (wiersz 14).
    - No binding sentence changed: see concern 1.
37. **D-42**, in part — mark: `projected`.
    - EN: The short labels laid on a darkened picture are judged by eye in the game, since no check measures the picture under them.
    - PL: Krótkie podpisy na przyciemnionym obrazie ocenia się okiem w grze, bo żadne sprawdzenie nie mierzy obrazu pod nimi.
    - A new paragraph of one sentence, the projected sentence word for word, and the projected sentence of it in *Rationale*. The first sentence of that projected paragraph (what lies dimmed under the tutorial) is not this change's and is not written.
38. **D-274**, in part — mark: `projected`.
    - EN: On the page of a map the main button stands at „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and, in the phone layout, at „Wejdź →” of the bar pinned to the bottom, and „Oceń na 12 ziarnach” and „Puść w pętlę” of that card are actions of a section.
    - PL: Na stronie mapy przyciskiem głównym jest „Wejdź jako {imię} →” karty „Wyślij na wyprawę”, a na telefonie „Wejdź →” paska przypiętego do dołu, a „Oceń na 12 ziarnach” i „Puść w pętlę” tej karty są akcjami sekcji.
    - The sentence of „Wejdź” in „Kto idzie” is replaced; the sentence of the actions of a section keeps its words up to its last ones, „of the card „Wyślij na wyprawę”” in place of „of the card of a map”. The obsolete example „Wejdź” at each character is taken out of the *Rationale*'s „Accepted with it”.
39. **D-276**, in part — mark: `projected`.
    - EN: Krainy, Co daje and Postęp of Mapy stand in tabs, while sections read together, such as the goal, the terrain and what is here on the page of a map, stand as cards beside or under one another.
    - PL: „Krainy”, „Co daje” i „Postęp” ekranu Mapy stoją w zakładkach, a sekcje czytane razem — cel, teren i to, co tu jest, na stronie mapy — stoją jako karty obok siebie albo pod sobą.
    - One new sentence beside the quoted sentence of Siedziba and Postać, which stays word for word.
40. **D-272**, in part — mark: `projected`.
    - EN: A picture also stands on the tile of a character in the card „Wyślij na wyprawę”, on the strip of each region and at the top of the page of a map, and text stands on a picture only as the short labels of the strip and of the top of the page, with a dark shadow on a part the dark layer darkens.
    - PL: Obraz stoi też na kafelku postaci w karcie „Wyślij na wyprawę”, na pasie każdej krainy i na górze strony mapy, a tekst stoi na obrazie tylko jako krótkie podpisy pasa i góry strony, z ciemnym cieniem na części przyciemnionej ciemną warstwą.
    - The projected wording without the window of the tutorial; *Rationale* and *Rejected* take the projected parts on the labels.
41. **D-396**, in part — mark: `projected`.
    - EN: Besides a bar of tabs, the strip of a region on Mapy is the one other thing of the phone layout that scrolls sideways, inside its own frame; every control of Mapy keeps the touch target the decision already gives.
    - PL: Poza paskiem zakładek w układzie telefonu w bok przewija się jeszcze tylko pas krainy na Mapach, we własnej ramce; każda kontrolka Map trzyma cel dotyku, który decyzja już daje.
42. **D-132**, in part — mark: `projected`.
    - EN: „Otwarte: {mapa} →” leads to the page of the map it opened; the binding sentences are the log's and the projected wording alike, so only *Verification* and one way of *Rejected* change from the card to the page.
    - PL: „Otwarte: {mapa} →” prowadzi na stronę otwartej mapy; zdania wiążące się nie zmieniają, zmienia się tylko *Verification* i jedna odrzucona droga.
43. **D-64**, in part — mark: `projected`.
    - EN: The height of the backpack is the one the warning of a clipped plan reads on the page of a map; only the clause `tests:` changes, the card of a map becoming the page.
    - PL: Wysokość plecaka to ta, którą czyta ostrzeżenie o przyciętym planie na stronie mapy; zmienia się tylko klauzula `tests:`.
44. **D-440**, in part — mark: `projected`.
    - EN: The judging remembered stands beside the list „Program” in the card „Wyślij na wyprawę” for the picked character and the map of the page, and the record of a creature stands in the row of the map in the lists of the catalog and on its page.
    - PL: Zapamiętana ocena stoi obok listy „Program” w karcie „Wyślij na wyprawę” dla wybranej postaci i mapy strony, a rekord stworzenia — w wierszu mapy w listach katalogu i na jej stronie.
    - Heading „Program:” becomes „Program”, as projected; *Verification*, *Rationale* and *Rejected* move from the card to the page as projected. The projected clause on the tutorial's rule in *Verification* is not this change's and is not written.
45. **D-271**, the sentence of the pictures of the regions — mark: `row 1`.
    - EN: Each region has on its strip and at the top of the page of each of its maps a picture of its own composed of sprites of Pixel Crawler, every pixel unchanged, so that the regions differ by their pictures, Pustkowie on dry ground.
    - PL: Każda kraina ma na pasie i na górze strony mapy własny obraz złożony z obrazów paczki Pixel Crawler, każdy piksel bez zmiany, tak że krainy różnią się obrazem, a Pustkowie stoi na suchym gruncie.
    - A new paragraph. *Rationale* from the answer to Q1; *Rejected* holds the ways b, c and d of Q1 with their weaknesses.
46. **invariant `loop2-container-sprites`**, in part — not edited; tied to the existing entry.
    - EN: The container serves every sprite a picture of D-272 asks for, the pictures of the regions and of the tile included, now that D-272 names those places.
    - PL: Kontener podaje każdy plik obrazu, o który prosi obraz z D-272, także obrazy krain i kafelka, odkąd D-272 te miejsca wymienia.
    - Its projected wording is the log's word for word; `tests/invariants/test_loop2_container_sprites.py` takes every `.png` standing directly in `assets/sprites/` (its constant `SPRITE_SUFFIX = ".png"`), so it needs no change.
47. **invariant `design-token-contrast`**, changed — mark: `the cycle's` (task To do 6 and the plan's Choices, „dimmed circle”, carry it; no row and no projected entry).
    - EN: `accent` and `positive`, each mixed with `panel` at the share the token file gives the frame and the icon of a circle the search does not find, channel by channel in sRGB with no rounding, have at least 4.5:1 against `panel`.
    - PL: `accent` i `positive`, każdy zmieszany z `panel` w udziale, który plik tokenów daje ramce i ikonie kółka, którego wyszukiwarka nie znajduje, kanał po kanale w sRGB bez zaokrągleń, trzymają co najmniej 4,5:1 na `panel`.
    - *Derives from* gains D-325, whose sentence of the dimmed circle it holds, and D-325's *Verification* gains `invariants: design-token-contrast.` (step 4.4 of the invariants' write step; no binding sentence of D-325 changed).
    - The wording at `{fork-point}` ended „… `scale-marker` has at least 3:1 against each of `chill-zone`, `safe-zone` and `danger`, each ratio computed from the values of those roles as WCAG 2.2 defines the contrast ratio.”; the new clause stands before „each ratio computed”. The one test that cites it, `tests/invariants/test_design_token_contrast.py`, holds no pair of the dimmed circle yet: Slice 8 writes it, and until then the check lists the invariant (below).
    - The arithmetic of the mix is written into the sentence, so the invariant rests on no fact of CSS; *Rests on* stays as it was.

### Pairs of examples added (word for word)

Each pair is kept only until a test of a later slice of this change holds the sentence; the return step removes the part a test holds.

D-499, appended to `complies:` and `violates:`:

```
; „● czeka” in `accent` at the lower edge of the picture at the top of the page of a map that waits; the circle of Las — głębiej, while it waits, framed in `accent` with the wolf's head in `accent`; the card „Wyślij na wyprawę” framed in `accent`, the tile of the picked character in it framed in `selected` with the dot of its round mark in `accent`; the line at the top of the bar pinned to the bottom of the page of a map at a page area 360 px wide in `accent`
; the tile of the picked character framed in `accent`; the circle of a solved map framed in `accent`; the condition „? · po: {mapa}” of a padlock written in `accent`
```

D-40, appended inside `complies:` after „the cell chosen in a picker framed in `selected`”:

```
, the tile of the character picked in the card „Wyślij na wyprawę” among them
```

D-274, appended to `complies:` and `violates:`:

```
; „Wejdź jako Ala →” of the card „Wyślij na wyprawę” and „Wejdź →” of the bar of the phone filled with `accent`, their text in `on-accent`; „Oceń na 12 ziarnach” and „Puść w pętlę” of that card with their text and their frame in `accent` and no fill
; a „Wejdź” at each character of the card „Wyślij na wyprawę”; „Wejdź →” of the bar of the phone a plain button; „Oceń na 12 ziarnach” filled with `accent`
```

D-276, appended to `complies:` and `violates:`:

```
; Krainy, Co daje and Postęp of Mapy as three tabs at a page area 360 px wide too, the content of one shown at a time; „Cel”, „Teren” and „Co tu jest” of the page of a map as cards, „Teren” and „Co tu jest” side by side in the computer layout
; „Teren” and „Co tu jest” of the page of a map as two tabs
```

D-272 (the other added items are the projected entry's own): appended to `complies:`

```
; the name of a map, „● czeka” in `accent` and the name of its region at the lower edge of the darkened picture at the top of its page
```

D-396, appended to `complies:`:

```
; the strip of a region of Mapy with more circles than its frame shows scrolling sideways inside it by a drag at a page area 360 px wide, the page not scrolling; the circles, the tabs, the tiles of the characters and „Wejdź →” of the bar of the phone on Mapy each taking a touch over at least 48 px at a page area 360 px wide
```

## Concerns

1. **D-40 is at its 600-word limit, so its `selected` sentence could not change.** The binding sentences of D-40 at the base have exactly 600 words. The projected words „such as … a cell of a picker” after „`selected` the value chosen in a setting” brought them to 606, and `foundation_check.py` reported the error. So D-40's binding sentences stay as they were. The picked tile stands only in the `complies:` example (pair above), and D-329 and D-499 already hold its `selected` frame. Task 6, which writes D-40 whole, meets the same limit.
2. **D-40 does not name the padlock's roles.** D-149 (agent A, projected) gives the circle of a padlock `panel` with a frame in `divider`, and gives the padlock and its condition `text-label`. D-40's meanings do not fit these uses. `divider` means „one section ends and the next begins”, plus task 2's frame of a thing set apart on `highlight` that takes no click. `text-label` means a field's name, a date or a joining word. The projected D-40 is silent on the padlock too. No sentence is written, since D-40 has no room (concern 1) and a sentence there would be the cycle's. The human accepted both projected wordings together, and D-149 states these roles in a binding sentence. My recommendation: leave this to task 6, which writes D-40 whole.
3. **Tests clauses that still describe today's tests.** I did not reword the clause `tests:` of D-274 („„Wejdź” at a character in „Kto idzie” of the card of a map …”) or of D-499 („… in the region headers of the catalog of maps …”). Each describes a test as it stands until a slice changes it, and the return step brings each clause in line once the new `decision:` lines stand.
4. **The plan's row 36 lists `divider` and `text-label` of the padlock and `selected` of the picked tile as „D-40, in part”.** Only the `complies:` example and the kept task-2 sentence carry them (concerns 1, 2). The plan's slices 1, 2, 8, 10 and 11 should quote D-149 for the padlock's roles and D-329 or D-499 for the picked tile's frame and dot, not D-40.

## Foundation check

Command, from the worktree root: `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`. Exit code 1, „232 errors”. Every error is a `decision:` line in a test whose quotation now stands in no binding sentence. The run also lists one line, `design-token-contrast`: its sentence changed while no file citing it changed (`tests/invariants/test_design_token_contrast.py`), which Slice 8 changes. At my start the same command gave 206 errors, all of earlier agents' entries; my rows add 26:

- D-272 (1): tests/view/character-screen.test.mjs:1112 — the whole old first sentence, whose list of places and „never on a picture” changed.
- D-274 (5): tests/view/character-screen.test.mjs:924; tests/view/maps-screen.test.mjs:1348, :1349, :1644; tests/view/shared-controls.test.mjs:134 — the sentence of the actions „… of the card of a map.” and the sentence of „Wejdź” in „Kto idzie”.
- D-440 (20): tests/sim/judging-record.test.mjs:293; tests/view/judging-cache-record.test.mjs:180, :192, :209, :236, :301; tests/view/judging-lines.test.mjs:117, :125; tests/view/maps-record.test.mjs:152, :204, :233, :259, :284, :309, :380; tests/view/maps-screen.test.mjs:1869, :1971, :2210, :2237, :2325 — the sentence beside the list „Program:” in „Kto idzie” and the sentence of the record „in the catalog and on its card”.

Every other quotation of my entries still finds its sentence. That covers all of D-499, D-40, D-42, D-276, D-396, D-132, D-64 and D-271, and D-272's „A picture of the game stands behind the login card”. It covers D-274's first sentence, its main-button sentence, its prefix „… „+ dodaj grupę” of a program” and its sentences of „Wybierz mapę →” and of a disabled button. It covers D-440's other paragraphs.

## Unread material

- The definition `definicja_projektu_4_loop2.md` (sha256 f907e34173fe, checked) — read whole only lines 176–400: D-499 projected, D-39, D-40, D-42, D-44, D-274, D-276, D-277, D-279 and D-272. Also read: D-396 (1554–1580), D-132 (1778–1830), D-440 (2199–2262, its rationale and rejected by search), D-64 (2442–2460) and the invariants and glossary at 3554–3628. The rest is not read.
- `task.md`: read lines 1–120 and 512–631, plus lines found by search (*Decisions in play* entries of my rows, *Context* line 241, *Questions carried to cycle* line 248). Not read: lines 121–249 and 250–511, other than search hits.
- `plan.md`: read lines 1–90 (*Foundation entries*), 324–498 (Slices 7–10) and 1175–1199 (*Choices*), plus lines found by search; not the other slices.
- `foundations/decisions.md`: read whole only these entries: my entries, D-41, D-43–D-48, D-273, D-275, D-277, D-279, D-500 and D-501, which stand in the ranges I read. D-325, D-149, D-331, D-329, D-504, D-505 and D-217 I read only by their lines on roles and tiles. I did not open `foundation-index.md`, and I did not run `decision_index.py`; I found entries by search.
- `foundations/invariants.md`: read `browser-view-token-values`, `browser-view-focus-outline`, `design-token-contrast`, `design-token-sources`, `sprite-file-content` and `loop2-container-sprites`. `sprite-credits` I found only by search.
- `foundations/part_map.md`, `foundations/environment_facts.md` and the-way's glossary: not read. Every *Scope* stays the base's.
- The-way's examples read: WAY-03 and the six invariant examples of `elements/invariants/examples.md`.

## Searches not found or unclear

- Other entries stating that text never stands on a picture, or that only a bar of tabs scrolls sideways (`grep` on `foundations/*.md` for „on a picture”, „but a bar of tabs”, „scrolls to the side”, „scroll sideways”): only D-272, D-396, D-276, D-331 and the decision of the login card at `foundations/decisions.md:3066` („one card on a picture of the game”). All agree with the new wording.
- Invariants whose *Derives from* names one of my decisions: `browser-view-focus-outline`, `design-token-contrast`, `sprite-file-content`, `loop2-container-sprites` and `sprite-credits`. Only `design-token-contrast` changes.
- `TODO` entries waiting for the pictures of the regions or the new screen in `decisions.md`, `invariants.md` or `environment_facts.md`: none.
- Whether the game has another „choice of one” drawn with a dot, which the projected general wording of D-499 would cover: unclear, not searched in the code. So D-499 names only the tile.
- An environment fact for CSS's mixing of colours: not searched. The invariant writes the arithmetic itself and rests on no such fact.

## Working copies

- `.runs/foundation-d` held the outputs of the foundation check, extracts of entries and of the definition, and the log of the script that replaced the card wording of D-440. I removed it before returning. This report quotes the check's lines, so nothing of it is kept in `reports/`.

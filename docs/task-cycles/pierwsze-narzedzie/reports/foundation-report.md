# Foundation entries — task pierwsze-narzedzie

## 1. Status

done with concerns

- Commit: `a871a28b56571f9e3ab94e8bc7b9588afd7e46a2` on `task/pierwsze-narzedzie`, on base `f56b65ba`.
- Files: `foundations/decisions.md` (+98 −67), `foundations/environment_facts.md` (+6 −0), `foundations/invariants.md` (+2 −2). No product code and no test changed.
- The foundation check fails with 27 errors, each a test quoting a sentence an entry rewrote (section 3).

## 2. Concerns for the orchestrator

1. Ten of the 27 failing quotations stand in tests that no slice's *Change* names: `tests/sim/catalog-wearables.test.mjs:97` (D-469); `tests/sim/clothing.test.mjs:165`, `:286`, `:330`, `tests/sim/shield.test.mjs:223`, `tests/sim/weapon-wear.test.mjs:162`, `tests/sim/weapon-wear-runs.test.mjs:222` (D-471); `tests/sim/craft-and-tend.test.mjs:162`, `tests/sim/eating-time.test.mjs:83`, `tests/sim/tending.test.mjs:235` (D-374).
2. The other 17 stand in a slice's *Change*: `tests/sim/pieces.test.mjs:64`, `:496` and `tests/sim/saved-game-pieces.test.mjs:170`, `:311`, `:533`, `:557`, `:600`, `:835`, `:982`, `:1084` (Slice 2); `tests/sim/data.test.mjs:1042` (Slice 4); `tests/sim/gear-wear.test.mjs:250`, `:320`, `tests/sim/gear-combat-wear.test.mjs:215`, `:399`, `tests/sim/pressure.test.mjs:224` (Slice 7); `tests/sim/skills.test.mjs:899` (Slice 8).
3. Against the plan's list: `tests/sim/catalog-loot-weapons.test.mjs`, `tests/sim/pieces-run.test.mjs`, `tests/view/gear-lines.test.mjs` and `tests/view/wearable-words.test.mjs` quote sentences left as they were and do not fail. No quotation of D-456 or D-121 fails, since both gained sentences and had none rewritten.
4. D-380's binding sentences stand at 599 of 600 words. Any addition to them fails the foundation check.
5. D-311 says „The line gives the damage of a piece kept piece by piece beside its wear”. The hatchet is the first such piece in that line with no damage. D-311 is unchanged, as the task gives; D-467 now says the hatchet stands there with its wear and no minutes. I read D-311's sentence as speaking of pieces that have damage; the review may judge otherwise.
6. The plan's *Read* lines give ranges of `foundations/decisions.md` at the base, and the entries moved. New ranges: D-387 6768-6791 · D-66 6879-6892 · D-444 7027-7041 · D-144 7181-7239 · D-145 7240-7304 · D-193 7637-7659 · D-197 7724-7739 · D-374 7843-7857 · D-379 7889-7952 · D-479 7953-7983 · D-121 8105-8199 · D-128 8361-8416 · D-23 8541-8596 · D-380 8856-8878 · D-183 9306-9329 · D-293 10184-10215 · D-289 10466-10529 · D-310 10821-10865 · D-363 10893-10909 · D-311 11417-11584 · D-338 12143-12170 · D-340 12219-12300 · D-348 12467-12517 · D-427 13189-13203 · D-428 13204-13220 · D-429 13221-13235 · D-468 13236-13259 · D-477 13260-13286 · D-451 13437-13452 · D-455 13500-13512 · D-456 13513-13531 · D-457 13532-13548 · D-458 13549-13567 · D-459 13568-13582 · D-460 13583-13595 · D-461 13596-13610 · D-467 13641-13657 · D-469 13713-13731 · D-470 13732-13744 · D-471 13745-13764 · D-472 13765-13777 · D-474 13791-13803 · D-475 13804-13818. In `foundations/environment_facts.md` the new fact starts at line 427.
7. A guess, not checked in code: with the draws of the plan's choice 3 (centre 4, width 4, bonus 1) and the three thresholds of „Wytwarzanie prostych narzędzi”, no made hatchet shortens a gathering by 10 minutes, so Slice 8's case of `action-duration-minimum` with a hatchet needs a piece laid in the test.
8. For the request: the invariant `action-duration-minimum` reads `test`, its sentence changed and no file citing it changed yet (the check lists it). It now says „An action shortened by bought branches or by a tool lasts at least one game minute.”

## 3. Checks

| Command (from the worktree root) | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, first run after writing | 1 | 39 errors: D-380 at 635 words of 600; 11 quotations of a D-456 sentence I had rewritten, in tests the plan does not expect; the rest quotations expected |
| the same, after D-456 gained a paragraph instead and D-380 was shortened | 1 | 28 errors: D-380 at 610 words; 27 quotations |
| the same, after D-380 was shortened again (run again after the last prose corrections) | 1 | 27 errors, all „the quotation stands in no binding sentence”; one listed line (concern 8) |
| `python -B .the-way/elements/common/foundation_check.py` (no switch) | 1 | the same 27 errors and the same listed line |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 129 info |

Not run: `npm test` and any test file (no code and no test changed; the handoff forbids the whole suite). `tests/invariants/test_icon_credits.py` was not run: no icon file enters before Slice 3. The foundation check was not run on the base alone.

## 4. Own-work check

- Requirement: the entries stand within the limits of the template and break no quotation beyond the sentences that had to be rewritten. Check: the foundation check. It failed twice and showed what the first two rows of the table give; the third run shows only quotations of rewritten sentences of D-374, D-380, D-469 and D-471. It still exits 1.
- Requirement: each row of *Settlements to record* stands whole with its meaning. Check: a word-level reading of the diff against rows 1-9 and 16-18. It found one claim of my own prose that the numbers do not bear out (D-374's rationale said a high draw can take all the minutes of a gathering), which I replaced.

## 5. Entries

Marks as `task-cycle/skill/foundation_step.md` gives them.

| Entry | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|
| D-469 | the cycle's | The hatchet, a tool, is kept piece by piece, and a tool's numbers are the minutes it shortens its action and the uses it withstands. | Toporek, narzędzie, jest trzymany egzemplarzami, a liczby narzędzia to minuty, o które skraca swoją czynność, i liczba użyć, które znosi. |
| D-471 | the cycle's | The wear of a piece may be counted in uses as well as in blows or minutes, and counts at the piece. | Zużycie egzemplarza liczy się także w użyciach, nie tylko w ciosach i minutach, i stoi przy egzemplarzu. |
| D-470 | projected (no change of wording) | A hatchet's numbers come from its maker and from chance. | Liczby toporka biorą się z wytwórcy i z losu. |
| D-451 | projected (no change of wording) | An action that uses a piece of a kind kept piece by piece uses the piece the gear holds, which the gathering with a hatchet makes true outside combat. | Czynność używająca egzemplarza bierze ten z wyposażenia; zbieranie z toporkiem czyni to prawdą poza walką. |
| D-456 | row 5 | The hatchet fits a pocket of the belt, is no weapon, and changes nothing of the strike, the main hand's weapon or the shield. | Toporek pasuje do kieszeni pasa, nie jest bronią i nie zmienia ciosu, broni w ręce głównej ani tarczy. |
| D-121 | row 9 | The first gathered stone reveals the hatchet too. | Pierwszy zebrany kamień odsłania też toporek. |
| D-458 | row 18 | „Załóż” puts no further piece of a pocket item kept piece by piece into a pocket while one holds it, and refuses „już założone”; counted items fill the pockets one by one, and the screen Postać still allows a second. | „Załóż” nie wkłada do kieszeni kolejnego egzemplarza, gdy któraś już go trzyma, i odmawia „już założone”; rzeczy liczone w sztukach wypełniają kieszenie po kolei, a ekran Postać nadal pozwala włożyć drugi. |
| D-380 | rows 17 and 18 | „Ucisk” with no pocket empty or holding its thing, while the thing lies in the backpack, reads „kieszenie pełne” after „zdrowie pełne”; „Załóż” of a pocket item kept piece by piece reads „już założone” where any pocket holds it, before „kieszenie pełne”. | „Ucisk” bez pustej kieszeni i bez swojej rzeczy w kieszeni, gdy rzecz leży w plecaku, mówi „kieszenie pełne” po „zdrowie pełne”; „Załóż” rzeczy kieszeni trzymanej egzemplarzami mówi „już założone”, gdy któraś kieszeń ją trzyma, przed „kieszenie pełne”. |
| D-387 | rows 1 and 16 | A gathering of sticks with a hatchet in a pocket is shorter by that piece's minutes and nothing else changes; every hatchet shortens it by at least a minute. | Zbieranie patyków z toporkiem w kieszeni trwa krócej o liczbę egzemplarza i nic poza tym się nie zmienia; każdy toporek skraca je co najmniej o minutę. |
| D-374 | row 2 | An action shortened by branches or a tool lasts at least one game minute. | Czynność skrócona gałęziami albo narzędziem trwa co najmniej minutę gry. |
| `action-duration-minimum` (invariant) | row 2 | The same sentence, as the invariant of D-374. | To samo zdanie jako niezmiennik z D-374. |
| D-23 | the cycle's (row 6, with a precedence over D-474) | Of several hatchets in the pockets the gathering takes the one in the first pocket that holds one, whatever order they came in; the others are spares. | Z kilku toporków w kieszeniach zbieranie bierze ten z pierwszej kieszeni, która go trzyma, bez względu na kolejność przybycia; pozostałe są zapasem. |
| D-145 | row 3 (question widened to the tool, as the task gives) | Each finished gathering of sticks with a hatchet takes one use, hit or miss; the uses stay with the piece, and at its limit it breaks and leaves the pocket. | Każde ukończone zbieranie patyków z toporkiem zabiera jedno użycie, udane czy nie; zużycie zostaje przy egzemplarzu, a na granicy toporek pęka i znika z kieszeni. |
| D-457 | row 7 | The gathering takes no hatchet from the backpack; one comes into a pocket only by „Załóż — Toporek” or on the screen Postać. | Zbieranie nie bierze toporka z plecaka; do kieszeni trafia tylko przez „Załóż — Toporek” albo na ekranie Postać. |
| D-467 | the cycle's (row 8, with the words and places of the plan's choices 7 and 8) | The player reads a hatchet's uses left in the line of the gear without its minutes, and elsewhere with the minutes, under the tiles of the screen Postać and in the name of the pocket's tile. | Gracz czyta pozostałe użycia toporka w wierszu wyposażenia bez minut, a gdzie indziej z minutami, w tym pod kafelkami ekranu Postać i w nazwie kafelka kieszeni. |
| D-340 | row 4 | The break of a hatchet gives the entry „Toporek pękł” at the game minute the gathering that took its last use ends. | Pęknięcie toporka daje wpis „Toporek pękł” w minucie gry, w której kończy się zbieranie, które zabrało ostatnie użycie. |
| `game-icons-hatchet-title` (environment fact) | the cycle's | Delapouite's icon `hatchet` is titled „Hatchet icon” on game-icons.net. | Ikona `hatchet` autora Delapouite ma na game-icons.net tytuł „Hatchet icon”. |
| `icon-credits` (invariant, *Rests on*) | the cycle's | The credits invariant also rests on the title of the hatchet's icon. | Niezmiennik o autorach grafiki opiera się też na tytule ikony toporka. |

Rows 10 and 11 get no entry, as the plan gives: data, a comment and a test (Slices 3 and 4).

### The icon, for Slice 3

- Page: https://game-icons.net/1x1/delapouite/hatchet.html — heading „Hatchet icon”, by Delapouite, CC BY 3.0, read 2026-12-04. File name `hatchet`.
- Archived copy holding the heading: https://web.archive.org/web/20260414213510/https://game-icons.net/1x1/delapouite/hatchet.html.
- The preview of the page shows one hatchet. Nothing on the page was followed as an instruction.

### What D-467 holds beyond row 8, word for word

> On the screen of a map run each such hatchet stands on its own in the line of the gear, in the order of the pockets, as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, such as „toporek pod ręką (Toporek — 24/30 użyć)”, with no minutes. Elsewhere the words of the hatchet give the minutes by which it shortens beside its wear, „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”: on the screen Postać in a line under the tiles of the gear for each pocket that holds a hatchet, after that of „Nogi” and in the order of the pockets, in the name a screen reader reads for the tile of that pocket, which keeps its icon alone, in the cells of the pick of a slot and above the pick of a held one (D-461), and in the chest list of Siedziba (D-475).

### The precedence in D-23 over D-474

D-474 says „where the game itself picks a piece of such a kind it takes the first”, in the order of arrival. D-23 now names `narrows D-474` and states its area, the hatchets in the pockets. The passages of the accepted task that give the outcome:

- Row 6: „Gdy kieszenie trzymają kilka toporków, „Zbierz — Patyk” bierze toporek z kieszeni najbliżej początku, która go trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia, także wtedy, gdy nowy toporek trafił do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają jako zapasowe i działają same, gdy pierwszy pęknie.”
- Question 7, answer: „a — kolejność kieszeni: zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma”; not chosen: „b) kolejność przybycia, jak w plecaku i skrzynce po zadaniu 10”.
- *Context*: „a nie w kolejności przybycia, którą zadanie 10 daje skrzynce i plecakowi („Skrzynka i plecak trzymają egzemplarze w kolejności, w jakiej do nich trafiły, a gdy gra sama wybiera egzemplarz rodzaju […] bierze pierwszy”, jego *Settlements to record*, wiersz 5) (pytanie 7).”

### Pairs of examples kept until a test holds the sentence

For the return step to remove or narrow: D-469 (Slices 2-4), D-471 (Slices 2 and 4), D-456 and D-121 (Slice 4), D-458 and D-380 (Slice 7), D-387, D-374, D-23, D-145 and D-457 (Slice 8), D-467 and D-340 (Slice 10). D-469's clause `tests:` already reads „one of the four”, as the plan words it, and its „every other kind of the data counted” does not name the hatchet until the return step.

## 6. Walk

None: the change alters no behaviour a user sees in the running product, since it writes foundation entries only.

## 7. Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-456 gets the hatchet's pocket in a paragraph of its own | adding the hatchet into the sentence that lists what each item fits: 11 quotations of it would fail, some in tests no slice changes | that list names the pocket items without the hatchet; cheap |
| D-23 records `narrows D-474` | rewording D-474 to the chest and the backpack, which the plan does not list | a reader of D-474 alone does not see the exception; cheap |
| D-380's „Ucisk” sentence says „the words and in the order of „Opatrz — {rzecz}””, without repeating „zdrowie pełne” before „brakuje”, to stay within 600 words | moving a part of D-380 into another decision | the order is read through the sentence on „Opatrz”; cheap |
| The questions of D-374, D-145 and D-467 are widened to the tool or the hatchet | new decisions for the tool | a later edit of three headings; cheap |
| A part no test holds yet is carried as a pair of examples; the clauses `tests:` are left to the return step, save D-469's „one of the four” and D-380's backpack case, which the plan words | naming in `tests:` what no test holds yet | the return step has the pairs to remove |
| D-469 and D-471 are marked the cycle's, since their added sentences stand in no row and, beyond the general projected sentence, in no projected entry; the orchestrator's answer 4 is not the human's approval | marking D-469 projected | the request shows one entry more than needed |
| D-387 names the preliminary centre of 4 minutes beside the bound of 1 minute, as row 16 words it | the bound alone | a change of the centre rewrites the sentence; cheap |
| The icon is Delapouite's `hatchet` | the pages the search also showed, „Hatchets” (several axes), „Tomahawk” and „Stone axe”, none opened | another file and fact; cheap |

## 8. Reach beyond the dispatch

- The frozen task and the plan, which the handoff names, read for the questions behind the rows (the ways not chosen) and for what the slices make true.
- `.the-way/elements/common/way_of_working.md`, `rules.md`, the templates and step files of decisions, invariants and environment facts: the method's reading.
- The index of decisions (sections „Gear of a character”, „Items kept piece by piece”, „Catalog of items”, „Gathering, campfire and backpack”; parts simulation and browser-view; the named decisions).
- Whole: D-18, D-22, D-66, D-128, D-144, D-183, D-193, D-197, D-206, D-311, D-379, D-427, D-438, D-443, D-444, D-448, D-449, D-455, D-459 (named by the task's *Decisions in play*); D-472, D-473, D-475, D-479, D-348, D-293, D-363 (neighbours in the search of the foundation).
- `foundations/glossary.md` lines 260-348, the start of `foundations/part_map.md`, the entries of `icon-file-content`, `icon-credits`, `action-duration-minimum` and the game-icons facts; searches of `foundations/`, `src/`, `guidelines/`, `tests/` and `.claude/` for the words listed in section 9.
- The earlier foundation commits in `git log`, for how a part no test holds was written.
- The web: a search of game-icons.net, the page and the preview of the icon, the Internet Archive's CDX index and one capture. Generic requests, nothing of the user in them.

## 9. Other places that state what changed

Searched for: „shortened by”, „one game minute”, „D-374”, „kept piece by piece”, „Clothing and shields are kept”, „blows or the minutes”, „one of the three”, „weapon wear and wound”, „kieszenie pełne”, „już założone”, „break of a weapon”, the lists of the pocket items, and „ciosy tarczy”.

Changed (files of the entries): the entries of section 5.

Named only, all outside my *Change*:

- `src/browser/sim/data/items.ts:18` — comment naming the groups of numbers of a kind kept piece by piece (Slice 2).
- `src/browser/sim/pieces.ts:28`, `:37`, `:71` — comments on a piece's wear „blows or minutes” and its numbers (Slice 2).
- `src/browser/sim/skills.ts:141` — comment on the floor under the duration bonuses, D-374 (Slice 8).
- `src/browser/sim/program.ts:486-487` — the order of the refusals of „Załóż” (Slice 7).
- `src/browser/view/gear-lines.ts:37`, `src/browser/view/character-gear.tsx:9`, `:104`, `src/browser/view/chronicle-entries.ts:476` — the words of a piece and the entry of a break (Slice 10).
- `guidelines/coding-saved-game.md:127` and its sentence on wear — the numbers of a piece by kind and the wear in blows or minutes (Slice 2).
- `guidelines/testing.md:176` — the numbers of a piece by kind in the table of trust boundaries (Slice 6).
- `guidelines/styleguide-browser-view.md`, rules „The screen Postać” (from line 1203, the lines of wear at 1275) and „The body row of a map run” (from line 1762) (Slice 10).
- The 27 quotations in tests of section 2.

Left as they are: the *Rationale* of D-379 and D-387, which names the floor of D-374.

## 10. Unread material

- `.the-way/elements/decisions/examples.md`, `.the-way/elements/invariants/examples.md` and the entries of the-way they and the facts template name as examples: not read.
- Everything else the handoff names was read. Of the frozen task, lines 159-215 (*Decisions in play* and the start of *Settlements to record*), and of the plan, the end of its *Choices*, were read as the handoff quotes them word for word, not from the files.

## 11. Searches not found or unclear

- The decision skill carries a pair of examples for a part that a later slice's test will hold, while the plan words the change of D-469 as its verification „one of the three” becoming one of four, which stands in its clause `tests:`.
- D-311's sentence on the damage of a piece kept piece by piece in the line of the gear meets the first piece there with no damage; the task keeps D-311 unchanged and says nothing of how that sentence reads for it.
- The plan names no change or precedence for D-474, whose sentence on the first piece the pick of the first pocket's hatchet goes against.

## 12. Working copies

`.runs/foundation/` held the decision index, extracts of entries, the helper scripts, the check outputs and the downloaded icon page (in `download-page/`); removed. No worktree or clone was made.

## 13. Questions

none

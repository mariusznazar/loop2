# Foundation report: mapy-rzemieslnika

**Status:** done with concerns

**Commit:** `78d9f162` — `docs: :memo: write the foundation entries of the craftsman's maps and their measurement (D-982)`. Not pushed.

**Files:** `foundations/decisions.md` (+61 / -88), `tests/balance/progression-character.test.mjs` (+3 / -2), `tests/balance/progression.test.mjs` (+2 / -2).

## Concerns

1. **The plan's changes to `tests:` descriptions are moot.** All eight current entries touched still held the earlier clause `tests:` in *Verification*. The pinned `elements/decisions/template.md` ("Verification") says the change that touches such an entry removes it, so I removed it from D-136, D-427, D-438, D-448, D-466, D-468, D-477 and D-794, and named what no line `decision:` holds. As a result these wordings of *Decisions in play* and the plan stand nowhere in *Verification*:
   - D-466 (row 7): the order of all maps of the data with the new maps is gone. The four base maps are reduced to „Las — polana” and „Las — wilczy trop” in the list of the maps of Las in the binding paragraph (the other two are of Zbocze, which that list does not hold). `tests/sim/data.test.mjs` holds the order under a D-466 line.
   - **For Slice 14:** write only a passed rung of a Las map into D-466's binding paragraph (polana II, wilczy trop II). There is no order in *Verification* to add to, and a Zbocze rung changes nothing in D-466.
   - D-477 (row 5) and D-794 (row 9): „none on the meeting map” in *Verification* is gone with the clause, not reworded. The binding sentences carry the narrowing: D-982 for the gear and list, D-794's second paragraph now pointing at D-982.
   - D-438 (row 2): „where that map and all of them are measured with characters of one archetype” was part of the clause; the pair carries the point („and is measured with the mage”).
2. **D-794's binding sentence changed**, which the plan does not name: „(D-477)” became „(D-982)”, since the sentence it points at moved. The quotation in `progression-character.test.mjs` follows.
3. **D-477 needed two sentences the task does not word**, because the split left it claiming every solved earlier map as a candidate: „, save those D-982 leaves out” on the first sentence of the candidates paragraph, and „Whose runs give the stock, and where the things of the craftsman leave a program, D-982 gives.” The pointer is short because D-477 went to 614 words with a longer one (limit 600).
4. **D-982 words the meeting-map sentence in full** („a thing that the craftsman alone makes leaves the gear and the list of a program”), since „such things” has no antecedent there. Meaning unchanged.
5. Row 19 also says the map's own conditions are checked by the character of its data. *Decisions in play* words no sentence for that, so I wrote one in D-448's new paragraph (third sentence).

## Entries

| Entry | Mark | Plan row |
|---|---|---|
| D-136 | projected | Foundation entries, row 1 |
| D-438 | projected | Foundation entries, row 2 |
| D-448 | row 8, row 19, row 21 | Foundation entries, row 3 |
| D-982 (new) | the cycle's (split of D-477; holds rows 9 and 19) | Foundation entries, row 4 |
| D-477 | the cycle's (split and pointers; row 20 in *Rationale*) | Foundation entries, row 5 |
| D-468 | row 9, row 20 | Foundation entries, row 6 |
| D-466 | the cycle's | Foundation entries, row 7 |
| D-427 | the cycle's (choice 3 of the day's advisor, not confirmed by the author) | Foundation entries, row 8 |
| D-794 | the cycle's (reference and clause) | Foundation entries, row 9 |

- **D-136.** EN: a map's data may name, apart from its solving condition, the archetype that measures it (an example of what complies). PL: Dane mapy mogą obok warunku rozwiązania nazywać archetyp, którym przyrząd balansu ją mierzy.
- **D-438.** EN: a character that measures a map has practice only from maps measured with its archetype, makes its own things also on the meeting map and before it, gets one stone where none is laid earlier, and the mage takes no stock from maps measured only with others. PL (definition's *Meaning (pl)*, the entry holds no such field): Postęp nigdy nie wymaga nieobecności gracza, a każdą następną mapę da się przejść tym, co dały mapy przed nią; wlicza się do tego to, co z ich łupu zrobi postać archetypu spotkanego na jednej z nich, więc przyrząd balansu mierzy mapę z takimi przedmiotami w skrzynce; gdy mapę mierzy sam rzemieślnik, liczą się też jego wyroby z łupu wcześniejszych map, a gdy żadna z nich nie daje kamienia, wchodzi z jednym na krzesiwo; postać ma wprawę tylko z map zmierzonych tym samym archetypem, a zapas z map mierzonych tylko innym archetypem niż mag nie liczy się na mapach maga.
- **D-448.** EN: any difference of one map run makes a map harder, a craftsman's map is compared by one craftsman on both, each archetype has its own best program, and a map's own conditions are checked by the archetype its data name, else the mage. PL: Wystarcza dowolna różnica; mapę rzemieślnika porównuje się rzemieślnikiem na obu mapach, każdy archetyp ma osobny najlepszy program, a warunki samej mapy sprawdza postać z jej danych, czyli mag, gdy dane nikogo nie wymieniają.
- **D-982.** EN: the mage takes no stock from a map measured only with others; a candidate or supplier measured with the measured character's archetype is run by it; craftsman's things leave a program on the meeting map and before it only in the mage's measurement. PL: Mag nie bierze zapasu z mapy mierzonej tylko innym archetypem; mapę mierzoną archetypem mierzonej postaci przechodzi postać tego archetypu; wyroby rzemieślnika wypadają z programu na mapie spotkania i przed nią tylko w pomiarze magiem.
- **D-477.** EN: the stock is brought out as before, and who gives it and where the craftsman's things leave is in D-982; the flint stone is the only thing given. PL: Zapas powstaje jak dotąd, a kto go daje i gdzie wypadają wyroby rzemieślnika, mówi D-982; kamień na krzesiwo jest jedyną rzeczą daną z góry.
- **D-468.** EN: the wall comparison takes only the candidates D-982 takes for the wall's character. PL: Porównanie ściany bierze tylko kandydatów, których D-982 daje postaci ściany.
- **D-466.** EN: „Las — polana” and „Las — wilczy trop” stand between Las — wyręb II and Las — matecznik; the rule is unchanged. PL: „Las — polana” i „Las — wilczy trop” stoją między Las — wyręb II a Las — matecznikiem; zasada bez zmian.
- **D-427.** EN: the file names each program's archetype, and the program counts only for that archetype. PL: Plik programów wzorcowych nazywa archetyp każdego programu i program liczy się tylko dla niego.
- **D-794.** EN: the pointer to where the craftsman's things leave is D-982. PL: O tym, gdzie wyroby rzemieślnika wypadają, mówi teraz D-982.

No row's settlement was found already stated elsewhere, save that D-438's last new sentence and D-982's first sentence say the same exclusion of stock (the definition projects the one, the task words the other).

## Pairs added, word for word

The added examples that no row and no projected entry gives. Those of D-427, D-448, D-468 and D-982, and the additions to D-438, are meant to stand until a test of a later slice holds the sentence; the return step removes what is then held.

- D-427 complies: „a program written for the craftsman left out where the best program of the mage on a later map is chosen”; violates: „a mage's program with „Otul” counted as a program of the craftsman on Zbocze”.
- D-438 complies: „the craftsman measured on Zbocze with one stone for its flint, where no earlier map lays stone, and on a later map with the practice of the maps measured with the craftsman alone”; violates: „the craftsman measured with the practice of the mage, or a map of the mage with the stock of a map measured only with the craftsman”.
- D-448 complies: „a map of the craftsman and Zbocze, which opens it, compared with one craftsman on both, while the conditions of Zbocze itself are checked with the mage”; violates: „a map of the craftsman compared with the share the mage has on Zbocze”.
- D-468 complies: „a wall measured with the mage compared with a stock that no run of a map measured only with the craftsman brought out”; violates: „the row with the thing taking its stock also from a map that D-982 leaves out of the candidates”.
- D-982 complies: „a map of the mage behind a map of the craftsman taking no stock from it, and a map of the craftsman taking stock from every solved map before it, with Zbocze run for it by a craftsman with the best program of the craftsman”; violates: „the stock of a map measured only with the craftsman reaching the mage; a mage's program run by a craftsman to bring out its stock”.

## Rejected ways written

- D-438: the six ways of the definition „for a map measured with the craftsman …”.
- D-448: the task's item on a smallest difference; from Q4 and Q9 (9.1) both characters on all maps, the mage alone, and the three ways for the craftsman's practice.
- D-982 and D-468: from Q9 (9.2 b) and, in D-982, Q4 (b, c).
- D-477: the craftsman turned down is named as the one for the things a mage's program names (list B).
- D-427: `unknown` for the archetype of a program.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the commit) | 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `node_modules/.bin/prettier --check` on the two test files | 0 |
| `node_modules/.bin/eslint` on the two test files | 0 |
| `git diff --check` | 0 |

The first run of the foundation check ended 1 (D-477 at 614 words); fixed as in concern 3.

Not run: every test file, `tests/quality` and the measurement. Only comment lines changed under `tests/`.

**Own-work check.** Requirement most at risk: every quotation of a reworded or moved sentence follows the new words, and each entry stays within its limits. Check: the foundation check, which compares each line `decision:` with the binding sentences and counts the words: 0 errors. Updated quotations: D-468 and D-477 (candidates) in `progression.test.mjs`, D-477, D-794 and a new D-982 line in `progression-character.test.mjs`. The D-468 and D-477 candidate quotations now hold words that no test checks yet (the exclusion of D-982); Slice 6 has to make them true. `progression.test.mjs` line 924 and 1325 are those two.

**Walk:** the change alters no behaviour a user sees; it writes foundation entries and comments.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for: `leave\s+the\s+gear`, `meeting\s+map`, `where\s+the\s+craftsman\s+is\s+met`, `of\s+another\s+archetype`, `program\s+is\s+written\s+for`, `map\s+(it|a\s+program)\s+is\s+written\s+for`, `candidate\s+maps`, `D-477`, `written\s+for\s+the\s+wall`, `maps\s+before\s+(it|a\s+map)`, the list of the maps of Las, `kandydat`, `spotyka\s+rzemie`. Changed: the entries and quotations above. Named only, all outside this *Change*, true today and to be brought up with the code:

- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`: lines 181-215 (what `progression` measures from the earlier maps), 221 (a program names its map, not its archetype), 258-297 (D-477, the meeting map, the fed stock), 333-380 (best program and wall comparison).
- `balance/progression.mjs`: header lines 2-48 and 77-78 (meeting map), 128 (a program counts by its map), 357-360 (candidates are each solved earlier map), 612 (opener at the meeting map).
- `balance/craftwork.mjs` lines 1-111, `balance/character.mjs` lines 4, 108-196, `balance/stock.mjs` lines 1-5 (mage-only reading of the craftsman's things and candidates).
- `balance/cli.mjs` lines 137-155 (help text: a program counts by its map alone).
- `tests/sim/reference-programs.mjs` line 1521 (the map each program is written for, no archetype).
- `tests/balance/craftwork.test.mjs` lines 14, 62-68 and `tests/balance/progression-character.test.mjs` lines 454-529 (comments and titles on the meeting map, true for the mage).

No code taken over.

## Reaches beyond the dispatch

- The project definition `the task's or project's note in the author's backlog`, D-136 and D-438 (lines 256-298): the handoff's wording of D-438's *Rejected* and *Meaning (pl)* stands only there. Found through `~/.the-way/locations.json`.
- `task.md` lines 140-194 (Q3-Q9): the ways not chosen of rows 8, 9 and 19.
- `foundations/invariants.md`, `streak-program-change`: what D-136's *Verification* names.
- The tests carrying lines `decision:` of the eight entries, by their lines only, to decide what each entry leaves unchecked.

## Unread material

- `plan.md`: only my section (from the handoff) and search hits.
- `task.md`: lines 140-194 and 340-504, and search hits; the rest not read.
- The tests behind the removed descriptions: compared by their `decision:` lines and titles, their bodies not read. A line quoting the start of a sentence was taken to hold the whole sentence.
- The decision index of `decision_index.py` was not written; I read the entries the plan names and their neighbours.

## Searches not found or unclear

- D-466: the foundation step asks for the plan's order in *Verification* and the decision template removes the clause that held it (concern 1).

## Working copies

`.runs/foundation/` held the edit and comparison scripts, their outputs and a copy of the `loop2` key of the locations file. Removed. No worktree or clone was made.

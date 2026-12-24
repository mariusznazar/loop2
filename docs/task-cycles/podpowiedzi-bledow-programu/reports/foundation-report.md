# Report: agent of the plan's *Foundation entries*, `podpowiedzi-bledow-programu`

**Status:** done with concerns

- Commits: `6bde5350` (all entries but D-811) and `e9cdfe31` (D-811) on `task/podpowiedzi-bledow-programu`.
- Files changed: `foundations/decisions.md`, 144 lines added and 32 removed in the first commit, 26 added in the second. No code, test or guideline.

## Entries

| Entry | Plan | Mark | Meaning in English | Znaczenie po polsku |
|---|---|---|---|---|
| D-305, changed | Foundation entries, row 1 | rows 1, 2, 3 | The editor marks a rule that surely will not start, names one of three reasons, stays silent when unsure; the mark comes after 15 real seconds or at an earlier end of the map run and lives as long as the counts, unless its cause goes or the rule starts. | Edytor oznacza regułę, która na pewno nie ruszy, i podaje jeden z trzech powodów, a bez pewności milczy; znak przychodzi po 15 prawdziwych sekundach albo na wcześniejszy koniec wyprawy i stoi tak długo jak „Wykonano”, chyba że zniknie przyczyna albo reguła ruszy. |
| D-288, changed | row 2 | row 4 | The mark is the only button of a rule's row; it unfolds the explanation under the row and opens no editing. | Znak to jedyny przycisk w wierszu reguły; rozwija pod nim wyjaśnienie i nie otwiera edycji. |
| D-306, changed | row 3 | row 4 | A click on a row opens the editing, except a click on the mark. | Kliknięcie wiersza otwiera edycję, poza kliknięciem znaku. |
| D-396, *Verification* changed | row 4 | row 4 | A row without the mark holds no button; the mark keeps the touch target of 48 × 48 px. | Wiersz bez znaku nie ma przycisku; znak trzyma pole dotyku 48 × 48 px. |
| D-295, changed | row 5 | `the cycle's` (row 5 plus the click on the mark and its precedence over D-500) | A folded group shows the mark when one of its rules has it; a click on it unfolds the group and the explanation of the first marked rule. | Zwinięta grupa pokazuje znak, gdy ma go któraś z jej reguł; kliknięcie rozwija grupę i wyjaśnienie pierwszej oznaczonej reguły. |
| D-810, new, section "Tutorial" | row 6 | `the cycle's` (row 6, which D-482 cannot hold within its 600 words) | The game advises once writing the common condition of at least three adjacent rules in a group, only where doing so changes nothing in how the program acts. | Gra raz radzi zapisać w grupie wspólny warunek co najmniej trzech sąsiednich reguł, tylko tam, gdzie nie zmienia to działania programu. |
| D-482, *Verification* changed | row 7 | `the cycle's` | An example says that the step of this advice stands on Programy with no map run. | Przykład mówi, że krok z tą radą stoi na ekranie Programy bez wyprawy. |
| D-296, one example changed | none | `the cycle's` | The example of a group's header in the phone layout allows the mark of a folded group. | Przykład nagłówka grupy na telefonie dopuszcza znak zwiniętej grupy. |
| D-811, new, section "Program editor", commit `e9cdfe31` | none; the orchestrator's provisional go-ahead on concern 1 | `the cycle's` | „Pokaż obie reguły” sets both rows apart with an outline in `warning` inside the edge of the row, until the explanation is folded, and changes no background. | „Pokaż obie reguły” wyróżnia oba wiersze obrysem w `warning` wewnątrz krawędzi wiersza, do zwinięcia wyjaśnienia, i nie zmienia tła. |

Pairs of examples were added to D-305, D-288, D-306, D-396, D-295, D-482, D-810 and D-811. They stand until
tests of later slices hold the sentences; the return step removes what a test then holds.

## Precedence recorded, for the human at the merge (WAY-25)

1. **D-295 narrows D-500.** D-500 says that in the header of a rule group only the collapser unfolds
   the group. The accepted task says otherwise for the mark: „Zwinięta grupa pokazuje ten sam znak w
   nagłówku; kliknięcie rozwija grupę i wyjaśnienie pierwszej od góry reguły ze znakiem.” (To do 4).
   The plan did not name this collision.
2. **D-810 narrows D-482.** D-482 lights up a step of a later moment „while the map run goes on”. The
   task: „Rada jest podpowiedzią samouczka przy pierwszej z tych reguł, na ekranie wyprawy i na ekranie
   Programy” (To do 6) and „Zmiana: dochodzi rada o grupie, także na ekranie Programy, gdzie wyprawa nie
   trwa.” (*Decisions in play*).

3. **D-811 narrows D-39.** D-39 gives `warning` to text; D-811 lets it stand as the outline of a row.
   The task gives what the outline may not be: „Wyróżnienie trwa do zwinięcia wyjaśnienia i nie jest tłem
   reguły, która wygrywa albo trwa (D-308).” (To do 4) and „`accent` stoi tylko tam, gdzie wymienia go
   ta decyzja, więc znak i wyróżnienie obu reguł go nie biorą.” (*Decisions in play*, D-499). That it is
   an outline in `warning` is the plan's choice, which the human has not accepted yet.

## Concerns for the orchestrator

1. **Settled: the outline in `warning` around both rows had no decision behind it.** D-811 now holds it,
   by your provisional go-ahead. Slices 8 and 10 depend on it, so their handoffs name D-811 to read.
2. **Line ranges in the plan moved.** Ranges of `foundations/decisions.md` that end after line 11251
   (D-295) are stale in later handoffs; earlier ones are unchanged. Starts at `e9cdfe31`: D-296 11279,
   D-298 11311, D-305 11390, D-811 11526, D-306 11734, D-308 11755, D-309 11836, D-482 15385, D-525
   15505, D-526 15518, D-528 15546, D-530 15578, D-810 15608; for the others search the heading.
3. **D-288 stands at 599 of 600 binding words and D-482 at 600.** No later slice can add to them.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`, before the entries,
  after them and after each of the two commits. It also compares every quotation on a `decision:` line.
- With `--skip-test-citations`, right after writing — `0 errors`.
- `git diff --check` — no output.
- Not run: `npm test` and Node tests, as the handoff says; no code changed.
- **Own-work check:** the requirement most likely missed was that each quoted sentence keeps its words
  and each entry its limits. All `decision:` lines of the six decisions were listed before writing, and
  the check above passes after it. Binding words: D-288 599, D-295 about 95, D-305 526, D-306 431,
  D-482 600, D-810 271.
- The change alters no behaviour in the running product: it holds foundation text alone.

## Other places that state what changed

Searched, over the files git lists without `.the-way`: `D-305`, `⊘`, `nie zadziała`, `no button`,
`only button`, `never starts`, `folded (rule) group`, `row of a rule`, `header of a (rule) group`,
`0×`, `rule is dead`, and each reference to D-295, D-305, D-306 and D-482.

- Changed: `foundations/decisions.md`, D-296, example of the phone layout; D-288, its example of the
  phone layout and the sentence of its *Rationale* that the rows hold no buttons.
- Named only: `foundations/decisions.md:9726`, D-93, *Rationale*: a rule that stands too low gives „no
  other sign” but the count. With the mark this is no longer the whole truth. It is the *Rationale* of
  an entry the plan does not name, so it stays; one clause in the return step would mend it.
- Named only, for Slice 13: `tests/sim/hints.test.mjs:216` counts thirteen hints; the plan has it.
- Code taken over: none.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| *Relations* of D-482 stay `derives from D-18`; the link stands in D-810 | a relation in D-482 to D-810, as row 7 of the plan says — the template puts a relation in the entry that depends on the other, and the two types would make a circle | one line in D-482 |
| Four phrases of D-288 no test quotes are shortened by five words, with no change of meaning | moving a part of D-288 into a new decision | the wording is put back when a part moves out |
| D-305 holds the silences and when a problem is in sight, not the headline alone | leaving them to the code — the next author would not know that silence is meant | the entry is long, 526 words |
| D-305 does not hold „Pokaż obie reguły”, one explanation at a time, or the words of the sentences | writing them in — no settlement asks for it; slices and the styleguide carry them | a sentence more later; there is room for 74 words |
| *Rejected* reads `unknown` for the mark in D-288, D-306 and D-295, and for the whole of D-811 | deriving ways — the rows' source keeps none | none |

## Reaches beyond the dispatch

- D-500, D-296, D-39, D-279, D-510, D-93, D-308, D-310, D-518 to D-530 and D-536 in
  `foundations/decisions.md`: the search of the foundation for collisions.
- The glossary, and the invariant `rule-state-from-pick`: terms, and whether the entries reach it. No
  term was needed and the invariant is unchanged.

**Working copies:** `.runs/foundation/` held scripts, indexes and the commit message; removed; made again for D-811 and for this report, and removed again.

**Unread material:** `plan.md`: *Foundation entries*, *Slices*, *Coverage* and *Choices* read; nothing
else in it opened. Of the decisions named under Reaches some were read by their binding sentences alone
(D-518 to D-524) or up to the first 2,500 characters of a line.

**Searches not found or unclear:** row 7 of the plan asks for a relation in D-482 that the template
does not allow there; see Choices.

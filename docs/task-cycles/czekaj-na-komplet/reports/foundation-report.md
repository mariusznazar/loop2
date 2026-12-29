# Report: the plan's Foundation entries

**Status:** done with concerns

Concerns: row 11 (D-329) stands as a new decision, D-1022, because D-329 has 595 of its 600 words;
and the line ranges of `foundations/decisions.md` in the plan have moved (see "Choices" and "For the
handoffs of the slices").

## Commit and files

`9e65fe75c` docs: record the switch „Czekaj na komplet” and the waiting earning loop in the foundation

| File | + | - |
|---|---|---|
| foundations/decisions.md | 190 | 182 |
| foundations/glossary.md | 1 | 1 |
| tests/sim/catch-up.test.mjs | 5 | 5 |
| tests/sim/loop-record.test.mjs | 1 | 1 |
| tests/sim/loop.test.mjs | 9 | 9 |
| tests/sim/saved-game.test.mjs | 2 | 2 |
| tests/view/clock.test.mjs | 1 | 1 |
| tests/view/page-saved-game.test.mjs | 1 | 1 |

In the tests only comment lines `decision: D-241 "…"` changed; no assertion and no code.

## Entries

Each entry marked "+ the cycle's" holds its row whole and besides a part no row gives. All pairs of
examples of new parts stand only until a test of a slice holds the sentence; the return step removes
them and the named unchecked part.

| Plan row | Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|---|
| Foundation entries, row 1 | D-179 | projected; row 2, row 3, row 5 | The trip plan has a switch: enter with what there is, or only with the whole list „Zabierz” as the map and backpack let it in; nobody reserves things, the team's order decides, „Restart” asks for the whole set too. | Plan wyprawy ma przełącznik: wejście z tym, co jest, albo dopiero z całym kompletem; nikt niczego nie rezerwuje, decyduje kolejność drużyny, a „Restart” też wymaga kompletu. |
| row 2 | D-239 | projected; row 1 | The next map run follows at once unless the loop waits; a waiting character ends its action first and the set is checked anew then. | Następne przejście rusza od razu, chyba że pętla czeka; czekająca postać najpierw kończy czynność i wtedy komplet sprawdza się od nowa. |
| row 3 | D-241 | projected | In the game state a loop has a map run going on or waits for its things. | W stanie gry pętla ma trwające przejście albo czeka na komplet. |
| row 4 | glossary „at the camp” | projected | A character whose loop waits is at the camp. | Postać, której pętla czeka, jest w obozie. |
| row 5 | D-243 | row 4 + the cycle's | „Puść w pętlę” without the whole set starts the loop with waiting; its judging takes the whole set. | „Puść w pętlę” bez kompletu zaczyna pętlę od czekania, a jej ocena liczy pełny komplet. |
| row 6 | D-439 | row 6 | A judging of a waiting program takes the whole list, missing pieces with ordinary numbers of their kind. | Ocena programu, który czeka, liczy pełny komplet, a brakujące sztuki mają zwykłe liczby swojego rodzaju. |
| row 7 | D-440 | row 7 | The badge „szczelny” of a waiting program stays while the chest lacks something. | Znak „szczelny” takiego programu nie gaśnie, gdy w skrzynce czegoś brakuje. |
| row 8 | D-244 | row 8, row 9 + the cycle's | A waiting loop shows how long it waits, a line for each missing thing with who makes or brings it by the programs, and a hint where the camp uses the thing. | Czekająca pętla pokazuje czas czekania, wiersz na każdą brakującą rzecz z tym, kto ją według programów robi albo przynosi, i podpowiedź, gdy obóz jej używa. |
| row 9 | D-246 | row 10 | The report gives the time waited and what is missing, and counts apart loops that waited the whole absence. | Raport podaje czas czekania i braki, a pętle, które czekały całą nieobecność, liczy osobno. |
| row 10 | D-1010 | row 11 | Only map runs since the last leaving of the camp count for the state of body; „Zatrzymaj” while waiting changes nothing of it. | Dla stanu ciała liczą się tylko przejścia od ostatniego wyjścia z obozu; „Zatrzymaj” w czasie czekania go nie zmienia. |
| row 11 | D-1022 (new; narrows D-329) | the cycle's | On the card and the phone bar the entry stands inactive with what is missing under it in place of „Wejdzie: …”; the result of a judging says it was made with the whole set and what is missing today. | Na karcie i na pasku telefonu wejście jest nieaktywne, a pod nim zamiast „Wejdzie: …” stoi, czego brakuje; wynik oceny mówi, że liczono pełny komplet i czego dziś brakuje. |
| row 12 | D-447 | the cycle's | A waiting character looks as one at the camp, keeps its loop lines and „Zatrzymaj”, and has no „Wybierz mapę →”. | Czekająca postać wygląda jak postać w obozie, ma wiersze pętli i „Zatrzymaj”, a nie ma „Wybierz mapę →”. |
| row 13 | D-389 | the cycle's | A waiting character stands at the fire on the picture. | Czekająca postać stoi przy ognisku na obrazku. |
| row 14 | D-505 | the cycle's | Its tile adds „ · czeka na komplet”. | Jej kafel ma dopisek „ · czeka na komplet”. |
| row 15 | D-453, D-460 | the cycle's | A change of gear while waiting acts at once, with nothing to merge. | Zmiana wyposażenia w czasie czekania działa od razu i nie ma czego scalać. |
| row 16 | D-462 | the cycle's | The sentence of the loop does not stand above the gear while waiting. | Zdanie o pętli nie stoi nad wyposażeniem w czasie czekania. |
| row 17 | D-200, D-492 | the cycle's | A rank bought or taken back while waiting acts at once. | Stopień kupiony albo cofnięty w czasie czekania działa od razu. |
| row 18 | D-546 | the cycle's | A closed waiting loop pays its practice and gives back nothing else. | Zamykana czekająca pętla wypłaca wprawę i nic więcej nie oddaje. |
| row 19 | D-985 | the cycle's | A loop with the switch waits after a discard that breaks its set. | Pętla z „Czekaj na komplet” czeka, gdy wyrzucenie rzeczy rozbije komplet. |
| row 20 | D-180, D-182 | the cycle's | The switch stands above „Zabierz”, its folded line says „czeka na komplet”; new and carried programs have „Wchodź z tym, co jest”. | Przełącznik stoi nad „Zabierz”, zwinięta część mówi „czeka na komplet”; nowe i przeniesione programy mają „Wchodź z tym, co jest”. |
| row 21 | D-207 | the cycle's | The game saves too when a loop sets off after waiting. | Gra zapisuje się też wtedy, gdy pętla rusza po czekaniu. |

### Precedence written (WAY-25), for the human at the merge

- **D-447 narrows D-280, D-330 and D-520.** The changed term „at the camp” now holds a waiting
  character, and those three speak of a character at the camp as one that can be sent. What the human
  accepted that gives the outcome: „Na jej karcie w Siedzibie i na ekranie Postać nie ma „Wybierz
  mapę →”.” and „nie da się go wybrać” (task, point 11). For the tutorial (D-520) the source is
  only the plan, Slice 16: „the tutorial does not take it for a character that can be sent”.
- **D-1022 narrows D-329** („Wejdzie: …” „always”). Accepted: „pod przyciskiem i na pasku telefonu
  stoi „Brakuje do kompletu: …” zamiast „Wejdzie: …”” (task, point 3).

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` on the base | 0 | 0 errors |
| the same after writing | 0 | 0 errors |
| `python -B .the-way/elements/common/foundation_check.py` after the commit | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `node --check` on the six changed test files | 0 each | no error |

Not run: the six test files themselves, since only their comments changed; the full suite, by the
handoff.

**Own-work check.** The likeliest miss was a quoted sentence broken by an edit or a decision over its
limit. The foundation check compares both: 0 errors. Counted besides: D-246 stands at exactly 600
words, D-447 at 581, D-440 at 533. No room is left in D-246 for a later sentence.

**Walk:** none; the change alters no behaviour a user sees, only entries and comments.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Row 11 as a new decision D-1022, next free number on this branch, though the handoff expected none. D-329 has 595 words and its sentences are quoted by many tests; the template asks for a new decision where a sentence does not fit | cutting D-329 | one entry to merge back |
| The lines `decision:` of D-239 stay. They quote up to „as long as the earning loop goes on”, which still stands word for word, and their tests do not hold the exception; a longer quotation would make it look tested | extending them by the clause „save where …” | about fifteen comment lines |
| D-246 gives the row's meaning in one sentence with one example, in the room it had. The exact line „480 min · czekała na komplet 3 godz., brakuje: …” stands only in its pair of examples | a new decision for the report | the exact words rest on Slice 19 and its tests |
| D-280, D-330 and D-520 are left as they are and D-447 prevails over them | an exception in each of the three | three relations |
| „komplet” is „the whole set” in the entries, said in D-179 | a glossary term: no reader would take the phrase otherwise | one term |
| The glossary field *Not* of „at the camp” stays as the repository has it; the definition projects `none`, which would drop the current meaning kept there | `none` | one line |

The description `tests:` left the *Verification* of the ten entries that had one (D-179, D-200, D-244,
D-439, D-440, D-453, D-460, D-462, D-492, D-505), as the template asks at a touch. I compared each
with the names of the tests whose lines quote the entry, not with the bodies of those tests. One part
came out as unchecked that was not named before: the last sentence of D-460, a piece lost with no word
to the player.

## For the handoffs of the slices

- Every range `foundations/decisions.md:N-M` in the plan is off now: D-1010 moved by 7 lines, D-329
  by 21, D-1015 by 23. Select entries by their heading.
- Slices that name „Foundation entries, row 11” or D-329 for what is missing (4, 13, 14) need D-1022.
- D-1022 collides with other sessions: the branch task/rzeczy-z-pieca already holds D-1022 and
  task/potrawy-kucharza D-1023. It needs a new number before the request. It is named only at its own
  heading.

## Other places that state what changed

Searched, outside `.the-way`: „in no earning loop”, „neither … earning loop”, „Wejdzie:”, „Zmiana
działa od następnego”, „chodziła bez przeszkód”, „z zapasem, którego”, „at the camp”, `inCamp`,
`atCamp`; and in the binding sentences of every decision „earning loop”, „at the camp”, „Restart”,
„Zabierz”, „szczelny”, „Wejdzie”.

Changed: the entries above and the 19 lines `decision: D-241`.

Named only, outside my *Change*:

- `src/browser/view/character-status.ts:6-7,18-19` and `src/browser/view/camp-picture.ts:54-56` —
  comments: a character at the camp is in no earning loop (Slice 16 changes both files).
- `src/browser/view/send-lines.ts:30` — a comment on who takes a pick; still true.
- `src/browser/view/trip-lines.ts:29`, `src/browser/view/send-card.tsx:5,216`,
  `src/browser/view/maps-screen.css:558` — comments on „Wejdzie: …” (Slice 13).
- `src/browser/view/character-gear.tsx:367` — the sentence of the loop (Slice 18).
- `guidelines/styleguide-browser-view.md:1212` — the note of the stock beside „12 z 12” (Slice 14).
- `tests/view/send-card.test.mjs:771` — comment „„Wejdzie: …” stands always” (Slice 13).
- `tests/view/headquarters-screen.test.mjs:1747` — comment: „Wybierz mapę →” at no character in an
  earning loop; still true.

D-504 lists „Wejdzie: …” among the parts of the card and stays: it says where the parts lie, not when
each stands. No code was taken over.

## Reaches beyond the handoff

- D-280, D-330, D-520: they use „at the camp”, whose meaning moved. Read without their *Rejected*.
- D-187, D-188, D-217, D-245, D-287, D-326, D-327, D-441, D-442, D-1002, D-1004, D-1005, D-1007,
  D-1008, D-1009, D-1011, D-1015, D-1016, D-1020: the search for collisions; whole.
- Goals of Slices 4 to 14 and 16 to 19: the words the entries had to agree with.
- Invariants `trip-transfer` and `trip-run-end`: both still hold as written.

## Unread material

- The example entries of the-way that the elements' `examples.md` name (WAY-03; `invariant`,
  `foundation`): not opened; the form was taken from the templates and the entries of this log.
- The bodies of the tests that quote the ten entries above: names only.
- `a note in the author's private notes) Loop/definicja_projektu_6_loop2.md`: only the
  four passages the handoff names; its fingerprint reads 4e34c308.

## Searches not found or unclear

- What was weighed for the parts from "Decisions in play" is kept nowhere in the task; their
  *Rejected* says `unknown` for that part.

## Working copies

Scripts and extracts stood in `.runs/foundation/`; removed before the return.

## Problems as observed

none beside the concerns above

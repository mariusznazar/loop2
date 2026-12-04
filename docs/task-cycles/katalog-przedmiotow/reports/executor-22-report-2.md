# Executor report 2 — slice 22 of the task katalog-przedmiotow, the verification of six decisions

## Status

`done`. The *Verification* of D-58, D-478, D-481, D-471, D-337 and D-333 says what the tests hold since slice 22 and what stays unheld. No binding sentence changed. `src/browser/view/body-row.ts` is left as it was, for a later slice.

## Commits and files

- `f38a7d24d5e4eb259effc115ff680b4cacdcd995` on `task/katalog-przedmiotow`, after `2cdc9be2`.

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 42 | 32 |
| `tests/sim/clothing.test.mjs` | 8 | 4 |

Files of the slice changed outside its *Change*, over both commits:

- `tests/sim/data.test.mjs` (commit `2cdc9be2`): „the body starts at its caps, with the rates and thresholds of D-387” drops `insulationCap` from a copy of `BALANCE.body` before it compares the D-387 literal. It holds sentences of D-387 by two lines `decision:`, which did not change, so the request names it (WAY-03).
- `foundations/decisions.md` (commit `f38a7d24`): the six *Verification* fields, on the orchestrator's sending back.

Tests that hold a sentence of a decision by a line `decision:` and that this step altered, for the request, all in `tests/sim/clothing.test.mjs`, a file new in this change:

- „in a map run each worn piece of clothing wears one minute in each game minute, and neither a shield held nor a piece carried does”: a new line of D-481, „A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144).”, for its assertion that a held shield wears nothing by the minutes.
- „in the minute in which „Załóż” changes the tunic, …” and „the wear of a cap lasts from one manual map run to the next and goes with it into the chest”: a new line of D-471 each, „The wear of a piece, the blows or the minutes it has already borne, counts at the piece.”
- „a cap with one minute left insulates through that minute and breaks in it, …”: the cap now has 300 minutes of its own where its kind's data give 480 (wear 298, then 299), so a break at the kind's minutes fails it; its comment says so. Its lines did not change.

## Entries

Each entry changed in its *Verification* alone.

| Entry | Mark | Meaning in English | Meaning in Polish |
|---|---|---|---|
| D-58 | row 16 | The tests hold the sentence of worn clothing whole, so its pair of examples is gone. | Testy trzymają całe zdanie o noszonej odzieży, więc para przykładów znika. |
| D-478 | row 9 | The tests hold that each piece of clothing cools the body less in a map run; the shield lowering a blow stays unheld. | Testy trzymają, że każda sztuka odzieży spowalnia wychładzanie w przejściu; obniżanie ciosu przez tarczę zostaje bez testu. |
| D-481 | row 17 | The tests hold the wear, the break and the lasting of clothing; the shield's wear and break and the chronicle at a break stay unheld. | Testy trzymają zużycie, pęknięcie i trwanie zużycia odzieży; zużycie i pęknięcie tarczy oraz kronika przy pęknięciu zostają bez testu. |
| D-471 | row 17 | The tests hold that the minutes of clothing count at the piece and stay with it as it moves; the same for a shield's blows stays unheld. | Testy trzymają, że minuty odzieży liczą się przy sztuce i idą z nią; to samo dla ciosów tarczy zostaje bez testu. |
| D-337 | the cycle's | The tests hold that the minutes under temperature count the clothing worn and its breaking on the way. | Testy trzymają, że minuty pod temperaturą liczą noszoną odzież i jej pęknięcie po drodze. |
| D-333 | the cycle's | The numbers of the card that the tests hold are those of a body with nothing worn. | Liczby karty mapy, które trzymają testy, dotyczą ciała, które niczego nie nosi. |

The pairs of examples left, word for word. Their parts about the shield stand until the next slice's tests hold them. The part about the chronicle is held by no test I know of, nor by a later slice I was given.

D-478:

> For the damage of a blow taken with the shield held, which no test holds yet, an agent compares a change with the part no test holds:
> - complies: a bite of the wolf taken with the hide shield in the second hand dealing less than with the second hand empty
> - violates: a bite that deals as much with the shield held as without it

D-481:

> For the wear of a shield by the blows it takes and its break, and for the chronicle at a break, which no test holds yet, an agent compares a change with the part no test holds:
> - complies: a shield bearing no wear from a blow a dodge brought to 0; a shield with one blow left breaking at the blow that reaches it, the second hand empty and the record of that turn holding nothing of the break; a cap that breaks in a manual map run, the chronicle of that map run holding no entry of it
> - violates: a shield that enters its next map run with the blows it took set back to nothing; an entry of the chronicle at the break of a piece of clothing or of a shield

D-471:

> For the counting of the blows a shield takes in a map run, and their staying with the shield as it moves, which no test holds yet, an agent compares a change with the part no test holds:
> - complies: the blows a shield has taken counted at that shield, which keeps them as it is taken off into the chest
> - violates: a count of blows that a character keeps for a kind of shield

D-58 holds no pair any more. D-337 keeps its pair on the look of the notes, and D-333 its pair on where the numbers are counted, both unchanged.

What the screens' later slices make (the explanation of the temperature cell with the fall of a clothed body, the numbers and the wear of worn clothing on the screen Postać) is stated by none of the six *Verification* fields as held, and I added no example for it: it is no part of their binding sentences that this slice touches.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the last edit) | 0 | 0 errors |
| `npm test -- tests/sim/clothing.test.mjs` (after the last edit) | 0 | 17 of 17 |
| `npx prettier --check tests/sim/clothing.test.mjs` (after the last edit) | 0 | formatted |
| `npx eslint tests/sim/clothing.test.mjs` | 0 | no report |

`tests/sim/data.test.mjs` did not change in this step and was not run again; its run after its change passed 63 of 63 (first report). Not run: the full gate, and the mutation tool. The changed case of the break was not seen failing: it strengthens a case whose failing run before the code is in the first report, and the break it newly catches I checked by reading `wornOnce`, which takes the limit from the piece's own numbers.

## Own-work check

- **Requirement most likely not met:** „say what the tests hold since your slice and what stays unheld” — a clause that claims more than a test asserts.
- **Check:** I set each new clause against the assertions of the case it stands on, and each case's lines `decision:` against the sentence claimed.
- **Shown:** two gaps, both closed in this commit. The clause „the minutes of its own piece” had no case behind it, since the break case gave the cap the 480 minutes of its kind's data; the case now gives it 300. The clauses of D-471 on „Załóż” and the chest stood on cases that carried no line of D-471; they carry it now. The clause of a held shield bearing no wear by the minutes got the line of the shield's sentence of D-481. The chronicle is claimed nowhere as held: the case asserts the events of the step, not the chronicle.

## Walk

None: this step alters no behaviour a user sees, since it changes the *Verification* texts of the decision log and a test.

## Other places that state what changed

Searched: the passages „no test holds” and „unheld” of `foundations/decisions.md` that speak of clothing, cooling, a shield, a tunic or a cap; `D-58|D-333|D-337|D-471|D-478|D-481` and `clothing|insulat|odzież` in `foundations/invariants.md`; „no test holds” beside these numbers in `guidelines/`.

Changed: the six *Verification* fields above.

Only named: `src/browser/view/body-row.ts`, the explanation of the temperature cell (`bodyExplanation`, line 265 onward) and the comment of `temperatureFrame` (lines 176-179), which the handoff leaves to a later slice. The other passages found speak of parts this slice did not touch (D-121, D-144 and others) and were left.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-333 gains the words „and nothing worn” in its `tests:` clause and no pair. Its cases count a bare body: the card's function takes the map alone. | A new case of a clothed character beside the card, or a pair about it; D-333's sentences say nothing of clothing and the task leaves them. | A phrase of the clause. |
| The chronicle at a break stays in D-481's pair. | Claiming it held by the case that reads the events of the step alone. | A pair a later test may make needless. |
| The break case gives the cap 300 minutes of its own. | Dropping „of its own piece” from the clause. | None known. |

## Reaches beyond the dispatch

- By the decision skill: `elements/decisions/template.md`, `skill/read.md`, `skill/decide_entry.md`, `examples.md`, `elements/common/rules.md`, `way_of_working.md`, `task-cycle/skill/foundation_step.md`, WAY-03 of the-way's log (the example of an entry; one search of it by a range that did not end printed far more of the log than WAY-03, of which I read the preview of its first 2 KB and then the entry by its range).
- The list of the log's sections and an index of D-58, D-71, D-144, D-333, D-337, D-387, D-450, D-469, D-471, D-478, D-481, by `decision_index.py`; `foundations/part_map.md` and `foundations/glossary.md` whole.

## Working copies

`.runs/executor-22/` of the worktree (`.runs/executor-22/`): the two index files, logs and a list of line numbers. Removed. The list of line numbers was first written as `.runs/_u.txt` and moved into that directory by the same command; nothing of it stays.

## Unread material

The glossary of the-way at the pinned commit, which the way of working names for the terms a writer uses, was not read; the terms of the changed texts are the product's. I selected the decisions by their numbers and did not run the index by section, nor select invariants by part: the six entries name no invariant. Nothing the dispatch names was left unread.

## Searches not found or unclear

none

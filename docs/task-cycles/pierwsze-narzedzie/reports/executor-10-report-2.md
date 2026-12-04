# Report: executor of slice 10, second turn, task pierwsze-narzedzie

**Status:** done

## Commits and files

Starting head `67c613ccc17a3b7a9eca559bbd95624c325d41ba`; head `3fb55267f3d1885915451c46b2af45185c9ca8b4`.

- `be91eeff` docs: the *Verification* of D-340 and of D-467 state the tests; the case of the chest list gets the line `decision:` of D-467
- `3fb55267` test: the case of a pocket's tile holds that the tile shows the toporek's icon; D-467's *Verification* says so

| File | Added | Removed | Against the slice's *Change* |
|---|---|---|---|
| `foundations/decisions.md` | 10 | 9 | changed outside your *Change*, because the orchestrator sent me back to it |
| `tests/view/character-gear-pieces.test.mjs` | 5 | 1 | inside |
| `tests/view/chest-pieces.test.mjs` | 1 | 0 | inside |

A comparison of each entry of the log between the starting head and the head shows D-340 and D-467 alone changed,
each in its *Verification* alone. D-380 is untouched.

## Foundation entries

Both entries are edited in place, in *Verification* only; no binding sentence changed and no part was added that
needs the human, so the mark of each stays as the foundation step gave it.

- **D-340** (row 4 of *Settlements to record*). EN: the entry „Toporek pękł”, with no actor, at the minute in which
  the gathering that took the last use ends, is held by a test, so the *Verification* names it among the tests and
  carries no pair for it. PL: wpis „Toporek pękł” bez imienia, w minucie, w której kończy się zbieranie, które
  zabrało ostatnie użycie, trzyma już test, więc *Verification* wymienia go wśród testów i nie ma dla niego pary
  przykładów.
- **D-467** (row 8). EN: the words of a toporek in the line of the gear of a map run and on the screen Postać and in
  the chest list are held by tests, so the *Verification* names them and keeps its pair for the width of the line of
  the gear alone, as it read before the task. PL: słowa toporka w wierszu wyposażenia przejścia, na ekranie Postać i
  w liście skrzynki trzymają testy, więc *Verification* je wymienia, a parę przykładów zostawia tylko dla szerokości
  wiersza wyposażenia, jak przed zadaniem.

The pairs removed were those for the parts that tests of this slice now hold. The pair of D-340 and the pair of D-467
read again as they did before the task.

**For the request (a test that holds a sentence of a decision, altered):**

- `tests/view/chest-pieces.test.mjs`, „a toporek of the chest stands on its own line with the uses it has left and the
  minutes by which it shortens”: gets the line `decision: D-467 "Elsewhere the words of the hatchet give …"`, since
  D-467's *Verification* names the chest list and the case carried the line of D-475 alone.
- `tests/view/character-gear-pieces.test.mjs`, „the tile of a pocket with a toporek keeps its icon alone and names the
  toporek by its words, …” (line `decision:` of D-467): one assertion added, that the tile shows the icon `hatchet`.
  Before it the case read only that no text stood on the tile, so „keeps its icon alone” was held in half.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (the edit of `be91eeff`) | 0 | 0 errors |
| `python -B .the-way/elements/common/foundation_check.py` (before each of the two commits) | 0 | 0 errors |
| `npm test -- tests/view/chest-pieces.test.mjs` (for `be91eeff`) | 0 | 4/4 |
| `npm test -- tests/view/character-gear-pieces.test.mjs` (for `3fb55267`) | 0 | 6/6 |
| `npx --no-install eslint` on the two test files | 0 | |
| `npx --no-install prettier --check` on the two test files | 0 | |

Not run: the whole suite (the first handoff); the other test files of the slice, unchanged since the first turn;
`check_instructions.py` (no instruction file changed). The added assertion was not seen failing: the screen already
shows the icon.

## Own-work check

Requirement most likely unmet: each *Verification* states what the tests hold today and no more. Check: each clause I
wrote read against the assertions of the case that holds it.

| Clause | Case |
|---|---|
| D-340: one entry „Toporek pękł”, no actor, at the minute the gathering ends and not that of its start | `chronicle-entries.test.mjs`, the new case: a real minute of the simulation, a gathering from minute 35 ending at 41, the list of entries with „pękł” equal to the one entry at 41 |
| D-467: „toporek pod ręką (Toporek — 24/30 użyć)” with no minutes; two toporeks apart in pocket order, a bandage between | `gear-lines.test.mjs`, the two cases of the line, compared as whole strings |
| D-467: „Toporek — 24/30 użyć, 4 min szybciej” of a toporek of 4 minutes | `gear-lines.test.mjs`, the case of the words |
| D-467: lines under the tiles with each toporek's numbers, after „Nogi”, pocket order, none for the bandage | `character-gear-pieces.test.mjs`, the case of the lines |
| D-467: tile name, the icon alone, the header of the pick, the cell of the chest's toporek | `character-gear-pieces.test.mjs`, the case of the tile |
| D-467: its line of the chest list | `chest-pieces.test.mjs`, the new case |

It showed one gap, the icon of the tile, closed in `3fb55267`. The width of the line of the gear is held by no test
and keeps the pair.

## Walk

This turn alters no behaviour a user sees in the running product: it changes two *Verification* fields of the log, one
comment line and one assertion of tests.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/read.md`, `decide_entry.md`, `elements/common/way_of_working.md`, `rules.md`,
  `elements/decisions/template.md`, `examples.md` and WAY-03 of the-way's log: the method of a decision names them.
- The index of the selected decisions (`decision_index.py`, sections „Gear of a character” and „Chronicle”, part
  `browser-view`, D-340 and D-467), read whole; the glossary entry `gear`; D-340 and D-467 whole.
- The *Verification* of D-340 and D-467 as they stood where the task branch left the main branch, to restore the
  pairs' wording.
- The invariants file, searched for a *Derives from* naming D-340 or D-467: none. I did not read the other
  invariants of the part `browser-view`; the edit names none.

## Working copies

`.runs/executor-10/` (the index of decisions, extracts of the log, logs of the runs): removed, both times it was made.
No browser, no local start.

## Other places that state what changed

Searched `foundations/` for a *Verification* that mentions the hatchet or the toporek together with a part no test
holds. Changed outside my *Change*, as sent back: D-340 (`foundations/decisions.md`, *Verification* from about line
12248) and D-467 (about line 13651).

Only named, not changed (the handoff: no other entry). Each *Verification* below still says that no test holds some
behaviour of the hatchet. None of those behaviours is one the tests of this slice hold; whether tests of earlier
slices hold them today I did not check. Lines of `foundations/decisions.md`:

- D-387, about line 6784
- D-145, about line 7294
- D-374, about line 7850
- D-121, about line 8158
- D-23, about line 8565 (it says an agent compares the hatchet a gathering takes, without the words „no test holds yet” at the hatchet itself)
- D-456, about line 13525
- D-457, about line 13542
- D-458, about line 13561
- D-469, about line 13725
- D-471, about line 13756

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Add the line `decision:` of D-467 to the case of the chest list | name the chest list in D-467's *Verification* with no line of D-467 at its case, against the template | one comment line |
| Assert the icon of the pocket's tile | keep a pair of examples for „keeps its icon alone”, or write that the tile only carries no text | one assertion |

## Unread material

none

## Searches not found or unclear

none

## Problems

none

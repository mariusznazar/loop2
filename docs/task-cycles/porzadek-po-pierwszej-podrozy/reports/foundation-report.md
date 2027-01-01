# Report — Foundation entries

## Status
done

## Commits and files
- b32a6d461 on task/porzadek-po-pierwszej-podrozy--foundation, not pushed.
- `foundations/decisions.md`: +10 / -8. No other file changed. Saved-game version untouched; no new decision number used.

## Entries

### D-310 (Foundation entries, row 1) — `the cycle's`, settlement row 1
- English: In a journey an action other than „Wyczuj”, or a condition, that needs a resource reads „nie ma go w odkrytym świecie” where the player knows such a resource and none lies on a revealed tile, in place of D-289's „nie znasz jeszcze celu”, which one who knows none reads.
- Polish: W podróży czynność inna niż „Wyczuj” albo warunek, które potrzebują zasobu, mówią „nie ma go w odkrytym świecie”, gdy gracz zna taki zasób, a żaden nie leży na odkrytym kafelku; kto nie zna żadnego, czyta „nie znasz jeszcze celu”.
- Marked `the cycle's` because it records a precedence: *Relations* gains `narrows D-289` (kept beside `derives from D-289`). D-289 says „with no target to point at” without naming where, so without the relation the two would collide. Passages of what the human accepted that give the outcome:
  - row 1: „W podróży czynność albo warunek, które potrzebują zasobu, mówią „nie ma go w odkrytym świecie”, gdy gracz zna choć jedną taką rzecz, a żadna nie leży na odkrytych kafelkach; kto nie zna żadnej, czyta „nie znasz jeszcze celu”.”
  - question 9, Answer: „Przy każdej czynności i każdym warunku, które potrzebują zasobu, jeśli gracz zna choć jedną taką rzecz. Kto nie zna żadnej, czyta dalej „nie znasz jeszcze celu”. Mapy bez zmiany.”
- „other than „Wyczuj”” is added beside the row: D-310 already leaves „Wyczuj” open at unseen things, and without the words the two sentences would contradict. Added words for the description: „other than „Wyczuj””.
- Also written: *Rationale* (one reason for one thing; the like difference on maps accepted, with the advisor sentence, since question 9's source is unconfirmed by the human); *Rejected* takes question 9's two ways („Zbierz” alone; no change).
- *Verification*: the new reason is named as unchecked, with a pair of examples. Added pair, word for word:
  - complies: in a journey with moss known and on no revealed tile, „Zbierz” greyed with „nie ma go w odkrytym świecie”
  - violates: in that journey „Tu leży” greyed with „nie znasz jeszcze celu”
- For slice 3 and the return step: once a test carries `decision: D-310 "In a journey an action other than „Wyczuj”, ..."` — note the quotation may hold no straight `"` (the typographic ones are fine) — the return step removes from *Verification* the unchecked part and the pair it holds.

### D-21 (Foundation entries, row 2) — no mark
- English: D-21 no longer derives from D-130 (*Relations* is `none`), and *Rejected* names the two ways not chosen for the time of a journey. Binding sentences unchanged.
- Polish: D-21 nie wynika już z D-130, a w odrzuconych stoją dwie drogi dla czasu podróży.
- „(D-130)” stays in the binding sentence: the foundation check accepts it (0 errors). D-130 still derives from D-21.

### D-164 (Foundation entries, row 3) — no mark
- English: *Rejected* names „no change during a journey” in place of the sentence that what was weighed is unknown. Binding sentences unchanged.
- Polish: W odrzuconych stoi „brak zmiany programu w czasie podróży” zamiast „nie wiadomo, co rozważano”.

## Checks
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, „0 errors”, on the worktree before the commit and again after it.
- No tests run: only the foundation changed.

## Own-work check
Requirement most at risk: D-310's new sentence not contradicting D-289 or its own „Wyczuj” sentence. Read both beside `src/browser/view/rule-picks.ts` (notes and `noTarget` of conditions and actions): found the „Wyczuj” clash in the planner's plain wording and excluded „Wyczuj”; precedence over D-289 recorded. The foundation check does not judge this.

## For the planner / slice 3
`rule-picks.ts` gives `noTarget` for a lacking condition (around line 228) and for actions (around lines 371-373); the sentence covers both cells. „Zapas” takes an item, not a resource, so the sentence does not reach it (the violating example uses „Tu leży”, which the row's „warunek” covers).

## Reach beyond the dispatch
- `task.md`, section *Questions to settle* (question 9, with 10 read along): the row's *Source* names it and its *Not chosen* gives *Rejected*.
- `src/browser/view/rule-picks.ts` (passages) and a search of `src/browser` and `tests` for the two reason texts: to see where the reason stands before wording the sentence.
- `elements/decisions/skill/read.md`, `decide_entry.md`, `template.md`, `elements/common/way_of_working.md`: the element skill names them. `elements/common/rules.md` was not read (see below).

## Working copies
None made beyond the handoff's worktree. Two one-off edit scripts stood in the task worktree's `.runs/` (`.runs/edit_foundation.py`, `.runs/edit_verification.py`), outside the named directory by mistake; both removed.

## Other places that state what changed
Searched `foundations/` for „nie znasz jeszcze celu”, and the other tracked files outside `foundations/`, `tests/`, `src/` and `.the-way` for „nie znasz jeszcze celu”, „derives from D-130” and „time of a journey”: no hit outside the foundation. In `foundations/decisions.md` D-289 states the reason without naming where and stays, as the plan says, now narrowed by D-310; its examples concern a player who knows no target. Changed only the file above.

## Unread material
- WAY-03, the entry the element's `examples.md` names as its example, and the element skill's projected-mode files — not read; no new entry was written. `elements/common/rules.md` and `examples.md` were read after the commit, with nothing to change.

## Searches not found or unclear
none

## Questions
none

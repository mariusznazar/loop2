# Foundation report — stopnie-drabiny, rows 1, 2 and 4

Status: done (no `blocked`, no `questions`). One commit on `task/stopnie-drabiny`: `aa7584bf`, one file, `foundations/decisions.md`, added by path. `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` reports `0 errors` after the commit. No gate was run.

## Entries

### Row 1 — new decision D-485 (end of the section "Maps: their content, time and solving", after D-466)

- Mark: `the cycle's` — the row gives the sentence; the pair of examples is the writer's addition (see below). *Rejected* is from the row's source: b and c of question 1.
- Meaning (English): a line of rungs that grows from a wall, or from a map that brings a new rule into its solving condition, has from one to three rungs.
- Znaczenie (po polsku): linia stopni, która rośnie ze ściany albo z mapy z nową regułą w warunku rozwiązania, ma od jednego do trzech stopni.
- Wording as the orchestrator gave (length of a line, not a demand for a line behind every wall). "Las — matecznik" and "about thirty" do not appear in the binding sentence, the rationale, the pair or *Rejected*.
- Fields: Scope `simulation`; Based on `none`; Relations `derives from D-448 · derives from D-465`; Origin `none`.
- Number D-485 is the next free one (highest in the log D-484, no withdrawn number above it). The cycle may renumber at the merge; no other file quotes it.
- Added pair (word for word, for the description to quote under the entry), in *Verification: an agent compares a change with the decision*:
  - complies: Las — głębiej, which brought combat into its solving condition, with its line of the three rungs II, III and IV; a line of one rung growing from a wall; a wall with no line of rungs yet, which this decision leaves as it is
  - violates: a line of four rungs or more growing from a wall or from a map that brings a new rule into its solving condition, as a rung Las — głębiej V added behind the three rungs of Las — głębiej while this decision stands as it is
  The pair is not "kept only until a test holds": the plan assigns no test to this sentence. The foundation check demands a pair (or an invariant or a test line) of a decision it adds, so the entry cannot stand with `Verification: none`.
- *Rejected* (row's source, question 1): "long lines of rungs in a few places — cheaper tuning, but a monotonous ladder and no wall every few maps" (b); "the length of each line left to the work that adds it, bound only by the total number of maps — no cost to the product known" (c; the source keeps no reason for c).
- *Rationale* sentence of the accepted cost is the writer's, drawn from Q1's b (cheaper tuning for long lines) and D-464 (a row by hand for every rung): more lines to tune, a line stops at three where its check would allow a fourth.

### Row 2 — sentence added to D-449

- Mark: `the cycle's` — the sentence is the row's; the added pair parts and the *Rationale* sentence are the writer's.
- Sentence added to the one binding paragraph (now three sentences): "A map already in the game keeps its numbers when a new map overturns the check of D-438 or D-448 for it: the new map is retuned or, where it stands in a line of rungs, that line is shortened." The existing sentences are unchanged.
- Meaning (English): an old map keeps its numbers when a new map overturns its check; the cycle retunes the new map or shortens its line instead.
- Znaczenie (po polsku): mapa, która już stoi w grze, zachowuje swoje liczby, gdy nowa mapa przewraca jej sprawdzenie; przestraja się nową mapę albo skraca jej linię stopni.
- Added pair parts (word for word), appended to the existing lines of D-449's *Verification*:
  - complies, added after the existing items: "; a rung that makes the check of D-448 fail for a map standing after it in the data, retuned or dropped from its line of rungs, the numbers of that map left as they are"
  - violates, added after the existing items: "; a map already in the game made harder or easier in its numbers only so that the check of D-438 or D-448 passes for it after a new map has been added before it"
- *Rationale* sentence added (writer's, grounded in D-438's rationale "made harder for the measure, not for the player"): "A map already in the game keeps its numbers when a new map overturns its check, because an old map made harder only so that the instrument passes it is made harder for the measure, not for the player (D-438), so it is the new map that is retuned, or its line shortened." Accepted-with-it added: "and a line of rungs may come out shorter than its place in the ladder would give it, where the check of a map after it allows no longer one."
- *Rejected* added (row's source, question 2, a): "the numbers of a map already in the game changed only as far as the check needs, every change listed — old maps change, against the human's remark on the first version of an earlier task that an old map is not made harder to please the instrument". Way c of question 2 ("the cycle stops and asks in a blocked request") is left out: it is a way of the process (what the cycle does and when it asks), which the decisions' template keeps out of *Rejected*.
- The task's exceptions (Pustkowie, Pustkowie — legowisko) do not enter the sentence and D-449 needs no "unless a decision names the map". The sentence is bound to "a new map overturns the check"; the change of Pustkowie follows from the end of D-448's exception, not from a new map, and the retuning of Pustkowie — legowisko follows from the change of Pustkowie, not from a new map either. Slice 5 should keep that reading; if the cycle prefers the exceptions named in the sentence, that is a change to this entry, not a fit.

### Row 4 — D-482 *Rejected*

- Mark: `row 4`.
- Meaning (English): the way with the „✕” hidden under a window is rejected because a button that is seen has to work, and hiding it hides from the player the closing of a hint that is still seen.
- Znaczenie (po polsku): drogę z „✕” ukrytym pod oknem odrzucono, bo przycisk, który widać, ma działać, a ukrycie go chowa graczowi zamknięcie podpowiedzi, którą wciąż widać.
- Change: in *Rejected* the closing words "no cost to the product known" of the way "a „✕” out of reach under a window over any part of its frame and not shown while it is so, in place of one that works while it is seen" became "a button that is seen has to work, and hiding it hides from the player the closing of a hint that is still seen." No other sentence of D-482 changed (binding sentence untouched).

## Where the task or a source contradicts itself

- To do 2 says the line II–IV of Las — głębiej "może urosnąć", and To do 5 names "linia Lasu — głębiej V i dalej" as a possible host of the bandages. Las — głębiej brought combat into its solving condition (D-388), so D-485 covers it, and its line already holds three rungs. A fourth rung (Las — głębiej V) would stand against D-485 as written. The plan already resolves it (Choice "line of Las — głębiej": not grown). The entry is written as row 1 gives it and is true of the data today; no row's meaning fails. A slice that wants Las — głębiej V needs the cycle to change D-485 first (and that would widen row 1 beyond what the human accepted, so it would be a question).
- Row 2 reads "przestraja się albo skraca nową mapę"; To do 3 and the plan say the *line* of the new rung is shortened. The sentence follows To do 3 and the plan ("where it stands in a line of rungs, that line is shortened"); a new map that is no rung only gets retuned. Say if "shorten the new map" meant something else.
- Task text of row 4 and Context: the reason is the adviser's, "derived from Mariusz's remark, not his words" (Q4's weak point). Written as the row gives it; no contradiction in the sources.

## Search of the whole foundation (WAY-33)

- Searched `foundations/` for "rung", "ladder", "line of rungs", "retun", "made harder" and `D-449` (decisions, glossary, invariants, tests, skills). Found and read whole: D-388, D-438, D-448, D-449, D-464, D-465, D-466, D-482, glossary `wall` and `rung`. Found by grep only (the hit lines): the mention of D-449 in the balance skills (they say the comparison is no requirement, which the new sentence does not touch) and in D-468/D-477/other decisions.
- No decision states a length of a line of rungs; D-465 defines a line, D-466 places it ("each rung added to that line widens the gap" in its rationale). So row 1 is a new question (D-464 = a rung's row, D-465 = its name, D-466 = its place), and no row is already stated by an entry.
- No test carries a line `decision:` for D-449 or D-485; the quotations of other decisions are unaffected.
- No glossary term used in another meaning than its entry gives. "Line of rungs" is defined in D-465 and used in that meaning; the glossary `rung` entry says nothing of lines, left as it is.
- Nothing waits for these entries; no later skill, template or part-map entry falls to this step.
- Collisions: D-485 against D-466's rationale and the existing line of Las — głębiej (three rungs): none. D-449's new sentence against its first sentence ("a number of a map is a requirement only where a decision names it"): none, the new sentence is such a naming.

## Unread material

D-18, D-24 and D-136 (named only through D-464/D-465/D-466's *Relations*, not opened); D-468 and D-477 and the decisions at the grep hits of "D-449" (read as hit lines only); the invariants file (grepped for "rung", "ladder", "wall": no hit); `.runs/orchestrator/decision-index.md` (read its headings and "rung" hits only). `cycle.md` not read, as the handoff says.

## Searches not found or unclear

none (the one unclear point, the reading of "skraca nową mapę", is under the contradictions above)

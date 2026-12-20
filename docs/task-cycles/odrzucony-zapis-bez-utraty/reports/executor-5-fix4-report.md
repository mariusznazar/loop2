Status: done with concerns

# Report — fourth fix of Slice 5 (make-change, fix of a review's finding): F-1

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`,
range from `26da8612`. `.the-way` at the pinned `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`. No code changed.

## Commit and files

`3c1e57ef` docs: :memo: record that the program check reads a number or a place a stored program already holds as
the load reads it, while a number the player writes meets the range

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` (D-376, D-459) | 15 | 10 |
| `tests/sim/saved-game-admitted.test.mjs` (lines `decision:`) | 3 | 2 |

## F-1 — fixed, through `.the-way/elements/decisions/skill/SKILL.md`

### Where the sentence goes, and why

I placed the sentence by the template's "Where it goes", question 5: "Does an entry of the log already answer
the question it answers, in whole or in part?"

The settlement answers part of D-376's own question, "What numbers does a condition on the body, the backpack,
the campfire and the tile accept?", for the program check in an edit. It does not answer D-213's question,
"Which file is the exemplar for saved-game code?", or the load's refusals, which D-213 answers for the load
alone. So it is **a paragraph of its own in D-376**: "Binding sentences" lets a part of the entry's own question
that the entry sets apart take a paragraph after the first.

D-376's first paragraph stays word for word, as the human asked ("D-376 bez zmiany"). The new paragraph writes
in the foreseen exception, as the template's "An exception foreseen in advance is written into the binding
sentences" gives. `tests/sim/conditions.test.mjs:278` quotes the sentence "The program check refuses a number
…", and that quote still holds.

The WAY-33 search (below) found one other entry that states the old behaviour: **D-459**, for the place of
„Puste”. Its question, "What does the condition „Puste — {miejsce}” ask?", owns the place half of the same
decision. So the place half went there as a third sentence of its first paragraph (2 → 3 sentences).

### The new binding sentences, word for word

- D-376, new third paragraph: "A number that a stored program already holds is read by the program check as the
  load of a saved game state reads it (D-213), as any finite number kept as it stands, whether the load reads it
  or an edit leaves it as it was, an edit leaving a number as it was where the program before the edit holds
  that number in a condition of the same kind; a number the player writes or changes meets the range and the
  step above."
  - EN: The program check takes a number a stored program already holds as the load does, any finite number as
    it stands, at the load and in an edit that leaves it; a number the player writes still meets the range and
    the step.
  - PL: Sprawdzenie programu czyta liczbę, którą zapisany program już ma, tak jak wczytanie — każdą skończoną,
    bez zmiany — przy wczytaniu i w edycji, która jej nie rusza; liczba, którą gracz wpisuje albo zmienia,
    dalej podlega zakresowi i krokowi.
- D-459, new third sentence: "A place that a stored program already names is read by the program check as the
  load of a saved game state reads it (D-213), as any place of the gear, also one no item fits, whether the
  load reads it or an edit leaves it as it was, an edit leaving a place as it was where the program before the
  edit names that place in a condition „Puste”."
  - EN: The program check takes a place a stored program already names as the load does, any place of the gear,
    at the load and in an edit that leaves it.
  - PL: Sprawdzenie programu czyta miejsce, które zapisany program już nazywa, tak jak wczytanie — każde miejsce
    wyposażenia — przy wczytaniu i w edycji, która go nie rusza.

Both sentences state the match as it is built: the same number in a condition of the same kind, the same place
in a condition „Puste”. This is the wider match review M-1 names.

### The fields

- **D-376 *Relations*:** gains `derives from D-213`.
- **D-376 *Verification* `tests:`** gains: "a saved program with a number beyond its condition's range or off its
  step loading as it stands, an edit of another rule of a loaded program, on the list and in the copy of a map
  run, keeping that number, and the same edit refusing the number changed to one beyond the range".
- **D-376 *Rationale*** gains why a stored number is read by the load's one reading, while the range guards every
  number the player writes.
- **D-376 *Rejected*** gains the way the review of N-1 proposed and the human did not choose: the editor keeping
  a number beyond the range out of the program it hands back, or the edit refusing such a program without an
  error. Rejected with the human's reason, one rule in one place.
- **D-459 *Relations*:** gains `derives from D-213`.
- **D-459 *Rationale*** gains one sentence, pointing to D-376's reason.
- **D-459 *Verification*:** "a place no item of the data fits refused and not offered" now reads "… refused in a
  program the player writes and not offered". The pair of examples gains a part for the stored place, because no
  test can hold it on today's data (every place is fitted):
  - complies: "a saved program naming „Puste — Plecy” loading after the data fit no item to the back, and an edit
    of another rule of it accepted"
  - violates: "such a saved program refused at the load, or an edit of another rule of it refused or throwing"

  The human accepts this pair at the merge.

Marks: both entries are `the cycle's`. They carry the human's decision on N-1 (the advisor of the day on behalf
of the author, 2026-12-20, carried by the orchestrator), which is no row of the task's *Settlements to record*.

### The tests

In `tests/sim/saved-game-admitted.test.mjs`:
- "a loaded program with a condition beyond today's range takes an edit of another rule, and refuses that
  condition edited beyond the range" and "the copy of a loaded map run with a condition beyond today's range
  takes an edit of another rule, and refuses that condition edited beyond the range" now cite D-376's new
  sentence word for word on their line `decision:`, in place of the D-213 quote, which said nothing of the
  editor.
- "a saved program whose condition numbers lie beyond today's range or step loads as it stands" gains the same
  line beside its D-213 line, since it holds the sentence's "whether the load reads it". This is one line beyond
  the two tests the dispatch names; the run of the foundation check passes it.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (after `git add`) | 1 | 6 errors: the D-399 quotes ×4 and the D-386 quotes ×2 in `team.test.mjs`, plus the listed `previous-save-slot`. These are the errors expected before; the 7th, `over-limit-game-state` uncited, is one the switch skips. Nothing on D-376 or D-459: their word limits, the quotes and the sentence starts all pass. |
| `python -B .the-way/elements/common/foundation_check.py` (without the switch) | 1 | 7 errors, the same 7 as before |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` | 0 | 13 pass |
| `npx prettier --check tests/sim/saved-game-admitted.test.mjs` | 0 | formatted |

## WAY-33 search

A script over every decision's text before its *Rationale*, for sentences joining "program check|check of a
program|the editor|program editor" with "refus|range|step|fit|accept|take". Hits read:
- D-118, D-289, D-293, D-442, D-443, D-461, D-491, D-510: nothing on the range of a stored number or the fitting
  of a stored place.
- D-376 and D-459 stated the old behaviour, and both were changed.
- D-213 speaks of the load alone, so I left it unchanged.
- D-151 gives the numbers of „Zdrowie poniżej” and „Przeciwnik ma poniżej”; D-376 sends them there, and the new
  paragraph covers them as conditions that take a number.

## Own-work check

- **Requirement most likely unmet:** "no foundation entry carries the human's decision". Check: the foundation
  check compares the tests' lines `decision:` with the binding sentences, and the new D-376 quote passes. Both
  halves of the decision stand in binding sentences:
  - the stored number or place read as the load reads it;
  - a typed number refused by range.
- **Second requirement:** "D-376 unchanged in what a typed number meets". Check: D-376's first paragraph is word
  for word (`git diff 26da8612 -- foundations/decisions.md` shows no line of it removed), and the quote of
  `tests/sim/conditions.test.mjs:278` still stands.

## Working copies

Extracts of D-376 and D-459, the search output and the check outputs stood directly in
`.runs/` (`d376.txt`, `d459.txt`, `d459r.txt`,
`hits.txt`, `adm.txt`, `fc.txt`, `fc2.txt`) — in `.runs/` itself, not in a directory of my own under it as the
rule gives; a slip. All removed.

## Other places that state what changed

- `guidelines/coding-saved-game.md` already says the editor reads an untouched condition with the load's reading
  (fix3). No other file names the range for a stored number.
- D-459's *Verification* changed in step with its sentence.

## Defects left uncorrected

- `tests/sim/pressure.test.mjs:672`, the case „a turn of „Ucisk” dealing 3”: assigned to no slice, as before.
- M-1 and M-2 stay for the whole-change review, as the dispatch says. The new sentences describe the wider match
  of M-1 as built.

## Unread material

- `.the-way/elements/decisions/template.md`: read "Binding sentences", "Decision or invariant" and "Changing a
  decision" (lines 148–262). Not read: "Relations and precedence", "Verification", "Origin", the examples.
- `.the-way/elements/common/way_of_working.md`: not read; I took the steps from the element's skill and its
  `read.md` and `decide_entry.md`, read in the earlier fix.
- `reports/review-slice-5-fix3-report.md`: read F-1 and M-1/M-2 (lines 80–122), not the rest.

## Searches not found or unclear

- Unclear: whether D-459's place half belongs to this fix. The dispatch names D-376 or D-213, but the WAY-33
  search found that D-459 states the place refusal, so I changed it in the same commit.
- Unclear: whether the human, for the pair of examples added to D-459, should be asked now. The decisions' skill
  lets the cycle propose a pair that the human accepts at the merge, so I added it.

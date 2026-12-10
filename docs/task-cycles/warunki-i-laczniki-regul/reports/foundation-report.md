# Report: the plan's Foundation entries

## Status

done with concerns

## Files and commit

- `foundations/decisions.md` (+139 −38)
- `foundations/glossary.md` (+1 −1)
- `foundations/invariants.md` (+2 −2)
- Commit `be8dff7a` on `task/warunki-i-laczniki-regul`.

Rows 1, 3 to 11 and 13 of the plan's *Foundation entries* are written. Rows 2 and 12 are left to Slices 6 and 10, row 14 to no one. The new entry is **D-491**, the next free number on every local and remote ref seen; it stands at the end of the section "How a program runs: rules, actions and conditions".

## Entries, their marks and meanings

| Plan row | Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|---|
| 1 | D-491 (new) | the cycle's | The condition of a rule and of a group may join conditions of the closed list in lists with one connective each, a list in a list being a bracket, built from the list and never typed. | Warunek reguły i grupy może łączyć warunki z zamkniętej listy w listy z jednym łącznikiem, lista w liście to nawias, składa się go z listy i nigdy nie wpisuje. |
| 3 | D-376 | the cycle's | Numbered conditions hold below their number, except „Mam co najmniej”, 1 to 50 by 1 and 1 at first, which holds from its number up. | Warunki z liczbą są spełnione poniżej liczby, poza „Mam co najmniej” (od 1 do 50 co 1, na start 1), spełnionym od liczby w górę. |
| 4 | D-121 | row 8 | The event that brings „Wytwórz” brings „Mam co najmniej”. | Zdarzenie, które przynosi „Wytwórz”, przynosi też „Mam co najmniej”. |
| 5 | D-290 | row 9 | „Mam co najmniej” stands in the section of „Zapas”, right after it. | „Mam co najmniej” stoi w sekcji „Zapas”, zaraz po nim. |
| 6 | D-126 | row 10 | A rule with any part of its condition, or that part's target, outside the repertoire is passed over whole. | Reguła, której którakolwiek część warunku albo jej cel jest poza repertuarem, jest pomijana w całości. |
| 7 | D-127 | row 11 | The same for a rule group, with all its rules. | To samo dla grupy reguł, razem ze wszystkimi jej regułami. |
| 8 | D-289 | row 13 | „Mam co najmniej” with no target stands greyed with „nie znasz jeszcze celu”. | „Mam co najmniej” bez celu stoi wyszarzone z powodem „nie znasz jeszcze celu”. |
| 9 | D-423 | row 7 | A new „Mam co najmniej” starts with Patyk where known, else with the first known item; its targets are those of „Zapas poniżej”. Its heading question now names both conditions. | Nowy „Mam co najmniej” zaczyna od Patyka, inaczej od pierwszego znanego przedmiotu; cele jak „Zapas poniżej”. Pytanie w nagłówku wymienia oba warunki. |
| 10 | D-306 | row 3 | Each row of a condition opens condition, number, target; in the window of a rule the window then goes to the action. | Każdy wiersz warunku otwiera warunek, liczbę i cel; w oknie reguły wybór idzie potem do czynności. |
| 11 | D-288 | rows 2 and 4 | The field „Warunek” is a list in the window, and the list of rules shows a condition of several in lines, the chronicle in one string. | Pole „Warunek” jest w oknie listą, a lista reguł pokazuje warunek z kilku w liniach, kronika jednym ciągiem. |
| 13 | glossary „program rule” | the cycle's | A program rule's condition may join several conditions by AND and OR. | Warunek reguły programu może łączyć kilka warunków przez AND i OR. |

D-288: the row's switch is written as standing „over the rows it joins”, so that it holds with the plan's Choice that a condition of one row has no switch. The sentence of D-288 on the computer layout is untouched (Slice 10).

Links added, words unchanged: D-491 in *Derives from* of `program-rule-pick` and `program-closed-lists`; `derives from D-491` in D-126, D-127, D-306 and D-288.

*Rationale* additions drawn from the rows' sources: D-126, D-127 (the accepted weak point of „którykolwiek”), D-288 (why lines, and its weak point). *Rejected* additions from the rows' sources: D-376, D-121, D-126, D-127, D-306, D-288. D-289, D-290 and D-423 got none: their rows' sources keep no way not chosen about the sentence (row 13 keeps only a way of the process).

D-401 gets no sentence (row 14).

## For the request: the words of the cycle

D-376, one sentence for the description: the entry's words differ from the projected text of the definition by an exception in its first sentence, the numbers of „Mam co najmniej” and a test, accepted or rejected at the merge. Added word for word:

- first sentence, at its end: „; the condition of the next paragraph is the exception to holding below the number and holds from the number up”
- second paragraph, after the projected sentence: „It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first.”
- *Verification*: „„Mam co najmniej” alone holding while the count it reads is at the number or above it”
- *Rejected*: „„Mam co najmniej” starting with 5 and not 1 — …”

The projected *Rationale* of D-376 is written as approved, its sentence after „hold below it.” starting in lower case, as the former *Rationale* did.

D-491, beyond the projected entry and row 1:

- binding: „Conditions are chosen from a closed list, never written as expressions.” (moved from D-23), and the third paragraph „A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition.”
- *Rationale*, after the projected text: the reason moved from D-23, one connective for each list and its accepted weak point, and why a condition too deep is refused.
- *Verification* (the projected entry left it `TODO`), the added pair word for word:
  - complies: „a condition picker listing the conditions of the closed list, each with the resource and the whole number it takes; a condition on the character's temperature taking 36.5, a number with tenths, from a number field of the picker; a rule whose condition is a list „wszystkie” of a condition and of a bracket „którykolwiek” of two others, each picked from the list in the program editor; a program whose lists stand deeper than the game reads refused by the program check”
  - violates: „a text field taking a condition as an expression; a kind of condition added to the closed list that takes a formula as text; one list holding AND between some of its parts and OR between others; „+ nawias” held back at the third level of brackets; a program nested too deep that makes the game fail instead of being refused”

Glossary, new sentence: „A program rule is a pair held by a program: a condition, which may join several conditions by AND and OR, and an action of a character.” The word „condition” takes no entry: both its meanings here, the whole condition and one of its parts, are meanings a reader of the field gives it (as are „solving condition” of a map and a condition of a measurement).

## Handed on to later stages

- **Temporary pairs of examples.** Following `record-decision` (a sentence that a later slice's test will hold carries a pair for now), pairs stand in D-121, D-126, D-127, D-288, D-289, D-290, D-306, D-423 and, for the lists, brackets and depth, in D-491. Once the slices' tests carry their `decision:` lines, the return step removes those parts and names the tests in the `tests:` clauses; no slice of the plan does it. D-376's test is already named in its clause, as To do 9 asks, and Slice 2 or 4 has to write it.
- **Slice 6 (D-23).** D-23 and D-491 both hold „Conditions are chosen from a closed list, never written as expressions” until it. What moved and is to leave D-23: that part of the sentence; in *Verification* the clause „For a condition written as an expression, since a sentence of this decision naming what a kind of condition may take would also bind which kinds the closed list holds, which this decision leaves open” and the examples of the condition picker, of the temperature 36.5, of the text field and of the formula; in *Rationale* „and the conditions are chosen from a list, never written as expressions”; in *Rejected* „conditions written as expressions — …”.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors` (before the commit, on the final text).
- `git diff --check` — exit 0.
- Not run: any `npm test` file. No product code and no test changed; the foundation check reads the quotations of the `decision:` lines.

## Own-work check

Requirement most at risk: every passage a test quotes today stays word for word. Check: the foundation check, which compares each `decision:` quotation with the binding sentences — 0 errors; and a word diff of `foundations/`, which shows binding sentences changed by added words alone (D-290's cell stands inside the section list, after the quoted passage).

No walk: the change alters no behaviour of the running product, being foundation text only.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-491 holds the depth refusal as a binding sentence with no number | leave „to any depth” alone, which the plan's bound of 100 makes false past it; or write 100 into the log | one sentence to edit; the number stays in code with its test |
| D-23's moved sentence stands in D-491 word for word | restate it in new words | none found |
| D-423's heading names both conditions | keep the heading and add a paragraph for another question | a heading to edit |
| the new entry's marks: D-491 `the cycle's` | `projected` | the request shows one entry more |

## Other places that state what changed

Searched, over the files git tracks outside `.the-way`: „Zapas, Tu leży”; „a condition and an action”; „single condition”, „two conditions”, „condition of a rule is”; „never written as expressions”; „jeden warunek”, „dwa warunki”, „wyrażeni”; `program-closed-lists`; what brings „Wytwórz” and `ingredientCollected`; the heading of D-423. Named, not changed (outside the files of my change, or left to a slice):

- `tests/view/rule-editor.test.mjs`, test „in a grid the arrow keys move among the cells, two columns of conditions, …” (about line 1647): its comment lists the sections without „Mam co najmniej”, and it moves with the arrows from „Zapas poniżej” to „Tu leży mniej niż”. Guess, not run: it fails once Slice 2 adds the cell. The file is in the *Change* of neither Slice 2 nor Slice 3.
- `foundations/decisions.md`, D-23 sentence and *Rationale* („since the condition of a rule is single”) — Slice 6.
- `tests/sim/program.test.mjs`, the `decision:` line quoting D-23 — Slice 6.
- `src/browser/sim/programs.ts`, the message „a rule is not a pair of a condition and an action” — still true.

## Reach beyond the dispatch

- `.runs/task-cycles/warunki-i-laczniki-regul/plan.md` whole, beside *Choices*: to know which slice tests which sentence.
- The index of decisions of the three sections touched by `simulation` and `browser-view`, as the element's reading gives; `.the-way/elements/invariants/` for the two links; the start of `.the-way/task-cycle/remarks_check.py` for the form of this report.

## Working copies

`.runs/foundation/` in the worktree (index of decisions, two throwaway scripts and their output, the check's log): removed.

## Unread material

- The `examples.md` of the elements decisions, glossary and invariants, and the entries they name, which the way of working asks for: not read.
- The uses of the word „condition” the glossary skill asks to read all: surveyed by their neighbouring words (2607 matches in tracked files) and read in the entries opened, not read one by one.

## Searches not found or unclear

- The plan's Choice „depth bound” has an edit of the editor that would cross the bound change nothing, while To do 1 of the task says the editor limits no depth of brackets; D-491 records the plan's way, „the editor makes no such condition”, and the request has to name the bound.

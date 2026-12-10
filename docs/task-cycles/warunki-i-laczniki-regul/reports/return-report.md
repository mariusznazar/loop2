# Report of the return step — warunki-i-laczniki-regul

**Status:** done

Worktree `the task's worktree`, branch
`task/warunki-i-laczniki-regul`, head 8362b317 as I started, b8148847 now. Nothing pushed.

## Commits and files

- 28d05756 test: three assertions or `decision:` lines that the entries need, one `decision:` line
  that held nothing removed, three comments
- b8148847 docs: the *Verification* of nine decisions

| File | + | − |
|---|---|---|
| foundations/decisions.md | 60 | 72 |
| src/browser/sim/data/conditions.ts | 3 | 3 |
| src/browser/view/program-editor.ts | 6 | 5 |
| tests/balance/cli.test.mjs | 0 | 1 |
| tests/view/condition-window.test.mjs | 12 | 1 |
| tests/view/item-at-least-editor.test.mjs | 7 | 0 |

No binding sentence, *Rationale*, *Rejected*, *Relations* or other field changed.

## What was compared and corrected

1. **The pairs „until a test holds …”** of D-121, D-126, D-127, D-288, D-289, D-290, D-306, D-423 and
   D-491 are gone for every part a test holds, and the clause `tests:` of each names that part.
   What stays as a pair: D-121 (the four older cases no test holds), D-288 (the cells of actions and
   targets by keyboard, the phone layout), D-306 (a number confirmed by leaving its field, the tap
   of a real phone), D-491 (a condition written as an expression). D-126, D-127, D-289, D-290 and
   D-423 have no pair left. D-376 needed nothing: its clause already names its test.
2. **Where a test held less than the removed example said**, I strengthened it before naming it:
   - D-423: the case of the start offered „Patyk” first in its list, so code taking the first item
     passed. It now also offers „Jagoda” before „Patyk”.
   - D-288: the case of the indent read nothing of the indent of the third and fourth list. It now
     reads the padding and the line of the second to the fourth.
   - D-289: the case asserted the greyed „Mam co najmniej” and quoted only the entry's first
     sentence; it now carries the line `decision:` of the sentence on „Mam co najmniej”.
3. **A `decision:` line that held nothing:** `tests/balance/cli.test.mjs` quoted „The chronicle gives
   the same sentence in one string.” (D-288) at the case of the balance instrument's description,
   which no break of the chronicle fails. The line is removed; the case stays. The chronicle is held
   by `tests/view/condition-edits.test.mjs`.
4. **Comments:** `conditions.ts` (the closed list's comment) and `program-editor.ts` (`offeredItems`,
   `conditionPick`) named „Zapas poniżej” alone where „Mam co najmniej” does the same.

## Entries written

Only their *Verification* changed; the meaning and the mark of each stay as the foundation step,
Slice 11 and the fix gave them.

| Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|
| D-121 | row 8 | The event that brings „Wytwórz” brings „Mam co najmniej” too. | Zdarzenie, które przynosi „Wytwórz”, przynosi też „Mam co najmniej”. |
| D-126 | row 10 | A rule with any part of its condition, or that part's target, outside the repertoire is passed over whole. | Reguła, której którakolwiek część warunku albo jej cel jest poza repertuarem, jest pomijana w całości. |
| D-127 | row 11 | The same for a rule group, with all its rules. | To samo dla grupy reguł, razem ze wszystkimi jej regułami. |
| D-288 | row 2, row 4, row 19; the cycle's (the fix's sentence on where the indent stops) | The field „Warunek” is a list in the window, whose rows are bracketed, moved and deleted there, and the list of rules shows a condition of several in lines, indented up to the fourth list, the chronicle in one string. | Pole „Warunek” jest w oknie listą, której wiersze bierze się tam w nawias, przestawia i usuwa, a lista reguł pokazuje warunek z kilku w liniach, wcięty do czwartej listy, kronika jednym ciągiem. |
| D-289 | row 13 | „Mam co najmniej” with no target stands greyed with „nie znasz jeszcze celu”. | „Mam co najmniej” bez celu stoi wyszarzone z powodem „nie znasz jeszcze celu”. |
| D-290 | row 9 | „Mam co najmniej” stands in the section of „Zapas”, right after it. | „Mam co najmniej” stoi w sekcji „Zapas”, zaraz po nim. |
| D-306 | row 3 | Each row of a condition opens condition, number, target; in the window of a rule the window then goes to the action. | Każdy wiersz warunku otwiera warunek, liczbę i cel; w oknie reguły wybór idzie potem do czynności. |
| D-423 | row 7 | A new „Mam co najmniej” starts with Patyk where known, else with the first known item; its targets are those of „Zapas poniżej”. | Nowy „Mam co najmniej” zaczyna od Patyka, gdy postać go zna, inaczej od pierwszego znanego przedmiotu; cele jak „Zapas poniżej”. |
| D-491 | the cycle's | A condition may join conditions of the closed list in lists with one connective each, a list in a list being a bracket, built from the list and never typed. | Warunek może łączyć warunki z zamkniętej listy w listy z jednym łącznikiem, lista w liście to nawias, składa się go z listy i nigdy nie wpisuje. |

No pair of examples was added to any entry.

**For the request's description:** D-491 keeps a shorter pair than the foundation report quotes. As
it stands now — complies: „a condition picker listing the conditions of the closed list, each with
the resource and the whole number it takes; a condition on the character's temperature taking 36.5,
a number with tenths, from a number field of the picker”; violates: „a text field taking a condition
as an expression; a kind of condition added to the closed list that takes a formula as text”. Both
are the examples moved from D-23. The parts the foundation report's pair gave for lists, brackets and
depth are now held by tests and named in the clause `tests:`.

## Settlements, choices, facts and words

- **Settlements to record:** none was missed, so this step writes none. Where each stands: row 1 in
  D-491; rows 2, 4 and 19 in D-288; row 3 in D-306; row 5 in `src/browser/sim/data/conditions.ts`;
  row 6 in D-376; row 7 in D-423; row 8 in D-121; row 9 in D-290; row 10 in D-126; row 11 in D-127;
  row 13 in D-289; row 12 has no sentence in D-401, since the stored shape takes an old condition as
  it stands (plan, „no D-401 sentence”), held by `tests/sim/previous-programs.test.mjs`.
- **Choices that bind after the merge:** no new entry. One condition standing by itself and the
  refusal of a condition too deep are in D-491; the stop of the indent in D-288; the connective a new
  bracket takes, what an arrow passes, which deletion stands off and where the focus goes in the
  styleguide rule "The window of a rule and of a rule group"; the lines of a row in its rule "Program
  editor"; the stored form, the number 100 of the depth and the two connectives in code and data with
  their tests.
- **Environment facts:** none; the change rests on no source outside the product.
- **Glossary:** no further word. „bracket”, „connective” and „row” are used as a reader takes them.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/item-at-least-editor.test.mjs` | 0 |
| same, with `newCondition` of `condition-edits.ts` taking `items[0]` for `itemAtLeast` (restored after) | 1 („actual 'berry', expected 'stick'”) |
| `npm test -- tests/view/condition-window.test.mjs` | 0 |
| same, with `.condition-bracket .condition-bracket { padding-left: 0; }` appended to `program-panel.css` (restored after) | 1 („its parts are set in … got "0px"”) |
| `npm test -- tests/balance/cli.test.mjs` | 0 |
| on b8148847: the three above, `tests/view/program-editor.test.mjs`, `tests/sim/data.test.mjs`, `tests/quality/test_function_and_file_size.py`, `tests/quality/test_quality_invariants.py`, each as `npm test -- <file>` | 0 each |
| `npx prettier --check` on the five changed code files; `git diff --check` | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py` (on b8148847) | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (on b8148847) | 0, 0 error, 0 warn |

Not run: the full `npm test` and the full `progression` measurement, which the handoff forbids; the
full suite is the cycle's run. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: a clause `tests:` names only what a test holds, so that no removed
pair leaves a part held by nothing. Check: I read each case behind each new part of a clause against
the sentence, and broke the code under the two assertions I strengthened (the two mutant runs above).
It showed three places where a case held less than the removed example, corrected as above. The other
parts of the clauses rest on reading the cases, not on a mutation of each.

## Walk in the running game

None: this step alters no behaviour a user sees — comments, tests and the *Verification* of entries.

## Reaches beyond the dispatch

- The plan's Slices 10 to 14, *Coverage* and *Choices* — which choices bind after the merge.
- D-23, D-376, D-455 (by search), and a search of `foundations/` by the names the code adds — the
  step's own search.
- `guidelines/styleguide-browser-view.md`, the rules "Program editor" and "The window of a rule and of
  a rule group" — where the choices of the editor already stand.
- `elements/decisions/template.md`, `skill/read.md`, `elements/common/way_of_working.md`, WAY-36 and
  WAY-95 — how an entry is written and where a choice goes.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md`, and parts of
  `guidelines/testing.md` and `guidelines/coding-browser-module.md` — the product's instructions for
  the files changed; read after the edits, before this report.
- The user's rule files for scripts and for git.

## Working copies

`.runs/return/` in the worktree held a search script, its output, the logs of the tests and the copies
of the two mutated files: removed. `.runs/checks/` holds an earlier agent's log and is not mine.

## Problems met

- A shell command of mine with an empty `python -` here-document opened an interactive Python and
  hung; I stopped it with TaskStop at once. It wrote no file, and no `python -` process of it was
  left. A `watch.py` process of another session is running on this computer and is not mine.

## Other places that state what changed

Searched with `rg -U` over the files git tracks, `.the-way` left out: a single or one condition and
„a condition and an action” in both languages; counts and kinds of conditions; „Zapas poniżej”,
`itemBelow`, „Tu leży”, `hereBelow`; „until a test holds”; and in `foundations/` the words of the
condition, the editor and the saved game's version.

- Changed: the *Verification* of the nine decisions; the three comments; the `decision:` line of the
  balance test.
- Named only: D-455 says a piece of the gear „is counted by no condition „Zapas poniżej””. It stays
  true, and „Mam co najmniej” counts no piece of the gear either, as D-376 (pieces in the backpack)
  and D-455 (the gear is no backpack) already give, so the entry is not changed.
- Named only: the table "Files of this kind" of `guidelines/coding-browser-module.md` does not list
  `condition-edits.ts`, `condition-field.tsx`, `rule-pick.tsx` and `rule-sentence.ts`; it already
  lacked many view files before this change and is no complete list.
- Named only: the comment on `COMPARES_QUANTITY` of
  `tests/invariants/test_program_world_reference.py` lists the three kinds that check's own programs
  hold; it is no list of every kind.

## Defects left uncorrected

None found beside the findings of the cycle's reviews, which are not this step's.

## Unread material

- `guidelines/styleguide-browser-view.md`: read only the rules "Program editor" and "The window of a
  rule and of a rule group", though a file of `browser-view` got a changed comment.
- `guidelines/testing.md`: read lines 1–170; `guidelines/coding-browser-module.md`: its table and the
  rules up to "Wspólna kontrolka w jednej postaci" in part.
- The reports of the executors and of the review of the fix: only their sections on other places,
  searches and defects. The reports the handoff names as readable were otherwise read whole.
- `elements/decisions/skill/decide_entry.md` and `projected.md` and the examples of the element: not
  read, since no new entry and no binding sentence was written.

## Searches not found or unclear

- The handoff and `return_step.md` name no guideline file, while the product's `AGENTS.md` asks for
  the coding, testing and styleguide files before a change of code, tests or a file of
  `browser-view`; I read them in part and late, as above.

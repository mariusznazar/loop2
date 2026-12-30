# Report: the plan's Foundation entries (Slice 1)

## Status
done with concerns

## Commit and files
- `4bb560e8f` docs: :memo: record what a function is in a program (on task/funkcje-w-programach)
- `foundations/decisions.md` +357 -194
- `foundations/glossary.md` +8 -2
- `foundations/invariants.md` +10 -0

## Checks
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` : exit 0, "0 errors".
- `python -B .the-way/elements/common/foundation_check.py` : exit 1, one error, as expected: `program-functions-as-rules` reads `test` and no test cites it. Slice 3 brings the test. The plan's wording "one missing file" is this error; the entry itself names no file (the invariant template has no such field).
- Not run: the full gate and any test (Slice 1 changes prose only). No invariant test was altered; the new invariant's test is not written, so it has not been seen failing.

## Own-work check
The requirement most likely to be missed was that altering an old entry trips a check: the word and sentence limits, a quotation of a `decision:` line, or a decision held by nothing. The foundation check above covers all three and shows no error. Before writing, D-288 and D-402 stood at exactly 600 words and D-305 at 590, so their rows went elsewhere (below).

## Behaviour a user sees
None altered: foundation text only, so no walk.

## Entries

"cycle" = `the cycle's`. P = `Foundation entries, row` of the plan.

| Entry | Mark | P | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|---|
| D-1140 new | cycle (row 1 + "may be empty") | 1 | A function is a named list of plain rules shared by all characters. | Funkcja to nazwana lista zwykłych reguł, wspólna dla wszystkich postaci. |
| D-1141 new | cycle (row 2 + item 13) | 2 | A use acts as if the function's rules stood there, and everything that reads a program's rules reads them too. | Użycie działa tak, jakby reguły funkcji stały w tym miejscu, i wszystko, co czyta reguły programu, czyta też je. |
| D-1142 new | cycle (row 4 + items 5, 6) | 3 | „Zrób z tego funkcję” moves a group's rules into a function and leaves one rule in the group. | „Zrób z tego funkcję” przenosi reguły grupy do funkcji i zostawia w grupie jedną regułę. |
| D-1143 new | cycle (row 5 + item 9 + depth bound of the plan) | 4 | „Rozwiń na reguły” turns one use into plain rules with joined conditions. | „Rozwiń na reguły” zamienia jedno użycie w zwykłe reguły z połączonymi warunkami. |
| D-1144 new | cycle (row 6 + item 10 + binding answer 4) | 5 | A used function cannot be deleted; an ended map run holds it until „Zakończ”. | Używanej funkcji nie da się usunąć; zakończone przejście blokuje ją do „Zakończ”. |
| D-1145 new | cycle (row 8 + items 19, 23) | 6 | A save as a new program makes new functions of the changed ones. | Zapis jako nowy program tworzy nowe funkcje ze zmienionych. |
| D-1146 new | cycle (row 11 + item 14) | 7 | A function has a fixed kind and only programs of that kind use it. | Funkcja ma stały rodzaj i używają jej tylko programy tego rodzaju. |
| D-1147 new | cycle (row 12 + item 11; narrows D-288) | 8 (and 19: D-305 part) | In a map run a rule with a function is one row the player can unfold, with the signs and mark of plain rules. | W przejściu reguła z funkcją to jeden rozwijany wiersz z oznaczeniami i znakiem zwykłych reguł. |
| D-1148 new | cycle (rows 13 and 21 + items 8, 18, 21) | 9, 18 | Functions have their own list on Programy and are also corrected in place in a program. | Funkcje mają własną listę na Programach i można je też poprawiać na miejscu w programie. |
| D-1149 new | row 15 | 10 | „Zrób z tego funkcję” is visible from the start of the game. | „Zrób z tego funkcję” jest widoczne od początku gry. |
| D-1150 new | cycle (row 24, new decision because D-402 is full) | 21 | A reset of „Programy” removes the functions too. | „Programy” w „Zacznij od nowa” usuwa też funkcje. |
| program-functions-as-rules new | row 3 | 11 | Programs with functions and unfolded run the same. | Program z funkcjami i rozwinięty dają ten sam przebieg. |
| glossary function new | row 19 | 12 | A group of rules written once under a name and used as an action. | Grupa reguł zapisana raz pod nazwą i używana jak czynność. |
| D-164 | cycle (rows 7, 20 + items 18-20) | 13 | A change of a function in a map run stays there until saved. | Zmiana funkcji w przejściu zostaje w nim do zapisu. |
| D-131 | row 9 | 14 | It resets progress like a rule change; a save outside the run does not. | Zeruje postęp jak zmiana reguły; zapis poza przejściem nie. |
| D-440 | row 10 | 15 | A saved change of a function's rules erases judgings; a rename does not. | Zapisana zmiana reguł funkcji kasuje oceny; zmiana nazwy nie. |
| D-439, D-442 | cycle | 15 | A judging runs with the functions; a saved function change raises content revisions. | Ocena gra z funkcjami; zapisana zmiana funkcji podnosi licznik treści programów. |
| D-93 | cycle (row 16 + item 11 zeroing) | 16 | The count of a rule with a function is the sum per use. | „Wykonano” to suma w danym użyciu. |
| D-92 | cycle | 16 | A firing inside a function counts in that use. | Wykonanie w funkcji liczy się w tym użyciu. |
| D-292 | cycle (row 17 + binding answer 2) | 17 | Rules of a function are numbered 3.1.2; a change of a function used several times is one chronicle entry. | Reguły funkcji mają numery 3.1.2; zmiana funkcji użytej kilka razy to jeden wpis kroniki. |
| D-334, D-335 | cycle | 17 | „Teraz” and „Potem” give the inner rule. | „Teraz” i „Potem” podają regułę ze środka. |
| D-310 | row 22 | 19 | The folded row gives the reason of the first rule whose condition holds. | Zwinięty wiersz podaje powód pierwszej reguły ze spełnionym warunkiem. |
| D-308, D-309 | cycle | 19 | Rules inside a function carry the same signs, in fights too. | Reguły w funkcji mają te same oznaczenia, także w walce. |
| D-171 | cycle (row 23 + item 18) | 20 | A function change is unsaved work; one changed only on Programy stays shared. | Zmiana funkcji jest niezapisana; zmieniona tylko na Programach zostaje wspólna. |
| D-23, D-90, D-126 | cycle | 24 | An action may be a use of a function; rules stand in functions too and are passed over alike. | Czynnością może być funkcja; reguły stoją też w funkcjach i są tak samo pomijane. |
| D-165, D-166, D-169, D-281 | cycle | 25 | Number, list, name and address of a function. | Numer, lista, nazwa i adres funkcji. |
| D-172 | cycle | 26 | A line names a function changed outside the map run. | Zdanie nazywa funkcję zmienioną poza przejściem. |
| D-290, D-296, D-293 | cycle | 27 | Pick group „Funkcje”, the button in the group editing, no time at a use. | Grupa „Funkcje”, przycisk w edycji grupy, brak czasu przy użyciu. |
| D-291, D-40 | cycle | 28 | One icon for functions on the plate `plate-function`. | Jedna ikona funkcji na polu `plate-function`. |
| D-990, D-991, D-992 | cycle | 29 | Missing resources, kind and camp lists for functions. | Brakujące zasoby, rodzaj i listy obozu dla funkcji. |
| glossary program rule, content revision | cycle (not in the plan) | none | A rule is held by a program or a function; the revision also counts function saves. | Reguła należy do programu albo funkcji; licznik treści liczy też zapisy funkcji. |

Added pairs: every new or altered decision carries `complies`/`violates` pairs for the new part, kept until a later slice's test holds the sentence (template, "Verification").

## Departures from the plan's table
- Row 21 (D-288) is in D-1148, not D-288, which holds 600 words already.
- Row 24 (D-402) is D-1150, not D-402, for the same reason.
- D-305 is unchanged (590 of 600 words): its part of P19 (mark judged with the condition of the use, on the folded row too) is in D-1147.
- D-288 itself is unchanged; D-1147 and D-1143 record `narrows D-288`. Passages that give the outcome: To do 11 "Po rozwinięciu widać wszystkie reguły funkcji"; To do 9 "Przycisk stoi w edycji reguły".

## Choices (rejected way, cost if wrong)
- The invariant's sentence includes "a program that uses no function is carried out as its program rules are written" in one sentence. Rejected: a second invariant. Cost: split later.
- The glossary says "group of program rules", as row 19 does, though a function is no `rule group`. Rejected: "named list". Cost: one word.
- Entries that carried the clause `tests:` (D-23, D-90, D-92, D-93, D-126, D-172, D-281, D-292, D-308, D-309, D-310, D-334, D-335) lost it. The unheld parts were found by comparing the binding sentences with the quotations of the `decision:` lines, not by reading each test. Cost: a part named unchecked or held a little wrongly.
- *Rejected* takes the ways of the task's *Questions to settle* (questions 1, 2, 3, 4, 7, 8, 9, M1, M2, M4); everything else reads `unknown`.
- Rationale of the new decisions is short prose from the task's Need and questions.

## Concerns: what the task does not settle (nothing invented)
- The form of the control that unfolds the row (D-1147 says only that the row holds one). D-305/D-288 call the mark "a row's only button" (also `src/browser/view/rule-fault.tsx` comment and `tests/view/rule-fault.test.mjs:98`).
- Where the plaques „teraz” and „potem” stand while the function is folded (D-334, D-335 say "at that rule's row").
- What the folded row says where the use's condition holds and no rule of the function has a holding condition, or the function is empty.
- The wording of the sentences „why” at „Zrób z tego funkcję” and „Rozwiń na reguły” off, and the form of „Nie usuniesz” for one program.

## Other places that state what changed
Searched with `rg -U` over git files outside `.the-way`: `five plates|five backgrounds of the plates`, `plate-unavailable`, `outside a rule group`, `only button`, `seven named groups`, `plate of the kind`; in glossary and invariants `program rule|rule group`.
- Changed (my files): glossary `program rule` and `content revision`.
- Named, outside my Change: `guidelines/styleguide-browser-view.md:56`, `src/browser/tokens.css:184`, `src/browser/kitchen-sink/role-samples.tsx:56` (plate roles, `plate-function` comes in Slice 6); `tests/view/icons.test.mjs:478` quotes D-40's five plates (left as is, the plan says so); `only button` in `rule-fault.tsx`, `rule-fault.test.mjs`, `tutorial-layer.tsx:319` (the last is unrelated); `seven named groups` in tests quotes D-290, still true.
- Named, in my files but left: invariant `program-rule-pick` (`foundations/invariants.md`, about line 247) and `streak-program-change` (about line 889) speak of rule groups and the copy's rules without functions; D-1141 and D-131 cover functions, and the plan gives no change of an invariant. D-441 (fingerprint of a program's content) does not say whether it covers functions; D-440 and D-442 erase and count.
- No entry's quoted sentence had to change: every old sentence stands as it was, save the two glossary definitions, which no `decision:` line quotes.

## Reaches beyond the dispatch
- Task document lines 55-171 and 248-254 (Acceptance criteria, Questions to settle, Context, Out of scope): the decisions' template needs the source's rejected ways.
- `.the-way/elements/invariants/template.md`, part of the glossary template, `foundation_check.py` and `foundation_text.py` (limits, what holds a decision), the invariant `page-address-fragment`, the `decision:` quotations of the altered decisions.

## Unread material
`.the-way/elements/common/way_of_working.md` and `rules.md`, and the files `read.md`, `decide_entry.md` (invariants, glossary) and `draft.md` that the element skills point at: not in the slice's Read line, not read. Everything the Read line names was read.

## Searches not found or unclear
- The plan's "one missing file" for the plain check: the check names the uncited invariant, not a file.

## Working copies
`.runs/foundation/` under the worktree held my measuring and editing scripts and check outputs; removed before return.

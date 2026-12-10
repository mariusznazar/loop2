# Handoff: the plan's Foundation entries

You are the agent of the plan's *Foundation entries* in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`, base 2db16d16 (HEAD).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`) and `.the-way/task-cycle/skill/foundation_step.md`, each read whole. Your stage is none of the rows of the method's table of variants: you write the entries and nothing else. For each entry follow the `SKILL.md` of its element that `foundation_step.md` names; you have no skill tool, so read it as a file.
- What you write: rows 1, 3 to 11 and 13 of the table of the plan's *Foundation entries* below (rows are counted in the table's order: row 1 is the new decision, row 13 the glossary). Rows 2 and 12 are written by Slices 6 and 10; row 14 by no one. No product code and no test is changed; commit your entries on the branch.
- Rows of the task's *Settlements to record* are named by their own number in the column *#* of the table copied below, apart from the row numbers of the plan's table.
- Frozen task, read the sections *To do*, *Questions to settle*, *Decisions in play* and *Settlements to record*: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`. Plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md` (its section *Choices* gives the shape the entries must agree with).
- The projected entries, whole as the human approved them: the definition of the project, `a note in the author's private notes` (approved 2026-12-10, fingerprint 46c8f5ca), from the heading of D-376 at line 293 through the new entry that starts at line 316, and its section "Touched parts and decisions" (about line 122). It lies outside the repository; read it, change nothing in it.
- Foundation to read: D-23, D-376, D-121, D-290, D-126, D-127, D-289, D-423, D-306, D-288; invariants program-closed-lists, program-rule-pick; glossary program rule, rule group; and what each element's `SKILL.md` has you select. Guidelines: none, you change no code.
- Checks you may run: `python -B .the-way/elements/common/foundation_check.py` and single test files by `npm test -- <file>`. Never run `npm test` without a file, which is the whole gate, nor the full `progression` measurement.
- Your directory for working copies: `.runs/foundation/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/foundation-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| (new) — How does a program rule join several conditions? — the projected entry whole, with the settlement of the lists with one connective and the bracket as a list in a list, the part of D-23's sentence „Conditions are chosen from a closed list, never written as expressions” with its *Verification*, *Rationale* and *Rejected*, its *Rejected* saying how a tree built from the closed list differs from an expression written as text (To do 9); *Relations* derives from D-23; its *Verification* names the invariants `program-rule-pick` and `program-closed-lists` | decision (new) | projected entry „How does a program rule join several conditions?”; *Settlements to record*, row 1 | Slices 4, 5, 6, 8 and 9; Slice 6 cites it in tests |
| D-23 — the part of its sentence that moved to the new entry leaves it, with what of its *Verification*, *Rationale* and *Rejected* went with it; the sentence of its *Rationale* „A rule group gives what a flat list cannot — two conditions joined, since the condition of a rule is single” rewritten; „rule groups stand one level deep” stays | decision change | To do 9; *Decisions in play*, D-23 | Slice 6 writes it with the test that quotes it |
| D-376 — the projected change whole (the paragraph of „mam co najmniej N sztuk”), the exception added to the first sentence and the test „from the number up” added to *Verification* in the cycle's words, and the numbers of „Mam co najmniej”: 1 to 50 by 1, 1 at first | decision change, marked `the cycle's` for the added words | projected change of D-376; question 13; *Settlements to record*, row 6 | Slices 2 and 3 |
| D-121 — the event that brings „Wytwórz” brings the condition „Mam co najmniej” too | decision change | *Settlements to record*, row 8 | Slice 2 |
| D-290 — „Mam co najmniej” in the section of „Zapas”, right after it | decision change | *Settlements to record*, row 9 | Slice 2 |
| D-126 — the simulation passes over a program rule of which any part of the condition, or the target of that part, lies outside the repertoire | decision change | *Settlements to record*, row 10 | Slices 4 and 5 |
| D-127 — the same for a rule group, with every program rule it holds | decision change | *Settlements to record*, row 11 | Slices 4 and 5 |
| D-289 — „Mam co najmniej” with no target to point at stands greyed with „nie znasz jeszcze celu” | decision change | *Settlements to record*, row 13 | Slice 3 |
| D-423 — a new „Mam co najmniej” starts with Patyk where the character knows it, else with the first item it knows in the order of the data, its targets the items of the backpack the character knows | decision change | *Settlements to record*, row 7 | Slice 3 |
| D-306 — each condition of the field „Warunek” opens the pick condition, number, target, and after the target of a condition the window goes on to the action | decision change | *Settlements to record*, row 3 | Slices 8 and 9 |
| D-288 — the field „Warunek” of the window of a rule and of a group as a list (switch „wszystkie / którykolwiek”, rows, „+ warunek”, „+ nawias”, a list in a list indented with a line at its left), and the row of a rule and the header of a group showing a joined condition in lines, the connective's word at the start of a line, a bracket indented and in parentheses, the action under the conditions, the chronicle giving the same sentence in one string | decision change | *Settlements to record*, rows 2 and 4 | Slices 8, 9 and 11 |
| D-288 — the player takes a row or the whole condition into a bracket and moves a row within its list without picking again; these controls of the rows of a condition, and the deletion of a row and of a bracket, stand in the window in every layout; the sentence on the computer layout („In the computer layout „↑”, „↓” and „Usuń” of a rule stand in its row …, and the window holds none of them.”) speaks of the arrows and the deletion of the rule and of the group themselves | decision change | *Settlements to record*, row 19; To do 2 and 9 | Slice 10 writes it with the test that quotes the sentence |
| Glossary „program rule” — its sentence given a condition that may join several conditions, and the word „condition”, which names the whole condition and one of its parts, checked as a word of two meanings | glossary term change | To do 9; the projected entry's list of touched entries | Slices 4 and 5 |
| D-401 — no sentence: the shape of Choice „one stored form” takes an old condition as it stands, so the reader translates none | none written | *Settlements to record*, row 12 | Slice 7 shows it by a test; the request says it (To do 8) |

The foundation step before Slice 1 writes, through the project skills `the-way-record-decision` and
`the-way-record-glossary-term` as `.the-way/task-cycle/skill/foundation_step.md` gives, Foundation
entries, rows 1, 3–11 and 13. Slice 6 writes Foundation entries, row 2 and Slice 10 Foundation
entries, row 12, each with the tests that quote the sentences they change, one agent writing the
sentence, its test and the code the test covers. Foundation entries, row 14 is written by no one.
The writer of the foundation step keeps word for word every passage of a binding sentence that a
test quotes today — among them D-376's first sentence as far as „below the number and not at it”
(quoted 22 times), D-121's sentence „„Wytwórz” comes with the first piece of any item … brings
nothing.” (8 times), D-126's first sentence whole (in six test files), D-289's first sentence as far
as „greyed with its reason”, D-290's „It sets the conditions in two columns, in sections with no
names set apart by a line”, D-306's first sentence and its sentence „After the last field …”, and
every sentence of D-288 tests quote: it adds words or sentences there instead of rewriting, and the
foundation check reports a quotation the new words break. The invariants `program-closed-lists` and
`program-rule-pick` keep their words (Choice „connectives in the data”); their tests change in
Slices 2 and 6.

## Settlements to record

Candidates: 20 shown, 14 accepted — 2026-12-10

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Warunek reguły i grupy z kilku warunków to lista z jednym łącznikiem — „wszystkie” (AND) albo „którykolwiek” (OR) — której pozycja to warunek z zamkniętej listy albo kolejna taka lista; lista w liście to nawias, dowolnie głęboko, a na jednym poziomie AND i OR się nie mieszają. | sentence of „How does a program rule join several conditions?” (projektowany wpis, który zapisuje to zadanie) | pytanie 1 (*Not chosen* trzyma wyrażenie z klocków) — wybór człowieka | czy warunek to drzewo list z jednym łącznikiem, czy ciąg warunków z łącznikiem między każdymi dwoma i kolejnością „i” przed „lub” |
| 2 | W oknie reguły i w oknie grupy pole „Warunek” to lista: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej. | sentence of D-288 | pytanie 1 — wybór człowieka | jak gracz dokłada warunek i nawias i jak okno pokazuje zagnieżdżenie |
| 3 | Każdy wiersz warunku w polu „Warunek” otwiera dzisiejszy wybór warunek → liczba → cel; pola okna idą dalej do czynności i jej celu. | sentence of D-306 | pytanie 1 — wybór człowieka | kolejność pól okna reguły przy warunku złożonym i dokąd przechodzi wybór po celu warunku |
| 4 | Wiersz reguły i nagłówek grupy pokazują warunek z kilku warunków w liniach: każdy warunek w osobnej linii, łącznik słowem na początku linii („i …”, „lub …”), nawias wcięty i w nawiasach, czynność „→ …” pod warunkami; kronika podaje to samo zdanie jednym ciągiem. | sentence of D-288 | pytanie 2 (*Not chosen* trzyma zdanie łamane i skrót) — wybór człowieka | czy wiersz łamie zdanie na szerokości, skraca warunek, czy dzieli go na linie |
| 5 | Warunek nazywa się „Mam co najmniej”, a jego opis w danych to „Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.” | data or code: `src/browser/sim/data/conditions.ts` | pytanie 6, 6.1 (*Not chosen* trzyma „Zapas co najmniej”) — wybór człowieka | nazwę warunku w grze i jego opis |
| 6 | „Mam co najmniej” przyjmuje od 1 do 50 sztuk co 1, na start 1. | sentence of D-376 | pytanie 6, 6.1 (*Not chosen* trzyma start 5) — wybór człowieka | zakres, krok i liczbę na start |
| 7 | Nowy warunek „Mam co najmniej” zaczyna od Patyka, gdy postać go zna, inaczej od pierwszego znanego przedmiotu w kolejności danych; jego cele to przedmioty plecaka, które postać zna. | sentence of D-423 | pytanie 6, 6.1 — wybór człowieka | od którego przedmiotu zaczyna nowy warunek i jakie ma cele |
| 8 | Warunek „Mam co najmniej” odsłania to samo zdarzenie co „Wytwórz” — pierwsza sztuka przedmiotu, którego używa jakiś przepis, w plecaku postaci. | sentence of D-121 | pytanie 6, 6.1 (*Not chosen* trzyma odsłonięcie przy pierwszej eksploracji) — wybór człowieka | kiedy gracz dostaje warunek |
| 9 | W wyborze okna reguły „Mam co najmniej” stoi w sekcji „Zapas, Tu leży, …”, zaraz po „Zapas”. | sentence of D-290 | pytanie 6, 6.1 — wybór człowieka | miejsce komórki w wyborze warunków |
| 10 | Symulacja pomija regułę programu, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, w całości, jak regułę z takim warunkiem. | sentence of D-126 | pytanie 8 (*Not chosen* trzyma część liczoną jako niespełniona) — wybór człowieka | czy część poza repertuarem wyłącza całą regułę, czy liczy się jako niespełniona |
| 11 | Symulacja pomija grupę reguł, której którakolwiek część warunku albo cel tej części leży poza repertuarem postaci, razem ze wszystkimi jej regułami. | sentence of D-127 | pytanie 8 — wybór człowieka | jak przy wierszu 10, dla grupy |
| 12 | Czytnik programów poprzedniego zapisu bierze każdy dawny warunek reguły i grupy jako warunek z jednego warunku, o ile kształt warunku tego wymaga. | sentence of D-401 | pytanie 9 (*Not chosen* trzyma brak wciągania) — wybór człowieka | czy programy sprzed zmiany wciągają się, czy są pomijane jako nieczytelne |
| 13 | „Mam co najmniej” bez celu do wskazania stoi w wyborze wyszarzony z powodem „nie znasz jeszcze celu”, jak „Zapas poniżej”. | sentence of D-289 | punkt 5 *To do* i *Decisions in play*, D-289 — wyprowadzone z odpowiedzi „cel: przedmioty plecaka, które postać zna, jak „Zapas poniżej”” (pytanie 6); przyjęte przez człowieka: doradca dnia w imieniu Mariusza, 2026-12-10, „T6 wiersz 13: a.”; droga niewybrana — odrzucić: „cykl sam wybiera, jak wygląda taka komórka, i nigdzie tego nie zapisuje; gracz jej i tak nie zobaczy. Koszt: nic teraz; gdyby późniejsza zmiana gry sprawiła, że ten stan zachodzi, wygląd komórki będzie tym, co wybrał cykl, bez zapisanej zasady. Cofnięcie później: tanie — zdanie D-289 można dopisać kiedykolwiek.” | czy komórka bez celu jest wyszarzona z powodem, ukryta, czy otwiera puste pole celu |
| 19 | W oknie reguły i w oknie grupy gracz bierze w nawias wiersz albo cały warunek, który już stoi, i przestawia wiersz w obrębie jego listy, nie wybierając warunków od nowa; te kontrolki wierszy warunku, jak usuwanie wiersza i nawiasu, stoją w oknie w każdym układzie, także w układzie komputera, a zdanie D-288 o układzie komputera dotyczy strzałek i „Usuń” samej reguły i grupy. | sentence of D-288 | pytanie 14 (*Not chosen* trzyma samo dodawanie i usuwanie oraz przenoszenie między nawiasami) — wybór człowieka; zawężenie zdania D-288 o układzie komputera przyjęte przez człowieka: doradca dnia w imieniu Mariusza, 2026-12-10, „Zawężenie D-288 do strzałek i Usuń samej reguły i grupy oraz łącznik przeciwny przy objęciu nawiasem — przyjęte.” | czy przebudowa warunku idzie tylko przez usunięcie i ponowny wybór, czy okno umie brać w nawias, przestawiać albo przenosić między nawiasami |

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

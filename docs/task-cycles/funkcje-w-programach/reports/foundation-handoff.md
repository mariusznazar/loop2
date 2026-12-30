# Handoff: agent of the plan's Foundation entries (= Slice 1 of the plan)

Method: read .the-way/task-cycle/change/SKILL.md whole and .the-way/task-cycle/skill/foundation_step.md whole, and follow them. Your stage is the plan's Foundation entries, which Slice 1 of the plan writes; you take none of the variant rows of make-change. Element methods are read as files, as the Read line of the slice names them.
- Report path: .runs/task-cycles/funkcje-w-programach/reports/foundation-report.md (write the file: the cycle's scripts read it; if refused, return it whole). Your directory for working copies: .runs/foundation/
- Worktree (work from its root): the worktree
- Branch: task/funkcje-w-programach
- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md ; plan: .runs/task-cycles/funkcje-w-programach/plan.md (read only the passages this handoff names)
- Spec: none. Base of the task: c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Answers of step 4: trust boundary yes (saved-game reader, carried-*.ts, program-check.ts, assets/icons, screen-address.ts); irreversible operation no.
- Other files of the record directory (cycle.md, other agents' handoffs and reports) are not yours to read unless named here.
- The person who requested the cycle delegated intermediate choices to the orchestrator. Questions come back to me; ask the human nothing.
- New decisions of this task are numbered D-1140 to D-1159, as the plan's table gives.
- Another cycle merges into main first and raises the saved game's version; do not fetch, merge or push, and change no saved-game shape unless your slice says so.
- Machine limits: never run a whole tests/sim or tests/view directory or the full gate; run only the files your Checks name. Before tests or a build at least 5 GB of memory free, tests in 2 processes; npm ci, builds, tests/quality and larger test batches run in the background through: python .runs/heavy/heavy.py -- <command> ; wait for a result in a loop, not with a fixed sleep. Break code as a probe only together with the test that must catch it. A browser: one at a time, only with at least 6 GB free, headless. Dependencies are installed (npm ci done).
- Do not commit with git add -A or -a: add by path; commit messages in English in the repository's form, ending with the line "Co-Authored-By: Claude <noreply@anthropic.com>".

## Working copies (copied word for word from the cycle's skill)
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


## The plan's Foundation entries (word for word)
## Foundation entries

The numbers D-1140 to D-1159 are kept for this task; a row with a new number takes the number written
in it. The settlement on the icon goes to data and code and has no entry here but its decisions. Foundation
entries, rows 22-23 are written in Slice 14, every other entry in Slice 1.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-1140, what a function is: a named, ordered list of plain program rules, shared by all characters, with no condition of its own, no rule groups and no use of another function; it may be empty | decision, new | Settlements to record, row 1 | Slices 2, 3, 5 |
| D-1141, what a use of a function in a rule does: as if its rules stood in that place of the program, and it remembers nothing between choices, in a turn of a fight neither | decision, new | Settlements to record, row 2 | Slices 3, 4 |
| D-1142, „Zrób z tego funkcję”: the rules of the group become the function under the group's name or the first free „(n)”, the group stays with „Zawsze” and one rule, the old condition of the group → the function; when it stands off | decision, new | Settlements to record, row 4 | Slices 5, 9 |
| D-1143, „Rozwiń na reguły”: one use becomes plain rules, each with the condition of the old rule joined by „i” with its own, „którykolwiek” in a bracket, „Zawsze” gone only where it is the whole condition; when it stands off, a condition too deep included | decision, new | Settlements to record, row 5 | Slices 3, 5, 9 |
| D-1144, a function that a saved program or the map run uses is not deleted: „Usuń” stands off with „Nie usuniesz: używają jej 2 programy.”, an ended map run says its own sentence, an earning loop does not count | decision, new | Settlements to record, row 6 | Slices 5, 10 |
| D-1145, „Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” make new functions of the changed ones, and the old functions and programs stay as they were | decision, new | Settlements to record, row 8 | Slices 5, 11, 14 |
| D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function | decision, new | Settlements to record, row 11 | Slices 3, 9, 10, 13 |
| D-1147, the row of a rule with a function: one collapsed row with the rule of the function that acts now and the next one, unfolded by the player into all rules with the signs of a plain rule, and it stays unfolded until the player folds it; the colour of its bar | decision, new | Settlements to record, row 12 | Slice 7 |
| D-1148, the list „Funkcje” under the programs on Programy, the function opened on the right, and in a map run its change in place in the program | decision, new | Settlements to record, row 13 | Slices 8, 10 |
| D-1149, „Zrób z tego funkcję” is visible from the start of the game | decision, new | Settlements to record, row 15 | Slice 9 |
| `program-functions-as-rules`: a program written with functions and the same program unfolded into plain rules give at the same seed the same course and result, on a map, in a fight and at the camp; a program with no function is played as written. Check: `tests/sim/program-functions.test.mjs` | invariant, new | Settlements to record, row 3 | Slices 3, 4 |
| glossary „function”: a rule group written once under a name and used in programs as an action | glossary term, new | Settlements to record, row 19 | Slices 2, 3, 5 |
| D-164, a change of a function made in a map run acts in that map run alone until the program is saved, the save says which other programs change too; a fix of a function the program no longer uses is lost at the save, and a sentence says so | decision, changed | Settlements to record, rows 7 and 20 | Slices 5, 8, 11 |
| D-131, a change of a function's rules in the map run zeroes progress as a change of a rule does, one saved outside the map run does not | decision, changed | Settlements to record, row 9 | Slice 5 |
| D-440, D-439 and D-442, a saved change of a function's rules erases the judgings of every program that uses it and raises their content revisions, a change of its name does not; a judging plays a program with its functions | decisions, changed | Settlements to record, row 10; Decisions in play | Slices 4, 5 |
| D-93 and D-92, „Wykonano” of a rule with a function is the sum of its rules in that use, and each use counts apart | decisions, changed | Settlements to record, row 16; Decisions in play | Slices 3, 7 |
| D-292, D-334 and D-335, the numbers 3.1.1, 3.1.2, and „Teraz”, „Potem”, the chronicle and the window of the end give the number of the rule inside the function | decisions, changed | Settlements to record, row 17; Decisions in play | Slices 4, 7, 12 |
| D-288, a rule with a function can be unfolded and its rules corrected in place on Programy too | decision, changed | Settlements to record, row 21 | Slices 7, 8 |
| D-310, D-308, D-309 and D-305, the collapsed row gives the reason of the first rule from the top whose condition holds; the rules inside a function carry the signs and the fault mark of a plain rule, judged with the condition of the use, and the mark stands on the collapsed row too | decisions, changed | Settlements to record, row 22; Decisions in play | Slices 4, 7 |
| D-171, a change of a function is an unsaved change; a function changed only on Programy stays shared after „Zapisz jako nowy program” | decision, changed | Settlements to record, row 23; Decisions in play | Slices 5, 11 |
| D-402, „Programy” of „Zacznij od nowa” removes the functions too, and the map run and the loops go on with their copies | decision, changed | Settlements to record, row 24 | Slices 5, 11 |
| D-547, a function that cannot be read from an older saved game leaves in the rule „nie działa w tej wersji: {nazwa}” | decision, changed | Settlements to record, row 18 | Slice 14 |
| D-206 and D-546, functions are carried from an older version, and the changed ones stay with the program „(z wyprawy)” as new functions | decisions, changed | Decisions in play | Slice 14 |
| D-23, D-90 and D-126, the action of a rule may be a use of a function, rules stand in functions too, and the repertoire passes over a rule inside a function as over a plain one | decisions, changed | Decisions in play | Slices 2, 3 |
| D-165, D-166, D-169 and D-281, the number of a function, the list „Funkcje” and the function on the right, its name against the names of functions, its address `#/programy/funkcja/{n}` | decisions, changed | Decisions in play; for D-281 a choice of this plan | Slices 5, 10 |
| D-172, the sentence on a function changed outside the map run | decision, changed | Decisions in play | Slice 11 |
| D-290, D-296 and D-293, the group „Funkcje” of the pick, „Zrób z tego funkcję” beside „Kopiuj z regułami”, and no time beside a use of a function | decisions, changed | Decisions in play | Slices 7, 9 |
| D-291 and D-40, one icon for every use of a function, on the plate `plate-function` that no kind of action has; in D-40 a new sentence, its quoted sentence of the five plates left as it is | decisions, changed | Decisions in play; Settlements to record, row 14 | Slice 6 |
| D-990, D-991 and D-992, a function with a thing the map lacks may be used and its rule is passed over; the kind of a function and the closed lists of the camp | decisions, changed | Decisions in play | Slices 3, 9 |

An entry gains a sentence rather than losing the wording a test quotes on a line `decision:`; where a
quoted sentence has to change, Slice 1 says which file quotes it and leaves the sentence, since it
changes no test.

## Slice 1 (word for word)
### Slice 1 — the foundation says what a function is

- **Goal:** The decisions, the invariant and the glossary term of this task are written before the code, so that every later slice reads them: Foundation entries, rows 1-21 and Foundation entries, rows 24-29. The new decisions stand after D-991 in the section „Programs: ownership, names and the copy” with the numbers of the table; the invariant stands after `program-rule-pick`; the term after „rule group”. Text of a new entry follows the settlement and the item of the task it repeats, word for word in what the player reads. Two choices of this plan go into the entries too: „Rozwiń na reguły” also stands off, with a sentence why, where the joined condition would be deeper than the bound of the program check (D-1143), and the address of a function on Programy is `#/programy/funkcja/{n}` (D-281). The entries on the saved game (D-206, D-546, D-547) wait for Slice 14. The file the invariant names as its check comes in Slice 3, so until then the foundation check runs without the citations of tests, and the plain run names that one missing file and nothing else.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md` · `foundations/glossary.md`
- **Read:** `.the-way/guidelines/prose.md` · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/decisions/skill/decide_entry.md` · `.the-way/elements/decisions/template.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/glossary/skill/SKILL.md` · `.the-way/elements/glossary/skill/write.md` · `.runs/task-cycles/funkcje-w-programach/task.md:30-53` To do, items 1 to 24 · `.runs/task-cycles/funkcje-w-programach/task.md:223-246` Settlements to record · `.runs/task-cycles/funkcje-w-programach/task.md:174-213` Decisions in play · `foundations/decisions.md:9719-9767` D-23 · `foundations/decisions.md:5451-5478` D-40 · `foundations/decisions.md:9840-9857` D-90 · `foundations/decisions.md:9874-9892` D-92 · `foundations/decisions.md:9894-9949` D-93 · `foundations/decisions.md:9951-9977` D-126 · `foundations/decisions.md:6453-6481` D-131 · `foundations/decisions.md:10165-10176` D-164 · `foundations/decisions.md:10178-10189` D-165 · `foundations/decisions.md:10191-10209` D-166 · `foundations/decisions.md:10244-10259` D-169 · `foundations/decisions.md:10276-10298` D-171 · `foundations/decisions.md:10300-10320` D-172 · `foundations/decisions.md:4950-4994` D-281 · `foundations/decisions.md:11398-11464` D-288 · `foundations/decisions.md:11900-11930` D-290 · `foundations/decisions.md:11932-11972` D-291 · `foundations/decisions.md:11466-11481` D-292 · `foundations/decisions.md:11483-11505` D-293 · `foundations/decisions.md:11561-11574` D-296 · `foundations/decisions.md:11674-11744` D-305 · `foundations/decisions.md:12046-12125` D-308 · `foundations/decisions.md:12127-12175` D-309 · `foundations/decisions.md:12177-12226` D-310 · `foundations/decisions.md:13188-13241` D-334 · `foundations/decisions.md:13243-13303` D-335 · `foundations/decisions.md:4565-4584` D-402 · `foundations/decisions.md:15389-15410` D-439 · `foundations/decisions.md:15412-15436` D-440 · `foundations/decisions.md:10398-10415` D-442 · `foundations/decisions.md:10417-10428` D-990 · `foundations/decisions.md:10431-10444` D-991 · `foundations/decisions.md:10141-10158` D-992 · `foundations/invariants.md:247-261` program-rule-pick · `foundations/glossary.md:25-69` program, camp program, program rule, rule group
- **Model:** same — thirty entries have to agree with one another and with the settlements, and every later slice reads them
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja to nazwana, uporządkowana lista zwykłych reguł, wspólna dla wszystkich postaci; nie ma własnego warunku, nie zawiera grup i nie używa innej funkcji. — no entry
- Settlements to record, row 2 — Użycie funkcji w regule działa tak, jakby reguły funkcji stały w tym miejscu programu, a funkcja niczego nie pamięta między wyborami. — no entry
- Settlements to record, row 3 — Program zapisany z funkcjami i ten sam program rozwinięty na zwykłe reguły dają przy tym samym ziarnie identyczny przebieg. — no entry
- Settlements to record, row 4 — „Zrób z tego funkcję” zamienia reguły grupy w funkcję, a grupa zostaje z warunkiem „Zawsze” i jedną regułą: dawny warunek → funkcja. — no entry
- Settlements to record, row 5 — „Rozwiń na reguły” zamienia jedno użycie w zwykłe reguły, każda z warunkiem dawnej reguły połączonym „i” z własnym. — no entry
- Settlements to record, row 6 — Funkcji, której używa zapisany program albo trwające przejście, nie da się usunąć. — no entry
- Settlements to record, row 7 — Zmiana funkcji zrobiona w trakcie przejścia działa tylko w tym przejściu, dopóki gracz nie zapisze programu; przy zapisie stoi, które inne programy też się zmienią. — no entry
- Settlements to record, row 8 — „Zapisz jako nowy program” i zachowanie programu „(z wyprawy)” tworzą nowe funkcje ze zmienionych, a stare funkcje i programy zostają nietknięte. — no entry
- Settlements to record, row 9 — Zmiana reguł funkcji w przejściu zeruje postęp jak zmiana reguły, a zmiana zapisana poza przejściem go nie zeruje. — no entry
- Settlements to record, row 10 — Zapisana zmiana reguł funkcji kasuje zapamiętane oceny wszystkich programów, które jej używają; zmiana nazwy nie. — no entry
- Settlements to record, row 11 — Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. — no entry
- Settlements to record, row 12 — W przejściu reguła z funkcją jest jednym zwiniętym wierszem z działającą i następną regułą; gracz może ją rozwinąć i zobaczyć wszystkie reguły z tymi samymi oznaczeniami, a rozwinięcie zostaje, dopóki sam nie zwinie. — no entry
- Settlements to record, row 13 — Funkcje stoją na osobnej liście „Funkcje” pod programami na ekranie Programy, a w trakcie przejścia gracz zmienia je na miejscu w programie. — no entry
- Settlements to record, row 14 — Funkcja ma jedną ikonę, reguły spięte klamrą, na polu w osobnym, morskim kolorze. — no entry
- Settlements to record, row 15 — „Zrób z tego funkcję” jest widoczne od początku gry. — no entry
- Settlements to record, row 16 — „Wykonano” przy regule z funkcją to suma wykonań jej reguł w tym użyciu; każde użycie liczy osobno. — no entry
- Settlements to record, row 17 — Reguły funkcji mają numery 3.1.1, 3.1.2 i dalej, a „Teraz”, „Potem” i kronika podają numer reguły ze środka funkcji. — no entry
- Settlements to record, row 19 — Funkcja to grupa reguł zapisana raz pod nazwą i używana w programach jak czynność. — no entry
- Settlements to record, row 20 — Poprawka funkcji, której program po zmianach już nie używa, przepada przy zapisie, a zdanie przy przycisku o tym mówi. — no entry
- Settlements to record, row 21 — Regułę z funkcją można rozwinąć i poprawić na miejscu także na ekranie Programy. — no entry
- Settlements to record, row 22 — Gdy żadna reguła funkcji nie może ruszyć, zwinięty wiersz podaje powód pierwszej od góry reguły, której warunek jest spełniony. — no entry
- Settlements to record, row 23 — Funkcja zmieniona tylko na ekranie Programy pozostaje wspólna także przy „Zapisz jako nowy program”. — no entry
- Settlements to record, row 24 — „Programy” w oknie „Zacznij od nowa” usuwa też funkcje, a przejście i pętle grają dalej na swoich kopiach. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1140, what a function is: a named, ordered list of plain program rules, shared by all characters, with no condition of its own, no rule groups and no use of another function; it may be empty — D-1140
- Foundation entries, row 2 — D-1141, what a use of a function in a rule does: as if its rules stood in that place of the program, and it remembers nothing between choices, in a turn of a fight neither — D-1141
- Foundation entries, row 3 — D-1142, „Zrób z tego funkcję”: the rules of the group become the function under the group's name or the first free „(n)”, the group stays with „Zawsze” and one rule, the old condition of the group → the function; when it stands off — D-1142
- Foundation entries, row 4 — D-1143, „Rozwiń na reguły”: one use becomes plain rules, each with the condition of the old rule joined by „i” with its own, „którykolwiek” in a bracket, „Zawsze” gone only where it is the whole condition; when it stands off, a condition too deep included — D-1143
- Foundation entries, row 5 — D-1144, a function that a saved program or the map run uses is not deleted: „Usuń” stands off with „Nie usuniesz: używają jej 2 programy.”, an ended map run says its own sentence, an earning loop does not count — D-1144
- Foundation entries, row 6 — D-1145, „Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” make new functions of the changed ones, and the old functions and programs stay as they were — D-1145
- Foundation entries, row 7 — D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function — D-1146
- Foundation entries, row 8 — D-1147, the row of a rule with a function: one collapsed row with the rule of the function that acts now and the next one, unfolded by the player into all rules with the signs of a plain rule, and it stays unfolded until the player folds it; the colour of its bar — D-1147
- Foundation entries, row 9 — D-1148, the list „Funkcje” under the programs on Programy, the function opened on the right, and in a map run its change in place in the program — D-1148
- Foundation entries, row 10 — D-1149, „Zrób z tego funkcję” is visible from the start of the game — D-1149
- Foundation entries, row 11 — `program-functions-as-rules`: a program written with functions and the same program unfolded into plain rules give at the same seed the same course and result, on a map, in a fight and at the camp; a program with no function is played as written. Check: `tests/sim/program-functions.test.mjs` — no entry
- Foundation entries, row 12 — glossary „function”: a rule group written once under a name and used in programs as an action — no entry
- Foundation entries, row 13 — D-164, a change of a function made in a map run acts in that map run alone until the program is saved, the save says which other programs change too; a fix of a function the program no longer uses is lost at the save, and a sentence says so — D-164
- Foundation entries, row 14 — D-131, a change of a function's rules in the map run zeroes progress as a change of a rule does, one saved outside the map run does not — D-131
- Foundation entries, row 15 — D-440, D-439 and D-442, a saved change of a function's rules erases the judgings of every program that uses it and raises their content revisions, a change of its name does not; a judging plays a program with its functions — D-440
- Foundation entries, row 16 — D-93 and D-92, „Wykonano” of a rule with a function is the sum of its rules in that use, and each use counts apart — D-93
- Foundation entries, row 17 — D-292, D-334 and D-335, the numbers 3.1.1, 3.1.2, and „Teraz”, „Potem”, the chronicle and the window of the end give the number of the rule inside the function — D-292
- Foundation entries, row 18 — D-288, a rule with a function can be unfolded and its rules corrected in place on Programy too — D-288
- Foundation entries, row 19 — D-310, D-308, D-309 and D-305, the collapsed row gives the reason of the first rule from the top whose condition holds; the rules inside a function carry the signs and the fault mark of a plain rule, judged with the condition of the use, and the mark stands on the collapsed row too — D-310
- Foundation entries, row 20 — D-171, a change of a function is an unsaved change; a function changed only on Programy stays shared after „Zapisz jako nowy program” — D-171
- Foundation entries, row 21 — D-402, „Programy” of „Zacznij od nowa” removes the functions too, and the map run and the loops go on with their copies — D-402
- Foundation entries, row 24 — D-23, D-90 and D-126, the action of a rule may be a use of a function, rules stand in functions too, and the repertoire passes over a rule inside a function as over a plain one — D-23
- Foundation entries, row 25 — D-165, D-166, D-169 and D-281, the number of a function, the list „Funkcje” and the function on the right, its name against the names of functions, its address `#/programy/funkcja/{n}` — D-165
- Foundation entries, row 26 — D-172, the sentence on a function changed outside the map run — D-172
- Foundation entries, row 27 — D-290, D-296 and D-293, the group „Funkcje” of the pick, „Zrób z tego funkcję” beside „Kopiuj z regułami”, and no time beside a use of a function — D-290
- Foundation entries, row 28 — D-291 and D-40, one icon for every use of a function, on the plate `plate-function` that no kind of action has; in D-40 a new sentence, its quoted sentence of the five plates left as it is — D-291
- Foundation entries, row 29 — D-990, D-991 and D-992, a function with a thing the map lacks may be used and its rule is passed over; the kind of a function and the closed lists of the camp — D-990


## Answers that bind, given after the plan (the day's advisor deciding for the author, not confirmed by the author)
1. „Rozwiń na reguły” stands off, with a sentence why, where the joined condition would be deeper than the program check takes (D-1143), as the plan gives.
2. A function used several times and changed in a map run: the chronicle gives one entry, with the number of the first use.
3. The address of a function on Programy is `#/programy/funkcja/{n}`.
4. A function used only by an ended map run: the sentence beside „Usuń” names „Zakończ” alone — „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.” — because „Restart” (src/browser/sim/game.ts, function restart) starts the new map run with the same copy, which still uses the function. This corrects item 10 of the task, which names „Restart” too: D-1144 says what the code does.

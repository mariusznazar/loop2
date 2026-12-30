# Handoff: executor of Slice 15

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-15-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-15/
- Base of your slice: a06456996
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


## Foundation entries of your Read, at their present ranges (these hold over the plan's ranges)
- `foundations/decisions.md:10555-10569` D-1140
- `foundations/decisions.md:10570-10586` D-1141
- `foundations/decisions.md:10587-10603` D-1142
- `foundations/decisions.md:10604-10618` D-1143
- `foundations/decisions.md:10619-10633` D-1144
- `foundations/decisions.md:10634-10648` D-1145
- `foundations/decisions.md:10649-10663` D-1146
- `foundations/decisions.md:10250-10268` D-164
- `foundations/decisions.md:6461-6494` D-131
- `foundations/decisions.md:10377-10402` D-171
- `foundations/decisions.md:9789-9831` D-23
- `foundations/decisions.md:9903-9922` D-90
- `foundations/decisions.md:10010-10038` D-126
- `foundations/decisions.md:10269-10285` D-165
- `foundations/decisions.md:10286-10307` D-166
- `foundations/decisions.md:10341-10361` D-169
- `foundations/decisions.md:4956-4997` D-281
- `foundations/decisions.md:10403-10420` D-172
- `foundations/decisions.md:10497-10517` D-442
- `foundations/decisions.md:10536-10554` D-991
- `foundations/decisions.md:10209-10232` D-992
- `foundations/decisions.md:10713-10728` D-1150

Ranges of code and tests in the section below are those of the task's base; where an earlier slice changed a file, find the passage by its name.

## Answers that bind, given after the plan (the day's advisor deciding for the author, not confirmed by the author)
1. „Rozwiń na reguły” stands off, with a sentence why, where the joined condition would be deeper than the program check takes (D-1143).
2. A function used several times and changed in a map run: the chronicle gives one entry, with the number of the first use.
3. The address of a function on Programy is `#/programy/funkcja/{n}`.
4. A function used only by an ended map run: „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.” — „Restart” keeps the copy.
5. Where the condition of a use holds and no rule of the function has a holding condition, or the function is empty, the collapsed row looks as a plain rule whose condition does not hold, with no reason.
6. The plaques „teraz” and „potem” stand on the collapsed row, and unfolded on the inner rule.
7. The sentences why a button stands off: „Grupa nie ma reguł.” · „Grupa używa już funkcji, a funkcja nie może używać innej.” · „Grupa ma element, który nie działa w tej wersji gry.” · „Warunek reguły ma element, który nie działa w tej wersji gry.” · „Funkcja ma element, który nie działa w tej wersji gry.” · „Połączony warunek byłby zbyt złożony.”
8. With one program: „Nie usuniesz: używa jej 1 program.”
9. The control that unfolds the row of a function is a small triangle button, as at the folding of a rule group.
(Answers 5-9 are the orchestrator's choices, sent to the advisor; they hold until the advisor changes one.)

## Where the branch stands
main (b86c3c01, with the cook's map) is merged into the task branch (a06456996). Do not fetch or push; the orchestrator pushes and orders the full tests after this slice. Line numbers in foundations/decisions.md have moved with the merge.

## The walk
Run it as `.the-way/task-cycle/change/walkthrough.md` gives and `.claude/skills/loop2-play/SKILL.md` says for this product: one browser at a time, headless, only with at least 6 GB of memory free. End every server you start. In it, also see the notice above a carried game that lost one function if a state for it is cheap to make; else say it was not seen.

## Your slice (word for word from the plan)

### Slice 15 — the browser tests know the screen of a function, and the entries name the tests that check them

- **Goal:** Since Slice 13 a saved game holds functions, so a function can stand in the saved state the browser tests open. The kind of screen `function` of Slice 10 has no entry in `tests/browser/screens.mjs`, so `tests/browser/screen-layout.test.mjs` fails: put a function into the saved state of `tests/browser/known-game.mjs`, made with the acts of `src/browser/sim/function-acts.ts`, and add `function` to `SCREENS` (report of Slice 10). The other browser tests stand on the same state and still pass. In `foundations/decisions.md` the *Verification* of entries that tests check by now is corrected. The tests of Slice 3 hold sentences of D-126, D-164, D-991, D-992, D-1140 and D-1146 whose *Verification* still names those parts unchecked: correct it. The tests of Slice 5 do the same for D-1142 to D-1146, D-1150 and the parts on functions of D-131, D-164, D-165, D-169, D-171, D-172 and D-442: correct those too. The lines `decision:` of the test files under `tests/` show which sentence a test holds; no sentence of a decision changes. No behaviour of the game changes. The walk covers what no earlier one could: a reload and the browser's back button on the address of a function, the phone measure of an open function, and the folded row of a use whose rule is under way, which names no reason.
- **Change:** `tests/browser/screens.mjs` · `tests/browser/known-game.mjs` · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `.the-way/guidelines/prose.md` · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/decisions/template.md` · `src/browser/sim/function-acts.ts:93-222` making a function · `tests/browser/screen-layout.test.mjs` · `.claude/skills/loop2-play/SKILL.md:1-255` Start the game, Operate the game with Playwright CLI, Check the phone layout · Foundation entries, rows 1-7, Foundation entries, rows 13-14, Foundation entries, row 20 and Foundation entries, rows 24-26 · `foundations/decisions.md:10012-10039` D-126 · `foundations/decisions.md:6455-6487` D-131 · `foundations/decisions.md:10254-10271` D-164 · `foundations/decisions.md:10273-10288` D-165 · `foundations/decisions.md:10345-10364` D-169 · `foundations/decisions.md:10381-10405` D-171 · `foundations/decisions.md:10407-10423` D-172 · `foundations/decisions.md:10501-10520` D-442 · `foundations/decisions.md:10540-10557` D-991 · `foundations/decisions.md:10211-10232` D-992 · `foundations/decisions.md:10559-10572` D-1140 · `foundations/decisions.md:10591-10606` D-1142 · `foundations/decisions.md:10608-10621` D-1143 · `foundations/decisions.md:10623-10636` D-1144 · `foundations/decisions.md:10638-10651` D-1145 · `foundations/decisions.md:10653-10666` D-1146 · `foundations/decisions.md:10717-10730` D-1150
- **Model:** same — the class below the orchestrator's holds too little for this reading (orchestrator, plan review)
- **Risk:** none
- **Checks:** seen failing first: `tests/browser/screen-layout.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=1 tests/browser/screen-layout.test.mjs tests/browser/screen-acts.test.mjs tests/browser/end-window.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk of the Goal in the game, in the computer layout and in the phone layout at a width of 360 px
- **Depends on:** Slice 13 · Slice 14 · Foundation entries, rows 1-7, Foundation entries, rows 13-14, Foundation entries, row 20 and Foundation entries, rows 24-26

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja to nazwana, uporządkowana lista zwykłych reguł, wspólna dla wszystkich postaci; nie ma własnego warunku, nie zawiera grup i nie używa innej funkcji. — D-1140
- Settlements to record, row 2 — Użycie funkcji w regule działa tak, jakby reguły funkcji stały w tym miejscu programu, a funkcja niczego nie pamięta między wyborami. — D-1141
- Settlements to record, row 4 — „Zrób z tego funkcję” zamienia reguły grupy w funkcję, a grupa zostaje z warunkiem „Zawsze” i jedną regułą: dawny warunek → funkcja. — D-1142
- Settlements to record, row 5 — „Rozwiń na reguły” zamienia jedno użycie w zwykłe reguły, każda z warunkiem dawnej reguły połączonym „i” z własnym. — D-1143
- Settlements to record, row 6 — Funkcji, której używa zapisany program albo trwające przejście, nie da się usunąć. — D-1144
- Settlements to record, row 7 — Zmiana funkcji zrobiona w trakcie przejścia działa tylko w tym przejściu, dopóki gracz nie zapisze programu; przy zapisie stoi, które inne programy też się zmienią. — D-164
- Settlements to record, row 8 — „Zapisz jako nowy program” i zachowanie programu „(z wyprawy)” tworzą nowe funkcje ze zmienionych, a stare funkcje i programy zostają nietknięte. — D-1145
- Settlements to record, row 9 — Zmiana reguł funkcji w przejściu zeruje postęp jak zmiana reguły, a zmiana zapisana poza przejściem go nie zeruje. — D-131
- Settlements to record, row 11 — Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. — D-1146
- Settlements to record, row 20 — Poprawka funkcji, której program po zmianach już nie używa, przepada przy zapisie, a zdanie przy przycisku o tym mówi. — D-164
- Settlements to record, row 23 — Funkcja zmieniona tylko na ekranie Programy pozostaje wspólna także przy „Zapisz jako nowy program”. — D-171

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1140, what a function is: a named, ordered list of plain program rules, shared by all characters, with no condition of its own, no rule groups and no use of another function; it may be empty — D-1140
- Foundation entries, row 2 — D-1141, what a use of a function in a rule does: as if its rules stood in that place of the program, and it remembers nothing between choices, in a turn of a fight neither — D-1141
- Foundation entries, row 3 — D-1142, „Zrób z tego funkcję”: the rules of the group become the function under the group's name or the first free „(n)”, the group stays with „Zawsze” and one rule, the old condition of the group → the function; when it stands off — D-1142
- Foundation entries, row 4 — D-1143, „Rozwiń na reguły”: one use becomes plain rules, each with the condition of the old rule joined by „i” with its own, „którykolwiek” in a bracket, „Zawsze” gone only where it is the whole condition; when it stands off, a condition too deep included — D-1143
- Foundation entries, row 5 — D-1144, a function that a saved program or the map run uses is not deleted: „Usuń” stands off with „Nie usuniesz: używają jej 2 programy.”, an ended map run says its own sentence, an earning loop does not count — D-1144
- Foundation entries, row 6 — D-1145, „Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” make new functions of the changed ones, and the old functions and programs stay as they were — D-1145
- Foundation entries, row 7 — D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function — D-1146
- Foundation entries, row 13 — D-164, a change of a function made in a map run acts in that map run alone until the program is saved, the save says which other programs change too; a fix of a function the program no longer uses is lost at the save, and a sentence says so — D-164
- Foundation entries, row 14 — D-131, a change of a function's rules in the map run zeroes progress as a change of a rule does, one saved outside the map run does not — D-131
- Foundation entries, row 20 — D-171, a change of a function is an unsaved change; a function changed only on Programy stays shared after „Zapisz jako nowy program” — D-171
- Foundation entries, row 24 — D-23, D-90 and D-126, the action of a rule may be a use of a function, rules stand in functions too, and the repertoire passes over a rule inside a function as over a plain one — D-23
- Foundation entries, row 25 — D-165, D-166, D-169 and D-281, the number of a function, the list „Funkcje” and the function on the right, its name against the names of functions, its address `#/programy/funkcja/{n}` — D-165
- Foundation entries, row 26 — D-172, the sentence on a function changed outside the map run — D-172


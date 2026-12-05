# Handoff: executor of slice 10, the answer to Q1 and one check of an earlier slice, task samouczek

Your stage, boundary and rules are those of `reports/executor-10-handoff.md`.

## Q1: change the setup of the case, no expectation

The requirement settles what the case expects, from the task's *To do* 1: „Koniec przejścia to minuta śmierci postaci albo ukończenia mapy albo zatrzymanie przejścia przez gracza […]. Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia” — and from *To do* 3: „tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia”. The setup of the case at `tests/view/hints-run-screen.test.mjs:310` cannot produce the state those passages speak of, so change its setup alone, in the way your report recommends, so that the run has ended and the end-of-run window stands; every expectation of the case stays word for word. Bring the header comment of the file (lines 8-9) up to date in the same edit. Say in your report that you saw the case fail against a fault it names.

## A check that fails on your base

`npm test -- tests/quality/test_quality_invariants.py` fails on Prettier's form of `tests/sim/hints.test.mjs`, a file of slice 4, on your base too, and no slice names it; it is given to you (the plan's section of your slice now says so). Bring the file to Prettier's form, formatting alone, and run the check and `npm test -- tests/sim/hints.test.mjs`.

Commit both by path. Write a second report, `.runs/task-cycles/samouczek/reports/executor-10-report-2.md`, with the sections of the method, naming each file changed outside your *Change* and why.

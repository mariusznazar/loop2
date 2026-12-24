# Report of the executor of slice 8 — the calculation of fights

## Status

`done`. All four checks of the slice pass on the built code, so the numbers of the powers need no change.

## Files changed and commits

None. The slice commits nothing; `git status --short` is empty. Base and head: `fbb9262f`.
Added under `reports/` (ignored): `executor-8-fight-calculation.mjs`, the script.

## Checks

- `npm run build` — exit 0 (6.63 GB free before it).
- Script, from the worktree root: `node .runs/task-cycles/zaklinanie/reports/executor-8-fight-calculation.mjs` — exit 0. Its exit code is 1 where a check fails.
- `npm test -- tests/sim/weapon-powers.test.mjs` — exit 0, 19 tests, 19 passed.
- Not run: the full suite (the cycle's, and CI's).
- No command ran longer than 15 minutes.

## Table and checks, ready for the request for the merge

The columns „Bez mocy”, „Płomyk 4”, „Żar” and „Szron” give the same health losses as the model table in the task's *Context*. The column of flame 6 is added for check 2.

Zdrowie, które traci postać bez gałęzi, bijąc samą bronią o środkowych liczbach swojego rodzaju, i liczba tur walki. Stworzenie zaczyna. Liczby z kodu gry, nie z modelu. Strata 100 i więcej to przegrana walka postaci z pełnym zdrowiem (oznaczona gwiazdką), liczona tu do końca dla porównania.

| Broń, obrażenia | Stworzenie | Bez mocy | Płomyk 4 | Płomyk 6 (cała gałąź) | Żar 5 × 4 | Szron, 1 tura |
|---|---|---|---|---|---|---|
| tłuk, 12 | wilk | 14 (2 t.) | 10 (2 t.) | 8 (2 t.) | 7 (2 t.) | 7 (2 t.) |
| tłuk, 12 | lis | 24 (3 t.) | 20 (3 t.) | 18 (3 t.) | 24 (3 t.) | 16 (3 t.) |
| tłuk, 12 | niedźwiedź | 72 (6 t.) | 68 (6 t.) | 66 (6 t.) | 60 (5 t.) | 60 (6 t.) |
| kamienny nóż, 8 | wilk | 21 (3 t.) | 17 (3 t.) | 15 (3 t.) | 14 (3 t.) | 14 (3 t.) |
| kamienny nóż, 8 | lis | 40 (5 t.) | 36 (5 t.) | 34 (5 t.) | 24 (4 t.) | 32 (5 t.) |
| kamienny nóż, 8 | niedźwiedź | 108* (9 t.) | 104* (9 t.) | 102* (9 t.) | 84 (7 t.) | 96 (9 t.) |
| włócznia, 14 | wilk | 14 (2 t.) | 10 (2 t.) | 8 (2 t.) | 7 (2 t.) | 7 (2 t.) |
| włócznia, 14 | lis | 24 (3 t.) | 20 (3 t.) | 18 (3 t.) | 16 (3 t.) | 16 (3 t.) |
| włócznia, 14 | niedźwiedź | 60 (5 t.) | 56 (5 t.) | 54 (5 t.) | 48 (4 t.) | 48 (5 t.) |
| nóż z kła, 10 | wilk | 14 (3 t.) | 10 (3 t.) | 8 (3 t.) | 14 (2 t.) | 7 (3 t.) |
| nóż z kła, 10 | lis | 32 (4 t.) | 28 (4 t.) | 26 (4 t.) | 24 (3 t.) | 24 (4 t.) |
| nóż z kła, 10 | niedźwiedź | 84 (7 t.) | 80 (7 t.) | 78 (7 t.) | 60 (5 t.) | 72 (7 t.) |

Sprawdzenia:

- Żar ma swoje miejsce: tak. Traci się z nim najmniej (mniej niż ze szronem i z płomykiem 4) w parach: kamienny nóż na lisa, kamienny nóż na niedźwiedzia, nóż z kła na niedźwiedzia.
- Szron ma swoje miejsce: tak. Traci się z nim najmniej (mniej niż z żarem i z płomykiem 4) w parach: tłuk na lisa, nóż z kła na wilka.
- Płomyk 4 i płomyk 6 zmniejszają stratę w 12 z 12 par, w których stworzenie bije po pierwszym ciosie, i w żadnej parze nie są lepsze od szronu.
- Z „Parowaniem” za 4 i bez tarczy cios wilka pod płomykiem (4 i 6) zabiera jeszcze 1, przy każdej z czterech broni.
- Po „Zawierusze” szron z broni zabiera niedźwiedziowi trzecią turę z rzędu, przy każdej z czterech broni: 12, stracona, stracona, stracona, 12.

## How the script measures

- It imports the built game (`dist/browser/sim`): `resolveCombat`, `newMapRun`, `pieceOfKind` (the middle numbers of a kind), and puts each power into the piece with `enchanted()`, so the numbers of the powers come from the data and the branches of the game. The program fixture of the tests builds the program.
- The fighter has no branch (save „Parowanie” in check 3), no shield, the weapon in the main hand and only „Uderz” (check 4: „Zawierucha”, then „Uderz”, nature energy 30).
- The fighter starts with health 1000, so that a loss of 100 or more is counted to the end of the fight. Every fight of the table ends with the creature beaten.

## Own-work check

- Requirement judged most likely not met: that the script can fail at all, a check that only ever says "yes" shows nothing. Check: a copy of the script with `ENCHANTMENTS.ember.value = 1` set before the fights. Result: exit 1, „Żar ma swoje miejsce: NIE”. The unchanged script exits 0.
- A first control with `ENCHANTMENTS.flame.value = 12` exited 0: the floor of 1 keeps a flame of 12 from beating frost on the built code. The task's *Context* says a flame of 12 is sometimes better than frost (stone knife against the wolf, 7 against 14); on the built code that pair gives 15 against 14. The remark concerns a variant the task did not choose and changes nothing in the slice.
- The four columns the task also computes agree with its model table cell by cell.
- The copy of the script in `reports/` gave the same output as the one in the working directory.

## Walk

The slice alters no behaviour a user sees: it changes no file of the product.

## Reach beyond the dispatch

- `foundations/decisions.md`, search for `### D-791` (the output also showed D-792; long lines were omitted by the search tool): the wording of the rule the checks stand on.
- `plan.md`, first 30 lines: the table of *Foundation entries*.
- `task.md`, lines 90-108 and 112-114, read with the named ranges.
- `src/browser/sim/data/items.ts`, `data/skills.ts`, `pieces.ts`, searches: the weapons' numbers, „Parowanie”, `pieceOfKind`.
- `guidelines/coding.md` and the author's rules for scripts: read before writing the script.

## Working copies

`.runs/executor-8/` (the script, a control copy of it, outputs, the test log): removed. The script is kept as `reports/executor-8-fight-calculation.mjs`.

## Other places that state what changed

none

## Unread material

none

## Searches not found or unclear

none

## Choices

- A column for flame 6 added to the table beside the columns the *Goal* names (rejected: the check of flame 6 in words only). Cost if wrong: one column to drop from the request.
- The powers are put in with `enchanted()` of the game (rejected: writing `enchantment` into the piece by hand with the numbers of the data). Cost if wrong: none for the numbers.

# Handoff — executor of slice 11, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `cd08d0af6d93156d59b0988f26d553eefd1842a9`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 11 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 11 — The stock fed by the supplier of a candidate

- **Goal:** the stock function of the mode `progression` (`stockFor` in `balance/progression.mjs`) works as the spec's decision 1 gives: first today's one-map attempts from an empty chest, unchanged; and only where none completes the take list, for each candidate whose map lays, with a density above 0, an item the nearest attempt holds fewer of than the list asks and that has a feeder, one fed attempt — runs of the candidate in one game state with one chest, a fill by the feeder's runs before a run of the candidate where the chest lacks the candidate's fill target, and the closing fill of the rest of the list — the stock being the best of all attempts by today's order, the one-map attempts first. Each candidate carries its feed (the map its own measurement took its best program's stock from, that map's best program, and the fill target cut to what that stock held), so a map's summary carries the map and the content of its best program's stock; the attempt gives the shape of a one-map attempt plus the feeder's map, and the sentence under the comparison table names both maps where the stock came from a fed attempt. Every run goes through the game's `send`, `advanceMinutes` and `end` (invariant instrument-game-agreement), seeded by its place among the attempt's runs (invariant balance-instrument-repeatability), within the bound `MAX_STOCK_RUNS` as it stands; which map lays an item is read from `MAPS[id].resources` (guideline „Liczba gry”). The failing tests come first, in a new file `tests/balance/progression-feed.test.mjs`, on made-up maps laid by an overlay apart from the game's maps, as the tests of the comparison in `tests/balance/progression.test.mjs` lay them: the fed attempt where an item lies only on a map whose best program cannot live through it from an empty chest, its closing fill, the bound of a fill, and the one-map stock unchanged where one map completes the list.
- **Change:** `balance/progression.mjs` · `tests/balance/progression-feed.test.mjs`
- **Read:** `.runs/task-cycles/mapy-maga/spec.md:12-200` Intent, Goals and non-goals, Constraints, Decisions 1 · `.runs/task-cycles/mapy-maga/spec.md:295-347` Units and interfaces, Foundation entries, Left to the maker · `.runs/task-cycles/mapy-maga/task.md:47-47` To do, item 9 · `tests/balance/progression.test.mjs:1-57` · `tests/balance/progression.test.mjs:481-700` · `balance/engine.mjs` · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `foundations/decisions.md:12961-12973` D-468 · `foundations/decisions.md:6233-6251` D-438 · `foundations/decisions.md:6252-6268` D-448 · `foundations/decisions.md:12929-12945` D-428 · `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/invariants.md:1458-1467` balance-instrument-repeatability · `foundations/invariants.md:1448-1457` balance-instrument-file-writes · Foundation entries rows D-468 and New decision (balance-tools)
- **Model:** same — a new rule of the stock that every map's measurement passes through, spread over the stock function, the candidates and the summaries.
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression-feed.test.mjs` (written first, failing on the base of the slice) · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/invariants/test_balance_instrument_repeatability.py` · `npm test -- tests/invariants/test_balance_instrument_file_writes.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries rows D-468, New decision (balance-tools)

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/spec.md:12-200` Intent, Goals and non-goals, Constraints, Decisions 1:

## Intent

The comparison of a wall is to show what the thing it asks for gives. Today the row of the program
with the thing on Las — jar holds no club: the stock of a program comes whole from one candidate map,
and each candidate's manual runs start from an empty chest, so Zbocze, whose best program cannot live
through it without the sticks and berries it takes, never solves a manual run and never puts a stone
into the chest. The change lets the stock of a candidate whose map lays a missing item be gathered the
way a player gathers it: the chest that the candidate's runs take from is filled by manual runs of the
map that supplied that candidate in its own measurement, and filled once more at the end with the rest
of the measured program's list. It lets the caller name the programs that hold the thing besides the
thing program, so the row without the thing holds none of them while the check of every map keeps all
programs. And it fixes where the new program of Martwa strefa gets its bandages: it makes them in the
run from the map's moss, since no run of any map brings a bandage out.

## Goals and non-goals

Goals:

- The row of the program with the thing carries the thing: on Las — jar the club, its stone from
  Zbocze; on Martwa strefa the club, its stone from Zbocze, and the bandages, made in the run from the
  moss of Martwa strefa; on Pustkowie Otul, a spell, which needs no stock.
- Both rows of a comparison keep taking their stock by one function from the same candidates, and so
  differ by the program alone (D-468, *To do* 5).
- The row without the thing is the best of the programs that hold no part of the thing: on Martwa
  strefa neither a club nor bandages, on Las — jar no club, on Pustkowie no Otul.
- Every stock that one map completes from an empty chest today stays exactly as it is, so the check of
  the maps already in the game is not moved by this change.

Non-goals:

- No change of the candidates: the check keeps its chain; the comparison keeps the chain widened by the
  maps a chain map opens, without the wall and without an unsolvable map (D-468).
- No change of any number of a map, of the rules or thresholds of an existing reference program, or of
  `MAX_STOCK_RUNS` (*To do* 6).
- No bandage brought out of any map run into the chest: no bring list gains a bandage, and the stock
  function does not craft.
- No detection of which programs hold a thing from their rules or take lists.
- No feeding more than one level deep: the map that fills the chest runs with what the chest holds, as
  every candidate's runs do today.
- No change of the branches a program buys (`neededBranches`); see the report's observation on
  `wastelandCleanFlame`.
- No change of what the instrument prints about a program: labels only (decision 4).

## Constraints

- *To do* 5 and D-468: both rows measured with the character the check built for the wall, on the
  check's seeds, and their stock taken "by the same function as the check, from the same candidates
  widened by the maps that some map of the wall's chain of openers opens"; the check stays with the
  chain (D-438, D-448).
- *To do* 5 on the new program of Martwa strefa: based on `deadZoneNoFire`, with a strike with the
  club, rules of dressing after the groups `FIGHT_WITH_BANDAGES` and `DRESSING` of `forestBandages`, and
  a list „Zabierz”, „tak, żeby od programów bez tej rzeczy różnił się samą rzeczą”; written once, with
  reasonable thresholds, not tuned to the result; last on the list of reference programs (D-428).
- *To do* 9: „Przyrząd balansu daje rzecz, o którą pyta porównanie, programowi z wiersza „z””; the jar's
  table of task 9 is measured again; no number of a map is tuned for the comparison (*To do* 6).
- *To do* 2: Martwa strefa's resources are those of Las — sticks, berries, moss and fibre — with no
  stone.
- D-468 *Rejected*: a chest given from above, not gathered; the widened stock in one row only.
- D-438: what the maps before a map gave is brought out by "the first solutions and the manual runs of
  the maps before it", with no earning loop.
- D-428: the table of the instrument holds no condition, action or rule of any program and names a
  program only by its label, never by its identifier. The instrument's text goes further on its own:
  `renderProgression` names no skill, branch or item (`balance/progression.mjs:655-660`), and the skill
  of the instrument tells the agent to name none to the person. *To do* 5 makes one exception to that
  sentence of the skill, for the rows of the comparison tables of this task: „Wiersze tych tabel
  nazywają czar, tłuk i opatrunek, jak tabela watahy nazywała opatrunek” (decision 4 reads it).
- D-429 and invariant `balance-instrument-file-writes`: results go out as data; only `balance/cli.mjs`
  writes files.
- Invariant `balance-instrument-repeatability`: every run seeded from the measurement, no clock.
- Invariant `instrument-game-agreement` and the guideline "Przejście mapy jak w grze": each manual run
  goes through the game's `send`, `advanceMinutes` and `end`.
- Guideline "Liczba gry": which map lays which item is read from the game's data (`MAPS[id].resources`),
  never written in the instrument.
- The code as it stands: a map run deposits into the chest only at its completion, its bring list
  clipped by the backpack, and a run that dies loses what it took (`bringPlan`, `deposited` in
  `src/browser/sim/game.ts`, `tripLoot` in `src/browser/sim/trip.ts`, D-189); no map lays a bandage and
  no reference program's bring list names one (`src/browser/sim/data/items.ts:133-134`,
  `tests/sim/reference-programs.mjs:83-93`, `:726`), so no manual run puts a bandage into the chest; a
  bandage is made from two moss in 10 minutes by „Opatrywanie małych ran”, a predisposition of the
  archetype (`items.ts:201-211`, `skills.ts:76-84`, `archetypes.ts:30`); `stockFor` and `stockOnMap` in
  `balance/progression.mjs` give `{ runs, complete, chest, chestPieces, mapId }`; `makeState` and
  `setProgram` let one state switch its program, and the character's skills can be set before a run,
  as `stockOnMap` sets them.
- The one-map shape of the stock has no recorded reason: commit `0fde9df0` has no body, and the report
  of the slice that built it (record at `0bbc86ac`,
  `docs/task-cycles/zapas-i-wskrzeszenie/reports/slice-04-executor-report.md`, *Choice of how the mode
  builds the state*, item 3 and its rejected line) describes it and says only: "Cost if wrong: a
  different way of picking the stocking map or program changes only the count of manual runs in the
  sentence, not the shares." and, under its searches, "`stockFor`'s choice of stocking program is not set
  by the task". It is kept as the first, simple form wherever one map completes the list (orchestrator's
  answer 1).

## Decisions

### 1. The stock: today's one-map attempts first, a fed attempt where one map cannot complete the list

The stock function stays one function for the check and for both rows of a comparison. It works in
two steps:

1. **One-map attempts, as today.** For each candidate, manual runs from an empty chest by that map's
   best program until the chest holds the take list or `MAX_STOCK_RUNS` runs are made. Where one or
   more attempts are complete, the stock is the complete one with the fewest runs, the earliest on a
   tie — unchanged.
2. **Fed attempts, only where no one-map attempt is complete.** Let the nearest one-map attempt be the
   one today's rule picks (most pieces of the list). For each candidate C whose map lays, with a
   density above 0, an item of the take list that the nearest attempt holds fewer of than the list
   asks — C's *own items* — and that has a feeder (below), one fed attempt is made. The stock is then
   the best of all attempts by today's order (complete first, then fewer runs, else more pieces of the
   list), the one-map attempts standing first, so a fed attempt replaces today's result only where it
   is strictly better.

**The fed attempt on candidate C** runs in one game state with one chest, starting empty, its solved
maps being C's chain and C. Its terms:

- C's *feeder* is the map C's own measurement took the stock of its best program from (the `mapId` of
  that stock), with that map's best program. C has no feeder where its best program takes nothing or its
  stock came from no map; such a candidate gets no fed attempt.
- C's *fill target* is C's best program's take list, each item cut to the count C's own measured stock
  held of it, so an item no map gave C is never waited for.
- Each run, of C or of its feeder, uses the program of its map and the skills that program buys from
  the practice of the stock (the same practice as today), set before the run, so it is a run of the game
  from one state with one program; every run of the attempt is seeded by its place among all the
  attempt's runs (the n-th run seed n), as one-map attempts are; deaths stay unsettled and runs pay no
  practice.

It goes in two phases, and always ends after the second:

1. **Runs of C**, while the chest holds fewer of some own item of C than the measured list asks: where
   the chest holds C's fill target, one manual run of C by its best program; else a *fill* — runs of the
   feeder by its best program until the chest holds the fill target. At most `MAX_STOCK_RUNS` runs of C;
   each fill at most `MAX_STOCK_RUNS` runs of the feeder; a fill that ends without its target ends this
   phase, since a run of C would then start as an empty-chest attempt already did.
2. **The closing fill**, always made: runs of the feeder by its best program until the chest holds, of
   every item of the measured list other than C's own items, the count the list asks, at most
   `MAX_STOCK_RUNS` runs; it makes no run where the chest already holds them. Then the attempt ends.

The attempt gives the shape of a one-map attempt, `{ runs, complete, chest, chestPieces, mapId }`, with
`runs` counting every run of C and of its feeder, `complete` true where the chest holds the whole
measured list, `mapId` being C, plus the feeder's map identifier, so the sentence under the comparison
table can name both maps.

What the end state gives, so the attempt is judged as a player's chest would stand: the last run of C
in phase 1 may die with the fill it took, but phase 2 puts back what the feeder gives of the rest of the
list. A list whose every item is an own item of C or an item the feeder brings out (the club programs of
this task: stone, sticks, berries) ends complete wherever C solved runs enough to bring its own items;
a list that also holds an item no run brings out ends incomplete, holding C's own items and what the
feeder brought, and wins over the nearest chain attempt only where it holds more pieces of the list.
Where no run of C solves within its bound, the attempt holds no own item and the nearest chain attempt,
standing first, keeps its place on a tie.

Why it brings the stone: Zbocze's feeder supplies the 8 sticks and 7 berries its best program takes
before each run, so its runs are measured as in its own check (4.2 % of seeds solved there, with the
practice of Zbocze's own character; the wall's character has at least that practice, its chain holding
Zbocze's chain), and a solved run puts the stone of its backpack into the chest; the closing fill puts
back the sticks and berries the club program takes.

Where it acts today: the check of a game map keeps its chain, and no chain of a map in the game holds
Zbocze, the only map that lays stone; every other item a program takes (stick, berry) a chain map
already completes in one map, and a bandage no map lays, so it triggers no fed attempt. So the expected
effect on the check of the maps in the game is none; the full measurement of every map that *To do* 5
asks shows it either way.

Ways rejected:

- *Today's one-map stock from an empty chest* — no stone reaches the row with the club (D-468's
  accepted cost); fails *To do* 9.
- *The candidate's runs starting once from the stock its own measurement brought* — built, measured and
  reverted in task 9: the first run takes it all and dies, and the chain map still wins.
- *The candidate's measured stock given anew before each of its runs* — cheapest, likely brings stone,
  but the sticks and berries reach the chest with no run that gathered them: the "chest given, not
  gathered" D-468 rejects, and the reported run count would hide the work. Cost if chosen instead: a
  measured advantage of the thing that rests on supplies nobody gathered.
- *Item-wise composition from several one-map attempts, each from an empty chest* — the Zbocze attempt
  still brings no stone, so nothing changes for the club.
- *Feeding every candidate always* (no step 1) — moves the stock, and possibly the shares, of maps in
  the game whose list one map already completes, and adds runs to every measurement for no gain.
- *A separate stock function for the comparison alone* — D-468's "by the same function as the check"
  would change, and two stock functions drift apart; with step 1 first, sharing costs the check nothing.
- *A fed attempt that ends right after its last run of C* (no closing fill) — that run takes the fill
  and dies in most cases (4.2 % solved on Zbocze), so the chest holds stone and few sticks or berries
  and loses to a chain attempt that holds them: for `stone 2, stick 8, berry 5`, 2 pieces against 13.
- *A fill target widened to the measured program's needs of the feeder's items* — it gives the same end
  where the list is within the feeder's reach, but makes every run of C take more than C's own program
  asks, so C's runs are no longer measured as in its own check.

Cost if this decision is wrong: the instrument gains one more rule of stock; undoing it is taking the
fed step out of the stock function and its tests, with the comparison falling back to D-468's accepted
cost. Its weak point: a fed attempt is one level deep, so a candidate whose feeder itself needs a fed
supply runs as today's empty-chest attempt; no wall of this task needs more.

`.runs/task-cycles/mapy-maga/spec.md:295-347` Units and interfaces, Foundation entries, Left to the maker:

## Units and interfaces

- **The stock function** (`stockFor`): takes `{ take, candidates, practice, gear, maxRuns }` as today,
  each candidate now `{ mapId, program, feed }`, where `feed` is `{ mapId, program, target }` (the
  feeder's map and best program and the fill target) or none. Gives
  `{ runs, complete, chest, chestPieces, mapId }` and the feeder's map identifier where the stock came
  from a fed attempt. Depends on the game's `send`, `advanceMinutes`, `end`, `setProgram`, `buyBranch`
  and `MAPS[id].resources`.
- **The one-map attempt** (`stockOnMap`): unchanged.
- **The fed attempt**: one candidate with its feed, its own items, the take list, the practice, gear and
  bound; runs the two phases; gives an attempt of the same shape. Used only by the stock function.
- **The candidates of a measurement** (`candidatesOf`): builds each candidate with its feed from the
  summaries of the maps measured. A map's summary therefore carries, beside its best program, the map
  its best program's stock came from and what that stock held.
- **The comparison of a wall** (`comparisonOf`): takes the list of holders beside `thingProgramId`;
  picks the row without the thing among the programs measured other than the thing program and the
  holders.
- **The command** (`balance/cli.mjs`): the new flag, its refusals and its line in the help.
- **The new reference program of Martwa strefa** (`tests/sim/reference-programs.mjs`, last on the
  list): its making of bandages and its list „Zabierz” as decision 3 gives.

## Foundation entries

- **D-468 (decision, changed):** both rows take their stock by the same function as the check, which
  now gathers a candidate's supply by manual runs of the map that supplied it where one map cannot
  complete the list; the row without the thing is the best of the programs other than the thing
  program and those the caller names as holding the thing; its *Rationale* loses the accepted cost
  that the row with the club holds no club, and its *Rejected* gains the ways of decisions 1 and 2
  above that were weighed and not taken (among them the measured stock given anew before each run).
- **New decision (balance-tools):** how the mode `progression` brings out the stock of a program's take
  list — the one-map attempt from an empty chest, and, only where none completes the list and a
  candidate's map lays a missing item, the attempt fed by manual runs of that candidate's own supplier,
  one level deep, ending with a closing fill of the rest of the list, within the existing bound of runs
  — since the rule binds the check of every map, not only the comparison.

The foundation step or the return step words both.

## Left to the maker

- The names of the new parameter, the flag and the field of the feeder's map, and how the summary
  carries the stock's source and content.
- Whether the fed attempt shares code with `stockOnMap` or stands beside it, within the size limits of
  D-425.
- The rules and thresholds of the new program of Martwa strefa within *To do* 5 and decisions 3 and 5,
  written once, and its count of stone.
- The words of the sentence under the comparison table and of the skill's paragraphs (both copies of
  `loop2-balance`) that describe the stock and the comparison, within D-428; the words naming the thing
  in the request's tables (decision 4).
- The made-up maps of an overlay on which the tests show the fed attempt (an item laid only on a map
  whose best program cannot live through it from an empty chest), its closing fill, the unchanged
  one-map stock, the bound of a fill, the holders left out of the row without the thing but kept in the
  check, and each refusal.
- The order of the slices; the comparison tables of this task are measured after decisions 1–3 are in.

`.runs/task-cycles/mapy-maga/task.md:47-47` To do, item 9:

9. Przyrząd balansu daje rzecz, o którą pyta porównanie, programowi z wiersza „z” — dopisane przez doradcę dnia 2026-11-30 ze znanej usterki cyklu zadania 9 (kamien-i-tluk, uwaga I-2 recenzji całości; opis jego prośby o scalenie). W zadaniu 9 wiersz „z tłukiem” porównania jaru nie miał tłuka: `stockFor` bierze cały zapas z jednej mapy-kandydata (tej, która wyniosła najwięcej sztuk), a ręczne przejścia Zbocza giną z całym zapasem, więc kamień ze Zbocza nie trafia do zapasu, a zapas z łańcucha wygrywa; start ręcznych przejść z zapasem z własnego pomiaru kandydata tego nie zmienił (zmiana cofnięta). Ta sama usterka opróżnia wiersz „z” na Martwej strefie, gdzie tłuk wymaga kamienia ze Zbocza (punkt 5). Cykl naprawia sposób, w jaki porównanie składa zapas, tak żeby wiersz „z” niósł rzecz, i mierzy na nowo tabelę jaru z zadania 9; liczb map pod porównanie nie stroi (punkt 6).

## Foundation entries to read, each whole, with their current ranges

- D-468: `foundations/decisions.md:13012-13028`
- D-438: `foundations/decisions.md:6233-6251`
- D-448: `foundations/decisions.md:6252-6268`
- D-428: `foundations/decisions.md:12980-12996`
- instrument-game-agreement: `foundations/invariants.md:1438-1447`
- balance-instrument-repeatability: `foundations/invariants.md:1458-1467`
- balance-instrument-file-writes: `foundations/invariants.md:1448-1457`
- D-468, as the foundation step wrote it: `foundations/decisions.md:13012-13028`
- D-477, as the foundation step wrote it: `foundations/decisions.md:13029-13045`

## Guidelines, code and tests to read

- `tests/balance/progression.test.mjs:1-57`
- `tests/balance/progression.test.mjs:481-700`
- `balance/engine.mjs`
- `guidelines/coding.md`
- `guidelines/coding-balance-instrument.md`
- `guidelines/testing.md`

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-11/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-11-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.

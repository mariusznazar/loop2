# Spec — Mapy maga: how the comparison of a wall composes the stock, and which programs its row without the thing leaves out

- Task: `.runs/task-cycles/mapy-maga/task.md` (product source commit `0f1152a84ec842d7822184526f4aff871ba999fb`)
- Open choice: how the comparison of a wall with and without the thing it asks for composes the stock
  of a program, so that the row of the program with the thing carries the thing (*To do* 9, read with
  *To do* 5 and D-468); and, settled in the same spec at the orchestrator's answer, which programs the
  row without the thing leaves out (*To do* 5: „najlepszy program bez tłuka i opatrunków”, „najlepszy
  program bez Otula”; D-468: "the best reference program without the thing the wall asks for").

## Intent

The comparison of a wall is to show what the thing it asks for gives. Today the row of the program
with the thing on Las — jar holds no club: the stock of a program comes whole from one candidate map,
and each candidate's manual runs start from an empty chest, so Zbocze, whose best program cannot live
through it without the sticks and berries it takes, never solves a manual run and never puts a stone
into the chest. The change lets the stock of a candidate whose map lays a missing item be gathered the
way a player gathers it: the chest that the candidate's runs take from is filled first by manual runs
of the map that supplied that candidate in its own measurement. It also lets the caller name the
programs that hold the thing besides the thing program, so the row without the thing holds none of
them, while the check of every map keeps all programs.

## Goals and non-goals

Goals:

- The row of the program with the thing carries the thing where a widened candidate lays what the
  thing is made of: on Las — jar and Martwa strefa, stone from Zbocze for the club.
- Both rows of a comparison keep taking their stock by one function from the same candidates, and so
  differ by the program alone (D-468, *To do* 5).
- The row without the thing is the best of the programs that hold no part of the thing: on Martwa
  strefa neither a club nor bandages, on Las — jar no club, on Pustkowie no Otul.
- Every stock that one map completes from an empty chest today stays exactly as it is, so the check of
  the maps already in the game is not moved by this change.

Non-goals:

- No change of the candidates: the check keeps its chain; the comparison keeps the chain widened by the
  maps a chain map opens, without the wall and without an unsolvable map (D-468).
- No change of any number of a map, a program's rules or thresholds, or `MAX_STOCK_RUNS` (*To do* 6).
- No detection of which programs hold a thing from their rules or take lists.
- No feeding more than one level deep: the map that fills the chest runs with what the chest holds, as
  every candidate's runs do today.
- No change of the branches a program buys (`neededBranches`); see the report's observation on
  `wastelandCleanFlame`.

## Constraints

- *To do* 5 and D-468: both rows measured with the character the check built for the wall, on the
  check's seeds, and their stock taken "by the same function as the check, from the same candidates
  widened by the maps that some map of the wall's chain of openers opens"; the check stays with the
  chain (D-438, D-448).
- *To do* 9: the comparison is repaired so the row with the thing carries it, and the jar's table of
  task 9 is measured again; no number of a map is tuned for the comparison (*To do* 6).
- D-468 *Rejected*: a chest given from above, not gathered; the widened stock in one row only.
- D-438: what the maps before a map gave is brought out by "the first solutions and the manual runs of
  the maps before it", with no earning loop.
- D-428: the tables name programs by their labels only, and name no item, skill or branch.
- D-429 and invariant `balance-instrument-file-writes`: results go out as data; only `balance/cli.mjs`
  writes files.
- Invariant `balance-instrument-repeatability`: every run seeded from the measurement, no clock.
- Invariant `instrument-game-agreement` and the guideline "Przejście mapy jak w grze": each manual run
  goes through the game's `send`, `advanceMinutes` and `end`.
- Guideline "Liczba gry": which map lays which item is read from the game's data (`MAPS[id].resources`),
  never written in the instrument.
- The code as it stands: a map run deposits into the chest only at its completion, and a run that dies
  loses what it took (`bringPlan`, `deposited` in `src/browser/sim/game.ts`, `tripLoot` in
  `src/browser/sim/trip.ts`); `stockFor` and `stockOnMap` in `balance/progression.mjs` give
  `{ runs, complete, chest, chestPieces, mapId }`; `makeState` and `setProgram` let one state switch its
  program, and the character's skills can be set before a run, as `stockOnMap` sets them.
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
   one today's rule picks (most pieces of the list). For each candidate whose map lays, with a density
   above 0, an item of the take list that the nearest attempt holds fewer of than the list asks, and that
   has a feeder (below), one fed attempt is made. The stock is then the best of all attempts by today's
   order (complete first, then fewer runs, else more pieces of the list), the one-map attempts standing
   first, so a fed attempt replaces today's result only where it is strictly better.

**The fed attempt on candidate C** runs in one game state with one chest, starting empty, its solved
maps being C's chain and C:

- C's *feeder* is the map C's own measurement took the stock of its best program from (the `mapId` of
  that stock), with that map's best program. C has no feeder where its best program takes nothing or its
  stock came from no map; such a candidate gets no fed attempt.
- C's *fill target* is C's best program's take list, each item cut to the count C's own measured stock
  held of it, so an item no map gave C (as bandages, which no map lays) is never waited for.
- The attempt repeats, while the chest does not hold the measured program's take list: where the chest
  holds C's fill target, one manual run of C by C's best program; else manual runs of the feeder by its
  best program until the chest holds the fill target. Each run uses the program of its map and the
  skills that program buys from the practice of the stock (the same practice as today), set before the
  run, so a run of C and a run of its feeder are each a run of the game from one state with one program.
- Every run of the attempt, of C or of its feeder, is seeded by its place among all the attempt's runs
  (the n-th run seed n), as one-map attempts are; deaths stay unsettled and runs pay no practice.
- Bounds, with no new number: at most `MAX_STOCK_RUNS` runs of C; each fill at most `MAX_STOCK_RUNS`
  runs of the feeder; a fill that ends without its target ends the attempt, since more runs of C would
  then start as an empty-chest attempt already did.
- The attempt gives the same shape as a one-map attempt, `{ runs, complete, chest, chestPieces, mapId }`,
  with `runs` counting every run of C and of its feeder and `mapId` being C, plus the feeder's map
  identifier, so the sentence under the comparison table can name both maps.

Why it brings the stone: Zbocze's feeder supplies the 8 sticks and 7 berries its best program takes
before each run, so its runs are measured as in its own check (4.2 % of seeds solved there, with the
practice of Zbocze's own character; the wall's character has at least that practice), and a solved run
puts the stone of its backpack into the chest; the next fill puts back the sticks and berries, and the
attempt ends complete with stone, sticks and berries, which wins over every incomplete chain attempt.

Where it acts today: the check of a game map keeps its chain, and no chain of a map in the game holds
Zbocze, the only map that lays stone; every other item a program takes (stick, berry) a chain map
already completes in one map, and bandages no map lays. So the expected effect on the check of the maps
in the game is none; the full measurement of every map that *To do* 5 asks shows it either way.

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

Cost if this decision is wrong: the instrument gains one more rule of stock; undoing it is taking the
fed step out of the stock function and its tests, with the comparison falling back to D-468's accepted
cost. Its weak point: a fed attempt is one level deep, so a candidate whose feeder itself needs a fed
supply runs as today's empty-chest attempt; no wall of this task needs more.

### 2. The programs that hold the thing besides the thing program

The caller of `progression` may name, beside `--thing-program`, the reference programs that also hold
the thing the walls of `--maps` ask for. They stay among the programs of the check and of every
measurement of a candidate, and are left out only of the pool from which the row without the thing is
picked; the row with the thing stays the thing program alone.

- `measureProgression` takes a list of identifiers (default empty) beside `thingProgramId`; the command
  `progression` takes a flag with a list, in the style of `--programs`.
- Refused before any measurement, by the measurement and by the command with a sentence like the
  existing ones: the list given without a thing program; an identifier that is no reference program;
  one not among the programs measured; the thing program itself in the list; a list that, with the
  thing program, leaves no program for the row without the thing.
- The sentence under the comparison table says that the first row is the best of the programs other
  than the thing program and the ones named with it, by their labels only (D-428).

The commands of this task, one per thing program: Pustkowie with the program of Otul and no other
holder; Martwa strefa with its new program and, as holders, the club program of Las — jar and the
bandage program of Las — wataha; Las — jar, measured again, with its club program and, as holder, the
new program of Martwa strefa (it holds a club). Programs with spells stay in the row without the thing
on Martwa strefa, since the map suppresses their spells (orchestrator's answer 2).

Ways rejected:

- *Detecting the holders from a program's rules or take list* (a rule that strikes with the club, tends
  a bandage or casts Otul) — the content of a program states no property of holding a thing; a program
  that takes a stone but never makes a club, or crafts a bandage it never uses, reads wrongly, and every
  new thing needs a new rule of detection.
- *A list of the programs allowed into the row without the thing* — the same effect with a longer list
  to give and to keep up as programs are added.
- *Narrowing with `--programs`* — it narrows the check too, so the best programs of the chain and the
  wall's character change, against D-468.

Cost if wrong: one flag and one parameter of the instrument and their refusals; undoing is dropping
them. Weak point: the caller must know which programs hold the thing; a holder left out of the list
puts the thing into the row without it, which the sentence under the table makes visible by its labels.

### Units and interfaces

- **The stock function** (`stockFor`): takes `{ take, candidates, practice, gear, maxRuns }` as today,
  each candidate now `{ mapId, program, feed }`, where `feed` is `{ mapId, program, target }` (the
  feeder's map and best program and the fill target) or none. Gives
  `{ runs, complete, chest, chestPieces, mapId }` and the feeder's map identifier where the stock came
  from a fed attempt. Depends on the game's `send`, `advanceMinutes`, `end`, `setProgram`, `buyBranch`
  and `MAPS[id].resources`.
- **The one-map attempt** (`stockOnMap`): unchanged.
- **The fed attempt**: one candidate with its feed, the take list, the practice, gear and bound; gives
  an attempt of the same shape. Used only by the stock function.
- **The candidates of a measurement** (`candidatesOf`): builds each candidate with its feed from the
  summaries of the maps measured. A map's summary therefore carries, beside its best program, the map
  its best program's stock came from and what that stock held.
- **The comparison of a wall** (`comparisonOf`): takes the list of holders beside `thingProgramId`;
  picks the row without the thing among the programs measured other than the thing program and the
  holders.
- **The command** (`balance/cli.mjs`): the new flag, its refusals and its line in the help.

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
  one level deep, within the existing bound of runs — since the rule binds the check of every map, not
  only the comparison.

The foundation step or the return step words both.

## Left to the maker

- The names of the new parameter, the flag and the field of the feeder's map, and how the summary
  carries the stock's source and content.
- Whether the fed attempt shares code with `stockOnMap` or stands beside it, within the size limits of
  D-425.
- The words of the sentence under the comparison table and of the skill's paragraphs (both copies of
  `loop2-balance`) that describe the stock and the comparison, within D-428.
- The made-up maps of an overlay on which the tests show the fed attempt (an item laid only on a map
  whose best program cannot live through it from an empty chest), the unchanged one-map stock, the bound
  of a fill, the holders left out of the row without the thing but kept in the check, and each refusal.
- The order of the slices; the comparison tables of this task are measured after both decisions are in.

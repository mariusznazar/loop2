# Spec — Mapy maga: how the comparison of a wall composes the stock, which programs its row without the thing leaves out, and how the row with the thing on Martwa strefa carries its bandages

- Task: `.runs/task-cycles/mapy-maga/task.md` (product source commit `0f1152a84ec842d7822184526f4aff871ba999fb`)
- Open choice: how the comparison of a wall with and without the thing it asks for composes the stock
  of a program, so that the row of the program with the thing carries the thing (*To do* 9, read with
  *To do* 5 and D-468); and, settled in the same spec at the orchestrator's answer, which programs the
  row without the thing leaves out (*To do* 5: „najlepszy program bez tłuka i opatrunków”, „najlepszy
  program bez Otula”; D-468: "the best reference program without the thing the wall asks for").
- Revision: once, against `reports/spec-findings.md` (findings 1–3); what changed is listed in the
  designer's report.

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

### 3. The bandages of the row with the thing on Martwa strefa: made in the run, not taken from the stock

The new reference program of Martwa strefa makes its bandages in the run from the moss of the map, and
its list „Zabierz” names no bandage:

- Beside the groups of combat and dressing after `FIGHT_WITH_BANDAGES` and `DRESSING`, it gathers moss
  and makes a bandage while it holds fewer than its threshold, as `ravineClub` gathers fibre and makes
  its rope; Martwa strefa lays moss (*To do* 2).
- Its list „Zabierz” names stone alone, for the club (decision 5); sticks, berries, fibre and moss it
  gathers on the map, as `deadZoneNoFire` gathers its sticks and berries. Stone is Zbocze's own item,
  so the stock of decision 1 ends complete for it once Zbocze's runs bring the stone out.
- So the row with the thing carries both parts of the thing: the club from the stock (decision 1), the
  bandages from the map. The check of Martwa strefa, whose chain lays no stone, measures the same
  program with bandages and without a club, as *To do* 5 says of that check.

Ways rejected:

- *Bandages on the list „Zabierz”, as `forestBandages` takes them* — no run of any map brings a bandage
  into the chest, so the row with the thing would hold none (half of the thing *To do* 9 repairs), and
  every stock attempt for the program stays incomplete, so even the club could lose its place to a
  chain attempt by the count of pieces.
- *A bandage added to the bring lists of the feeding programs, or crafted by the stock function* — it
  changes existing reference programs (and so the measurement of every map) or lets the instrument make
  an item the game's run did not make: a chest given, not gathered.

Cost if wrong: the program carries a group of making bandages; its thresholds are written once, not
tuned (*To do* 5). Weak point: a bandage made in the run costs the run its minutes and two moss, which a
bandage brought from the chest would not, so the row with the thing measures the bandages as a player
who makes them on the map gets them.

### 4. Naming the thing in the comparison tables

The instrument's printed tables stay as they are: programs by label only, and no skill, branch or
item, since the instrument does not know which thing a program holds. The exception of *To do* 5 binds
the tables the cycle writes into the description of the request for the merge: there each row of a
comparison names the thing it holds or lacks — the spell, the club, the bandage — beside its label, as
the table of the wolf pack named the bandage. No change of `renderProgression` follows.

Way rejected: *the instrument printing the thing's name* — it would need the caller to give a name of
the thing and the text to break its own rule of naming no item, for tables whose rows the cycle names
in the description anyway.

### 5. The list „Zabierz” of the new program of Martwa strefa holds stone alone

Settled by the orchestrator after the review of the revision (its finding R1), from *To do* 5: the
list „Zabierz” is such „żeby od programów bez tej rzeczy różnił się samą rzeczą”, and `deadZoneNoFire`,
on which the program is built, takes nothing from the chest. Stone is the one part of the thing the map
does not lay.

Way rejected: sticks and berries on the list within Zbocze's counts — the row with the thing would
differ from the programs without it by a stock too, and the stop rule of *To do* 5 would measure the
stock together with the thing.

Cost if wrong: the program starts a run with no stick or berry from the chest, as `deadZoneNoFire`
does, so its row may come out lower than a player who packs them.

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

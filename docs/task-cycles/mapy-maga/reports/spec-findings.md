# Findings of the spec's review (in the reviewer's words)

From `reports/spec-reviewer-report.md`; first line `FAIL`.

## Findings

### 1. The bandages of the thing on Martwa strefa: the spec does not say how the row with the thing carries them

*To do* 9: „Przyrząd balansu daje rzecz, o którą pyta porównanie, programowi z wiersza „z”"; *To do* 5:
on Martwa strefa „rzeczą są tłuk i opatrunki”, and the new program „bije tłukiem i się opatruje”, with
„regułami opatrunku na wzór grup `FIGHT_WITH_BANDAGES` i `DRESSING` programu `forestBandages` i listą
„Zabierz””. The spec's goals and its reasoning cover the club only ("stone from Zbocze for the club");
of bandages it says only that the fill target never waits for them, "as bandages, which no map lays".

What the code gives: no map lays a bandage (`src/browser/sim/data/items.ts:133-134`, "The rope, the
club and the bandage are items no map holds"); a completed run deposits only its bring list
(`src/browser/sim/game.ts:873-875`, D-189); no reference program's bring list names a bandage
(`tests/sim/reference-programs.mjs:83-93`, `:726`). So no attempt, one-map or fed, ever puts a bandage
into the chest. The program the task points to, `forestBandages`, takes `["bandage", 4]` first
(`tests/sim/reference-programs.mjs:700-705`).

Question: where does the program of the row with the thing on Martwa strefa get its bandages — made in
the run from the map's moss (a rule of `craft("bandage")`, no bandage on its list „Zabierz”), from the
stock (then by which runs, since no run brings a bandage out), or otherwise?

Why the answer changes the build: a builder who follows `forestBandages` writes bandages into the take
list. The row with the thing then holds no bandage, which is half of the defect *To do* 9 repairs, and
every stock attempt for that program stays incomplete (finding 2). A builder who makes the program
craft its bandages writes a different program and needs no change of the stock for them. The spec
settles the stock composition, so it is the place that has to settle this too.

### 2. A fed attempt whose measured list holds an item that neither the fill nor C gives never completes, and its result then rests on an end state the spec does not fix

The spec's "Why it brings the stone" holds for `ravineClub` (`stone 2, stick 8, berry 5`): every item
besides stone lies within Zbocze's fill target (8 sticks, 7 berries), so the attempt ends complete. The
loop's end condition is "the chest holds the measured program's take list". Where that list holds an
item that Zbocze does not lay and the fill target does not hold — a bandage (finding 1), moss or fibre,
more than 8 sticks or 7 berries — the condition never holds, and the attempt runs to its bound of
`MAX_STOCK_RUNS` runs of C. It is then judged against the nearest chain attempt by "more pieces of the
list" (`betterStock`, `balance/progression.mjs:150-154`).

The spec does not say whether the attempt stops after the last run of C or after a fill:

- If it stops after the 100th run of C, that run has taken the 8 sticks and 7 berries, and it dies in
  most cases (Zbocze's best program solves 4.2 % of its seeds). The chest then holds stone and few or
  no sticks or berries. Against a chain attempt that holds the sticks and berries and no stone, the fed
  attempt loses: with `stone 2, stick 8, berry 5`, that is 2 pieces against 13. No stone reaches the
  row.
- If it stops after a fill, it may win.

Question: what ends a fed attempt that cannot complete, and in what state? Or, alternatively, does the
fill target take the measured program's own need of the items the feeder gives? Or is the list
„Zabierz” of the new program of Martwa strefa limited to stone and items within Zbocze's fill?

Why the answer changes the build: it decides whether the club reaches the row with the thing on Martwa
strefa, which is the goal the spec names for that wall.

### 3. The spec's constraint on naming in the tables reads against *To do* 5

In *Constraints* the spec says: "D-428: the tables name programs by their labels only, and name no
item, skill or branch." D-428 forbids a condition, action or rule of a program, and a program's
identifier; it names no ban on items. *To do* 5 says: „Wiersze tych tabel nazywają czar, tłuk i
opatrunek, jak tabela watahy nazywała opatrunek — wyjątek od zdania skilla przyrządu”.

Question: does the exception of *To do* 5 apply to the comparison table the instrument prints, or only
to the tables in the description of the merge request, whose rows the cycle names?

Why the answer changes the build: a builder who takes the spec's line as binding leaves the thing
unnamed in the comparison tables of the request description. That goes against *To do* 5. This weighs
less than findings 1 and 2.


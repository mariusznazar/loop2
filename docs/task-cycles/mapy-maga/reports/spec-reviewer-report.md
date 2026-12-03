FAIL

# Review of the revised spec — mapy-maga

I compared the revised spec, `.runs/task-cycles/mapy-maga/spec.md`, with the text I reviewed first,
`.runs/task-cycles/mapy-maga/spec-reviewed.md`. I read it against the findings in
`.runs/task-cycles/mapy-maga/reports/spec-findings.md`, the frozen task and the handoff. My first
review stands below, under "First review".

## Earlier findings

1. **Bandages on Martwa strefa: resolved.** The revision adds decision 3. The new program makes its
   bandages during the run from the moss of Martwa strefa, and its list „Zabierz” names no bandage.
   The way of taking bandages as `forestBandages` does is weighed and rejected, with the reason from
   the finding. I checked that the program can do this:
   - „Wytwórz — opatrunek” grows the skill „Opatrywanie małych ran”
     (`src/browser/sim/data/skills.ts:76-84`).
   - That skill is a predisposition of the only archetype (`src/browser/sim/data/archetypes.ts:30`).
   - Making a bandage needs no branch.
   - Martwa strefa switches off only the spell trees (*To do* 2).
   - The map lays moss (*To do* 2).
2. **A fed attempt with no settled end: resolved.** A fed attempt now always ends with a closing
   fill: the feeder map is run until the chest holds every item of the measured list other than
   Zbocze's own. The spec spells out the end state:
   - Complete where every item is one of Zbocze's own or one the feeder brings out.
   - Otherwise judged by the pieces it holds.
   - With no solved run of Zbocze, it ties with the chain attempt, and the chain attempt keeps its
     place because it stands first.

   For `ravineClub` (2 stones, 8 sticks, 5 berries) this ends complete once Zbocze solves one run
   within its bound. Ending right after the last run of Zbocze, and widening the fill target, are
   both rejected with reasons.
3. **Naming items in the tables: resolved.** The constraint now reads D-428 correctly. Decision 4
   says where the exception of *To do* 5 applies: the instrument's printed tables keep labels only,
   and the cycle names the spell, the club and the bandage in the tables of the merge request
   description.

## What the revision broke besides

### R1. Decision 3 opens the new program's list „Zabierz” to sticks and berries, against *To do* 5's „różnił się samą rzeczą”

*To do* 5 says the new program is built on `deadZoneNoFire`, which takes nothing from the chest
(`tests/sim/reference-programs.mjs:640-657`). It adds a strike with the club, rules of dressing and a
list „Zabierz”, „tak, żeby od programów bez tej rzeczy różnił się samą rzeczą” — so that it differs
from the programs without the thing by the thing alone.

The revised spec repeats the rest of that sentence in *Constraints* (lines 61-64) but leaves out this
clause. Decision 3 says: "Its list „Zabierz” names stone, for the club, and only items that a run of
the maps before Martwa strefa brings out — sticks and berries — within the counts Zbocze's best program
takes (8 sticks, 7 berries)". *Left to the maker* gives the maker "its counts of stone, sticks and
berries within the limits of decision 3".

A maker reading those lines puts sticks and berries on the list. The row with the thing would then
differ from `deadZoneNoFire` by a stock of sticks and berries as well as by the club and bandages. Two
things follow:
- The stop rule of *To do* 5 (stop when the thing does not come out better) would measure the stock
  together with the thing.
- A list of stone alone already lets the fed attempt end complete: stone is Zbocze's own item, so
  the closing fill has nothing to bring.

Question: is the new program's list „Zabierz” limited to stone, the one part of the thing that
Martwa strefa does not lay? Its sticks, fibre and moss are gathered on the map, as `deadZoneNoFire`
gathers its sticks and berries. Or does the task allow sticks and berries on it?

Why the answer changes the build: it decides what the new reference program takes from the chest,
and so whether the comparison on Martwa strefa measures the thing alone. One sentence of decision 3,
the clause restored in *Constraints*, and the line in *Left to the maker* fix it.

### Unread material (revision)

none. I read the revised spec whole, `spec-findings.md` whole, and lines 46–60 of
`spec-reviewed.md` to confirm the text I reviewed first.

### Searches not found or unclear (revision)

none

### Reaches beyond the dispatch (revision)

- `src/browser/sim/data/skills.ts` lines 60–99 and `src/browser/sim/data/archetypes.ts` whole: to
  check that a character can make a bandage without a branch.
- `src/browser/sim/data/actions.ts`, a search for `craft|bandage|recipe`: the action „Wytwórz” takes
  its minutes from the recipe.

### Working copies (revision)

None made. `.runs/spec-reviewer/` was not created.

---

# First review

FAIL

# Spec review — mapy-maga

Spec: `.runs/task-cycles/mapy-maga/spec.md`. Reviewed against the frozen task
`.runs/task-cycles/mapy-maga/task.md` (read whole), the foundation entries and guidelines the handoff
names, and the code of `balance/progression.mjs`.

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

## What the review found sound

- Step 1 keeps today's one-map stock wherever one map completes the list. Both rows of a comparison
  keep one function and the same candidates (D-468, *To do* 5). The check stays with the chain
  (D-438, D-448).
- In the game's data no chain of a map lays stone (`src/browser/sim/data/maps.ts:403-424`: Zbocze
  opens nothing). So for every program whose list holds only sticks and berries, the check of the maps
  in the game is not moved.
- Decision 2 (the caller names the other programs that hold the thing) matches *To do* 5:
  - Its pool for the row without the thing leaves out exactly the programs that hold a club or
    bandages: `ravineClub`, `forestBandages` and the new program.
  - No other reference program takes stone or bandages, or casts Otul besides `forestSettledWrap`
    (`tests/sim/reference-programs.mjs:640-935`).
  - Programs with spells stay in the row without the thing on Martwa strefa.
- The change of D-468 is needed. Its accepted cost, that the row with the club holds no club, is the
  defect *To do* 9 repairs.

## Reaches beyond the dispatch

- `src/browser/sim/data/items.ts` lines 125–212 and a search for `bandage`: the recipes of rope, club
  and bandage, and that no map lays a bandage (finding 1).
- `src/browser/sim/data/maps.ts` lines 293–472: the resources of the maps and whom Zbocze opens
  (finding 2, and the soundness note).
- `src/browser/sim/game.ts`, a search for `deposit|bringPlan`: a completion deposits the bring list
  alone (finding 1).
- `.claude/skills/loop2-balance/SKILL.md` and `tests/balance/progression.test.mjs`, a search for
  `bandage|opatrun|pocket` and `bandage|forestBandages|gear`: whether the stock of mode `progression`
  has any source of bandages (no match).
- `.the-way/task-cycle/remarks_check.py`, its docstring: the form of this report's sections.

## Unread material

- `balance/engine.mjs`: only the list of its exported functions and the lines naming `setProgram`
  (from a search); not read whole.
- `balance/cli.mjs`: only the lines a search for `gear|thing|--programs|UsageError(` found; the
  command `progression` was not read whole.
- `tests/sim/reference-programs.mjs`: read lines 55–99, 170–320 and 630–935, and the export names and
  take lists from a search. Lines 1–54, 100–169 and 320–630 were not read whole.
- `tests/balance/progression.test.mjs`: only a search (no match); not read.
- `.runs/orchestrator/pr188.md`: only lines 112–115 and 224–225, which a search for `stockOnMap`,
  „tłukiem” and bandage found.

## Searches not found or unclear

- A way for a bandage to reach the chest in mode `progression` — a bring list or a program that crafts
  a bandage and brings it out, or a test of the mode with bandages. Not found in
  `tests/sim/reference-programs.mjs`, `balance/`, `tests/balance/progression.test.mjs` or the skill
  `loop2-balance`.
- How task 6 measured the wolf pack's program with bandages at 81.8 % (pull request #183), whether by
  a chest given in the map check or by `--gear`: unclear. Not looked for further, since the record of
  that cycle is outside what this handoff lets me read.

## Working copies

None made. No worktree, clone, script or file was created. `.runs/spec-reviewer/` was not created.
Every check was a read or a search of the worktree.

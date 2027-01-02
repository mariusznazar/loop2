---
name: loop2-balance
description: How an agent measures the game's balance with the balance instrument - one npm command with the modes sweep, trace, loop, campaign, programs, check-map and progression, overlays that add or change maps in memory, checking a map before a package is defined, and results printed or written outside the tracked files. Use for a question about balance, for a new map, or to run the instrument.
---

# loop2-balance

The balance instrument runs the game's own simulation outside the browser. It plays map runs from
seeds, traces one run, measures the earning loop, plays a player's campaign over days, checks a
map before a package is defined (D-428), and measures whether each map of the game can be solved
with what the maps before it gave (D-438). Its results never enter the repository (D-429). Its code
is the part `balance-tools`: `balance/` and `tests/balance/`.

Run every command in the repository's root with:

```sh
npm run --silent balance -- <command> [flags]
```

The npm script builds the whole game first, so each call takes about two seconds more than the
measurement itself. Use `--silent`: without it npm puts two banner lines on standard output, and
with it standard output holds the result alone.

A `progression` measurement is counted on GitHub by default, not on this computer ("Where a
measurement is counted" below). The commands of `progression` in this skill are written as this
computer runs them; on GitHub the same flags go into the field of the workflow, without `--out` and
`--saved` ("A measurement on GitHub").

## Commands

| Command | What it does | Standard output |
|---|---|---|
| `sweep` | Plays one program on one map over a list of seeds | header and summary; with `--out` the file also holds each seed's row |
| `trace` | Plays one map run of one seed and writes it as lines a person reads | the lines, the last one `end: <outcome> at minute N` with the cause where there is one |
| `loop` | Runs the earning loop through the game's own `startLoop` and `catchUp` for real hours | header and readings per checkpoint; with `--out` also each run |
| `campaign` | Plays one player, one mage, from an empty account through the game's own actions; refuses a player description that names a map measured with another archetype | header and summary; with `--out` also the log of each campaign |
| `programs` | Lists the reference programs in the words the game shows the player, each headed by its label `P1`, `P2`... and its identifier: the key to the labels of the map check's table | the list; with `--out DIR` one `<identifier>.json` per program and one file of all of them in words |
| `check-map` | Checks the maps an overlay adds against every reference program (below) | one Markdown table |
| `progression` | Measures each map of the game against the reference programs, from what the maps before it gave, with no earning loop (below): the quick measurement, or with `--full` the full one | one Markdown table (quick: the best program of each map; full: every program), one sentence under it, a line of the maps the craftsman measured, a second table that sets each map beside its opener, and one line under it with the result of the check of the rules; with `--thing-program` a third table, the comparison of each wall, and one sentence under it; full: two fingerprint lines last |
| `help` | Lists each command's flags | the usage text |

Each command takes only its own flags. A flag of another command, a missing value, a repeated flag
or an unknown name stops the command with a sentence on standard error and exit code 1.

A map's data may name the archetype that measures it (`measuredBy`); where they name none, the mage
does. `sweep`, `trace`, `loop` and `check-map` play on a map with a new character of that archetype,
also on a map an overlay adds. `check-map` plays every reference program with it, whatever archetype
the program names. `campaign` plays one mage all the way, so it refuses a player description that
names a map of another archetype, with a sentence that names the map.

## Flags

- `--map <id>`: a map of the game, or a map an overlay adds. The game's maps, in the order of their
  data, are `forestEdge` (Skraj lasu), `forest` (Las), `forestDeep` (Las — głębiej), `forestPack`
  (Las — wataha), `forestDeep2`, `forestDeep3` and `forestDeep4` (Las — głębiej II, III and IV),
  `forestClearcut` (Las — wyręb, which Las — głębiej IV opens), `forestClearcut2` (Las — wyręb II),
  `wasteland` (Pustkowie, which Las opens), `wastelandDen` (Pustkowie — legowisko, which Pustkowie
  opens), `wastelandDen2` (Pustkowie — legowisko II), `wasteland2` and `wasteland3` (Pustkowie II and
  III), `slope` (Zbocze, which Las — głębiej opens),
  `slopeRidge` (Zbocze — grań, which Zbocze opens), `slopeRidge2` and `slopeRidge3` (Zbocze — grań II
  and III), `slope2` and `slope3` (Zbocze II and III), `forestCrossroads` (Las — rozstaje, the first map of
  the cook, which Las — głębiej opens), `slopeHut` (Zbocze — chata, which Las — rozstaje opens),
  `wastelandWreck` (Pustkowie — rozbity wóz, which Zbocze — chata opens), both measured with the cook,
  the four order maps of the craftsman, each
  opened by Zbocze and each followed by its rung: `forestGlade` and `forestGlade2` (Las — polana and
  II), `slopeScree` and `slopeScree2` (Zbocze — rumowisko and II), `slopePass` and `slopePass2`
  (Zbocze — przełęcz and II), `forestWolfTrail` and `forestWolfTrail2` (Las — wilczy trop and II);
  `forestSaplings` (Las — młodnik), an order map of the craftsman too, which Las — polana opens, which
  stands right after Las — polana II and has no rung, the first wall that asks for a dish; the
  two maps with ore of the craftsman, `slopeGully` (Zbocze — żleb, which Zbocze opens) and its rung
  `slopeGully2` (Zbocze — żleb II);
  `slopeAlp` (Zbocze — hala), an order map of the mage, which Zbocze opens and which has no rung, the
  second wall that asks for a dish;
  the three maps with a furnace of the craftsman, `slopeFurnace` (Zbocze — stary piec, which
  Zbocze — żleb opens), `slopeLong` (Zbocze — długi stok) and `slopeForge` (Zbocze — kuźnia pod
  granią), both of which Zbocze — stary piec opens;
  then `forestLair` (Las — matecznik), `forestRavine`
  (Las — jar, which Las — wataha opens, as it opens Las — matecznik), `deadZone` (Martwa strefa, which
  Las — jar opens), `deadZone2` and `deadZone3` (Martwa strefa II and III), `forestRavine2` and
  `forestRavine3` (Las — jar II and III), `forestPack2` and `forestPack3` (Las — wataha II and III), `forestUprooted` (Las — wykrot, which Las — wataha opens, the cook's map);
  last the five maps for a mage with the things of the craftsman: `forestHunt` (Las — naganka, which
  Las — wataha III opens), `forestThreeBears` (Las — trzy niedźwiedzie) and `wastelandHush`
  (Pustkowie — głusza), both of which Las — naganka opens, `forestHides` (Las — łowisko, which
  Las — wataha III opens too) and `slopeBlizzard` (Zbocze — zamieć, which Las — łowisko opens),
  named as the game shows them. An identifier that ends in a number is a rung, opened by the map of the
  same identifier with the number before it (`forestDeep2` by `forestDeep`, `forestDeep3` by
  `forestDeep2`); the game composes its name from the first map of its line, a space and the Roman
  numeral (D-465).
- `--program <id or path>`: an identifier of the reference programs (`npm run --silent balance -- programs`
  lists them), or the path of a program file of the game's shape.
- `--seeds <list>`: a range `1-500`, a list `3,7,12`, or both `1-5,9`. Default `1-100`; `trace`
  takes one seed, default 1; `progression` defaults to `1-500`.
- `--tuning-seeds <list>`: for `progression` with `--maps` only, seeds written as `--seeds` takes
  them. The maps of `--maps` and the maps that open them are measured on these seeds, each with the
  character the maps before it give, measured on `--seeds` (below, "The short check of a new or
  changed map").
- `--chest <pairs>`: the pieces in the chest at the start, as `stick=12,berry=3`. `sweep`, `trace`
  and `loop` take the chest only from this flag; `check-map` takes it from each program's take list.
- `--practice <pairs>` and `--ranks <pairs>`: the practice of the character's skills and the bought
  ranks of the branches, as `smallItemGathering=80` and `keenEye=3`. The character is the one the map's
  data name, and a skill or a branch of a skill that its archetype lacks stops the command.
- `--gear <pairs>`: the gear the measured character holds at the start of each map run, as
  `mainHand=stick`: a slot and an item that fits it. `sweep`, `trace`, `loop`, `check-map` and
  `progression` take it; a slot the game lacks, an item it lacks or an item that does not fit its slot
  stops the command. With no flag the new character's gear is empty, so a stick of a take list goes to
  the main hand at its first strike. In `progression` it is the gear the character holds before the
  gear its program names is put on (below, "What a reference program names").
- `--overlay <files>`: overlay files laid on the game's data for the measurement. Repeat the flag or
  list the files with commas.
- `--cap <minutes>`: game minutes after which a map run is given up.
- `--hours <list>`: real hours of the loop's readings, as `8,24,72`.
- `--no-resurrection`: the loop starts with every use of the team's resurrection spent, the uses returning as in the game.
- `--player <id or path>`: a player description. The identifiers are `edge-daily-best`,
  `edge-daily-decent` and `edge-daily-decent-stock` (the files of `balance/players/`). A description
  may name the gear the mage starts with, as `"gear": {"mainHand": "stick"}`: the game's own act puts
  each piece on from a chest that holds exactly those pieces, and a slot the game lacks or an item
  that does not fit its slot stops the command. Without `gear` the mage starts with empty gear.
- `--maps <list>` and `--programs <list>`: narrow the rows of `check-map` (maps an overlay adds)
  and of `progression` (maps of the game, as `forest,forestDeep`).
- `--thing-program <id>`: for `progression` only, the reference program that holds the thing the
  walls named by `--maps` ask for; it adds the comparison of each of those maps (below). It needs
  `--maps`, and stops the command where it is no reference program, where `--programs` leaves it
  out, where `--programs` holds no other program, or where it is written for another archetype than
  the one that measures a wall of `--maps`.
- `--holder-programs <ids>`: for `progression` with `--thing-program` only, identifiers of the reference
  programs that hold the thing too, as a list. They stay among the programs of the check and of every
  measurement, and are left out only of the row without the thing (below). The command stops where one
  of them is no reference program, where it is the thing program, where `--programs` leaves it out, or
  where no program besides the thing program and these is left for that row.
- `--full`: for `progression` only, takes no value: the full measurement (below, "The quick and the
  full measurement"). Without it the measurement is the quick one. With `--maps`, the maps named alone
  are counted in full (below, "The full measurement in groups").
- `--saved <dir>`: for the quick `progression` only, the directory of saved results (below, the same
  section). It does not go with `--full`.
- `--jobs <N>`: for `check-map` and `progression` only, the number of threads the measurement counts
  on, a whole number of 1 or more (below, "Threads").
- `--out <path>`: writes the result to that file and prints nothing (for `programs`, a directory).

## Overlays

An overlay is a JSON file that changes the game's data in memory for the time of one measurement,
and leaves the game's data files untouched. Its keys name tables of the game's data: `MAPS`,
`BALANCE`, `ITEMS`, `CAMPFIRE`, `FURNACE`, `CREATURES`, `SKILLS`, `BRANCHES`, `ACTIONS` and
`TRAITS`. Its values merge into the table deeply: a number changes in place, and a new key of `MAPS` adds a map.
A `description` text is allowed and is not laid.

`balance/overlays/example.json` is an example: it adds the made-up map `sampleMap`, named „Mapa
przykładowa”, which opens after `forest`, and changes nothing else. The overlay is checked whole before anything is laid. A key that
names no table, a table that is not an object, or a file that cannot be read stops the command with
nothing changed.

**The limit.** An overlay changes data, not the game's code. A map that needs a new kind of
condition, or an item with an action of its own, needs code of the game, and an overlay cannot add
it. A value that a module of the game reads once when the module loads escapes the overlay too: the
module keeps the value it read. If a laid number seems to have no effect, suspect this limit before
the numbers.

## Checking a map before a package is defined

Every map goes through this check before a package is defined.

1. Write the map as an overlay file: a new key of `MAPS` with the map's numbers. Keep the file where
   you work, under `.runs/`, which git ignores.
2. Run the check:

   ```sh
   npm run --silent balance -- check-map --overlay .runs/<name>.json
   ```

   It prints one row for each map the overlay adds and each reference program (78 programs; about 1
   minute 20 seconds for one map on 19 threads was taken with the older set of 42). Narrow it with
   `--maps <id>` and `--programs <id,id>`, or write the table with `--out <path>` outside the tracked
   files.
3. The columns are: the map's name in the game's data, the program's label, the share solved on
   seeds 1-500, the median game minutes of the solved runs, the deaths by cause and the runs at the
   cap, and the earning loop over 24 real hours on seeds 1-100, the loop starting with the full
   number of uses of the resurrection: pieces taken from the chest per map run, pieces put into it
   per map run, and the share of map runs that end in death. The label is `P1`, `P2`... : the program's number in the list that `programs` prints, the
   same whichever programs `--programs` narrows to. The table shows no condition, action, rule or
   identifier of any program, because an identifier can state the rules of its program in other
   words: the person who plays the game gets this table, and the programs and the key from label to
   identifier stay with the agent. A row reads:

   ```
   | <map name> | P<n> | <share> % | <minutes> | <cause n, cause n> | <runs> | <pieces> | <pieces> | <share> % |
   ```

   Every row runs with the skills of a new character of the map's archetype (`measuredBy` of the
   overlay's row, the mage where it names none) unless `--practice` or `--ranks` say otherwise, and
   with empty gear unless `--gear` says otherwise; those flags apply to all rows alike. The gear
   reaches the sweep's columns (the share solved, the minutes, the deaths and the runs at the cap) and
   the earning loop's columns alike. A program that needs a branch of the skills measures near
   zero without it. Where the comment of a program in `tests/sim/reference-programs.mjs` says it
   depends on a branch, run it again with `--ranks` and `--programs <identifier>`, and tell the
   person only that the row was measured with the skills the program needs. Name no branch, no
   skill and no rank to the person, who is not to learn which of the character's skills passes a
   map. That sentence keeps a row near zero from reading as "the map cannot be passed". `check-map`
   reads nothing of what a program names for `progression` (below, "What a reference program names"),
   so a passive branch of a program is given with `--ranks` and its gear with `--gear` here too.
4. The programs in the table are the reference programs. Beyond them, the agent tries to write a
   program that passes the map without the thing the map asks about, for example a map that asks for
   defeated wolf attacks, with a program that avoids the fights. Write each attempt as a file of the
   game's shape under `.runs/`. To see the shape, run `npm run --silent balance -- programs --out
   .runs/<dir>` and copy one of the files written there. Measure the attempt with the overlay and the
   map it adds:

   ```sh
   npm run --silent balance -- sweep --overlay .runs/<name>.json --map <map id> --program .runs/<attempt>.json --seeds 1-500
   ```

   A file that is no program of the game stops the command with its reason. The attempts' programs
   stay with the agent: they go into no table and no request for the person. Their results go to the
   person: for each attempt a row like the table's, with the share solved, the median minutes and
   the deaths by cause, under a neutral label of its own (`A1`, `A2`...), never under the file's
   name or a word of what the attempt does.

## Measuring whether each map can be solved with what the maps before it gave

The progression never requires the player's absence (D-438): each next map can be solved with what
the maps before it gave, with no earning loop. `progression` measures that for the maps of the game:

```sh
npm run --silent balance -- progression --out .runs/<name>.md
```

It measures the reference programs on each map on seeds 1-500, the map counting by its best
program, the one that solves the largest share of the seeds among the programs written for the
archetype that measures it and for that map or a map before it in the order of the data (D-427, D-438,
below, "What a reference program names"), a draw going to the fewer median game minutes and then to the
earlier place in the list of programs. A program written for a later map counts for nothing on the map:
neither as its best program nor in what the map gives the maps after it; the full measurement measures
and prints it there all the same, and the quick one does not play it there.

The archetype that a map's data name (`measuredBy`), the mage where they name none, measures the map,
and the conditions of the map are checked with its character. Another archetype measures the map beside
it where the map opens a map that the other one measures, since the two are compared with one character
(D-448), or where a program of the other one is written for the map. So the craftsman measures, beside
the mage, a map that opens a map of his or has a program of his. Each of the two has its own best
program, practice and stock. The tables show the character of the map's data, and a line under the
first one names the maps each other archetype than the mage measured, with his best share where the
tables show the mage's:

```
Measured with the craftsman: Zbocze (beside the character of the tables, best share 22 %), Las — polana.
```

The cook measures four maps alone, Las — rozstaje, Zbocze — chata, Pustkowie — rozbity wóz and
Las — wykrot, and beside the mage Las — głębiej, which opens Las — rozstaje, and Las — wataha, which
opens Las — wykrot and for which a program of his is written. What only the cook measures gives nothing to a measurement with
another archetype, while the cook takes the stocks of every map before his (D-982). On Las — rozstaje
his best program solved 84 % of the seeds 1-100. With the opener's character it solved 29 %, against
68 % of the cook's best program on Las — głębiej, so the map is harder than its opener.

Each map is measured from the state the maps before it give. The maps before a map are those that
stand before it in the order of the rows of
the game maps' data, `src/browser/sim/data/maps.ts`, whether they open it or not (D-438), so Zbocze
stands before Las — matecznik, Las — jar and Martwa strefa though it opens none of them. The state is
built through the game's own functions: the practice that the first solvings of those of them that the
same archetype measures pay it, each by its best program of that map (the median of its solved runs),
summed, so the craftsman never gets the mage's practice; the ranks bought from
that practice, as far as it reaches, of the branches that open an action the measured program's
rules use and of the passive branches it names; and the stock of the program's take list with one
piece of each item of the gear it names, brought out by manual runs of the solved maps before it
within the chest's capacity, counted. The gear it names is then put on from that stock, and a map run
starts with the take list packed from what stays, up to the height of the character's backpack, which
the item worn on „Plecy” raises, as the program's gear or `--gear` may give it (D-64). Each of those
manual runs is made on a map by the character of the measured archetype where that one measures the
map, and else by that of the map's data, each with its own practice and best program of the map. A map
that the mage does not measure gives the mage nothing but the materials taken by extraction alone
(D-438, D-982; below, "The ore brought from home"). The instrument gives each
archetype at most one thing of itself, which no run brings out: one stone to the craftsman for his
flint where no map before the measured one lays stone, and one lantern to the cook on every map
(D-1098). A further lantern on a list is made from its ingredients in the stock. The stock is what
that best program brings out of the map, not what a player
with another program could bring; where it brings out none of an item the measured program takes, the
stock ends "not gathered in full" after 100 runs, and the row is measured with less than a generous
state, so a failure on it does not yet say the map needs a loop. The character that brings out the
stock and the character that is measured buy ranks from the same practice, so its points are spent
twice, once for each. The first map has no map before it, so a program that takes from the chest goes
in with none of it, and puts on none of the gear it names. A manual run pays no practice and its death
is not settled. A passive branch, one that opens no action, that a program needs and does not name, as
its comment may tell, is not bought: read such a row as measured without it.

### What a reference program names

Every reference program names the map it is written for in `REFERENCE_PROGRAM_MAPS` and its archetype
in `REFERENCE_PROGRAM_ARCHETYPES`, two exports of `tests/sim/reference-programs.mjs`, by the program's
identifier. The map is the first, in the order of the rows of the game maps' data, that the program was
written or needed for (D-427). A new reference program gets its line in both in the same change;
`progression` refuses a program it measures whose map the game's data lack, and a test of the balance
part fails for a program with no line. In `progression` the program counts for its archetype alone, on
that map and on every map after it in the order of the data, so a program written for a later map never
makes an earlier map look easy, and a map an overlay adds, which stands after every map of the game,
counts every program of the archetype. The reference program written for „Zbocze — stary piec” is
`slopeFurnaceSword`, of the craftsman: he goes in with the pickaxe, stones to sharpen it, the rope of
the sword, sticks and berries, keeps the furnace burning and makes the sword at it. Those written for
„Zbocze — długi stok” are `slopeLongSwords`, with the pickaxe, and `slopeLongIronSwords`, the same
program with the iron pickaxe: he camps by the ore, sharpens the pickaxe and makes two swords at the
furnace, one after the other. The one written for „Zbocze — kuźnia pod granią” is `slopeForgeArms`: he
brings twelve pieces of ore and the rope of the sword, lives at the furnace, takes the hides of the
wolves that attack him there and makes a sword and a breastplate. Those written for „Las — młodnik” are
one idea with and without a dish, both with a flint and no clothes: `forestSaplingsRopes` brings
fourteen sticks and lives on the berries of the map, and `forestSaplingsSoups` brings ten sticks and
four berry soups and seeks no berries while one is left. A comparison of that map with and without its
thing names `forestSaplingsSoups` as `--thing-program`. Those written for „Zbocze — hala” are one idea of
the mage in the same way, both with no clothes and the same branches: `slopeAlpLanterns` brings nothing
and lives on the berries of the map, and `slopeAlpSoups` brings four berry soups and seeks no berries
while one is left. A comparison of that map names `slopeAlpSoups` as `--thing-program`.

The cook has six programs. `forestDeepSoup`, written for „Las — głębiej”, lights with the lantern, keeps
one berry soup cooked and fights the foxes that attack there. `forestCrossroadsSoups`, written for „Las —
rozstaje”, takes two lanterns, stores seven soups by its campfire and only then goes to those it feeds
(podopieczni), the wanderers of that map, whom it feeds again whenever one of them falls below 45 satiety
(the condition „Sytość podopiecznych”). `slopeHutTwoDishes`, written for „Zbocze — chata”, takes two
lanterns and twelve sticks, wears the cap and the leggings of fiber and the leather tunic enchanted with
`warmth`, and names the branches `keenEye`, `quickMeal`, `extraPortion` and `neatConstruction`: by a
campfire where sticks and mushrooms lie it cooks two dishes on the spot, „grzyby z jagodami” and „zupa
jagodowa”, stores both, and only then goes to the residents and feeds each the mushrooms first and a soup
after them. `wastelandWreckPemmican`, written for „Pustkowie — rozbity wóz”,
takes a lantern, two portions of „pemikan” and twelve sticks, wears the leather tunic enchanted with
`warmth` and names `keenEye` and `quickMeal`: it gives each trader one portion, and the cook himself lives
on the berries of the map. `forestPackCook`, written for „Las — wataha”, is the camp of
`forestDeepSoup` that also carries out the hides and the fangs the wolves leave, since the knife, the
shield and the clothes of `forestUprootedMeat` are made of them. `forestUprootedMeat`, written for „Las —
wykrot”, where nothing but the wolves gives meat for the two lynxes, dresses each wolf's carcass, takes the
hide and the fang out after each dressing, keeps the stock of sticks small, warms itself below 35.5 °C,
feeds the lynxes early and dries a piece of meat for itself alone, since the lynxes eat the meat raw.

A reference program names the passive branches, the gear and the enchantments it needs in
`REFERENCE_PROGRAM_NEEDS`, another export of the same file, by the program's identifier; the program itself
stays a program of the game:

```js
export const REFERENCE_PROGRAM_NEEDS = {
  <program identifier>: {
    branches: ["<branch id>"],
    gear: ["<item id>", "<item id>"],
    enchanted: { "<item id of the gear>": "<flame or warmth>" },
  },
};
```

A program that needs none of these has no entry, and each key may be left out. `progression` alone reads
it. Before any measurement it refuses an entry of no reference program, a branch or an item the game's
data lack, and gear that the slots of a character cannot hold at once, such as two items of one hand,
more items of the pockets than there are pockets, or an item that fits no slot. It refuses too an
enchantment of an item outside the program's gear, and one a mage at the first level cannot put into
the item: it puts `flame` into a weapon and `warmth` into a piece of clothing, and neither `ember` nor
`frost`, which branches open (D-794).

- **Branches.** The passive branches named are bought with the game's `buyBranch` in one pass with the
  branches that open an action of the program's rules, in the order of the branches' data, each branch
  rank by rank as far as the practice reaches: its points, and the tiers its levels open (D-494). So a
  branch that stands earlier in the data takes the points of its skill first, also from a branch that
  opens an action.
- **Gear.** The stock is brought out for the take list with one piece of each item of the gear added,
  an item named twice counted twice (D-477). After the stock, each item is put on from the chest with
  the game's act of the screen Postać, `putOnPiece`, in the order of the list: into the slot it fits,
  an item of a pocket into the next empty pocket, of a kind kept piece by piece the piece that came
  first, with its numbers and wear (D-474). An item the stock lacks leaves its slot as `--gear` gives
  it, and nothing is added for it. A slot that `--gear` fills and the program's gear fills too takes
  the piece of the stock, and the piece of `--gear` goes back into the chest, from which the take list
  may take it; an item of a pocket stays in the chest where `--gear` leaves no pocket empty. The trip
  plan then takes from what stays in the chest. A stock that lacks a piece of the gear is one "not
  gathered in full".
- **The craftsman's things.** A program gets a thing that only the craftsman makes, such as a club or
  a leather tunic, by naming it in its gear or on its list „Zabierz”; nothing else of the program or
  of `REFERENCE_PROGRAM_NEEDS` is needed (D-477). The instrument gathers no such thing: the stock
  aims at its ingredients by the recipes, down to things of another make, and after the stock runs the
  instrument makes the thing from them, before it puts the gear on, with the numbers of the middle of
  its kind, with no branch and no chance. A stock short of an ingredient gives no thing, and the slot
  stays empty. A craftsman's character gets its things so on every map, save a thing made at a
  place of work (below), from the stock and, for a flint, his one stone. The mage gets them only on
  the maps that stand after the craftsman's meeting map in the order of the maps' data: on that map and before it the instrument neither gathers for the thing
  nor makes it for him, and its slot and its entry of „Zabierz” stay empty (D-438). The comparison of a
  map of the mage with its opener takes the opener's stock, so it goes without the things where the
  opener is the meeting map or stands before it. A thing made at a place of work, as the sword at the
  furnace, is made from the stock, for either archetype, only on the maps that stand after the first
  map with that place, today „Zbocze — stary piec” (D-1001). `balance/craftwork.mjs` reads from the
  data which items these are and which map is the meeting map.
- **Dishes.** A dish on the list „Zabierz”, such as the berry soup, is made for the stock too (D-1292):
  the stock aims at what its portions are cooked of by the game's data, three berries for a soup, and
  after the stock runs the instrument makes one portion for each portion of ingredients, with no branch
  of the cook, no chance and no campfire. A stock short of an ingredient gives that portion not. It does
  so only on the maps that stand after the cook's meeting map, „Las — głębiej”, in the order of the
  maps' data: on that map and before it a dish leaves the list of a program of the mage and of the
  craftsman, and stays, uncooked, on that of the cook. The list of what does not go into a map (D-187)
  binds the entry alone, so the berries of a soup are brought out and used also for a map that lets no
  berry in.
- **Meat.** Where the list a stock is to bring out asks for meat, itself or as an ingredient of a
  dish, as „pemikan” does, the meat counts as the carcasses of the one kind that gives the fewest
  pieces of it, today the wolf's, by the numbers the game's data give „Opraw”, rounded up, with no
  branch and no chance (D-1352), so a map whose creatures leave only the bear's carcass gives no meat.
  A stock run of a candidate that is measured with the cook, and whose map has a creature that leaves
  such a carcass and does not suppress the dressing (D-120), brings that carcass out beside what the
  list „Wynieś” of its program names, and the instrument dresses the carcasses of the stock into meat
  before it cooks a dish. The runs of the supplier of a fed attempt bring such carcasses out by the
  same rule for the meat of the list, and beside them for the meat that the program of its candidate
  takes on its own list „Zabierz”, itself or as an ingredient of a dish, up to the fill target,
  whatever the measured list asks for. Save for that supplier, a list that asks for no meat in either
  way is brought out as if this rule did not stand.
- **Things of ore.** A map whose data carry `withoutOreThings` (`forestPack`, `forestLair`,
  `forestRavine`, `deadZone` and their rungs) does not count them (D-438, D-982), whatever archetype
  measures it: every material taken by extraction alone and every thing made from one, directly or
  through other things, leaves the gear and the list „Zabierz” of a program, with its enchantment, and
  the chest that the stock brought out. A comparison of a map with its opener (D-448) where either of
  the two carries the mark takes them out on both.
- **Enchantments.** A thing the instrument made from the stock and put on takes the power
  `enchanted` names for it, as a mage at the first level puts it: with the base numbers of the game's
  data, no branch and no chance, through the game's own function (D-794). Each enchantment uses up one
  wolf's fang of the stock, so the stock aims at one more fang for each, beside the ingredients of the
  things, and counts apart the fang a recipe asks, as that of the fang knife. Without a fang in the
  stock there is no enchantment, and the program goes with the same piece unenchanted; the stock is
  then "not gathered in full". Nature energy is no part of the stock. Where the thing leaves the gear
  and the list, its enchantment and fang leave with it. A thing the stock did not give, such as one
  `--gear` puts on, is not enchanted by a map run of the measurement. Under the sentence of the first
  table, a line names each thing worn enchanted, with its map and the program's label. The order maps
  of the craftsman are measured without enchanted things: their programs name no `enchanted`.
- **Stock runs.** The runs that bring out a stock, those of a supplier among them, wear the gear
  `--gear` gives, not the gear the program of their map names, and buy the branches it names. One
  exception: a run of the candidate in a fed attempt (below) goes with the craftsman's things and the
  dishes its program names, made from the chest and enchanted where it names an enchantment and the chest holds a
  fang; a mage's candidate only where its map stands after the meeting map, and a thing made at a place
  of work, for either archetype, only where its map stands after the first map with that place (D-1001).

The command `programs` lists the programs alone and shows nothing of what they name.

The stock of a take list may also be fed (D-477). The one-map runs above come first: the stock is the
complete one with the fewest runs. Their runs bring out all that the program's list „Wynieś” names, so
hides and fangs no list asks may fill the chest before the list is in it. Where no such first attempt
completes the list, each candidate whose chest came to be full at the end of its attempt, with no
free place left in the game's chest, gets a second attempt from an empty chest whose runs bring out
only what the chest lacks, as that of a player who shortened „Wynieś” (D-952): the chest, once the
run's program took its things, against the list and that program's list „Zabierz” added together,
counted anew at each run. Only where no attempt from an empty chest completes the list, a candidate
whose map lays, at a density above 0, an item of the list that the nearest one-map attempt holds fewer
of than the list asks, or whose best program makes and brings out such an item that no map lays at a
density above 0 (the bandage of Las — wyręb II), and whose own best program took its stock from a map (its supplier), gets one
more attempt. In it the supplier's best program fills the chest before each run of the candidate, up
to what the candidate's own stock held of each item its best program takes, a craftsman's thing of its
list or its gear and a dish of its list counted as their ingredients. The candidate's best program then
runs, with the craftsman's things and the dishes it names made from the chest, and at the end the
supplier fills the chest with the
rest of the list's items, and with the candidate's own items that the supplier's map lays, since its
runs eat of them, up to the count the list asks. Every run of a fed attempt, the candidate's and the
supplier's, brings out only what the chest lacks, once the run's program took its things, of the list,
the fill target and the supplier's list „Zabierz” added together (D-952), so that the list is not used
up and the rest stays on the map; the list and the fill target count as their raw ingredients, a list
„Zabierz” as it is written. Each of these fills and runs is at most 100 runs; the runs of the candidate
and of the supplier count together in the attempt's runs. A supplier is never fed itself, so an attempt
is one level deep. Runs of a fed attempt pay no practice and their deaths are not settled, as in the
one-map attempts. The attempt replaces the stock only where it is strictly better: complete first, then
fewer runs, else more pieces of the list. This is how the bandage, which no map lays, reaches a take
list that asks for it: the best program of Las — wyręb II makes it of the moss of its map and brings it
out, and its supplier fills the chest with the berries and sticks that program takes. A best program of
Zbocze that cannot live through its runs from an empty chest brings the stone out the same way, in runs
the sticks and berries of its supplier keep alive.

**The ore brought from home.** In a measurement with the mage a list that names a material taken by
extraction alone, or a thing made of one, is brought out in two parts (D-956): the materials, from the
maps before the measured one that are measured with another archetype, lay them and can be solved,
with a character of that archetype, and the rest from the sources of the rest. With the craftsman the
same is done for the list of a program whose own map lays none of the ore it takes, such as that of
`slopeForgeArms`, on whatever map the list is brought out; every other list of his is brought out whole.
Each run of such a map for
the ore starts anew with the stock brought out for it in its own measurement, where that stock was
complete and came from a map that its archetype can solve; the bound of stock runs holds the runs for
the ore alone, the runs of the first part are counted as those times one more than the runs that stock
took, and the sentence under the first table says how many of them went into the supplies. Only where its
own stock was not complete is such a map run as the other candidates are, and fed, if at all, only by
a supplier that the same archetype alone measures. The stock keeps of the first part those materials
alone, up to the count the list asks; it is complete where both parts are, its runs are the sum of
both, and the sentence under the first table names the maps of both. A known limit: where a map of
the mage is a candidate in a later map's stock and its best program takes a thing of ore, its stock
runs go without that thing. The mage's reference programs that take things of ore are the four that fight
with the sword and the breastplate: `forestHuntSword`, `forestThreeBearsSword`, `wastelandHushSword` and
`forestHidesCarrier`.

The first table is the map check's without the earning loop's columns: the map, the program's label
(`P1`, `P2`..., the key to it is `programs`), the share solved, the median game minutes of the solved
runs, the deaths by cause and the runs at the cap. The quick measurement gives it one row a map, the
best program's, and the full one a row for every map and program. Under it stands one sentence that
says with what each map was measured and how many manual runs its stock took.

Then comes a second table, with a row for each map whose rows the first table holds, every map of the
game or those `--maps` names: the map, its best share
(`Best share`), whether it can be solved, its opener, the opener's best share, the map's best share
with the opener's character (`Best share with the opener's character`), and `Harder than the opener`.
The opener's character is the one the measurement builds for the opener, of the archetype the map's own
data name: the practice and ranks from the maps before the opener, and its stock. So for an order
map of the craftsman that Zbocze opens the opener's best share is the craftsman's on Zbocze,
which the first table shows of the mage. The two shares of a map stand side by side: `Best share` is
measured from the maps before the map, and the verdict reads only the share with the opener's
character against the opener's best share. A map that no map opens, as Skraj lasu, has dashes in the
four cells of the opener, the verdict's included.
Both tables go to the person as they are, and name no condition, action, rule, skill, branch, rank or
item. A map can be solved where its best
program, with the character built from what the maps before it gave, solves one seed or more of
1-500. A map is harder than the map that opens it where, measured with the opener's character, its best
program solves a smaller share of the seeds than the best program of the map that opens it does (D-448).
Every `no` there is a failure, save `Harder than the opener` of a map that D-448 excepts.

A map fails too where its best program has a rule whose action a branch opens that the character built
for the map did not buy, whether or not that rule fires in a map run (D-488): the rule does nothing, so
the program is measured weaker than it is written. The check reads the content of the program and the
ranks of the character, for each map of the second table, and needs no map run of its own. Under the
second table the command always prints one line with its result, the maps checked and the maps that
failed, named, and no branch or skill:

```
Every rule of the best program usable by the character built for its map: 53 maps checked, none failed.
```

A failure names the maps, as `1 failed: Las — matecznik`. Every map named there is a failure, as a
`no` of the second table is.
Read the share of each map's best
row from the table. A failure of the best program says the map needs an earning loop; a pass can
let through a map that a player without an equally good program passes more rarely.

`--maps` and `--programs` narrow the rows; a map measured alone still goes through every map that
stands before it in the order of the data, and the best program of each is picked among the programs
named that count on it. So `--programs` makes a run that is no cut of the whole table. A map the game's
data lacks, a program that is no reference program, and programs none of which counts on a map
measured with the archetype of its data, which the refusal names, stop the command before any
measurement. Where `--programs` holds no program of the other archetype on a map that its measurement
of a map needs, that archetype is left out of that map with no word.

### Comparing a wall with and without its thing

A wall is a map that asks for something new that improves the result (D-448). To see what that
thing gives, name the walls and the reference program that holds the thing:

```sh
npm run --silent balance -- progression --maps forestRavine --thing-program <id> --out .runs/<name>.md
```

Under its two tables and the line under them the command then prints a third, with two rows for
each map of `--maps`: first the best of the programs other than the one named and the holders named
with `--holder-programs`, of those that count on the wall, then the program named, whatever map it is
written for, each by its label alone. The command stops before any measurement where no program of the first row counts on a wall.

The holders are the other reference programs that hold the thing the wall asks for as well: the
content of a program does not say whether it holds a thing, so the caller names them. A holder stays
among the programs of the check and of every measurement, so the wall's character and the best programs
of the maps before it stay as they are; it is left out only of the first row. A holder that the caller leaves
out of the list stands in the first row, and the labels under the table show it.

A reference program that holds a thing or a spell, written to compare a map with and without it, for
Martwa strefa or for a map added after it, is built on a base program, the one without it, by one rule
that covers both cases, with no exception: a rule that takes time from survival, such as making an item,
gathering for the thing or dressing outside combat, stands below every group of the base program; a rule
that is itself survival thanks to the thing or the spell, such as a strike with the club in combat or
„Otul” against the cold, stands in its survival group above the base counterpart. The rule binds the
programs written for such a comparison alone, so that its two rows differ by the thing and not by the
order of the groups, which keeps the comparison fair; another reference program orders its groups as it
needs to solve the map. The reference programs written before the one of Martwa strefa, such as
`ravineClub` and `forestSettledWrap`, stay as they are.

Where the task of a wall asks for it, the tables of the comparison in the description of its request for
the merge name in each row, beside the label, the thing the row holds or lacks, such as the spell, the
club or the bandage, so the reader sees what the rows differ by. This is an exception, for those tables
alone, to the rule above that names no skill, branch or item. The instrument's printed tables keep the
labels alone, since the instrument does not know which thing a program holds.
Both rows are measured with the character the check built for that map, its practice, the ranks each
program buys from it and the gear it names, put on from its stock, on the check's seeds, and both take the stock of their program from the
candidates of the check: the maps that stand before the wall in the order of the game maps' data and
that can be solved, each run by the archetype that the stock of the wall's character takes it with and
with that one's best program (D-468, D-982). So the two rows are what the full measurement's
first table prints of those two programs on the map, each on every seed, in the quick measurement too.
A map that no program counting on it solves is no candidate, also where a program written for
a later map solves it, since the stock is brought out by manual runs of solved maps alone, and no map
that stands after the wall is one. So a run that names only
`forestRavine` measures every map that stands before Las — jar in the data and then Las — jar, and
prints the rows of Las — jar only. One sentence under the third table names, for each row, the maps its
stock came from and the manual runs that the stock took; where a fed attempt gave the stock, it names
the map and the supplier that fed it. The comparison is no requirement of the game (D-449): it goes
into the request for the merge as a table, and nothing is tuned to it.

## The quick and the full measurement

`progression` makes one of two measurements (D-980):

| | Quick, the default | Full, `--full` |
|---|---|---|
| Plays | on each map the programs that count there; one stops only once it could no longer match the best share, were it to solve every seed left | every program to the last seed, on every map or on those `--maps` names |
| First table | one row a map, its best program | a row for every map and program |
| Fingerprint lines | on standard error, before it counts | under the tables, in the result |
| Saved results | takes and writes them with `--saved` | takes none and writes none; `--full` with `--saved` is refused |

On one commit both give the same second table, sentence on the stocks, line of the rules and best row
of each map, to the character. The best program of the quick one has every seed counted, a program
that can still draw plays on, and a map nobody solves is counted whole. With `--thing-program` both
rows of each wall are counted on every seed.

### The full measurement in groups

A full measurement of every map is divided into groups of maps, counted side by side on GitHub, one
run a group (D-980, D-1030). With `--full --maps <list>` every program plays to the last seed on the
named maps alone, and every other map the run needs is counted as in the quick measurement. The run of
a group prints the rows of its maps and its own fingerprint lines. Without `--maps`, `--full` counts
every map in full in one run.

- **Dividing.** A group is any list of maps, written as `--maps` takes it. The groups together hold
  every map of the game exactly once. A run counts the maps before its own in the quick way, also
  those of the other groups.
- **Balancing.** The number of pairs of a map and a program does not foretell the time, so balance the
  groups by the times of the last measurement in groups ("Timing").
- **Checking.** Before ordering, run this from the root of the commit to be measured, with one list a
  group as its arguments. All three lists it prints must be empty:

  ```sh
  npm run --silent build
  node --input-type=module -e 'import {MAPS} from "./dist/browser/sim/data/maps.js"; const named = process.argv.slice(1).join(",").split(","); const all = Object.keys(MAPS); console.log("missing", all.filter((m) => !named.includes(m)), "twice", named.filter((m, i) => named.indexOf(m) !== i), "unknown", named.filter((m) => !all.includes(m)));' <list> <list>
  ```

### Saved results

With `--saved <dir>` the quick measurement takes a result from the directory only where the
fingerprint of everything it was counted from agrees: the code of the game a map run loads, the code
of the instrument, the game's data after the overlays, the program, the seed and the starting character
(D-981). A changed map or program leaves the results that used neither in use; a change of comments
alone in a loaded file counts as a change of code. The two exceptions are the file of the game's maps
and a file of plain data that it alone loads, such as the rows of the order maps: while the maps' file
is plain data, both count by the values of the maps a run used. A damaged or cut record counts as
absent. After the
measurement one line on standard error says what was taken and counted:

```
balance: saved results: map runs 341870 taken, 0 counted, 0 of those not saved; stock attempts 7111 taken, 0 counted, 0 of those not saved
```

A second measurement of an unchanged tree with the same flags counts nothing, unless a number of unsaved
ones stands above zero, which says that the game began to read something the fingerprint does not
cover. The instrument makes the directory and refuses a path that cannot be one. It holds one
`<key>.record` file a start, the file last-best.json, a hint for the order of play alone, and a `.tmp`
file where a write failed. The instrument deletes nothing there; deleting the whole directory is always safe.

The saved results and the files of full measurements are shared by all worktrees and lie in the main
checkout, under its ignored `.runs/`: `.runs/pomiary/saved/` for `--saved`, and `.runs/pomiary/full/`
for the full ones, each named with the commit it was measured on, `progression-<commit>.txt`, and for
the files of groups `progression-<commit>-<group>.txt`, where `<group>` tells the groups of one commit
apart, as `1` to `4`. The files of all groups of one commit stand there together and are one full
measurement. From any
worktree the main checkout is the parent of the common git directory:

```sh
main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
npm run --silent balance -- progression --saved "$main/.runs/pomiary/saved" --out .runs/<name>.md
```

A full measurement is counted on GitHub and its file, or the files of its groups, are copied into
`.runs/pomiary/full/` (below, "A measurement on GitHub").

### Fingerprints

Both measurements give two lines, `Fingerprint of the game: <digest>` and
`Fingerprint of the instrument: <digest>`. The first covers the game's code a map run loads, its data
after the overlays, the programs measured and the choice of maps, programs, seeds, tuning seeds, gear,
thing program and holders; the second the code of `balance/` and the version of Node.js. The number of
threads is in neither. Where one cannot be made, its line says `No fingerprint of ...`, why, and that
the file cannot serve as the "before" of a rebuild. Two such lines are no agreement, also where they
read alike.

A result that the instrument cannot put into a fingerprint, or that read more of a map not played than
its fingerprint covers, is not saved, so it is counted anew each time. Four things no check of a run sees, so a full measurement
stands behind them:

- code of the game that computes a value from `MAPS` while it loads and keeps it, or reads only the
  list or the number of the maps (a test of the balance part fails for such a loaded file);
- code that takes from another map's resources more than which resources exist, such as which map a
  resource lies on: the review of a change of the simulation holds this one;
- a build made in the same worktree while a measurement starts;
- a record and its digest edited by hand.

## Where a measurement is counted

A `progression` measurement is counted on GitHub by default, so that it takes no place on this
computer that the tests of other sessions wait for.

- It is counted on this computer where GitHub does not work, and where since the last measurement
  saved on this computer the code of the game a map run loads and the code of the instrument are the
  same and only maps or programs changed: the saved results then spare most of the count. Where you
  cannot tell, count on GitHub.
- A full measurement always goes to GitHub, and where GitHub does not work it waits for it.
- A measurement on this computer that runs longer than 15 minutes is stopped by the session and
  ordered on GitHub, where GitHub works.

`sweep`, `trace`, `loop`, `campaign`, `programs` and `check-map` are counted on this computer.

## A measurement on GitHub

The workflow `.github/workflows/measure-progression.yml`, started by hand alone, counts
`progression` on one Linux machine of GitHub, on 4 threads, for at most 6 hours. It takes no saved
result, so it counts everything anew. It measures the commit a branch of GitHub stands on, so commit
and push first. A branch that does not hold the workflow file is first merged with `main` and
pushed.

1. Order it. The one field, `flags`, takes the flags of `progression`, written as on the command
   line. An empty field is the quick measurement of every map. A typed `--jobs` replaces the 4
   threads, and `--out` and `--saved` are refused: the workflow names the result file itself.

   ```sh
   gh workflow run measure-progression.yml --ref <branch> -f flags="--maps <id,id> --tuning-seeds 1-100"
   ```

   The command prints the address of the run, whose last number is the id of the run. Where it prints
   none, take the run of your commit from
   `gh run list --workflow measure-progression.yml --branch <branch> --event workflow_dispatch --json databaseId,headSha,createdAt,status`.
   Several runs may go at once, and a new one stops none. The groups of a full measurement are such
   runs, ordered one after another on the same commit with no push between them:

   ```sh
   gh workflow run measure-progression.yml --ref <branch> -f flags="--full --maps <list of the group>"
   ```
2. Wait for it, in the background:

   ```sh
   gh run watch <id> --exit-status --interval 60
   ```

   It ends with a code other than 0 where the run failed; `gh run view <id> --log-failed` shows the
   message of the instrument.

   An agent of a task cycle that makes the change or a slice of it waits for a measurement only where
   it picks numbers by the result; the ordinary short check of a new or changed map before a merge is
   no such tuning. Otherwise the agent does not order the measurement: its report gives the flags and
   what the result has to show. The session that leads the work orders one measurement after the last
   slice that changes numbers, with the maps of all the reports in one `--maps` where the other flags
   are the same, and takes its result before the review of the whole change. Where a later fix
   changes these numbers, the measurement is made anew. What to do with a result stays as "The short
   check of a new or changed map" gives it.
3. Take the result:

   ```sh
   gh run download <id> --name progression --dir .runs/<folder>
   ```

   The folder holds `progression-<commit>.txt`, the result file as the instrument wrote it, and
   `.runs/<folder>/measurement.txt`, with the full identifier of the measured commit, the flags, the
   time of the measurement command and what the instrument wrote to standard error, where the quick
   measurement writes its fingerprints. Every run names its file alike, so take each group into a
   folder of its own.
4. A full measurement of every map, that is `--full` with no flag that changes what it counts, goes
   into the main checkout, and so do the files of groups that together hold every map, each under the
   name of its group, `progression-<commit>-<group>.txt`; any other run narrowed with `--maps` does not:

   ```sh
   main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
   cp .runs/<folder>/progression-<commit>.txt "$main/.runs/pomiary/full/"
   cp .runs/<folder of a group>/progression-<commit>.txt "$main/.runs/pomiary/full/progression-<commit>-<group>.txt"
   ```

## Adding a rung of the ladder

A rung is a game map that differs from the map that opens it by its numbers and by the look of its
scene alone — its layout of the landscape, its time of day and its weather — and that the ladder
mechanism makes from a row naming that map (D-448, D-464). It stands
in the game maps' data, `src/browser/sim/data/maps.ts`, or for a rung of an order map
`src/browser/sim/data/map-rows-orders.ts`, as a row of its own (D-464), and the game
takes everything the row does not give from the map that opens it, save the figure of an archetype,
which no rung carries (D-464). To add a rung:

1. Place the row in the order of the rows (D-466): right after the last map that the rung's opener
   already opens, and after the line of rungs that grows from that map. The line of rungs is the
   rungs that map opens, each followed by the rungs they open in turn. Where the opener opens no map
   yet, the row goes right after the opener.
2. The row names the map that opens it (`opensAfter`), gives its own layout of the landscape, time of
   day and weather (`layout`, `time`, `weather`, all three required; it cannot give the kind of
   place) and gives only the numbers in which it differs:
   the grid (`width`, `height`), `entrance`, `ambientTemperature`, `stepMinutes`, the caps of what is
   carried in and out (`carryIn`, `carryOut`), the resources and attackers, each matched to the
   opener's by identifier and given only the numbers that change, and the solving condition's numbers
   of the kind the opener has. A resource the rung does not give stays in the row with density 0, so
   no map run places it. A row that adds a resource, an attacker, a kind of solving condition, an
   item made there or a material extracted there that the opener does not ask for is refused. A row
   changes no creature.
3. The row writes no name. The game composes it from the name of the first map of the line that is no
   rung, and the Roman numeral of the rung's place in the line: II for the first rung, then III, IV
   and so on (D-465).
4. Write by hand the three sentences of the row: `solvingText` (the sentence of the solving
   condition), `goalText` (one short sentence of what the rung demands) and `completionText` (the text
   after its solving, which names the rung by its composed name, as in `Las — głębiej II rozwiązany`).

## The short check of a new or changed map

A change that adds or changes a map, that is adds or changes its row in the game maps' data, a rung
of the ladder included, makes one measurement of those maps before its merge. No change of how the
game plays waits before its merge for a measurement of every map, which the end of a project makes
(below, "The measurement at the end of a project"). A change of how the game plays that adds or
changes no map makes no measurement of a map before its merge: the curves of practice, the tiers and
the prices of the branches, healing, the reference programs. A rebuild of the simulation that is not
to change how the game plays gives its own proof before its merge (below, "A rebuild of the
simulation").

Where it is counted follows "Where a measurement is counted". On GitHub:

```sh
gh workflow run measure-progression.yml --ref <branch> -f flags="--maps <id,id> --tuning-seeds 1-100"
```

On this computer:

```sh
main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
npm run --silent balance -- progression --maps <id,id> --tuning-seeds 1-100 --saved "$main/.runs/pomiary/saved" --out .runs/<name>.md
```

`--maps` names the added and changed maps. Run it on the data of the branch, with no overlay and
without `--programs`. Every map that stands before a named one in the data is measured on the seeds
1-500, and the named maps and their openers on the seeds 1-100.

- Only a `no` in `Can be solved` holds up the merge.
- Where `Can be solved` is `no`, since no program solves the map on the seeds 1-100, run the same
  command without `--tuning-seeds`, on the seeds 1-500, which decides (D-438 counts 1-500).
- Where it is `no` there too, change the numbers of that map by the smallest change, and say in the
  request for the merge which numbers changed and why. Where that does not suffice, stop in a
  blocked request and ask the human.
- `Harder than the opener` and the line of the rules under the second table (D-488) go into the
  description of the request for the merge and hold up nothing.
- Where the check of the state to be merged, with its run on the seeds 1-500 where there was one,
  takes more than 30 minutes, the description of the request gives its time, so that it shows when
  the check stops being short. The runs made while tuning are not counted.
- A command that may run longer than 30 minutes is started by the session that leads the work, since
  an agent of a task cycle stops its command after that time. The same holds for the measurements at
  the end of a project.

The description of the request holds the two tables with their labels `P1`, `P2`... only; the
programs and the attempts stay with the agent (D-428, D-429).

While tuning, run the same command. The run still measures every map that stands before the named
map in the data, on the seeds 1-500, so the map and the map that opens it are measured with the same
character as in the run over every map: the same best programs of the maps before them, the same
practice and the same stock. Only the named map and its opener are measured on the seeds 1-100.
Their shares then differ from those of that run by the seeds alone: for a share near 50 %, a share on
100 seeds drawn at random from the 500 lies within about 9 percentage points either way of the share
on all 500 in about 19 draws of 20 (two standard deviations), and nearer 0 % or 100 % within less.
The seeds 1-100 are one fixed slice of the 500, not a draw, so read the 9 points as the size of the
spread to expect, not as a bound. Do not narrow with `--seeds 1-100`: it measures the maps before the
named one on those seeds too, so their best programs, the practice their first solvings pay and the
stocks they bring out can differ from those of the run over every map, and the map is read with
another character.

## The measurement at the end of a project

A project that changed how the game plays has one task before it closes: the measurement of every
map and the corrections of numbers. The task stands in the plan of the project; where it is not
there, the session that closes the project adds it before it closes. A change that belongs to no
project is measured by the project that ends next.

1. The quick measurement over every map, on the data of the branch, with no overlay, without
   `--programs` and on the seeds 1-500 that are the default. On GitHub its field is empty:

   ```sh
   gh workflow run measure-progression.yml --ref <branch>
   ```

   On this computer, where "Where a measurement is counted" sends it there:

   ```sh
   main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
   npm run --silent balance -- progression --saved "$main/.runs/pomiary/saved" --out .runs/<name>.md
   ```

2. Corrections (below, "What the end of a project may correct") and further quick measurements,
   until every map passes all three conditions: its `Can be solved` is `yes`, its
   `Harder than the opener` is `yes`, save on a map that D-448 excepts, and the line under the second table
   does not name it (D-488).
3. On the corrected state, committed and pushed, one full measurement, on GitHub, divided into groups
   of maps that go side by side ("The full measurement in groups", with the check that they hold every
   map exactly once), one run a group:

   ```sh
   gh workflow run measure-progression.yml --ref <branch> -f flags="--full --maps <list of the group>"
   ```

   Their files go into `.runs/pomiary/full/`, all of one commit together ("A measurement on GitHub").

4. The comparison of the full one with the quick one of the same state: the second table, the
   sentence on the stocks, the line of the rules and each map's best row, which stands in the full
   first table to the character. The full one is read from the files of all its groups: each map's rows
   and its entry of the sentence on the stocks stand in the file of its group, and the line of the
   rules of each group covers its maps. A difference between the two becomes a new task, and the directory
   of saved results is deleted before the next measurement.

A project is not closed without this full measurement.

### What the end of a project may correct

- Only what this project added or changed, its maps, thresholds, prices and things, and each by the
  smallest change. The same holds for what a change outside a project added or changed since the
  previous full measurement. Every other map and reference program stays as it is (D-449).
- A reference program only where this project or such a change added or changed it.
- One exception reaches a map that neither added or changed: where a change of the game's rules has
  taken the difficulty of an older map, so that it no longer measures harder than the map that opens
  it, how often that map is attacked (`chancePerMinute`, `cooldownMinutes`) is corrected too, by the
  smallest change, and not the strength of its animals (D-449). The maps that D-448 excepts from being
  harder than their openers are left as they are.
- Where that does not suffice, or a map would have to be removed from the game, the task stops in a
  blocked request and asks the human.
- Each correction of what a change outside a project brought, and each change of a reference program,
  stands on its own in the description of the request for the merge, with the result of the map
  before and after, so that it shows where a program corrected the map and not its numbers.

The previous full measurement is the one made at the end of the previous project, or the last one made
before the change that is corrected. A full measurement made in the middle of another task does not
move that border. It is read from its file or files in `.runs/pomiary/full/`, whose names give the
commit, or from its tables in the request or the record of the cycle it was made for.

### The margins of the maps

The task of the end of a project looks at the margins. The margin of a map is the number of the 500
map runs by which it is harder than the map that opens it: the opener's best share less the best
share with the opener's character, times 5. One run of every map is enough to judge the maps, and a
difference of one map run is enough: a map that is solved even once less than its opener is harder
(D-448).

- **A close pair.** Where a margin is under 20, on a new map or an old one, measure the pair a second
  time on other seeds, and tell both figures in the request for the merge:

  ```sh
  main=$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")
  npm run --silent balance -- progression --maps <id,id> --tuning-seeds 501-1000 --saved "$main/.runs/pomiary/saved" --out .runs/<name>.md
  ```

  On GitHub the field of the workflow takes `--maps <id,id> --tuning-seeds 501-1000`.
  `--maps` names the harder maps; their openers are measured with them. The seeds 1-500 alone decide,
  and the second measurement blocks nothing.
- **A fallen margin.** Compare the margins of the maps already in the game with those of the previous
  full measurement, read from its file or from its tables in a request or a record of a cycle. Where
  one fell by half or more, the request says so with both figures, such as „from 168 to 80”, and where
  the margin before was under 20 it adds that the fall may be chance. Where there is neither the file
  nor the tables, the description of the request says that the fall was not counted.
- **The limit of 20** was reckoned on the maps before the order maps. Where the second measurements
  show that it does not fit, the request says so: it is too low where the two figures of one pair lie 20
  or more apart, and too high where those of every pair lie only a few apart. With too few pairs to
  tell, the request says that.

## A rebuild of the simulation

A change of the simulation that is not to change how the game plays — code moved from one file to
another, a function rebuilt — shows that it changes none with `sweep`: every reference program plays
the map it is written for on the seeds 1-500, before the change and after it, with the same flags,
and the two files of `--out`, which hold the row of each seed, are identical. Run the side before on
a checkout of the base and the side after on the change, with each file of `--overlay` at the same
relative path, which the result holds, and compare the files with `cmp`:

```sh
npm run --silent balance -- sweep --map forestLair --program forestLairClub --seeds 1-500 --ranks secondSkin=1,strongerSpark=3,pressure=1 --gear mainHand=club,pocket1=bandage,pocket2=bandage,pocket3=bandage --chest stone=1 --out .runs/<side>/forestLairClub.json
```

The flags of a program give it what it uses:

- `--map`: the map `REFERENCE_PROGRAM_MAPS` of `tests/sim/reference-programs.mjs` names for it.
- `--ranks`: the branches its entry of `REFERENCE_PROGRAM_NEEDS` names and the branches that open an
  action its rules use (those of `BRANCHES` whose `effect` is of the kind `action`), each at its
  highest rank, the number of its `costs`, since more of the game's code is then played. `BRANCHES`
  stands in `src/browser/sim/data/skills.ts`, some of its rows in the `branches-*.ts` files and `src/browser/sim/data/enchanting.ts` beside it.
- `--gear`: the items its entry of `REFERENCE_PROGRAM_NEEDS` names as gear, each in a slot it fits
  (`mainHand`, `secondHand`, `head`, `torso`, `legs`, `pocket1`..., `back`), so three bandages take
  three pockets.
- `--chest`: the items of its list „Zabierz” in the numbers given there; `programs --out <dir>`
  writes each program with that list as `tripPlan.take`.

A flag with nothing to give is left out. A program of another archetype on a map that the mage measures
(today three, `slopeFlintCamp` of the craftsman on Zbocze, `forestDeepSoup` of the cook on Las —
głębiej and `forestPackCook` of the cook on Las — wataha) takes an overlay that writes its archetype into `measuredBy` of that map; without it `sweep`
plays the program with the mage, who can neither strike a fire nor light a lantern:

```json
{ "MAPS": { "slope": { "measuredBy": "craftsman" } } }
```

```sh
npm run --silent balance -- sweep --overlay .runs/craftsman-slope.json --map slope --program slopeFlintCamp --seeds 1-500 --chest stone=1,stick=9,berry=5 --out .runs/<side>/slopeFlintCamp.json
```

`sweep` plays no enchanted thing, so the eight programs that wear one, `slopeRidgeWarmTunic`,
`forestLairFlameClub`, `wastelandWreckPemmican`, the four of the sword named above under "The ore
brought from home" and `slopeBlizzardCamp`, play in it without their enchantment. Where the rebuild touches the code of
enchanted things, its proof is two full measurements (`--full`) instead, one before it and one after
it, every map, seed and reference program as by default, each whole or in the same groups, whose results are identical in everything
above the two fingerprint lines. Both are counted on GitHub; for the one before, push a temporary
branch that stands on the base, order it there and delete the branch after the run. The quick
measurement does not do: a program that does not show in it can run code that no best program runs. A
kept file of `.runs/pomiary/full/` serves as the "before" where both its fingerprint lines equal those
of the base; a quick measurement on the base writes them to standard error before it counts, and may
be stopped there. For the file of a group that quick measurement takes the same `--maps`. The line of the instrument covers the version of Node.js, so a file counted on
GitHub agrees with that quick measurement only where this computer runs the version GitHub ran; where
it does not, order the one before anew. A line that says there is no fingerprint agrees with nothing.

The proof by `sweep` does not cover a program that plays a map other than its own, nor code that runs
only with practice gained: these show only in the measurement at the end of the project. The time is
an estimate and not measured, several to a dozen or so minutes a side.

## Threads

`check-map` and `progression` count on several threads of one process (D-483): `check-map` counts its
rows side by side, and `progression` the programs of a map, the manual runs of the stocks of a map
candidate by candidate (a second or a fed attempt list by list), and the measurement of a map with its
opener's character beside the maps that follow the opener. A map waits for every map before it, since it
is measured with what they gave, so `progression` measures the maps one after another; the stocks and
the programs of the next map go to the threads before the measurements with an opener's character, which
no map waits for. The manual runs of a candidate's first attempt do not depend on the take list, so one
line of them serves the stocks of every program of the map; the runs that bring out only what the chest
lacks, of a second attempt or a fed one, are each list's own. Each stock is the one its list would get
alone. Of the measurement of a map with its opener's character only the best share among the programs
counting on the map is read, so the programs written for a later map are left out of it, and a program
is counted no further once its failures leave it no way past the best share found so far
(`balance/best-share.mjs`). The quick measurement stops a program in a map's own measurement too (above,
"The quick and the full measurement"). The other commands count on one thread. The result is the same on
any number of threads, to the character.

By default a measurement counts on the smallest of three numbers: the parallelism Node.js estimates for
a program on the computer (`os.availableParallelism()`, here its 20 logical processors) less one, the
threads the free memory holds beyond 4 GB kept free, at 300 MB a thread (a GB counted as 1024³ bytes
and a MB as 1024² bytes), rounded down, and 8; always on one thread at least. `--jobs N` sets exactly N
threads, also more than the default and more than 8. Where N is more than the free memory holds by that rule, the
measurement still counts on N threads and first writes a warning on standard error with both
numbers:

```
balance: warning: --jobs 15 is more than the memory budget holds, 13 threads (the free memory at the start less 4 GB, at 300 MB a thread)
```

Before it measures, each of the two commands writes one line on standard error with the number of
threads, `balance: counting on 8 threads`; standard output and the file of `--out` hold the result
alone, as before. With `--jobs 1` the measurement counts in the instrument's own thread, as it did
before it counted on threads.

The instrument reads the free memory once, when it starts. A gate of tests (`npm test`) or another
measurement started after it takes memory the instrument has already counted on, and the computer
can fall below its reserve, where processes are stopped. So when you measure beside the gate of
tests, give `--jobs` yourself: the threads that the free memory holds once the gate's share, up to
about 5.6 GB, is set aside, at 300 MB a thread.

## Where results go

- Standard output: the result alone, with `--silent`.
- Standard error: for `check-map` and `progression`, the line of the threads and, where `--jobs`
  goes beyond the memory budget, the warning before it; for the quick `progression`, then the two
  fingerprint lines before it counts and, with `--saved`, the line of the saved results after it.
- A file: `--out <path>` writes the result there and prints nothing. Use a path outside the tracked
  files, under `.runs/` where git ignores it. The instrument writes into the repository only where a
  flag names a path in it, so keep such a path out of tracked directories.
- `programs --out <dir>` writes each reference program as a file of the game's shape and all of them
  in the game's words, in one Markdown file in the same directory.

## Timing

A full measurement on GitHub took 59 min 27 s, the time of the measurement command, the build
included, and the run of the workflow from its start to its end 60 min 19 s: measured once, on
2026-12-29, on the game of the commit `03cca193`, 39 maps and 59 reference programs, on the 4 threads
of the workflow. The quick measurement was not measured there then.

On 2027-01-02, on the game of the commit `4836552c`, 53 maps and 78 reference programs, on the 4
threads of the workflow, the quick measurement of every map took 5548 s, and the full one in four
groups side by side took 2 h 59 min from the order of the first run to the end of the last. Times of
the measurement command, measured once each:

| Group | Maps | Pairs of a map and a program | Time |
|---|---|---|---|
| 1 | `forestEdge,forest,forestDeep,forestPack,forestDeep2,forestDeep3,forestDeep4,forestClearcut,forestClearcut2,wasteland,wastelandDen` | 628 | 923 s |
| 2 | `wastelandDen2,wasteland2,wasteland3,slope,slopeRidge,slopeRidge2,slopeRidge3,slope2,slope3` | 520 | 2613 s |
| 3 | `forestCrossroads,slopeHut,wastelandWreck,forestGlade,forestGlade2,forestSaplings,slopeScree,slopeScree2,slopePass,slopePass2,forestWolfTrail,forestWolfTrail2,slopeGully,slopeGully2,slopeAlp,slopeFurnace,slopeLong,slopeForge,forestLair,forestRavine,deadZone,deadZone2,deadZone3` | 578 | 10671 s |
| 4 | `forestRavine2,forestRavine3,forestPack2,forestPack3,forestUprooted,forestHunt,forestThreeBears,wastelandHush,forestHides,slopeBlizzard` | 510 | 4230 s |

Group 3 takes about half of the 6 hours a run may last, so the next division moves some of its maps
into a faster group. A full run of the three maps `slope,slopeHut,forestGlade` took 1423 s, against
4980 s with an instrument that counted every map before them in full too.

The times below were taken on an older set of the game, 29 maps and at most 47 reference programs; the
game now has 53 maps and 78 programs, so expect more. `progression` over every map of that set, on
seeds 1-500 and `--jobs 8`, measured once each on the commit `0af24ea2` on 2026-12-24, one after another, on this
computer: 20 logical processors (6 performance cores of two threads each and 8 efficiency cores) and
32 GB of memory, 10 to 19 GB of it free at the lowest, beside other agent sessions whose load was not
measured. The times are of the clock and of the processor time of the whole process tree, the build
included.

| Measurement | Clock | Processor time |
|---|---|---|
| quick, without `--saved` | 12 min 10 s | 5835 s |
| quick, with an empty directory of saved results, which it fills | 13 min 20 s | 6212 s |
| quick, with the complete saved results of the same tree | 15 s | 22 s |
| full | 34 min 45 s | 14801 s |

The quick one that filled the directory counted 341870 map runs and 7111 stock attempts and left 56 MB
in 3407 files. A change of the game's code that a map run loads, or of the instrument's code, makes the
next quick measurement count everything anew. Run a measurement in the background and note its time.

Each time of the table comes from one run, on a shared computer whose load was not measured. Two runs
of the same work have differed by about a third, so a ratio of two of these times is uncertain by that
much.

The other times below were taken through `npm run` (the build of about two seconds included), once
each, on the same computer, on 19 threads, the default of that time, about 13 GB of memory free, with no other
measurement or test beside them; a browser and a notes app stayed open. Those of `progression` come
from an instrument that played every program to the last seed, also with the opener's character, and
were not measured since. Where a time says "before the stocks were brought out together", the
instrument brought out the stocks of a map's programs one by one.

- A `sweep` of 500 seeds takes a few seconds.
- `check-map` for the overlay of one map, `balance/overlays/example.json`, with all 42 reference
  programs took 1 min 20 s on 19 threads, before the stocks were brought out together; with 30
  programs it took 56 seconds, and on one thread 284 seconds.
- A run narrowed to one map still measures every map that stands before it in the data, so a map
  that stands late takes a large part of the time of the whole measurement: `--maps forestLair`, then
  the 21st of 29 maps, on seeds 1-500 took 3 min 48 s (13 min 10 s before the stocks were brought out together).
- Tuning: `--maps deadZone --tuning-seeds 1-100`, 22 maps on seeds 1-500 and Martwa strefa and Las —
  jar on 1-100, took about 4 min, measured outside `npm run`; `--maps deadZone --seeds 1-100`, which
  gives another character (above), about 3 min 30 s.
- `progression --maps forest` on seeds 1-100 took about 9 seconds, before the stocks were brought
  out together. The second table adds one more measurement of each map that another map opens, from
  its opener's character, cut short for the programs that can no longer have the best share: a run
  that names `forest` measures `forest` twice and its opener `forestEdge` once, and prints the rows
  of `forest` only.

A measurement on 19 threads does not run 19 times faster than on one. On this computer worker threads
of one process count about three times the work of one thread, and no more at 19 threads than at 8:
chunks of 25 map runs went at about 4 a second on one thread, 14 on 8 threads and 13 on 19. A
measurement beside other work gets less. Most of a measurement is the maps one after another, each
waiting for the maps before it.

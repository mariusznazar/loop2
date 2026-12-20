# Findings of the review of Slice 5 (blocking), in the reviewer's words; source: reports/review-slice-5-report.md, head 80da033a

### Important

**I-1. Agreements of fields of one document that read no game data were dropped, against D-213 as
written, settlement row 9 and the answer to question 6.**
Slice: 5. Places (base → head):

| Dropped refusal | Base `src/browser/sim/saved-game.ts` | Head | Case that now admits it, `tests/sim/saved-game-admitted.test.mjs` |
|---|---|---|---|
| a rank only in a tree the document's Understanding holds | `:468` (`!trees.includes(id)`) | `characterSkills`, `:411-428` | `:257` |
| the damage of „Załóż” is 0 (`acted.kind === "equip"`; the healing and spell parts read data and rightly go) | `:1046` | `characterAction`, `:889-916` | none |
| the mark of a broken weapon only on a strike | `:1059` | `characterAction` | `:336` |
| a turn with no action of the creature only as the last turn, with an action of the character, of an encounter the character ended acting first; a turn with neither action | `:1121` | `exchange`/`combatResult`, `:918-955` | `:339` |
| the step of a move: one tile, none where the run completed as the move ended | `:963` | `currentActivity`, `:824-850` | `:412` |
| the deposit within the frozen bring plan, in its order, up to its counts | `:1307` | `deposited`, `:1024-1036` | `:404` |
| an earning loop only on a map its character completed (D-490) | `:1704` | `earningLoop`, `:1384` | `:420` |
| a line of the report with no minute only as a stop in the open game | `:1788` | `reportLine`, `:1453` | `:427` |

What is wrong: each of these compares fields of the same document with each other and reads no
file of `src/browser/sim/data/` (the Understanding's `trees`, `characterFirst`, `outcome`, the
turns, `stepTo` with `character.at` and `completion.minute` by hex geometry, `bringPlan` with
`deposited`, `completedMaps` with the loop's `mapId`, `minutes` with `stop`, and the constant kinds
`equip`/`strike`). D-213, `foundations/decisions.md:700-701`: "The agreement of fields of the same
document with each other that reads no game data belongs to the build of the document, and a
document whose fields disagree so is refused." Settlement row 9: "Zgodność pól tego samego
dokumentu między sobą, która nie czyta danych gry, należy do budowy dokumentu i zostaje we
wczytaniu". The source of question 6 gives the purpose: "nazwij w D-213 i wytycznych jako część
budowy dokumentu, żeby następny autor nie zaliczył ich do reguł gry". The executor replaced that
test by its own ("rules of today go even where they read only the document", report, "What the
load refuses now"), which is the judgement the human removed.

Why it matters: a crafted or faulty document whose own fields disagree now loads (an empty turn,
a character jumping several tiles, a deposit nothing planned, an earning loop D-490 forbids), and
the review cannot tell which document-only agreement is "build" and which a "rule", since the line
now rests on the author's reading. The criterion is also applied unevenly inside the same file:
document-only rule agreements of the same nature stay (`:1307` D-214/D-55 marks against the solved
and completed maps, `:1609` D-519 pause for the tutorial, `:1617` D-460 changed slots, the D-221
settlement), while the D-490 one goes.

Evidence: the executor's premise that „Kontra” "reads only the document's own ranks" is false —
`branchRank` reads the data, `src/browser/sim/skills.ts:73-75`
(`skills[BRANCHES[id].skill]?.ranks[id]`), and so do `actsFirst`, `takesTurns`, `healsInCombat`,
`combatDamage`, `combatItem` (`src/browser/sim/program.ts:688-694`, `ACTIONS[action.kind]`),
`suppressedOn` and the order of `ITEMS`. So the plan's list (all of whose named checks read the data)
agrees with the literal reading of D-213 and gives no ground for the wider one. D-490 *Verification*,
`foundations/decisions.md:10653-10655`: "refused on one it has not, … also as a saved game state
admits it". The same reading is written into `guidelines/coding-saved-game.md:147-153` ("Stanu nie
porównuje … ze Zrozumieniem kupującego, … turami walki wobec gałęzi i tego, co czynność daje, …
planem wynoszenia"), `:188-189` (deposited "jest listą przy ukończeniu"), and into comments that cite
D-213 for the opposite of what it says (`saved-game.ts:830`, `:892`, `:938`, `:1026`). Tests that
guarded these agreements now fail and are slated for removal by Slices 7 and 8:
`tests/sim/saved-game-spells.test.mjs:873` ("a crafted order of the turns or a turn with no action of
the creature where none can stand is refused whole as shape") and
`tests/sim/saved-game-suppression.test.mjs` ("… its walk heading elsewhere is refused whole as
shape"); `tests/sim/saved-game.test.mjs` ("… a deposit beyond them is refused as shape").

Fix: restore the eight refusals (for „Załóż” only the `equip` part), remove their cases from
`tests/sim/saved-game-admitted.test.mjs`, bring `guidelines/coding-saved-game.md` and the comments
in line, and tell Slices 6-8 that the failing cases guarding these agreements are kept, not removed.

Contradiction: yes — D-213 (paragraph 2, sentence 2), settlement row 9, question 6 (answer a),
D-490 (*Verification*).

**I-2. The program check that the load calls still refuses a program for numbers and places of
today's data.**
Slice: 5 (the load as a whole is the slice's goal); the code lies in `src/browser/sim/programs.ts`,
outside its *Change* list.
Place: `src/browser/sim/saved-game.ts:271` (`checkProgram(value, null)`) →
`src/browser/sim/programs.ts:116-140` (`checkNumber`: the range and step of a condition's number
from `conditionNumber`, which reads `CONDITIONS`, `src/browser/sim/program.ts:198-206`) and
`programs.ts:94-104` (`checkPlace`: "a place some item of the data fits", `fittedPlaces`,
`program.ts:276-281`).
What is wrong: a saved program whose condition number lies outside today's range or off today's
step, or whose „Puste — {miejsce}” names a place no item of today's data fits, is refused whole.
Neither is a reference the simulation follows: a condition compares its number with what it reads,
and `placeHasEmptySlot` (`program.ts:283-288`) already bears a place no slot has. D-213 paragraph 2
loads "as it stands a well-formed game state that today's rules and data of the game would not
make", and its *Rationale* names the harm: "A check of a game state against today's rules and data
refuses the saves of players at every deployment that tightens the data without raising the
version". Task *To do* 2: "Sprawdzenia zgodności stanu z dzisiejszym balansem i regułami gry
odpadają, w tym sprawdzenia przeciw liczbom z danych". The guideline the slice writes says the
opposite of what the code does: `guidelines/coding-saved-game.md:155-158` "Zmiana danych albo reguł
… nie każe odrzucić dokumentu bieżącej wersji".
Why it matters: narrowing „Zapas poniżej” from 0-50 to 0-30, or changing a step, in the data
discards whole every save holding such a program — the loss the task removes. The "out of its range"
of D-213 can be read as the condition's own declared range (D-376 sets it), so the two readings
must be settled, not left to an author.
On the other checks the program check makes: `checkTarget`/`itemTargets` (`programs.ts:73-88`,
`src/browser/sim/action-targets.ts`) is consistent with D-213 as a reference the simulation follows
— the targets are the items whose row holds the property the action reads — and task *To do* 5
requires the load to use `checkAction`. Identifiers (`checkItem`, resources, maps) are consistent.
Fix (the orchestrator's choice): either the load reads a program's condition numbers and places by
their type and identifier only (a change to `programs.ts` or a load-side reading, beyond the slice's
*Change* list and plan Choice 5), or D-213 names the editor's range and step of a condition's
number as "its range" in so many words, and the guideline sentence at `:155-158` is narrowed to
what is true.
Contradiction: yes — D-213 (paragraph 2 and *Rationale*), task *To do* 2.

**I-3. D-369 still says the load refuses items out of the order of the data's items; the code no
longer does.**
Slice: 5. Place: base `saved-game.ts:1613`, head `record`, `:1272-1301`;
`foundations/decisions.md:12613` ("… or whose items are out of the order of the data's items") and
its *Verification* `:12626-12627` ("… and items out of order").
What is wrong: the slice drops the refusal, which reads the order of `ITEMS` and so is a check
against today's data that D-213 removes — the code is right by D-213 — but D-369's binding sentence
and *Verification* still require it. The foundation report left D-369 "unchanged for Slice 5 to
weigh" (`reports/foundation-report.md:313-314`, `:341-345`), and no slice of the plan corrects it;
the executor only named it.
Why it matters: the next reader of D-369 restores the refusal, or a test written from its
*Verification* fails against the load; the foundation and the code disagree at the trust boundary.
Fix: correct D-369 through `the-way-record-decision` (drop the clause on the order from the binding
sentence and the *Verification*); no code change.
Contradiction: yes — D-369.

**I-4. The invariant `nature-energy-range` now forbids a state the load admits.**
Slice: 5. Place: `natureEnergy`, `saved-game.ts:794-797` (head; base refused above
`BALANCE.natureEnergy.max`); `foundations/invariants.md:958-966`: "At every game minute of a map
run, the mage's nature energy lies between 0 and the cap the data files of `src/browser/sim/data/`
give it, both included."
What is wrong: a loaded document with nature energy 150 (the case at
`tests/sim/saved-game-admitted.test.mjs:287-292`) stands above the cap at a game minute of a map run,
which the invariant forbids; D-386 as row 2 writes it ("a game state above such a limit reads as full
or exhausted") requires it to be admitted. Slice 11 only reads the invariant; its goal ("nature
energy above its cap stays a number within what the simulation computes from it") does not change
its sentence, and no slice of the plan does.
Why it matters: the foundation holds two sentences that cannot both be true of a loaded state; an
agent following the invariant clamps the energy at the load or refuses it.
Fix: qualify `nature-energy-range` through `the-way-record-invariant` (for example: the simulation
never raises the energy above the cap, and a state above it from a load reads as full), routed to
the foundation correction or to Slice 11.
Contradiction: yes — invariant `nature-energy-range`.


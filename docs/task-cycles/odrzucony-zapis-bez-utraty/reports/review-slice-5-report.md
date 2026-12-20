FAIL 80da033a3f1b5a82f62bc5acd006c76c6ffaaa50

# Review of Slice 5 (review-change): the load checks the build of the document alone

Range `fc048385a93a0503d39c96f3aaacd04b502bbbd8..80da033a` (one commit, `80da033a`), worktree
`the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, `git rev-parse HEAD` =
`80da033a3f1b5a82f62bc5acd006c76c6ffaaa50` (the head given). `.the-way` at the pinned
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`. Trust boundary: yes. Irreversible operation: no.

Counts: blocking 4 (Important 4), Minor 3, out of scope 0.

## Findings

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

### Minor

**M-1. Comments give a decision number in place of the reason.** `saved-game.ts:783-785` (`wrap`:
"… is not compared (D-213)"), `:1024-1027` (`deposited`), `:889-893` (`characterAction`),
`:936-940` (`combatResult`), `:1453` area (`reportLine`). `guidelines/coding.md`, rule "Comments":
"Numer decyzji stoi obok wyjaśnienia, nigdy zamiast niego." Each could say in one clause why
(the simulation bears it, a change of the data must not discard a save) and cite D-213 beside it.
Several of these comments also fall with I-1.

**M-2. The header comment of the new test copies values of the data.**
`tests/sim/saved-game-admitted.test.mjs:7-10`: "the chest takes 60 pieces, a stick withstands its
blows of the data, nature energy tops at 100, an Otulina lasts at most 130 minutes, and the team has
3 uses of its resurrection". These go stale at the first change of the balance data — the very
change the task makes safe — while the cases do not depend on them. The case at `:172-175` uses 61
shields, one above the capacity, against the comment's "far above them".

**M-3. The saved-game guideline lists the state of the load and restates D-213.**
`guidelines/coding-saved-game.md:82-97` restates D-213 paragraph 2 nearly word for word, and
`:128-161` lists what the load reads and does not read of the data. `.the-way/product-guidelines/
template.md`, "A rule lists no state and repeats no decision or value": a second copy drifts (I-1
and I-2 already show it saying more than the code or the decision). The earlier text had the same
form, so this is no new departure in kind; a shorter rule naming D-213 and the build would carry
the same.

## Judgement of each check the executor kept or dropped (dispatch's request)

Against D-213 (paragraph 2 at `foundations/decisions.md:695-704`), D-386, D-403 and settlement
rows 1, 7 and 9:

- Dropped, reading the data — consistent with D-213, D-386 and row 1: the chest's capacity and the
  length of its pieces, the backpack's height (map run, fight result, entered with), the uses of the
  resurrection (team, settlement; also D-386 paragraph 3), the prices of a branch, points against
  the thresholds, rank against tier (D-494), the predispositions, the blows of the counted weapon,
  the nature energy cap, the Otulina against „Otul” and „Druga skóra”, „Kontra” (reads `BRANCHES`),
  „Rozbłysk” (`actsFirst`), „Zawierucha” for a lost turn (`ACTIONS`), a branch for a spell turn, the
  damage of the healing actions and of „Podmuch”/„Zawierucha” (`healsInCombat`, `combatDamage`), the
  mark of a refill (`combatItem` reads `ACTIONS`), everything of the suppressed skills (`MAPS`), the
  order of the entered items (`ITEMS`; see I-3 for D-369).
- Dropped, reading no game data — inconsistent with D-213 paragraph 2 sentence 2 and row 9 (and
  D-490 for its case): see I-1, eight refusals.
- Kept, consistent: `BRANCHES[branch].skill !== id` (an identifier the data hold under that skill),
  `fitsSlot` (D-456; the simulation reads the slot's item as that slot's kind), the activity of
  combat (`MINUTE_KINDS` has no key for it), `isTurnAction` (the type), a campfire per tile, tiles
  per layout, pace of the closed list, pieces by their kind's numbers and wear against the piece's
  own number, and the document-only agreements the executor lists under "Kept" (minute twice, sums,
  streaks, ids, deposit `null` iff no completion, D-221, D-214/D-55, D-241, D-531, D-519, D-460,
  uses spent `0` iff no return moment).
- Kept, D-403 (row 7): the Understanding without „Zawsze” and „Eksploruj” is still refused as
  `shape` (`game`, comment `:1542-1549`); consistent, and named in the guideline as the one exception.
- Kept, `programs.ts`: `itemTargets` consistent (a reference the simulation follows; *To do* 5); the
  range and step of a condition's number and `fittedPlaces` inconsistent with D-213's *Rationale* and
  *To do* 2 — see I-2.

## Declined to judge

- Whether the simulation bears every state the load now admits (ranks above the prices, blows at or
  above the limit, energy above the cap, an overfull chest or backpack): Slices 10 and 11 own it,
  with `tests/sim/over-limit.test.mjs`; on this branch between Slice 5 and Slice 11 such a document
  may still make the simulation compute a wrong value, which is never merged alone.
- `tests/sim/pressure.test.mjs:672` and the failing files of Slices 6-8: named by the dispatch as
  known; I only used two of them as evidence for I-1.
- The size of `saved-game.ts` and D-425: Slice 9.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | `80da033a…` as given; `.the-way` at the pinned commit |
| `git diff`/`git log fc048385..80da033a` | read whole (saved-game.ts, guideline, stryker, new test) |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` | exit 0, 10 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | exit 0, 39 pass |
| `npm test -- tests/sim/document-checks.test.mjs` | exit 0, 15 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | exit 0, 1 test OK |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 7 errors, all of them the expected ones (D-399 quotes in `tests/account-storage.test.mjs:1569,1686,1774` and `tests/http.test.mjs:4619`, D-386 quotes in `tests/sim/team.test.mjs:784,833`, `over-limit-game-state` cited by no test, the listed line on `previous-save-slot`); none from this slice's files |
| `node --test tests/sim/saved-game-spells.test.mjs` (dist built by the run above from the head) | exit 1, 4 fail, among them `:873` (turn with no action of the creature) — evidence for I-1 |
| `node --test tests/sim/saved-game.test.mjs` | exit 1, 3 fail (uses above the count, chest beyond capacity, deposit beyond the plan) — as the executor reports |
| `node --test tests/sim/saved-game-suppression.test.mjs` | exit 1, 3 fail, among them the walk heading elsewhere at a completion — evidence for I-1 |
| Manual: whether each case of the new test would fail on a load that refuses | each asserts `deepEqual(loadSavedGame(document), { ok: true, state: document.game })` after a precondition that the unchanged base loads, so a refusal or a trimmed value fails it; the test asserts behaviour, not code, and passes for no reason other than the load admitting the document |
| Manual: crafted input at the boundary | the slice removes checks and adds none; every remaining read of a key still goes through `fields`/`oneOf`/`own` (own keys of plain objects), `records.characters.has(id)` replaces the lookup of the owner, and no new branch reads an inherited key, a hole, an accessor or a value of another prototype; nothing the slice adds can throw for a document value |
| Manual: reserved choices | none taken |
| Manual: code made only to pass a test | none found |
| Manual: the executor's walk | agrees: no behaviour a player meets in normal play changes |
| Manual: the executor's own-work check | its search looks only for checks that read the data and still stand; it cannot catch the opposite error, document-only agreements dropped, where the change is weakest (I-1) |

Not run: StrykerJS on `src/browser/sim/saved-game.ts`, which the rule "Mutation testing" of
`guidelines/testing.md` asks of the reviewer of a changed simulation file — its initial test run
takes every file of `stryker.config.json`, and `tests/sim/saved-game.test.mjs` and the other files
of Slices 6-8 fail by design at this head, so the dry run cannot pass; unverified until Slice 8.
The full gate: not mine (held back). No check ran longer than 15 minutes (the four focused `npm test`
runs and the foundation check took 15 seconds together, 06:23:27-06:23:42).

## Reaches beyond the dispatch

- `foundations/decisions.md` D-213, D-386, D-403, D-399 (read whole; D-213/D-386 also named by the
  orchestrator), D-369 and D-490 (whole; named by the executor's report), D-376 (binding paragraphs
  and *Verification*, for the program check's range and step), decision lines with "the program
  check" (search).
- `foundations/invariants.md` `nature-energy-range` (whole) and a search of all invariants for
  limits a loaded state may now exceed (`trip-transfer`, `resurrection-renewal` read as hits; neither
  contradicted).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` Slices 5-11 (lines 176-405), to see which
  slice owns which correction.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md` lines 150-350, for what
  it left to Slice 5.
- Code: `src/browser/sim/skills.ts:73-196` (`branchRank`, `tierReached`, `branchActionAvailable`),
  `src/browser/sim/program.ts` (`combatItem`, `conditionNumber`, `fittedPlaces`,
  `placeHasEmptySlot`), `src/browser/sim/programs.ts:60-160`, `src/browser/sim/action-targets.ts`,
  `tests/sim/character-maps.test.mjs:120-175` — to judge which checks read the data.
- `.the-way/product-guidelines/template.md` and `.the-way/product-guidelines/coding/template.md`
  (whole), since the change writes a coding guideline.

## Working copies

`.runs/review-slice-5/` held the
diff of `saved-game.ts` and the logs of the checks; removed before returning. The focused
`npm test` runs rebuilt `dist/` (ignored by `.gitignore`) in the reviewed worktree, as the slice's
checks do; `git status` stayed clean.

## Unread material

- `.the-way/product-guidelines/coding/SKILL.md`: not read (the refinement skill; I compared the
  changed guideline with the two templates the method names, read whole).
- `tests/sim/saved-game-tiers.test.mjs` (named in the executor's *Read* as an example document):
  not read; the new test file was read whole instead.
- `foundations/decisions.md` D-206, D-140, D-120 and `foundations/invariants.md` `save-version`
  (in the executor's *Read*): not read whole; D-140/D-120 judged through the foundation report's
  changes to their *Verification*, and D-206 is untouched by this slice's code.
- Everything else of the dispatch read whole: the method, the handoff, the executor's report and
  handoff (with the slice's section), the task, `guidelines/testing.md`, `guidelines/coding.md`,
  `guidelines/coding-saved-game.md`, the diff of the range.

## Searches not found or unclear

- Not found: a decision that says the load checks a saved program by the whole program check of the
  editor; D-401 says it of the reader of previous programs, D-376 of the program check, and a
  decision near `foundations/decisions.md:9475` of a nested condition "refused by the program check,
  by the load". So whether D-213's "out of its range" covers D-376's range of a condition's number is
  unsettled (I-2).
- Not found: a load test for D-490's "also as a saved game state admits it" in the base suite
  (`git grep D-490 -- tests` finds only tests of starting a loop).
- Unclear: whether the „Załóż” part of the damage check counts as reading the data, since `equip` is
  a key of the actions' data; I read a comparison with a constant kind as reading no data file.

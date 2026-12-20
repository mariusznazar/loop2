Status: done with concerns

# Report — fix of the review of Slice 5 (make-change, variant "the fix of a review's findings")

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`; fix range from `80da033a`. `.the-way` at the pinned
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`.

## Commit and files

`8762a7c8` fix: :bug: keep refusing a saved game whose own fields disagree, read a saved program's
condition numbers and places by type alone, and bring D-369 and nature-energy-range in line with the load

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 153 | 49 |
| `src/browser/sim/programs.ts` | 46 | 23 |
| `tests/sim/saved-game-admitted.test.mjs` | 32 | 88 |
| `guidelines/coding-saved-game.md` | 31 | 21 |
| `foundations/decisions.md` (D-369, D-386 *Verification*) | 5 | 4 |
| `foundations/invariants.md` (`nature-energy-range`) | 2 | 2 |
| `tests/sim/body.test.mjs` | 22 | 4 |

Sizes by the rule of D-425 (`skipBlankLines`, `skipComments`), measured with a throwaway ESLint run:
`saved-game.ts` **1440** lines of code (was 1360 at `80da033a`; exception of D-425 still needed);
`programs.ts` **796** (was 783; threshold 800, no exception), its largest function `checkAction` 56.
`npm test -- tests/quality/test_function_and_file_size.py`: exit 0.

## Findings

### I-1 — fixed (orchestrator's ruling 1)

The eight refusals are back in `src/browser/sim/saved-game.ts`, each as at the base:
- a rank only in a tree the document's Understanding holds — `characterSkills(value, trees)`, `Records.trees`
  and the `trees` parameter of `team` restored;
- „Załóż” deals no damage — only the `equip` part (`characterAction`); the healing and spell parts, which read
  the data, stay gone;
- the mark of a broken weapon only on a strike (`characterAction`);
- a turn with no action of the creature only as the last turn, with an action of the character, of an
  encounter the character ended acting first — `exchanges(value, first, outcome)` restored, reading the
  record's own `characterFirst` and `outcome` (the „Rozbłysk” and the flight-on-the-map checks stay gone);
- the step of a move: one tile, none where the run completed as the move ended — `currentActivity` takes a
  `Place` (`minute`, `onMap`, `at`, `completedAt`) again, `hexDistance` imported again;
- the deposit within the frozen bring plan, in its order and up to its counts (`deposited(value, bringPlan,
  completed)`);
- an earning loop only on a map its character completed (D-490, `earningLoop`);
- a line of the report with no minute only as a stop in the open game (`reportLine`).

Their cases are removed from `tests/sim/saved-game-admitted.test.mjs` (the tree, the broken mark, the turn
with no creature action, the deposit, the step, the loop's map, the report line; the helpers `farTile` and
`loopDocument` and the imports they needed went with them). The comments the reviewer names
(`saved-game.ts:830`, `:892`, `:938`, `:1026` at `80da033a`) and those over `earningLoop`, `reportLine`,
`exchanges` and `combatResult` now say these agreements are refused as fields of one document (D-213). The
guideline (`guidelines/coding-saved-game.md`) names them among the agreements of fields — the step of a move,
the deposit within the bring plan, a rank only in a tree of the Understanding — "także wtedy, gdy ich zgodność
zapisuje regułę gry", drops "Zrozumieniem kupującego" and "planem wynoszenia" from what the load does not
compare, and restores the deposit and the tree in the examples.

I hold the reviewer's evidence right: `branchRank` reads `BRANCHES` (`src/browser/sim/skills.ts:73-75`), so my
premise that „Kontra” reads only the document was false, and the plan's list agrees with the literal reading of
D-213.

For Slices 6–8, the cases guarding the restored agreements are to be **kept**, not removed. Each passes again
for its restored part: `tests/sim/saved-game.test.mjs` "a completion of a marked run depositing its planned
counts loads, and a deposit beyond them is refused as shape" passes (it failed at `80da033a`);
`tests/sim/saved-game-suppression.test.mjs` "a map run completed in the minute in which a walk ended loads
back, and its walk heading elsewhere is refused whole as shape" passes; `tests/sim/weapon-wear.test.mjs` "the
mark of a broken weapon of a turn is a boolean, and only a strike holds it true" passes.
`tests/sim/saved-game-spells.test.mjs:873` ("a crafted order of the turns or a turn with no action of the
creature where none can stand …") still fails, at its case "the mage first with no „Rozbłysk”", a refusal
that rightly went; its cases on a turn with no action of the creature, which follow, are refused again and
are to be kept when Slice 8 drops the „Rozbłysk” case.

### I-2 — fixed (orchestrator's ruling 2, the first way)

`src/browser/sim/programs.ts`: the condition check reads a condition's resource, number and place through a
`ConditionReading` (`resources`, `number`, `place`) passed down instead of the set of resources;
`checkProgram(value, run)` and `checkJoinedCondition` use `editorReading(allowedResources(run))`, which is
`checkResource`/`checkNumber`/`checkPlace` exactly as before, so the editor checks the same; the new exported
`checkProgramBy(value, reading)` builds the program by a given reading. `checkAction` is unchanged.
`src/browser/sim/saved-game.ts` holds the load-side reading `SAVED_CONDITIONS`: a resource of any map, a number
by `finite` (any finite number, kept as it stands) and a place by `oneOf(value, GEAR_PLACES)` (a place of the
gear's data, not "a place some item fits"); `program()` reads through `checkProgramBy(value, SAVED_CONDITIONS)`.
The reading stands in `saved-game.ts` and not in `programs.ts`, because with it in `programs.ts` that file
measured 811 lines of code, over the threshold of 800. `previous-programs.ts` (D-401, "only through the check
the program editor uses") keeps `checkProgram`.

New test `a saved program whose condition numbers lie beyond today's range or step loads as it stands` in
`tests/sim/saved-game-admitted.test.mjs`: „Przedmiot poniżej” of 80 (range 0–50) and „Sytość poniżej” of 37.5
(step 1). Seen failing: with `program()` set back to `checkProgram(value, null)` in the worktree,
`npm test -- tests/sim/saved-game-admitted.test.mjs` exit 1, the new test failing at "„Przedmiot poniżej” of
80" with a refusal; restored, exit 0. A case for a place no item fits is **not possible today**: every place
of `GEAR_PLACES` is fitted by some item (`fittedPlaces()` returns all seven).

Guideline: the sentence the reviewer names (`coding-saved-game.md:155-158` at `80da033a`, "Zmiana danych albo
reguł … nie każe odrzucić dokumentu bieżącej wersji") now says that a change of the balance and other data
refuses no document "chyba że dotyka tego, co dane wnoszą do budowy dokumentu", and lists those: an identifier
the data no longer hold, a target the action's data no longer give, an item in a place it no longer fits, a
board of another number of tiles. The list of what the load reads of the data gains the target of an action
(D-443), and the list of what it does not compare gains the range, step and fitting of a condition's number and
place, read by `SAVED_CONDITIONS`; the example "Ścisłe wczytanie" names `checkProgramBy` with
`SAVED_CONDITIONS`.

### I-3 — fixed (orchestrator's ruling 3), through `.the-way/elements/decisions/skill/SKILL.md`

D-369's binding sentence now ends "…, or whose counts are not exactly those of the closed list or do not sum to
the game minute." (the clause on the order of the data's items gone); its *Verification* reads "… the load
refusing a longest streak below the streak going on or above the game minute and counts off the closed list or
not summing to the game minute, admitting each edge, and loading as they stand items out of the order of the
data's items." The tests quoting D-369 quote its two first-sentence openings, which stand word for word; the
foundation check shows no error for D-369. The admitted test's case "the berry before the stick, which the data
list first" holds the new *Verification* part. Mark: `the cycle's` (a consequence of row 1).
- EN: The load refuses a run record whose streaks or counts disagree with the map run, and no longer one whose
  entries stand out of the data's order.
- PL: Wczytanie odmawia rekordu przebiegu, którego passy albo liczniki nie zgadzają się z przebiegiem, a już nie
  temu, którego pozycje stoją poza kolejnością danych.

### I-4 — fixed (orchestrator's ruling 3), through `.the-way/elements/invariants/skill/SKILL.md`

`nature-energy-range`, old: "At every game minute of a map run, the mage's nature energy lies between 0 and the
cap the data files of `src/browser/sim/data/` give it, both included." New: "At every game minute of a map run,
the mage's nature energy lies at 0 or above, and no game minute leaves it higher than both the cap the data files
of `src/browser/sim/data/` give it and the energy it held when the minute began." *Derives from* gains D-386,
and D-386's *Verification* gains `nature-energy-range` after `invariants:` (write.md, step 4.4). The code meets
it: `regainedNatureEnergy` (`src/browser/sim/body.ts:45-48`) returns `Math.min(max, energy + regain)`, so a
well-fed minute brings 150 to 100, never above. The existing test `tests/sim/body.test.mjs` "nature energy
stays between 0 and its cap of 100 at every game minute" starts both runs at the cap, where the new sentence
gives the old one; its comment now says so. A new case there, "nature energy above its cap of 100 is raised by
no game minute" (`invariant: nature-energy-range`), holds the new part (150, well fed and hungry, one minute,
at most 150). Seen failing: with the `Math.min` removed from `regainedNatureEnergy` in the worktree,
`npm test -- tests/sim/body.test.mjs` exit 1, the new case failing (with the two other cap cases); restored,
exit 0 (40 pass). Mark: `the cycle's`.
- EN: The simulation keeps the mage's nature energy at 0 or above and never raises it in a game minute above
  both the cap and what it held at the minute's start.
- PL: Symulacja trzyma energię natury maga na 0 albo wyżej i w żadnej minucie gry nie podnosi jej ponad
  wyższą z dwóch: granicę z danych i energię z początku minuty.

### Minor findings

The findings file holds none; none fixed.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/sim/saved-game-admitted.test.mjs` (final code) | 0 | 11 tests, 11 pass |
| same, with `program()` back on `checkProgram(value, null)` | 1 | the new program test fails at "„Przedmiot poniżej” of 80"; restored before commit |
| `npm test -- tests/sim/body.test.mjs` with `Math.min` removed from `regainedNatureEnergy` | 1 | the new case and two other cap cases fail; restored before commit |
| `npm test -- tests/sim/body.test.mjs` | 0 | 40 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 39 pass |
| `npm test -- tests/sim/document-checks.test.mjs` | 0 | 15 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK (2 tests) |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 1 | the same 7 expected errors as before (D-399 quotes ×4, D-386 quotes ×2 in `team.test.mjs`, `over-limit-game-state` uncited) and the listed `previous-save-slot`; nothing from D-369, D-386, `nature-energy-range`, the guideline or the tests |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U "Wczytanie\s+sprawdza\s+też\s+wobec\s+danych"` | 123 (xargs) | printed nothing |
| `tsc -p tsconfig.browser.json --noEmit`; `eslint` and `prettier --check` on the changed code and tests | 0 | clean |
| `node --test` on every `tests/sim/*.test.mjs` after the final build | — | all pass but the nine files below |
| `node --test` on every `tests/view/*` and `tests/balance/*` file that imports `programs.js` or `checkProgram` (31 files, `program-panel`, `rule-editor`, `rule-editing`, `account-screen`, `balance/campaign`, `balance/agreement` among them) | 0 each | all pass |

`npm test -- tests/sim/saved-game.test.mjs` and the other files of Slices 6–8, with the first failing assertion
of each failing test (node stops a test at its first failure, so later cases of the same test are not seen):
- `tests/sim/saved-game.test.mjs` (Slice 6): 2 fail — "a crafted document of the current version is refused
  whole as shape" at "uses spent above the data's count"; "a chest holding exactly its capacity loads, and one
  piece beyond it is refused as shape". (At `80da033a` it was 3: the deposit test passes again.)
- `tests/sim/saved-game-tiers.test.mjs` (Slice 7): 4 — the three tier refusals; the dodge with damage without
  „Kontra”.
- `tests/sim/saved-game-suppression.test.mjs` (Slice 7): 2 — the activity „wrap” on Martwa strefa; a minute of
  „wrap” there. (The walk test passes again.)
- `tests/sim/saved-game-spells-cast.test.mjs` (Slice 7): 3 — Otulina above its most; a lost turn without
  „Zawierucha”; „Zawierucha” with damage.
- `tests/sim/team.test.mjs` (Slice 7): 4 — uses spent above the data's count, the lowered count (three tests).
- `tests/sim/saved-game-spells.test.mjs` (Slice 8): 4 — Otulina above its most; the branch of „Zawierucha” not
  bought; a refill of a pocket by a spell; "a crafted order of the turns …" at "the mage first with no
  „Rozbłysk”" (its turn-with-no-creature cases to be kept, see I-1).
- `tests/sim/saved-game-pieces.test.mjs` (Slice 8): 2 — a chest of 61 pieces; the stick's count at its limit.
- `tests/sim/weapon-wear.test.mjs` (Slice 8): 1 — the stick at its limit. (The broken-mark test passes again.)
- `tests/sim/pressure.test.mjs` (no slice): 1 — "a saved turn of „Ucisk” that deals damage …" at "a turn of
  „Ucisk” dealing 3" (`healsInCombat` reads the data; that part rightly goes; the case stays unassigned, as in
  the slice's report).

The full gate was not run (held back by the handoff).

## Own-work check

- Requirement most likely unmet: ruling 2's "keep `checkAction`/`programs.ts` for the editor unchanged in what
  it checks". Check: every test of the editor and of what goes through `checkProgram` — all `tests/sim` files
  (only the nine above fail, each for a load refusal), the 31 `tests/view`/`tests/balance` files that import
  the program check, `tests/sim/previous-programs.test.mjs` — exit 0; and the editor's reading is built from
  the unchanged `checkResource`, `checkNumber`, `checkPlace`, the only difference being the parameter that
  carries them.
- Second: D-213's agreements now refused again in every place the reviewer listed. Check: the three guarding
  tests named under I-1 that failed at `80da033a` pass now, and the admitted test holds no case of them.

## Working copies

`.runs/executor-5/` held a copy of
`saved-game.ts` and `body.ts` for the two temporary breaks, the size script `size.mjs`, a copy of the base
`programs.ts` and the test outputs; removed. One test output was briefly written by mistake to
`the ignored working directory of the main checkout worktrees/adm.txt`, outside the worktree, and removed at once.

## Other places that state what changed

- The fix alters what the load refuses (eight agreements back), how it reads a program, D-369 and an invariant.
  Searched: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U "checkProgram|program\s+check[^.]{0,80}load|sprawdzeni[ea]\s+programów"`
  — hits in `balance/campaign.mjs`, `balance/cli.mjs` (the editor's check, unchanged), the guideline (changed
  where it named the load's reading), D-491 *Verification* ("a condition nested too deep refused by the program
  check, by the load and by the reader of a previous save" — still true, the depth bound is read by both
  readings). D-376 and D-459 searched for "load" and "saved game": they state no refusal of the load.
- The comment of the invariant test `tests/sim/body.test.mjs` that restated `nature-energy-range` changed with
  it (a place outside the ruling's list, changed as section 1 of the method gives a fix).
- Named only: `tests/sim/saved-game.test.mjs:5649` area (the record's items out of order) — a case of Slice 6
  that refuses what D-369 now admits; it is among that file's cases, to be removed by Slice 6.
- Repeated code: none taken over; the editor and the load share `checkProgramBy`.

## Defects left uncorrected

- `tests/sim/pressure.test.mjs:672`, case „a turn of „Ucisk” dealing 3” — fails since Slice 5, assigned to no
  slice (named in the slice's report).

## Unread material

- `.the-way/elements/decisions/template.md`, `.the-way/elements/invariants/template.md`,
  `.the-way/elements/common/way_of_working.md` and `rules.md`: not read; I read the two element skills and
  their `read.md`, `decide_entry.md`, `draft.md`, `write.md`, and `.the-way/task-cycle/skill/foundation_step.md`
  whole. The edits are narrow: a clause dropped from one binding sentence, a reworded invariant sentence, one
  link each way; the foundation check passes them.
- `foundations/part_map.md`: not read for the invariant's *Part* (unchanged, simulation).

## Searches not found or unclear

- Not found: a gear place that no item of today's data fits, for a case of the place reading of a saved
  program — every place of `GEAR_PLACES` is fitted.
- Unclear: whether "no game minute leaves it higher than both the cap … and the energy it held when the minute
  began" in `nature-energy-range` is wider than the reviewer's example ("the simulation never raises the energy
  above the cap, and a state above it from a load reads as full"); the reading "reads as full" is D-386's and
  Slice 11's, so the invariant states only what the simulation does to the number.
- Unclear: `tests/sim/saved-game-spells.test.mjs:873` stops at its „Rozbłysk” case, so whether its later cases
  of a turn with no action of the creature pass could not be seen without editing a file outside this fix.

## Choices

- The load-side reading lives in `saved-game.ts` (`SAVED_CONDITIONS`) and `programs.ts` only exports the type
  and `checkProgramBy`. Rejected: the reading and a `checkSavedProgram` in `programs.ts` — 811 lines of code,
  over the threshold. Cost if wrong: the reading moves back once `programs.ts` gains room.
- The load's number reading keeps the number as it stands (`finite`), with no rounding onto a step; the place
  reading takes any place of `GEAR_PLACES`. Rejected: keeping the step's rounding — it would change the
  document.

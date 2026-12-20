FAIL 8762a7c88214e440649ccfc322af348e78bf683c

# Review of the fix of Slice 5 (review-change, review of a fix)

Fix range `80da033a..8762a7c8` (one commit, `8762a7c8`), worktree
`the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`; `git rev-parse HEAD` =
`8762a7c88214e440649ccfc322af348e78bf683c`, the head given. Bounded by
`reports/slice-5-fix-findings.md` (I-1 to I-4) and the orchestrator's rulings: I-1 restore the eight
refusals; I-2 the first way (a load-side reading of condition numbers and places, `checkProgramBy`,
the editor unchanged); I-3/I-4 correct D-369 and `nature-energy-range`.

Counts: blocking 1 (new Important in the fix diff), Minor 1, out of scope 0. Findings of the file:
4 fixed, 0 remain.

## Findings of the findings file

**I-1 — fixed.** All eight refusals stand again in `src/browser/sim/saved-game.ts` as at the base:
the rank only in a tree of the document's Understanding (`characterSkills(value, trees)`, `:438-455`,
with `Records.trees` and `team(..., trees)` restored); „Załóż” dealing no damage, the `equip` part
alone (`characterAction`, `:944-946`); the broken mark only on a strike (`:947-948`); a turn with no
action of the creature only as the last turn, with an action of the character, of an encounter the
character ended acting first, and so no turn with neither action (`exchanges`, `:981-1005`, reading
the record's own `characterFirst` and `outcome`); the step of a move (`currentActivity` with `Place`,
`:886-890`); the deposit within the bring plan (`deposited`, `:1102-1123`); D-490 in `earningLoop`
(`:1479-1484`); the report line with no minute (`reportLine`, `:1564-1566`). The healing, spell,
„Rozbłysk”, flight-on-the-map and suppression parts that read the data stay gone. Evidence: the
admitted test of `80da033a`, run against this head with each case printing its outcome
(working copy, see below), shows exactly its seven cases of these agreements refused as `shape`
("a rank in a tree the Understanding lacks", "a kick marked as breaking a weapon", "a first turn with
no action of the wolf", "a deposit the bring plan does not hold", "a move to a tile two steps away",
"an earning loop on a map its character has not completed", "an open line of the report with no
minute") and every other case loading; the „Załóż” part has no case there and was checked by
reading. The guarding tests of the base pass again: `tests/sim/saved-game.test.mjs` "… a deposit
beyond them is refused as shape", `tests/sim/saved-game-suppression.test.mjs` "… its walk heading
elsewhere is refused whole as shape", `tests/sim/weapon-wear.test.mjs` "… only a strike holds it
true". The cases are gone from `tests/sim/saved-game-admitted.test.mjs`; the guideline
(`guidelines/coding-saved-game.md:86-93`) names the step, the deposit and the tree among the
agreements "także wtedy, gdy ich zgodność zapisuje regułę gry", and the comments no longer cite D-213
for the opposite.

**I-2 — fixed.** `program()` reads through `checkProgramBy(value, SAVED_CONDITIONS)`
(`saved-game.ts:270-298`): a condition's number by `finite` as it stands, its place by
`oneOf(value, GEAR_PLACES)`, its resource of any map; actions still go through `checkAction`
(`itemTargets` kept, *To do* 5). `checkProgram` and `checkJoinedCondition` build the editor's reading
from the unchanged `checkResource`/`checkNumber`/`checkPlace` (`programs.ts:142-160`, `:281-284`,
`:398-400`), so the editor checks what it checked; `previous-programs.ts` keeps `checkProgram`
(D-401). A loaded `{ kind: "itemBelow", value: 80 }` loads (`tests/sim/saved-game-admitted.test.mjs`
new test, passing; my probe below too). A crafted value still cannot throw out of the load: `finite`
and `oneOf` raise the load's own refusal, which `program()` rethrows and `loadSavedGame` catches.
The guideline sentence the finding named (`coding-saved-game.md:155-158` at `80da033a`) now says a
data change refuses no document "chyba że dotyka tego, co dane wnoszą do budowy dokumentu". But the
reading opens a new defect — see N-1.

**I-3 — fixed.** D-369's binding sentence (`foundations/decisions.md:12613`) no longer refuses items
out of the data's order, and its *Verification* (`:12626-12628`) holds "loading as they stand items
out of the order of the data's items", which the admitted test's case "the berry before the stick,
which the data list first" holds. The code (`record`) refuses no order. The foundation check reports
nothing on D-369.

**I-4 — fixed.** `nature-energy-range` (`foundations/invariants.md:958-966`) now reads "lies at 0 or
above, and no game minute leaves it higher than both the cap … and the energy it held when the
minute began", which a loaded state above the cap can meet and which, from a start within the cap,
gives the old sentence. *Derives from* gains D-386 and D-386's *Verification* names the invariant.
`tests/sim/body.test.mjs` gains "nature energy above its cap of 100 is raised by no game minute"
(`invariant: nature-energy-range`), passing (40 pass); the fixer reports it seen failing with the
`Math.min` of `regainedNatureEnergy` removed (not repeated by me).

## New findings in the fix diff

### Important

**N-1. A saved program the load now admits makes every edit of that program throw.**
Place: `src/browser/sim/saved-game.ts:270-298` (`SAVED_CONDITIONS`, the load admits a condition
number beyond today's range or step) against `src/browser/sim/programs.ts:784` (`editProgram`:
`checkProgram(program, null)`) and `src/browser/sim/game.ts:462-469` (`setProgram`, the edit of the
copy in a map run: `checkProgram(program, run)` / `checkProgram(program, null)`), which check the whole
edited program with the editor's reading.
What is wrong: the player with a loaded program holding such a condition edits any rule of it — the
program panel passes the whole program, the untouched condition with it
(`src/browser/view/program-panel-acts.ts:38-48`) — and the editor's check throws
`program: 80 is not a number from 0 to 50`. Nothing between the panel and the store catches it
(`src/browser/view/state-store.ts` has no `catch` around an act), so it ends as an error no code of
the game handled, which by D-323 closes the game to the waiting screen with the sentence of the
failure. Before the fix the same document was refused at the load (the loss I-2 named); after it, the
document loads and the program cannot be edited without the game stopping. The same holds for a run's
copy read through `program()`, and for a place no item fits once the data make one so.
Why it matters: task question 1, answer: "Granica zaufania wymaga, żeby gra się nie wywróciła";
task *To do* 3: places of the simulation and the view that count on a state within a limit "przestają
dawać liczbę ujemną, wartość spoza typu albo wyjątek". The fix's test checks the load alone, so
nothing holds what the admitted program does in play.
Evidence: probe `node .runs/review-slice-5-fix/probe.mjs` (working copy, removed), on `dist` built
from this head: a document of Ala's game whose first program holds
`{ kind: "itemBelow", item: "berry", value: 80 }` → `loadSavedGame` ok; `editProgram(state, id,
program)` with the program unchanged → throws `Error: program: 80 is not a number from 0 to 50`;
`send` with that program → ok. That the page then shows the D-323 failure was read from the code,
not seen in a browser.
Fix (the orchestrator's choice; D-376 keeps the editor refusing a number the player types out of
range): the edit paths check the edited program so that a condition the edit did not touch is read
as the load reads it (for example `editProgram`/`setProgram` through a reading that takes a stored
condition's number by its type), or the panel cannot hand back an untouched out-of-range condition
and the simulation's edit refuses without throwing an error nothing handles; with a test that loads
such a program and edits another rule of it.
Contradiction: yes — task question 1 (answer, "gra się nie wywróciła"), task *To do* 3.

### Minor

**N-2. The guideline's list of what a data change may still refuse is narrower than the load.**
`guidelines/coding-saved-game.md:156-162` ("chyba że dotyka tego, co dane wnoszą do budowy
dokumentu: … identyfikator …, cel …, przedmiot w miejscu …, albo planszę o innej liczbie pól") leaves
out what the paragraph above it lists and the code reads of the data: the kinds kept piece by piece
and the numbers each kind names (`keptPieceByPiece`, `pieceNumberNames`), a branch under the skill
whose tree holds it. A data change of a piece kind's numbers refuses a document the sentence says it
does not. A reference to the paragraph above, in place of a second list, would not drift.

## Declined to judge

- `regainedNatureEnergy` (`src/browser/sim/body.ts:45-48`, `Math.min(max, energy + regain)`) brings a
  loaded energy of 150 down to 100 in one well-fed minute; the new invariant allows it, but whether
  "reads as full" (D-386) lets the simulation lower a loaded energy at a regain is Slice 11's, outside
  this fix — named for the orchestrator.
- The Minor findings of the slice's review (M-1 to M-3): not in the findings file.
- `tests/sim/pressure.test.mjs:672` and the failing files of Slices 6-8: known.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git log 80da033a..8762a7c8`; `git diff` of the range | head as given; one commit; diff read whole |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` | exit 0, 11 pass |
| `node --test` (on that build) `tests/sim/body.test.mjs` / `previous-programs` / `document-checks` | exit 0 each: 40 / 39 / 15 pass |
| `node --test` on the files of Slices 6-8 and `pressure` | as the fixer reports: `saved-game` 2 fail, `saved-game-tiers` 4, `saved-game-suppression` 2, `saved-game-spells-cast` 3, `team` 4, `saved-game-spells` 4, `saved-game-pieces` 2, `weapon-wear` 1, `pressure` 1; the three guarding tests named under I-1 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, the same 7 expected errors (D-399 ×4, D-386 ×2 in `team.test.mjs`, `over-limit-game-state` uncited, listed `previous-save-slot`); none from D-369, D-386, `nature-energy-range`, the guideline or the tests |
| Probe: the admitted test of `80da033a`, each case printing its outcome | the seven agreement cases refused as `shape`, every other case loads |
| Probe: load and edit a program with a condition number beyond the range | load ok; `editProgram` throws; `send` ok (N-1) |

Not run: StrykerJS on the changed simulation files (`saved-game.ts`, `programs.ts`) — its first test
run takes the files of Slices 6-8, which fail by design; unverified until Slice 8. The 31 view and
balance test files that import the program check (the fixer reports them passing) — not run by me;
the editor's reading is built from the unchanged functions, read in the diff. The full gate: not
mine. The checks ran 06:49:38-06:50:59; none longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/game.ts:440-500` (`setProgram`), `src/browser/sim/programs.ts:770-800`
  (`editProgram`), `src/browser/view/program-panel-acts.ts`, `src/browser/view/state-store.ts` (acts,
  for a `catch`), `git grep` of `checkProgram(` callers — to see what the game does with a program the
  load now admits.
- `foundations/invariants.md` `over-limit-game-state` (whole), for N-1's scope.

## Working copies

`.runs/review-slice-5-fix/` held
the diffs of the range, the logs, `probe.mjs` and `old-admitted.test.mjs` (the admitted test of
`80da033a` with its imports pointed to `tests/sim/` and its assertion replaced by a printed outcome);
removed before returning. The `npm test` runs rebuilt the ignored `dist/`; `git status` stayed clean.

## Unread material

- `.the-way/elements/decisions/skill/SKILL.md`, `.the-way/elements/invariants/skill/SKILL.md` and the
  templates of entries: not read; the two foundation edits were compared with the findings and with
  the code and test, and the foundation check passes them.
- Everything the dispatch names read whole: `fix.md`, the findings file, the fix report, the diff of
  the range.

## Searches not found or unclear

- Not found: a `catch` between the program panel's acts and the store's act that would turn the
  editor's `ProgramCheckError` into something other than an error nothing handled; the page's
  behaviour after it was read from D-323 and the code, not seen.
- Not found: a test that edits a program the load admitted beyond today's range.
- Unclear: whether D-376 ("The program check refuses a number that is no finite number, lies outside
  the range or off the step") is meant to bind the edit of a program whose untouched condition came
  from a load; N-1's fix needs that settled.

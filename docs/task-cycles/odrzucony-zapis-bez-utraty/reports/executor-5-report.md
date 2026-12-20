Status: done with concerns

# Report — executor of Slice 5 (make-change): the load checks the build of the document alone

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch
`task/odrzucony-zapis-bez-utraty`, slice base `fc048385a93a0503d39c96f3aaacd04b502bbbd8`; `.the-way` at the
pinned commit `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f` (`git -C .the-way rev-parse HEAD` equal to
`git ls-files --stage -- .the-way`).

## Files changed and commits

One commit: `80da033a` feat: :sparkles: load a well-formed saved game beyond today's rules and data as it
stands, refusing only a badly formed document.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 145 | 468 |
| `tests/sim/saved-game-admitted.test.mjs` (new) | 442 | 0 |
| `stryker.config.json` | 1 | 0 |
| `guidelines/coding-saved-game.md` | 62 | 55 |

## Size of `saved-game.ts` (for Slice 9)

Measured with the two size rules of D-425 as `tests/quality/eslint-size-rules.mjs` sets them
(`max-lines` and `max-lines-per-function`, `skipBlankLines: true`, `skipComments: true`), by a throwaway
ESLint run with the threshold set to 1 so that the count is printed:

- after this slice: **1360 lines of code** (1732 lines in all); at the base 1634 lines of code (2055 in all);
- the largest functions now: `plainMapRun` 104, `game` 102, `team` 58 (threshold 200).

The file stays above the threshold of 800, so D-425's exception stays needed (task question 5, answer a).

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/sim/document-checks.test.mjs` (before any edit, also to build `dist`) | 0 | 15 pass |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` — test written first, before the code | 1 | 10 tests, 10 fail; each fails at its first case with `AssertionError` on the case name, actual `{ ok: false, reason: 'shape' }` against expected `{ ok: true, state: … }`, and none at a precondition |
| a probe of the same file in my working directory (`node --test .runs/executor-5/probe.mjs`, `assertAdmitted` replaced to print each case's result instead of asserting), on the code before the change | 0 (printing) | every one of the 38 cases: the unchanged base document loads, the changed one is refused as `shape` — so each case fails on the old code for the expected reason, not only the first of each test |
| `npm test -- tests/sim/saved-game-admitted.test.mjs` after the code | 0 | 10 pass |
| same, again after `prettier --write` of `saved-game.ts` | 0 | 10 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 39 pass |
| `npm test -- tests/sim/document-checks.test.mjs` | 0 | 15 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` (after `git add` of the new test and `stryker.config.json`) | 0 | 1 test OK |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add` of every changed file) | 1 | 7 errors, all of them the expected ones the handoff names: quotes of D-399 at `tests/account-storage.test.mjs:1569`, `:1686`, `:1774`, `tests/http.test.mjs:4619`; quotes of D-386 at `tests/sim/team.test.mjs:784`, `:833`; `over-limit-game-state` cited by no test; plus the listed line on `previous-save-slot`. No error from my files: the two quotes of the new test (D-213 "The load refuses a document only where it is badly formed", D-386 "Uses spent above the number of uses …" and "The simulation keeps the limits of the balance data …") pass, and the guideline file raises nothing. |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U "Wczytanie\s+sprawdza\s+też\s+wobec\s+danych"` | 123 (xargs) | printed nothing |
| `node node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json --noEmit` | 0 | no error |
| `npx eslint src/browser/sim/saved-game.ts tests/sim/saved-game-admitted.test.mjs` | 0 | no report |
| `npx prettier --check src/browser/sim/saved-game.ts tests/sim/saved-game-admitted.test.mjs stryker.config.json` | 0 | all formatted |

The full gate (`npm test` without a file) was not run: the handoff holds it back. No check ran longer than
15 minutes.

### Tests of the code I touched (every test file that reads a saved game), on `dist` built from my change

Run with `node --test <file>` after the build of the last `npm test -- <file>`:

- pass (exit 0): `tests/account-api.test.mjs` 39, `tests/sim/catch-up.test.mjs` 35, `character-maps` 5,
  `content-revision` 39, `death` 33, `discovery` 67, `joined-program` 12, `judging-record` 16,
  `loop-record` 24, `loop` 47, `program-list` 39, `understanding-order` 6; `tests/view/combat-line-spells`
  8, `end-question` 17, `end-window-game` 27, `game-saver` 25, `judging-cache-page` 6, `login-card-focus` 6,
  `owner-panel` 4, `previous-save` 46, `scene-picture` 81, `trip` 8, `tutorial-paths` 11,
  `uncaught-failure` 19, `account-screen` 135; `npm test -- tests/invariants/test_character_team.py` exit 0
  (6), `npm test -- tests/invariants/test_program_closed_lists.py` exit 0 (4).
- fail as the section announces (exit 1), each failure a refusal that went:
  - `tests/sim/saved-game.test.mjs` (Slice 6): 3 — uses spent above the data's count; a chest one piece
    beyond its capacity; a marked deposit above its planned count.
  - `tests/sim/saved-game-tiers.test.mjs` (Slice 7): 4 — the three tier refusals; the dodge dealing damage
    without „Kontra”.
  - `tests/sim/saved-game-suppression.test.mjs` (Slice 7): 3 — the walk heading elsewhere at a completion
    (the distance of a step, see the classification below); the map run on Martwa strefa holding what a
    suppressed skill gives; the minutes of a spell and the loop's practice of a spell tree there.
  - `tests/sim/saved-game-spells-cast.test.mjs` (Slice 7): 3 — the Otulina above its most / blows not
    bought; a lost turn without „Zawierucha”; „Podmuch” or „Zawierucha” dealing damage.
  - `tests/sim/team.test.mjs` (Slice 7): 4 — uses spent above the data's count, in the team and in the
    settlement, and the lowered count.
  - `tests/sim/saved-game-spells.test.mjs` (Slice 8): 4 — Otulina minutes above the most; „Zawierucha”
    without its branch; a refill of a pocket by a spell; the mage first without „Rozbłysk”.
  - `tests/sim/saved-game-pieces.test.mjs` (Slice 8): 2 — a chest of 61 pieces; the stick's count at its
    limit.
  - `tests/sim/weapon-wear.test.mjs` (Slice 8): 2 — the stick's count at its limit; a kick that broke a
    weapon.
- **fails and is announced by no slice:** `tests/sim/pressure.test.mjs` — 1 of 17, the test at line 672
  "a saved turn of „Ucisk” that deals damage or names an item with no healing, and „Ucisk” as an activity
  outside a fight, are refused as shape", at its case „a turn of „Ucisk” dealing 3”. It names a refusal
  that went: the damage of a turn of an action that deals none (D-144). The other two parts of that test —
  an item with no healing (the program check) and „Ucisk” as an activity outside a fight (kept, see below)
  — still hold. Measured on the base in a working copy (`node --test tests/sim/pressure.test.mjs` in a
  worktree of `fc048385` built with `tsc -p tsconfig.browser.json`): exit 0, 17 pass. So it passes on the
  base and fails after this slice; the section says to name it, and it lies outside my *Change*, so I did
  not touch it. The orchestrator gives it to a slice (Slice 7 or 8 hold the other files of this kind).

## What the load refuses now, check by check (D-213 as Foundation entries, row 1 writes it)

The criterion I applied, from D-213's binding paragraph and its *Rationale*: a check stays where it is a
key, a type or a range of a number of its type, an identifier of the data, a reference the simulation
follows, a hole in a list, a count of pieces against their places, or an agreement of fields of the same
document that follows from what the fields record (the same fact written twice, a sum, the order of
moments, a mark and the record it marks, a count against the list it counts) and reads no game data; and
D-403. A check goes where it compares the state with the balance data or says what an action, a skill, a
branch, a map, a completion or the catch-up would have produced under today's rules — whether it reads
the data or only other fields. The plan's list made this the line: „Kontra” for the damage of „Odskocz”
reads only the document's own ranks and still goes.

### Gone (each with a case in `tests/sim/saved-game-admitted.test.mjs`, except where noted)

1. The chest's capacity, by its counts and by the length of its list of pieces (`chest`, `pieceList`).
2. The backpack's height: the map run's counts and pieces, the counts and pieces of a fight's result, and
   what the map run was entered with (`plainMapRun`, `combatResult`, `record`).
3. The uses of the resurrection above the data's number, in the team and in the settlement of a death.
4. The number of prices of a branch; the points spent against the thresholds of practice; a rank against
   the level of its tier (D-494).
5. The predispositions of the archetype — **no case possible**: the data hold one archetype, whose
   predispositions are every skill of the data, and a key outside the skills is an identifier the data do
   not hold, which stays refused.
6. A rank in a tree the Understanding lacks (D-191/D-200: buying only in a known tree) — a rule of buying
   that reads no data, judged by the line above as a rule of today (uncertain; see "Choices").
7. The limit of blows of the counted weapon (the stick), at the team's character and in a map run (a fight's
   result shares the function; no separate case).
8. The cap of nature energy, in a map run and in a fight's result.
9. The minutes and blows of an Otulina against „Otul”, its branches and „Druga skóra”.
10. „Kontra” for the damage of „Odskocz”; „Rozbłysk” for the mage first; „Zawierucha” for a lost turn; a
    branch for a spell of combat in a turn.
11. The damage of an action that deals none — „Załóż”, the healing actions („Ucisk”), „Podmuch”,
    „Zawierucha” (D-144) — case with „Podmuch”.
12. The mark of a refill only on an action that uses an item (D-457); the mark of a broken weapon only on a
    strike (D-145).
13. A turn with no action of the creature only as the last turn, of an encounter the character ended
    acting first (D-140, D-146); a turn with neither action.
14. All that a map's suppressed skills would refuse (D-120): practice in a suppressed skill (map run, fight
    result, earning loop), an Otulina, an activity a pick there never starts (also „Dorzuć” where lighting
    a campfire is suppressed), a turn of a suppressed action, a flight where every flight is suppressed, a
    burning campfire and a burning item, minutes counted to a suppressed action.
15. The entries a map run was entered with in the order of the data's items (D-369).
16. The deposit within the frozen bring plan, in its order and up to its counts (D-179, D-189); the deposit
    stays `null` exactly when there is no completion.
17. The distance of the step of a move: one tile, or none where the map run completed as the move ended
    (D-71) — a rule of how a move goes; the presence of the tile to step to on a move, and on no other
    activity, stays.
18. An earning loop only on a map its character completed (D-490).
19. A line of the report with no minute only where it is a stop in the open game.

### Kept although they read the data or look like rules (named, as the section asks)

- `BRANCHES[branch].skill !== id` — a branch key under a skill whose tree does not hold it: an identifier
  the data do not hold under that skill.
- `fitsSlot` in the gear and in the pieces of the gear (D-456) — a reference the simulation follows: it
  reads the item of a slot as the kind the slot holds (the weapon of the hand, the carrier of the back) and
  would read numbers another kind lacks.
- An activity whose action is an action of combat (`isCombatVerb` in `currentActivity`) — a reference the
  simulation follows: the minutes of an activity count to its kind, and `MINUTE_KINDS` has no key for an
  action of combat, so the count would turn into `NaN`. This is the part of `pressure.test.mjs:672` that
  still holds.
- `isTurnAction` — the type of `CombatCharacterAction["action"]`.
- A campfire per tile — the simulation finds the campfire of a tile by its place.
- The tiles as many as the map's layout, each at its place; a pace of the closed list (the section keeps
  both).
- Pieces: a piece only of a kind kept piece by piece, exactly the numbers its kind names, each within the
  range of its type (insulation a whole percent up to 100), and wear below the piece's own number it breaks
  at (`wearLimit` reads the piece's own number, no balance).
- Agreements of fields of one document: the minute of a death and of a completion written twice; the sum
  of the minutes of the actions; the longest streak; ids below their next counters and once; a program's
  name once, letter case aside, and a list never empty; the copy's program or deleted name; the deposit
  `null` iff no completion; the death settled iff a death (D-221); the settlement of a first completion only
  on a first completion; a lost generation from 2 and not above the current one; the run's marks against
  the solved maps and the character's completed maps (D-55, D-214), a character's completed maps among the
  solved maps; the earning loop's map run going on (D-241), its completed runs below its number, its streak
  and record; a character in at most one place (manual run, loop, stopped loop); one open report line per
  character; the counts of the screen Wiedza not above the lists they count (D-531); the counts of rules
  against the rules of the counted program; `realMsCarry` below 1000 and the fields only a map run holds;
  the mark of a pause for the tutorial only in the pause of the first minute (D-519); changed slots only
  beside an earning loop (D-460); the uses spent `0` iff no moment of the next return.
- D-403: the Understanding without „Zawsze” and „Eksploruj”, refused as the one exception.
- The program check (`checkProgram`, `checkAction` of `src/browser/sim/programs.ts`) — unchanged and outside
  my *Change*. It reads data beyond identifiers: the range and step of a condition's number
  (`conditionNumber`) and the item targets of an action kind (`itemTargets`). The second is a reference the
  simulation follows (an item it eats or burns); the first is a rule of the editor that a change of the
  data could tighten, so a program the editor once took would refuse a whole save. Named for the
  orchestrator; I did not judge it further, as the plan names the program check nowhere among what goes.

## Own-work check

- Requirement most likely unmet: "Every check against the balance and the rules of today goes … and the
  load trims and repairs nothing." Check 1: a search of the file for every remaining read of game data or
  rule-like helper (`rg -n 'ITEMS\[|MAPS\[|BRANCHES\[|ACTIONS\[|ARCHETYPES\[|fitsSlot\(|keptPieceByPiece\(|pieceNumberNames\(|wearLimit\(|countedWeaponItems\(|MINUTE_KINDS|newUnderstanding\(|PACES|checkProgram\(|checkAction\(|characterName\(|offsetToAxial\(|mapRunEnded\(|gearSlots\(' src/browser/sim/saved-game.ts`,
  exit 0): every hit is one of the kept checks listed above with its reason; no import of `BALANCE` but for
  the paces, of the skills' rules, of the suppression, of `backpackCap`, `blowLimit`, `wrapMost` or of the
  combat effects remains. Check 2: every case of the new test asserts that the load gives back exactly the
  document's game (`deepEqual` with `document.game`), so a load that trimmed or repaired a number would fail
  it; all 38 cases pass.
- Second requirement: the guidelines stop listing the checks against the data and name the agreement of
  fields. Check: the section's search (`Wczytanie\s+sprawdza\s+też\s+wobec\s+danych`) prints nothing, and a
  search of `guidelines/coding-saved-game.md` for `pojemno|wysoko|wskrzesz|wygasz|Kontra|Rozbłysk|Zawierucha|predyspoz`
  (`rg -n … guidelines/coding-saved-game.md`, exit 0) finds them only at line 74 (the rule's *Good*: a chest
  above its capacity loads as it stands) and lines 147–153 (the sentence that says the load does not
  compare them).

## Walk

This slice alters no behaviour a player meets in normal play: the game never writes a document beyond
today's rules, so only a crafted document or a save after a change of the data loads where it was refused;
the handoff says no slice of this change is walked in a browser. Nothing left to a later slice's walk.

## Reaches beyond the dispatch

- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` line 666, Choice 6 (the section cites it): the list
  of new test files only.
- `foundations/decisions.md` D-369 and D-490 (read their binding sentences and *Verification*), and a script
  search of the whole log for "load … refus / admit" to find decisions stating refusals that went (see
  below); D-56, D-214, D-221, D-241, D-456, D-469, D-471 read as hits, all stating kept refusals.
- `foundations/invariants.md` `nature-energy-range` (the old comment of `natureEnergy` named it).
- Code read to judge the checks: `src/browser/sim/pieces.ts` (`wearLimit`), `src/browser/sim/run-record.ts`
  (`MINUTE_KINDS`), `src/browser/sim/program.ts` (`combatItem`, `healsInCombat`), `src/browser/sim/wear.ts`
  (`countedWeaponItems`, `blowLimit`), `src/browser/sim/programs.ts` (the program check's refusals),
  `src/browser/sim/data/*` through a script printing the archetype, skills, items, branches, actions and
  maps; `tests/quality/eslint-size-rules.mjs` for the rule of size.
- Tests read for fixtures and the current form: `tests/sim/understanding-fixture.mjs`, the head of
  `tests/sim/saved-game-suppression.test.mjs`, and `tests/sim/saved-game.test.mjs` lines 60–90 and
  2575–2600 (the small documents of the previous versions, for the guideline sentence).
- `the author's rules on scripts` and `.ai/rules/git.md` (the user's rules on scripts
  and commits).

## Working copies

All stood in `.runs/executor-5/`: the data
probe `inspect.mjs` and its output, the probe of the new test `probe.mjs`, the size script `size.mjs` with a
copy of the base `saved-game.ts`, the outputs of the test runs, and a git worktree of the base `fc048385`
at `.runs/executor-5/base` with a junction to the worktree's `node_modules` (the junction removed first with
`rmdir`, the target checked intact, then `git worktree remove --force`). The whole directory was removed;
`git worktree list` no longer shows it and `git status` is clean. Two search outputs stood in the session's
scratch directory (`a scratch directory of the session, removed` and
`dec2.txt`), where the handoff's rule says no copy goes — a slip; they held only lines of
`foundations/decisions.md`, and both were removed.

## Other places that state what changed

Searches (Git Bash, over the files git lists, `.the-way` left out):
`git ls-files -z -- ':!.the-way' ':!tests' ':!foundations' | xargs -0 rg -n -U -i "load(s)?\s+(would\s+)?refuse|refused\s+(at|by)\s+(a|the)\s+load|the\s+load\s+of\s+a\s+saved\s+game\s+(state\s+)?refus|wczytanie\s+odm|odrzuca\s+zapis|odrzucany\s+jako"`;
the same files for "(saved game|the load|a load|loaded) … (capacity|height|resurrection|uses|tier|suppress|predispos|blows|nature energy|otulina|wrap|Kontra|Rozbłysk|Zawierucha)";
and a script over every decision's text before its *Rationale* for "load … refus", "refus … load / saved
game", "saved game … admit / refus".

Changed, in my *Change*:
- `guidelines/coding-saved-game.md`: rule "Odmowa zamiast wyjątku" (Decision, Good, Bad and text: only a
  badly formed document, the agreement of fields named as the build, D-403 the one exception; the sentence
  "Wolno odmówić więcej, niewolno mniej." gone, since D-213 now makes a new refusal a change of the
  decision); rule "Wersja podnoszona razem z kształtem" (Decision without D-144 and D-494, with D-386; the
  previous versions held by a small document each; the paragraph listing the checks against the data and
  the paragraph of the suppressed skills replaced by what the load reads of the data and what it does not
  compare); examples "Plan wyprawy i skrzynia" and "Umiejętności postaci i wprawa".
- The comments of `src/browser/sim/saved-game.ts` that named refusals that went (the refusal type,
  `loadSavedGame`, `game`, `chest`, `practice`, `characterSkills`, `resurrectionUses`, `gear`, `pieceList`,
  `wear`, `wrap`, `natureEnergy`, `currentActivity`, `characterAction`, `combatResult`, `deposited`, the
  settlement of a death, `plainMapRun`, `record`, `earningLoop`, `reportLine`). The comment over
  `loadSavedGame` still says "checked in this order", and the one over `earningLoop` still says the loop's
  map run "goes on", with D-241 beside it (task *To do* 6).

Named only, outside my *Change*:
- `foundations/decisions.md` D-369: its binding sentence ("… or whose items are out of the order of the
  data's items") and its *Verification* ("… and items out of order") state a refusal this slice drops.
- `foundations/decisions.md` D-490 *Verification*: "an earning loop … refused on one it has not, … also as a
  saved game state admits it" — the load no longer refuses it.
- `foundations/invariants.md` `nature-energy-range`: "At every game minute of a map run, the mage's nature
  energy lies between 0 and the cap …" — a loaded document may now hold more; the plan gives nature energy
  above the cap to Slice 11, which may bring the invariant into line or the foundation may need a word.
- `foundations/decisions.md` D-403 *Rejected* quotes the old guideline sentence "Brakujących kluczy nie
  uzupełniaj. Wolno odmówić więcej, niewolno mniej." — a quotation in a *Rejected*, which stays.
- `tests/sim/pressure.test.mjs:672` — see Checks.
- The test files the section gives to Slices 6, 7 and 8 — see Checks.
- `src/browser/sim/programs.ts` — the program check's ranges and steps of condition numbers, see above.

Comments elsewhere that state a refusal of the load all state kept ones: `src/browser/sim/run-record.ts:58`
(an activity of combat), `src/browser/view/gear-lines.ts:85` (pieces against the gear),
`src/browser/sim/game.ts:404` and `:859` (a safe integer, a death unsettled), `src/browser/view/app.ts:80`.

Repeated code: none taken over. Within `saved-game.ts` the reading of a carried backpack and gear (counts,
pieces, their agreement, gear, gear pieces, their agreement) stands twice, in `plainMapRun` and in
`combatResult`, as it did before; it is no new repeat of this slice and I left it.

## Unread material

- `.the-way/product-guidelines/coding/SKILL.md` and `template.md`: read whole. The SKILL is the refinement
  skill; for the cycle's author I followed `template.md` ("Writing the files", "Required form of a kind"),
  and read none of the step files the SKILL names (`recognize.md`, `settle.md`, …), since no refinement step
  runs here.
- `tests/sim/saved-game.test.mjs`: read only lines 1–30, 60–90 and 2575–2600.
- `.the-way/elements/common/foundation_check.py`: only searched for "quote|sentence".
- Everything else the handoff names was read whole: the method files, the task passages, the foundation
  report, D-213, D-386, D-403, D-206, D-140, D-120, `save-version`, `guidelines/testing.md`,
  `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `tests/sim/saved-game-tiers.test.mjs`,
  `src/browser/sim/saved-game.ts`.

## Searches not found or unclear

- Unclear: whether D-213's "agreement of fields of the same document with each other that reads no game
  data" covers a field relation that encodes a rule of today without reading data — the damage of „Załóż”,
  the mark of a broken weapon only on a strike, a rank only in a tree the Understanding holds, an earning
  loop only on a completed map, a report line with a minute. The plan drops „Kontra” for „Odskocz”, which
  reads only the document's ranks, so I dropped these too; the opposite reading would keep them.
- Unclear: whether the distance of a move's step (one tile, none at a completion as the move ended) is a
  rule of today or part of what `stepTo` means; dropped, which makes one case of
  `tests/sim/saved-game-suppression.test.mjs` fail.
- Unclear: whether the program check's range and step of a condition's number count among the checks
  against the data D-213 removes; outside my *Change*, left as it is.
- Not found: a case for the predispositions of the archetype — today's data cannot hold a skill that is
  outside the one archetype's predispositions and still an identifier of the data.
- `tests/sim/pressure.test.mjs` is announced by no slice as left failing, though one of its cases names a
  refusal this slice drops.

## Choices made

- The criterion above (rules of today go even where they read only the document; structural agreements and
  references stay). Rejected: the literal reading "reads no game data → stays", which would keep the damage
  of „Załóż”, the broken mark, the tree of a rank, the earning loop's map and the report's minute while the
  plan drops „Kontra”. Cost if wrong: a handful of refusals come back in `saved-game.ts` and their cases
  leave the new test.
- Kept the slot checks (`fitsSlot`) and the activity of combat as references the simulation follows.
  Rejected: dropping them as rules of the data — the simulation would read numbers a kind lacks or count
  minutes to no key, giving `NaN`. Cost if wrong: two refusals go in a later slice, with their tests.
- One test file of ten tests grouped by kind, 38 cases, each from a document the game's own functions
  wrote with one value changed; each test asserts first that its unchanged base loads. Rejected: one test
  per case — 38 near-identical tests.
- The test's expected values are the documents themselves (`deepEqual` with `document.game`), as in the
  neighbouring tests of the load; the numbers above the limits are literals far above them.
- `pieceList` keeps its name with no limit, so the three places of pieces still read through one function.

PASS a1af2366698e85bc76cd3f1d9c338d36d78b72f5

# Review 16 report — Slice 16, the saved game's version 13

Range reviewed: `8ee67cb0..a1af2366` on `task/kamien-i-tluk`, one commit (`a1af2366`). `git rev-parse HEAD` in the task's worktree is `a1af2366698e85bc76cd3f1d9c338d36d78b72f5`, the head given. The slice is marked as a trust boundary (`src/browser/sim/saved-game.ts`). I reviewed it for crafted input at that boundary.

## Findings

### Critical

none

### Important

none

### Minor

1. **Two "edges" assert that the load admits combat records the game cannot make.** The place is `tests/sim/saved-game.test.mjs`, test "the counts of blows load at their edges: …", cases "a turn whose strike with the club broke it" and "a combat whose every strike broke its stick".
   - The test cites D-386, "admits every game state the game's own functions make", and its comment says "each edge is a count the game holds".
   - These two cases are not such states. In `LAST_COMBAT_13` the third turn is a refill: a fresh piece goes into an empty hand. For a stick that piece has count 0 after the earlier break (limit 8). For the club it has count 12 (limit 25 for Ala). One blow cannot reach either limit (`wear.ts` `struck`). The result's `wear` also stays at `{stick: 1, club: 12}`, where a break would have set that weapon's count to 0.
   - The assertions therefore pin a leniency: the load does not compare the mark `broke` with the counts. No requirement asks for that.
   - Why it matters: a later, legitimately stricter load ("Wolno odmówić więcej", `guidelines/coding-saved-game.md`, "Odmowa zamiast wyjątku") would break these two cases, though it breaks no requirement. This is the case `guidelines/testing.md`, "Behaviour, not implementation", calls an implementation detail. It is Minor because nothing is wrong today.
   - Fix: drop the two cases, or make them states the game makes (a strike whose count before the blow stands one below the limit, with the result's count at 0).
   - Contradiction: not blocking.

2. **The case "a fourth rank of „Mocne wiązanie”, above its prices" cannot isolate the reason it names.** The place is `tests/sim/saved-game.test.mjs`, in the `CRAFTED` block of the tenth skill.
   - The tree's three thresholds (5, 15, 35) give at most 3 points. Three ranks of the branch already cost 1+1+2 = 4.
   - So a document with that rank is refused for spending beyond the points, whether or not the check against the prices exists. Probe: `practice: 35, ranks: {strongBinding: 3}` is refused as `shape` (`reports/review-16-probe.json`).
   - The check against the prices stays guarded by the existing cases of „Opatrywanie” (`strongerRoll: 4`, `deftHand: 4`). Only the name of this case overclaims.
   - Contradiction: not blocking.

## On the orchestrator's notes

1. **The risk mark.** In `saved-game.ts` the change is the constant, `SAVED_GAME_VERSION = 13`, and its doc comment. I verified each point the note names:
   - **The new document fills each new branch.** Ala of the team holds counts above 0 (`{stick:7, club:12}`), as do Ola, the map run's character, the earning loop's character and the combat result. The first strike holds `broke: true`. The tree `toolmaking` is among Ala's skills, with a rank of „Mocne wiązanie”, and in the Understanding beside `repair`. The stone, rope and club are in the backpacks, the chest and the Understanding. `repair` is among the keys of `minutesByAction`.
   - **The new branches reach the loaded state.** A new test compares them with written-out values.
   - **The document of version 12 is refused.** `DOCUMENT_V12` is refused as `version` (also probed). Its game under version 13 is refused as `shape`.
   - **The crafted cases go through the real load.** They cover:
     - counts with a key that is no weapon, a weapon missing, and counts that are negative, fractional, beyond the safe integers, NaN or infinite;
     - the stick at 8 and 9, the club at 25 or 20 by the rank;
     - a mark of a broken weapon that is no boolean, or true on „Załóż”, „Ucisk”, a kick or a dodge;
     - a strike in a turn or in a program with no target, the rope or the former kind.
   - **Each refusal has the reason the case names.** I ran control probes: the same change without the fault loads (`reports/review-16-probe.json`):
     - the kick or dodge with `broke: false`;
     - a `null` action of the character;
     - the rank removed alone, at Ala or at the map run's character;
     - the rank removed with the club at 19;
     - a tile holding moss.
   - **The fault of the "Napraw" cases cannot be confused with the sum.** A change of `gather` alone is refused, because the minutes must sum to the run's minute. So the cases with `repair` below 0 or fractional keep the sum equal on purpose.
   - **The invariant `save-version` holds.** The version rises with the shape. The earlier documents stay and are each refused as another version. `SAVED_GAME_VERSION === DOCUMENT.version` is asserted (`tests/sim/saved-game.test.mjs:1508`), and so is `DOCUMENT_V12.version + 1` (`:1981`).
   - **Changed invariant tests** (`save-version`, `previous-save-programs-reader`):
     - the version numbers of the preconditions moved;
     - the test of version 11 lost `SAVED_GAME_VERSION === DOCUMENT_V11.version + 1`, which moved to the test of version 12;
     - "a document of another version …" loops over `[0, 10, 11, 12, 14, -1]` in place of `[0, 9, 10, 11, 13, -1]`; version 9 keeps its own test ("the document of version 9 is refused …");
     - the assertion that the last tree is `tending` became one on the last two trees, `["tending","toolmaking"]`, because the data gained a tree.
   - Every other change of these tests is an added case. None of these changes weakens a check without a reason in the data.

2. **The executor's doubt is right.** Per `src/browser/sim/understanding.ts:421-438` and `src/browser/sim/data/skills.ts:86-94`, the tree „Wytwarzanie prostych narzędzi” grows from „Wytwórz — sznur”, „Wytwórz — tłuk” and „Napraw — tłuk”. It enters when a pair has its verb held and at least one of verb and item new. No game of version 12 holds the rope, so the rope is new at its first reveal and the tree would enter. The claim in task item 17 and in the plan's Goal that such a save "would never get" the new tree is false for this tree. The raise is still required, because the shape changed (D-206; `guidelines/coding-saved-game.md`, "Wersja podnoszona razem z kształtem"), and I do not report it as unneeded. No comment of the range and no test makes the false claim:
   - the comment of `SAVED_GAME_VERSION` names only what version 13 holds;
   - the sentence on „Opatrywanie” is about version 11 and was there before.

3. **Known failures owned elsewhere.** I did not run `tests/view/chronicle.test.mjs`, `combat-line.test.mjs`, `gear-words.test.mjs` or `icons.test.mjs`, which belong to Slices 19, 23 and 24.

4. **StrykerJS ran.** It mutated the reading this slice's tests guard (`saved-game.ts` lines 335-351, 597, 676-686, 741, 799-818, 855-868, 1111):
   - 65 mutants: 61 killed, 4 survived;
   - the 4 survivors are `true`→`false` of the values of `COMBAT_VERBS` (`saved-game.ts:336-339`);
   - they are **equivalent**: `isCombatVerb` reads the list with `Object.hasOwn`, so the value of a key is never read;
   - so the key `strike` is guarded in substance: the executor's mutation, `strikeWithStick` in the key's place, failed 25 loads.
   - The changed constant itself gets no mutant: StrykerJS has no mutator of numbers.

## Against the task, the foundation and the guidelines

- **Task item 17.** The version rises by one (`saved-game.ts:101`). The reader of programs keeps `lastVersion: 12` for the former strike (`previous-programs.ts:98`). A program of version 13 holding `strikeWithStick` is skipped and named, and the strike with the stick or the club is read: new case in `tests/sim/previous-programs.test.mjs`, expected values written out.
- **The decisions.**
  - D-206: another version is refused as `version`.
  - D-213: crafted documents are refused whole, and the sweep "no value a document can hold … throws" now covers the new places, because `placesIn(DOCUMENT)` walks `wear` and `broke`.
  - D-401: translation only up to version 12.
  - D-195: see note 2.
  - In the load, the skills that set the limit are the validated ones, not the document's raw value (`saved-game.ts:586,597`, `:1099-1111`, `combatResult` with the map run character's skills).
- **The guidelines.** `guidelines/coding-saved-game.md`: every rule the change reaches holds, including the pairing of a rewritten test document with the raise. `guidelines/coding.md`: lint and format pass, and no function grew. `guidelines/testing.md`: expected values are written out from data and decisions (8, 20, 25, thresholds 5/15/35). The rule "Behaviour, not implementation" gives Minor 1. "Mutation testing" was done (note 4).
- **Reserved choices.** None taken.
- **No test-made special case.** `saved-game.ts` gained no branch or value for a test input.
- **The executor's walk** agrees with the change: version 12 is discarded with the sentence of another version, and version 13 is written. Each unchecked case gives a reason.

## Declined to judge

- The load admits an Understanding that lacks the club, the action `strike` or the action `repair` while the backpacks, programs or tree hold them (probes: `ok`). This leniency was there before, and the slice did not touch those relations.

## Checks run

All in a worktree of `a1af2366` at `.runs/review-16/wt`, with `.the-way` at `6ed3cb36…` (matches the gitlink) and `npm ci` done (exit 0).

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 57/57 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 31/31 pass |
| `npm run typecheck` | 0 | |
| `npx eslint` on the 3 changed files | 0 | |
| `npx prettier --check` on the 3 changed files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| Probe: a copy of `saved-game.test.mjs` with one added case that loads 24 changed documents through the real `loadSavedGame` and writes the outcomes; run with `npm test` on that copy | 0 | outcomes in `.runs/task-cycles/kamien-i-tluk/reports/review-16-probe.json`; the probe file was removed |
| StrykerJS: `node node_modules/@stryker-mutator/core/bin/stryker.js run stryker.review16.json --mutate <the ranges of note 4>`, with a config copy limited to `tests/sim/saved-game.test.mjs`, because other sim tests fail at this point of the cycle | 0 | 61 killed, 4 survived (equivalent), 7 min 19 s |

Not run: the full gate `npm test`, which is the cycle's own run, as the handoff says.

## Reach beyond the dispatch

| What | Where | Why |
|---|---|---|
| The reading of counts, the mark and the combat verbs | `src/browser/sim/saved-game.ts:320-360, 565-600, 660-870, 1080-1112` | To judge which check refuses each crafted case |
| `wear.ts` (whole) and the weapon rows of the items | `src/browser/sim/wear.ts`; `src/browser/sim/data/items.ts:52-63,116,158-160,179` | The limit and `struck`, for Minor 1 |
| `CombatCharacterAction`, `CombatResult`, `Wear`, `RunCharacter` | `src/browser/sim/types.ts:150-290` | The shape |
| The tree's pairs and branches | `src/browser/sim/data/skills.ts:86-94, 284-307` | Note 2 and Minor 2 |
| The entry of trees | `src/browser/sim/understanding.ts:400-450` | Note 2 |
| The version bound and the translation | `src/browser/sim/previous-programs.ts:60-119` | Grep |

## Working copies

- `.runs/review-16/` held the worktree `.runs/review-16/wt` (detached at `a1af2366`, with its `.stryker-tmp` and `.runs/stryker16`), the test logs, the probe output and the saved diff. All removed: `git worktree remove --force` and `git worktree prune`, then the directory removed.
- Kept: `.runs/task-cycles/kamien-i-tluk/reports/review-16-probe.json`, the probe outcomes.
- No process is left running.

## Unread material

The guideline files were read whole (`guidelines/testing.md` in four reads). So were the decisions, the invariants, the part map range, the task passage and the executor's report. The test ranges the plan names were read through the diff of the range and by search, not line by line as whole ranges.

## Searches not found or unclear

- The claim of task item 17 and the plan's Goal that a version-12 save "would never get" the new tree does not hold against `understanding.ts` for „Wytwarzanie prostych narzędzi” (note 2). It is unclear only as a statement of the task; no code or test depends on it.

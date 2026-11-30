FAIL 988e028670ac05d0cabe2570dc76a48147038e90

# Review of slice 24 of `czary-maga`: „Rozbłysk”, the order of the turns and the record that holds it

Range `9feeb556..988e028670ac05d0cabe2570dc76a48147038e90` (3 commits: `8e8224a7`, `3b083382`, `988e0286`); `git rev-parse HEAD` in the worktree is the given head. Planned slice, trust boundary `src/browser/sim/saved-game.ts`; no irreversible operation. Pinned `.the-way` at `45802dc2`, the commit the gitlink records.

Counts: blocking 1 (Important), Minor 0 within the task, out of scope 1.

## Findings

### Important

**I1. The hand-written document of the current version no longer fills every optional branch: a turn with no action of the creature and an order with the character first stand in no frozen document.**

- Place: `tests/sim/saved-game.test.mjs:138-144` (header comment), `tests/sim/saved-game.test.mjs:1578` (`LAST_COMBAT_15.result.characterFirst: false`), `tests/sim/saved-game.test.mjs:1607` (`OLA_FLIGHT.result.characterFirst: false`).
- What is wrong: the slice adds two branches to the saved shape: `CombatExchange.creatureAction` may be `null` (`src/browser/sim/types.ts:219`), and `CombatResult.characterFirst` may be `true` only with „Rozbłysk” (`src/browser/sim/saved-game.ts:1030-1061`). The version-15 document of `tests/sim/saved-game.test.mjs` gets only `characterFirst: false` at both results, and its comment says the null branch "stands in the documents of `tests/sim/saved-game-spells.test.mjs`". Two lines later the same comment still says "The document fills every optional branch of the game state", which is now untrue.
- Why it matters: the rule "Wersja podnoszona razem z kształtem" of `guidelines/coding-saved-game.md:104-110` (invariant `save-version`, D-206) binds this change. It says: "Test zapisanego dokumentu bieżącej wersji (`tests/sim/saved-game.test.mjs`) wypełnia każdą gałąź opcjonalną … Zmiana kształtu każe ścisłemu wczytaniu odmówić temu dokumentowi, więc test czerwienieje."
  - That guard works only because the document is written by hand and frozen.
  - The documents of `tests/sim/saved-game-spells.test.mjs` are no substitute. `documentWithFlare` (`tests/sim/saved-game-spells.test.mjs:710-741`) is built by today's `resolveCombat` and `savedGame`, so it follows any later change of the writer and the reader together.
  - Example: a later change that writes a turn with no action of the creature by leaving the key out instead of `null`, made in both the writer and the reader without a version raise, turns no test red. That is the very failure the rule exists to catch.
  - This task made the same kind of branch earlier, and it went into the frozen document. The comment at `tests/sim/saved-game.test.mjs:157` lists "a flight and a lost turn in a combat record", from slice 5. So the departure is not forced by the form of the document.
- Evidence: the file's own comment (lines 138-144) and the two values at 1578 and 1607. The executor names this way as its own choice 5 in `reports/executor-24-report.md` ("a reviewer may ask for it there"). It gives the hand work as the reason: skills, Understanding trees and turns. Per the method, a stated cost does not lower the grade.
- Fix the reviewer would accept: give one encounter of the version-15 document the character-first order. The flight of Ola (`OLA_FLIGHT`) is the natural place: Ola's run character with `sparkSpell: { practice: 70, ranks: { firstBlow: 1 } }`, the Understanding holding the tree of „Rzucanie czaru Iskra” if it does not yet, `characterFirst: true`, and the last turn a „Podmuch” with `creatureAction: null`. Then the comment says so again, and "fills every optional branch" is true.

Contradiction: no

### Minor

none within the task.

### Out of scope

- **O1 (Minor, out of scope: a foundation entry no slice of this change edits by its *Change*).** `foundations/decisions.md:7035-7037`: the *Verification* of D-140 still says that „Rozbłysk” and „Zawierucha” are held by "no test … yet". `tests/sim/rozblysk.test.mjs` now holds „Rozbłysk", in every turn and with „Zawierucha" in the same turn, and `tests/sim/combat-spells.test.mjs` holds „Zawierucha". The executor reports the same thing. It belongs to the foundation skills, at the orchestrator's choice.

## What I checked and found right

- **Order of the turns** (`src/browser/sim/combat.ts:280-323`, `335-391`):
  - `combatTurn` gives the character's action first when `characterFirst`, and ends the turn with `creatureAction: null` where that action beats the wolf or flees by „Podmuch" (`outcomeOf(...) !== "creatureDeparted"`).
  - Without the branch, the order and the lethal-bite early end are unchanged.
  - The character's own action cannot bring its health to 0, so the null part never pairs with `characterDied`.
  - `ruleStarts` counts the same rules as before.
- **„Zawierucha"**: `losingTurn` needs no change. With the character first, the "next creature action not yet come" is that of the same turn.
- **`actsFirst`** (`src/browser/sim/combat-spells.ts:37-39`) reads the data effect `firstStrike` (D-18), not the branch's id, and the tests tell it apart from „Mocniejsza iskra".
- **Probe** `reports/review-24-probe-flare.mjs`, my own: fights with „Rozbłysk” that the slice's tests do not cover, each saved by the game and loaded back. Every one loads `ok`.

  | Fight | Outcome | Wolf's actions |
  |---|---|---|
  | No feasible rule | the mage dies in 15 turns | every one present |
  | „Iskra" | the wolf is beaten in 4 turns | the last is null |
  | „Zawierucha" recast each turn | — | 4 lost turns, refreshed and not added (*To do* 5) |
  | the same without „Rozbłysk" | — | `strike` first, then 4 lost |
  | „Podmuch" at 5 energy | not cast, kicks win | — |
- **Trust boundary, the load** (`src/browser/sim/saved-game.ts:1008-1107`):
  - `characterFirst` is read by `flag`: a non-boolean, a missing key and an extra key are refused.
  - `true` is refused where the map run's character (`character.skills`, `saved-game.ts:1438`) has no „Rozbłysk".
  - A null creature part is refused anywhere but the last turn of a character-first result whose outcome is `creatureDefeated` or `characterFled` and which holds an action of the character.
  - Every refusal is the file's own `Refused`, so the load throws nothing.
  - The crafted cases, a case per value, and the hostile-value sweep over the order, the outcome and the last turn stand in `tests/sim/saved-game-spells.test.mjs`. They are marked `invariant: save-version` and pass.
  - The run character's skills do not change within a map run (`newMapRun` copies them, and `teamAfterDeath` changes only the team's character), so a save the game makes is never refused by the new check.
- **The order for a character with „Rozbłysk"**: the load takes `characterFirst: false` for such a character, which the game never writes. The *Goal* lists the refusals it asks for, and this one is not among them. The guideline asks the load to refuse no less than the types allow ("Wolno odmówić więcej, niewolno mniej"), so this is no finding.
- **Version**: the shape changed inside version 15, with no raise. The comment over the document names the exception, as `guidelines/coding-saved-game.md:111-114` asks. No document of version 15 exists outside this branch.
- **Tests**:
  - `tests/sim/rozblysk.test.mjs` asserts each requirement of the *Checks*: the kick before the bite in every turn, the null wolf part in the beating turn, „Podmuch" first with no bite, „Zawierucha" taking the same and the next turn, the lethal bite after the mage's action, and the flag.
  - Its expected values come from D-140, D-144 and D-146 by arithmetic, not from the code.
  - StrykerJS on the changed ranges: 121 killed, 3 timeouts, 0 survived, 0 with no coverage. `rozblysk.test.mjs` killed 12 and `saved-game-spells.test.mjs` 28.
- **Size**: `resolveCombat` is shorter than before, and the size test passes.
- **Other consumers** of the creature's part: `src/browser/view/body-blow.ts:46` and `src/browser/view/combat-line.ts:87-95` take only a null guard. `run.ts:896`, `game.ts:167` and `chronicle-entries.ts:409-451` read only the character's part. A search of the repository finds no other reader, `balance/` included.

## Declined to judge

- The paragraph of the record prints the wolf's part before the mage's with `characterFirst: true`, prints „Wilk odskakuje" for a lost turn and „Wilk odszedł." after a flight (`src/browser/view/combat-line.ts`). The plan gives the view's rewrite to slice 15. This slice only had to keep it building and passing, which it does.
- `tests/view/chronicle.test.mjs`: 3 failures about the first chill, reported by the executor on base and head alike. I did not run it. No file of the slice touches the chronicle's tests or their path.

## Checks run (from the worktree root, after `npm run build` → 0)

| Command | Exit |
|---|---|
| `node scripts/test-node-file.mjs tests/sim/rozblysk.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/combat-spells.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/view/combat-line.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/view/body-blow.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/encounters.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game-pieces.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/weapon-wear.test.mjs` | 0 |
| `npm run typecheck` | 0 |
| `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` | 0 |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 ("0 errors") |
| `npx eslint` on the 9 changed TS/test files | 0 |
| `npx prettier --check` on the same and `stryker.config.json` | 0 |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/combat.ts:280-391,src/browser/sim/combat-spells.ts:33-39,src/browser/sim/saved-game.ts:1008-1107"` | 0; 121 killed, 3 timeout, 0 survived; 5 min 6 s |
| `node .runs/task-cycles/czary-maga/reports/review-24-probe-flare.mjs` (mine) | 0; results above |
| `node .runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs` (slice 7's) | 0; the same three lines as at slice 7, wolf first |

Not run: the full gate (`npm test`), as the handoff orders. No screenshot: the slice changes no layout, and the view's text is slice 15's.

## Reaches beyond the dispatch

- `src/browser/sim/run.ts:870-917`, `src/browser/sim/game.ts:150-178` and `675-720`, `src/browser/sim/loop.ts:55-104`, `src/browser/view/chronicle-entries.ts:395-477`: the consumers of the record, and whether a run character's skills can change after a fight.
- `src/browser/sim/skills.ts` (a search for `skillBonus`, `branchRank`, `branchActionAvailable`) and `src/browser/sim/data/skills.ts:150-160`, `376-390`: how `firstStrike` is read.
- `src/browser/sim/saved-game.ts:140-220`, `940-1131`, `1405-1445`, `1796-1860`: the reader's helpers, the turn and result readers, where they are called, and the version gate.
- `foundations/decisions.md:7063-7302`: D-141 through D-147 whole, which takes in D-142, D-143 and D-145 beside those named.
- `reports/executor-10-report.md` from line 110 to the end, as the handoff points to its "Questions".
- `tests/sim/saved-game.test.mjs:120-159`: the header of the documents.

## Working copies

- `.runs/review-24/`: the outputs of the checks and the probe. Removed with `rm -rf` on its full path, `.runs/review-24`. Absent afterwards.
- One output file was first written by mistake to the shell's `/tmp/r24.out`, outside the directory the handoff names. I removed it right after the first run of tests.
- No worktree was made. `git worktree list` shows none of mine, and `git status` of the reviewed worktree is clean.
- Kept beside this report: `reports/review-24-probe-flare.mjs`, the input and command of the probe above.
- Stryker's own files, which stay outside the rule:
  - `.runs/stryker/mutation.json`, its report.
  - `.stryker-tmp/sandbox-97lFrB/` and `.stryker-tmp/sandbox-XD8yjD/`: left by earlier runs, not mine; my sandbox was removed by Stryker itself.

## Unread material

none. I read whole the passages of the task and the spec, the entries D-140, D-141, D-144, D-146, D-147 and D-206, the invariant `save-version`, the glossary term „combat turn", and the part map's `simulation`. I also read whole the guideline files `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md` (in three parts covering all 510 lines) and `src/browser/AGENTS.md`.

## Searches not found or unclear

- `stryker.out` had no `Survived` line. I confirmed this by the table's survived column, which is 0, and by `rozblysk.test.mjs` among the killers ("killed 12").

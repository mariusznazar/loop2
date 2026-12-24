# Report: executor of Slice 7

**Status:** done with concerns

Concerns: (1) two tests of `tests/sim/combat-discovery.test.mjs` turn red by this slice, and I could not tell from the handoff whether that file is named by Slices 13, 17-23 or 25; (2) the guidelines `coding.md`, `coding-simulation-module.md`, `coding-content-data.md` and `testing.md:1-154` were read whole only after the code was written and committed (their first output came back truncated); I found nothing in them the change goes against; (3) no screenshot is published for the request.

## Commit and files

`bc729a2d` feat: add „Kopnij w łapę”, which weakens every later blow of the creature by a third (D-771, D-772), on base 94e13f37. Not pushed.

| File | + | - |
|---|---|---|
| src/browser/sim/combat-spells.ts | 22 | 5 |
| src/browser/sim/combat.ts | 16 | 3 |
| src/browser/sim/data/actions.ts | 30 | 8 |
| src/browser/sim/data/branches-without-number.ts | 9 | 0 |
| src/browser/sim/data/skills.ts | 3 | 2 |
| src/browser/sim/program-check.ts | 2 | 0 |
| src/browser/sim/program.ts | 1 | 0 |
| src/browser/sim/saved-game.ts | 1 | 0 |
| src/browser/sim/types.ts | 3 | 0 |
| tests/sim/paw-kick.test.mjs | 243 | 0 |

`skills.ts` has 720 physical lines, so more than 40 free lines of code remain under 800.

## Checks

| Command | Result |
|---|---|
| Failing run first: `npm run build`, `node --test --test-concurrency=2 tests/sim/paw-kick.test.mjs` with the action added as `combat: { damage: 0 }` and no weakening | exit 1, 2 pass, 8 fail. Seven failed on assertions of behaviour; the save and load case failed on its own setup (`send: map forest is not available`), fixed afterwards |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/paw-kick.test.mjs tests/sim/combat.test.mjs tests/sim/combat-effects.test.mjs tests/sim/shield.test.mjs` (after the commit) | exit 0, 53 pass, 0 fail |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | first run: 2 errors (two `decision:` quotations of D-771 did not begin a sentence); fixed; after the commit 0 errors |
| `python -B tests/quality/test_function_and_file_size.py` (through the queue) | exit 0, 2 tests OK, both before and after the commit |
| `npx eslint src/browser/sim tests/sim/paw-kick.test.mjs`, `npx prettier --check` on the same | no report; Prettier first reported the new test file, rewritten with `--write` |

`npm test` not run (rule of the cycle).

### Tests beyond the slice's Checks

Run through the queue, on this slice and on a worktree of the base 94e13f37: `tests/sim/{skills,data,tiers,discovery,combat-discovery,descriptions,effect-spells,weakening,saved-game,action-targets}.test.mjs` and `tests/view/combat-line.test.mjs`.

- Base: 275+ cases pass (`pass 276`, `fail 45`). Slice: `pass 274`, `fail 47`.
- The only names red here and not on the base: in `combat-discovery.test.mjs`, "the first attack of the bear, met before any wolf, brings the set of combat..." and "the first attack of the fox brings the set of combat and the fox to one who lacks the set". Cause, verified in the assertion diff: the hand-written set of combat lacks `kickPaw`, which now enters with the tree „Kopanie” at the first attack, as task.md point 4 requires ("przy pierwszej napaści dowolnego stworzenia").
- The other 45 are red on the base too. Some of them list content by hand that this slice also changes (for example the thresholds of „Kopanie” in `skills.test.mjs:130`, `[10, 30, 60, 105]`), so they may now have one more cause. I compared names, not messages.
- The rest of `tests/` not run.

## Own-work check

Requirement most likely not met: "the kick never brings a blow to zero by itself", and its order after the waiting reduction and the shield. Check: the task's table of one blow, every row with every creature, in `paw-kick.test.mjs`, including the rows where the shield leaves 1 or 0. It passes: 0 stays 0 for the wolf with „Odskocz” and a shield of 2, and 1 stays 1 where the third would take more. The whole-fight rows for stick and club give 22/44/108 and 17/26/60, and the club with „Żar” or „Szron” against the bear loses 60, as the task states. No value of the task failed my reckoning.

## Walk through the running product

The change alters what a user sees. Way: the built game on the local start (`tests/browser/local-game.mjs`: its HTTPS proxy, a database per start), one headless Chromium of its own, Windows 11, computer layout 1280x720 and phone 360x740. The game states were built with the simulation's functions and put by the ordinary save request. The fight was resolved by `advanceMinutes` in Node from an injected active attack of a wolf, then loaded and drawn by the game; it was not resolved by the clock running in the browser.

| Case | By what | Verdict |
|---|---|---|
| „Kop w łapę” stands under „Kopanie”, level 4, after „Podcięcie”, price 3, one rank, its sentence, no „teraz → po kupnie” | screen Postać, tab Umiejętności | as required |
| Buying it takes 3 points and is saved | click „Kup”, read of the server's save | as required: 4 pkt to 1 pkt, `ranks {pawKick: 1}` |
| „Kopnij w łapę” stands in „Żywność i walka” right after „Kopnij”, with its description and „tura” | pick of a rule's action | as required; without a run the cell reads „wybierzesz w przejściu postaci, która ją kupiła”, as other bought actions do |
| The paragraph of a fight reads „Mag kopie w łapę: wilk 24/24”, later blows of the wolf are 5 | chronicle of the map run | as required: −7, then −5 to the end |
| „Teraz” says „Walczy z wilkiem”; the rule reads „tylko w walce” outside a fight and counts its one use | screen of the map run, both layouts | as required |
| „Kopnij w łapę” is in Wiedza | tab Wiedza, both layouts | as required (after „Kopnij”) |
| side observation | screenshots | see below |

What I did not check: the sign „trwa walka” at the rule during the minutes of an attack on screen (held by a test of `judgeProgram`); a fight with the fox or the bear on screen (held by tests); the discovery window at the first attack (held by the tests of discovery, see the two red ones); the phone layout of the screen Postać and of the pick; a club or stick fight on screen.

Side observation, not verified: in the screenshot of the pick the cells „Żar” and „Szron” show no icon, though `assets/icons/burning-embers.svg` and `frozen-orb.svg` exist. It may be only the load not being finished at the moment of the shot; this slice does not touch those cells.

Left to a later slice: the icon of the action (borrowed „boot-kick” of „Kopnij” until Slice 13).

Screenshots: inspected (screen Postać, pick, map run on phone) and removed, none kept or published. D-418 and D-419 give the place (`mariusznazar/screenshots`); if the request is to show this slice's screens, the shots have to be made again.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The effect is `{ kind: "blowCut", divisor: 3, recast: "refused" }`; `turns` moved into the three kinds that have it | a fraction `0.333…` in the data, or an optional `turns` | a rename or a change of one data row and `cutBlow`; an integer divisor cannot express two thirds |
| `cutBlow` stands in `combat-spells.ts` beside the other lasting effects | inline in `creatureAction` of `combat.ts` | a move of one small function |
| In `characterTurn` an action with neither blow, reduction nor `strikes` falls into a branch that gives one practice and no damage | a branch on the kind `kickPaw` | the branch would take a later action that only leaves an effect, which is what it should do |
| `revealedBy: { kind: "treeDiscovered", skill: "kicking" }` | `attackedByAny` | one data row |

## Other places that state what changed

Searched over the files git tracks (without `.the-way`, `carried-documents.mjs`, `assets`): the old thresholds „10, 30, 60, 105”, „kinds of the actions of combat”, „waiting reduction”, „lasting effect(s)”, „trwa walka”, „Kopnij w łapę”, „Kop w łapę”; `kickPaw|łapę|D-771|kicking|„Kopanie”` in the glossary, invariants, part map, guidelines, skills, `tests/balance`, `scripts`.

- Changed, in my *Change*: the comment of `CombatEffect` and of `LastingEffect` (`actions.ts`), of `LastingEffects` and `startedTurn` (`combat-spells.ts`), of `creatureAction` and `characterTurn` (`combat.ts`).
- Named, outside my *Change*: `tests/sim/skills.test.mjs:130` (old thresholds of „Kopanie”); the hand-written set of combat in `tests/sim/combat-discovery.test.mjs` (two red tests above).
- Foundation entries (D-140, D-771, D-772 and others) already state the new behaviour; nothing to change there.

## Reaches beyond the dispatch

- `src/browser/view/combat-line.ts` (the turn's words), to confirm the paragraph needs no change.
- `src/browser/sim/run.ts`, `understanding.ts`, `skills.ts` (`branchActionAvailable`), `data/creatures.ts`, `data/items.ts`: to confirm no other list of verbs, how a tree's actions are revealed, and the numbers of the tables.
- `tests/sim/{great-renewal,combat-effects,shield}.test.mjs`, the fixtures and `tests/browser/{local-game,known-game,screens}.mjs`: patterns for the tests and the walk.
- `.claude/skills/loop2-play/SKILL.md` (its first part) and decisions D-418, D-419: the way to the running product and the place of screenshots.

## Working copies

All under `.runs/executor-7/`: helper edit scripts, logs, the walk script, screenshots, and a detached worktree of the base at `.runs/executor-7/base` with a junction `node_modules` to the task worktree's. The junction was removed first (`rmdir`), then the worktree (`git worktree remove --force`, `git worktree prune`), then the directory. All removed; `node_modules` of the task worktree is intact.

## Unread material

None of the files named; the four guideline ranges under concern (2) were read late. The foundation entries named by number only (D-140, D-309, D-495, D-496, D-479, D-150) I did not read whole; of D-140 the opening paragraphs and its sentence on an effect with no number of turns.

## Searches not found or unclear

- Whether `tests/sim/combat-discovery.test.mjs` is among the tests the later slices repair: the handoff names the slices, not the files.

# Report: executor of Slice 8

**Status:** done with concerns

Concerns: (1) the paragraph of a fight reads „Mag rzuca: wilk 0/24” with no instrumental of the weapon; task point 14 asks „Mag rzuca kamiennym nożem”, and `src/browser/view/combat-line.ts` is not in my *Change* nor in my *Goal*, so I left it (please check that a later slice holds it); (2) the screenshots were inspected and removed, none published.

## Commit and files

`291379f0` feat: add „Rzuć”, which throws a made weapon for three times its damage and loses it (D-772, D-774), on base bc729a2d. Not pushed.

| File | + | - |
|---|---|---|
| src/browser/sim/branch-actions.ts | 17 | 2 |
| src/browser/sim/character.ts | 6 | 0 |
| src/browser/sim/combat.ts | 7 | 2 |
| src/browser/sim/data/actions.ts | 20 | 1 |
| src/browser/sim/data/branches-without-number.ts | 8 | 0 |
| src/browser/sim/data/skills.ts | 4 | 3 |
| src/browser/sim/program-check.ts | 1 | 0 |
| src/browser/sim/program.ts | 24 | 19 |
| src/browser/sim/saved-game.ts | 1 | 0 |
| src/browser/sim/types.ts | 3 | 0 |
| tests/sim/throw.test.mjs | 250 | 0 |

**The shared sentence** „nie znasz miejsca, gdzie leży {rzecz}” now stands in `src/browser/sim/character.ts`, `unknownPlace(resource)`. `walkTo` in `program.ts` and `summonRefusal` in `branch-actions.ts` call it. Both files already imported `character.ts`, so no cycle is added. `character.ts` is outside the listed *Change*; the handoff's added instruction asks for such a place.

`skills.ts` has 721 physical lines, so more than 40 free lines of code remain under 800. `SAVED_GAME_VERSION` already is 30.

## Checks

| Command | Result |
|---|---|
| Failing run first: `npm run build`, `node --test --test-concurrency=2 tests/sim/throw.test.mjs` with the action added as `combat: { strikes: "target" }` | exit 1, 2 pass, 7 fail, each on an assertion of behaviour (8 in place of 24, price with no piece, and so on) |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/throw.test.mjs tests/sim/paw-kick.test.mjs tests/sim/gear-combat.test.mjs tests/sim/pieces-run.test.mjs` | exit 0, 40 pass, 0 fail |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | exit 0, 0 errors |
| `python -B tests/quality/test_function_and_file_size.py` (queue) | exit 0, 2 tests OK |
| `npx eslint src/browser/sim tests/sim/throw.test.mjs`, `npx prettier --check` on the same | exit 0 |

`npm test` not run (rule of the cycle). One edit of a comment in `program.ts` came after the run of the four test files and before eslint, prettier, the size test, the related run below and the commit.

### Tests beyond the slice's Checks

Through the queue, on this slice and on a worktree of the base bc729a2d: `tests/sim/{skills,data,tiers,discovery,combat-discovery,descriptions,saved-game,saved-game-tiers,saved-game-admitted,action-targets,former-names,tree-entry,program-rule-pick,rule-pick-data,hints,actions,program-closed-lists,walk-feasibility,summon,great-renewal,combat,weakening,spells-data,repertoire,content-identifiers,weapon-wear,gear-acts,purity}.test.mjs` and the `tests/view/` files matching combat-line, rule-pick, item-target, knowledge.

- Base: 648 pass, 59 fail. Slice: 648 pass, 59 fail. The sets of red test names are identical (compared by name, not by message).
- So a red test may have one more cause from this slice. Known: `tests/sim/skills.test.mjs:129` lists the old thresholds `[15, 40, 100, 300, 550, 870]`.
- The rest of `tests/` not run.

## Own-work check

Requirement most likely not met: the rows of the task's table, „2 tłuki” and „3 kamienne noże”. Check: whole fights in `throw.test.mjs`: two clubs 7/8/24, three knives 7/16/36, one knife 7/16/60, each against wolf, fox, bear. They pass. The values of the table passed my reckoning: the club to strike with is needed only in the knife rows.

## Walk through the running product

The change alters what a user sees. Way: the built game on the local start (`tests/browser/local-game.mjs`, a database per start), its Chromium, headless, Windows 11, computer 1280x720 and phone 360x740. States were built with the simulation's functions and put by the save request. The fight was resolved by `advanceMinutes` in Node from an injected attack of a wolf, then loaded and drawn by the game.

| Case | By what | Verdict |
|---|---|---|
| „Rzut bronią” under „Walka bronią jednoręczną”, „od poziomu 4”, between „Mocniejszy cios” and „Parowanie”, price 3, one rank, its sentence, no „teraz → po kupnie” | screen Postać, tab Umiejętności | as required |
| „Rzuć” in „Żywność i walka” right after „Uderz”, with its description and „tura”; greyed without a run with „wybierzesz w przejściu postaci, która ją kupiła” as other bought actions | open pick of a rule's action | as required |
| „Czym rzucić?” offers the four made weapons, no stick, each with its price „(1 …)” | open pick | as required |
| Rule reads „Rzuć — Kamienny nóż”, the opened rule „(1 kamienny nóż)” | screen Programy | as required |
| Knowledge card: description, „Czas: tura”, no „Zużywa” | Wiedza | as required |
| A thrown knife of the backpack: refill said, wolf to 0/24, one knife left of two, nothing in the hand, practice +1, „tylko w walce” outside | screen of the map run, both layouts | as required |
| The paragraph names the weapon by its instrumental | chronicle | **not met**: „Mag rzuca: wilk 0/24” (concern 1) |
| side observation | screenshots | nothing further noticed |

What I did not check: buying the branch by the button „Kup” (the shared path of every branch); „nie znasz jeszcze celu” with no weapon known (generic code over `itemTargets`); Wiedza entering at the first attack; the chronicle on the phone layout was not read; a fight with the fox or the bear on screen.

Left to a later slice: the paragraph's instrumental (see above); the icon (borrowed `deadly-strike` of „Uderz” until Slice 13).

Screenshots: inspected and removed, none kept or published. D-418 and D-419 give the place (`mariusznazar/screenshots`); they have to be made again if the request is to show them.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The effect is `{ throws: "target", multiplier: 3 }`, a kind of `CombatEffect` of its own | `strikes` with an optional multiplier | a change of one data row and four tests of `"throws" in effect`; the optional field would need a second mark for the loss of the piece |
| `combatDamage` multiplies the piece's damage; `thrownAway` in `branch-actions.ts` empties the slot, called from `afterBlow` of `combat.ts` | the whole throw in `branch-actions.ts` | a move of a few lines; the damage stays in one place with the strike's |
| „Mocniejszy cios” and „Parowanie” stay out by their data, which name `strike` alone; no code excludes them | an explicit exclusion | a later branch that names `throwWeapon` would raise the throw |
| `unknownPlace` in `character.ts`, beside `lacking` | `hex.ts` or the resources' data | a move of one function |

## Other places that state what changed

Searched over the files git tracks (without `.the-way`, `assets`, `carried-documents.mjs`): the old thresholds of the tree, „„Uderz” its”, „„Uderz” with every”, „strikes or heals”, „a strike wears / Only the strike / a strike has no price”, „„Uderz” i „Ucisk””, „nie znasz miejsca”, „kamiennym nożem”, `characterTurnWords`.

- Changed, in my *Change*: comments of `CombatEffect`, of the grown pair of „Walka bronią jednoręczną”, of `actionPrice`, `combatItem`, `combatDamage`, `combatRefusal`, `otherInHand`, `missingInCombat`, `pieceSlots`, `afterBlow`, `characterTurn`.
- Named, outside my *Change*: `src/browser/sim/data/items.ts:196` („`weapon` gives „Uderz” its targets”, now „Rzuć” too); `tests/sim/skills.test.mjs:129` (old thresholds); `tests/sim/former-names.test.mjs`, whose register holds no `throwWeapon` or `weaponThrow` (nor the ids of the earlier slices I looked for, `kickPaw`, `pawKick`, `summon`); `guidelines/coding-content-data.md` asks for them in the same change.
- `src/browser/sim/wear.ts:137` („Only the strike wears a weapon”) stays true.

## Reaches beyond the dispatch

- `src/browser/sim/{action-targets,pieces,character,understanding}.ts`, `src/browser/view/combat-line.ts`: to confirm the targets, the refill, the reach of the rules and the paragraph.
- `tests/sim/paw-kick.test.mjs`, `tests/browser/{local-game,known-game,screens}.mjs`: patterns for the test and the walk.
- The report of executor 7, for the walk's way (it lies in `reports/`, not named by my handoff).

## Working copies

All under `.runs/executor-8/` of the task worktree: helper edit scripts, logs, walk scripts, screenshots, and a detached worktree of the base at `.runs/executor-8/base` with a junction `node_modules`. The junction was removed first, then the worktree (`git worktree remove --force`, `git worktree prune`), then the directory. All removed; `node_modules` of the task worktree is intact.

One slip: I first created an empty file `.runs/executor-8/dummy` in the main checkout's ignored `.runs/`; I removed the file and its directory at once.

## Unread material

`types.ts` (read lines 1-340), `saved-game.ts` and `skills.ts` (read at the places changed), all changed by search. The foundation entries named by number only (D-495, D-496, D-479, D-150, D-144) not read.

## Searches not found or unclear

- Which later slice writes the paragraph of a throw: the handoff does not say.

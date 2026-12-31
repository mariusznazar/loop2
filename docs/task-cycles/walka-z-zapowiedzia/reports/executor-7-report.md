# Slice 7: the simulation fights by the new rules

**Status:** done with concerns

The rules of the Goal are in the simulation and each has a passing case. The concerns:

1. 18 tests that the plan does not announce for this slice fail newly, in five files. `tests/sim/saved-game-tiers.test.mjs` has no owner slice in the plan by my search. Table under "Tests failing beyond the announced ones".
2. Until Slice 18, a game saved after a fight of the new form does not load: the reader answers `ok: false, reason: 'shape'` to the new fields. The branch must not ship between Slice 7 and Slice 18.
3. I changed two files outside *Change*. See "Adaptations".

## Commit and files

Commit `654efd727` "feat: :sparkles: fight in turns the creature announces", on the slice base `767fad517`.

| File | + | - |
|---|---|---|
| `src/browser/sim/combat.ts` | 270 | 291 |
| `src/browser/sim/combat-spells.ts` | 54 | 102 |
| `src/browser/sim/enchanting.ts` | 9 | 10 |
| `src/browser/sim/worn.ts` | 10 | 11 |
| `src/browser/sim/types.ts` | 31 | 16 |
| `src/browser/sim/data/actions.ts` | 38 | 28 |
| `src/browser/sim/data/branch-effects.ts` | 15 | 12 |
| `src/browser/sim/data/creatures.ts` | 11 | 11 |
| `src/browser/sim/data/skills.ts` | 15 | 16 |
| `tests/sim/fight-turns.test.mjs` (new) | 456 | 0 |
| `src/browser/sim/saved-game.ts` (outside *Change*) | 4 | 0 |
| `src/browser/view/scene-fight-frame.ts` (outside *Change*) | 1 | 1 |

## Checks

`HEAVY` stands for `python .runs/heavy/heavy.py --`.

| Check | Command | Exit code and result |
|---|---|---|
| 1. The new test before the code | `HEAVY npm run build`, then `HEAVY node --test tests/sim/fight-turns.test.mjs` | The tests failed: 24 of 24, 0 passed. The output I kept was cut after the 19th failure; the 18 I could read whole were assertion failures. The exit code was hidden by a pipe. |
| 1b. The same test after the code, first run | the same | 1: 22 passed, 2 failed, both through mistakes in the test (below) |
| 2. Build | `HEAVY npm run build` | 0 |
| 3. The named tests | `HEAVY node --test --test-concurrency=2` with the six files of the handoff | 0: 66 passed, 0 failed |
| 4. Sizes | `HEAVY python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| 5. Foundation | `python -B .the-way/elements/common/foundation_check.py` | 1: 131 errors, all "the quotation …", none in a file of this commit |
| ESLint and Prettier | on the changed files | 0 and 0 |

- **The two mistakes in the test.** One case expected „Iskra” to hit a fox that was guarding; the fight now is against the wolf. The other set a program using a function before the game held that function; the fixture now sets both together. The code was not changed for either. The passing count of 24 cases is in check 3.
- **After check 5** the tree did not change. An earlier run of check 5 also reported 13 quotations in my new test that did not begin a sentence; I corrected them.
- **Check 5's findings** lie in 33 test files. By a search of the plan each is named by at least one later slice. I did not check that the owner names the quotations themselves. I did not run check 5 on the base; this commit changes no foundation file and no older test, so these findings did not come from it.

**Not run:** the full gate (the constraint leaves it to CI), the tests announced as failing, and the tests under `tests/balance`. No check ran longer than 15 minutes. No long measurement is left.

### Tests failing beyond the announced ones

I ran 32 named files at most, those of my list that exist, with fights, their records, the branches or the pick in them: 554 passed, 27 failed. I ran the ten files with failures on a copy of the base: 260 passed, 9 failed. Those 9 fail here too.

**New with this slice, 18:**

| File | Failing | Cause seen | Slices naming the file |
|---|---|---|---|
| `tests/sim/saved-game-admitted.test.mjs` | 9 | documents of a new fight do not load | 18 |
| `tests/sim/saved-game-tiers.test.mjs` | 3 | fails on its encounters with and without „Kontra”; that the reader's refusal is the cause is a guess | **none found** |
| `tests/sim/saved-game.test.mjs` | 1 | `reason: 'shape'` for a death in combat | 4, 6, 18, 19 |
| `tests/view/scene-turn-looks.test.mjs` | 2 | „Szron” is no longer a `slow` | 1, 17, 18, 22 |
| `tests/view/spell-trees.test.mjs` | 3 | new descriptions and turns of „Rozbłysk”, „Dłuższy szron” and „Kruchy lód” | 1, 4, 31 |

**On the base already, 9:** `tests/view/branch-fight-movements.test.mjs` 2, `tests/view/fight-effects.test.mjs` 2, `tests/view/program-editor.test.mjs` 3, `tests/view/scene-fight-frame.test.mjs` 1, `tests/view/spells-pick.test.mjs` 1. For the four I compared, the reasons are the same, except that `fight-effects` now also names `slow` beside `blowCut`.

The build of the base copy ended with exit code 1 after compiling, at copying the licence of `three`, since the copy had only a shim to the compiler. The tests ran on its compiled code, so a base failure caused by a missing static file is not excluded; the reasons I saw are not of that kind.

## Own-work check

| Requirement | What showed it |
|---|---|
| Order of a turn; sequence; beaten creature makes no move | cases "each creature repeats…", "a weak creature keeps…", "„Podmuch” ends…", "a creature the fire of a weapon beats…" |
| „Odskocz”, nothing worn or used up, practice, „płomyk” | cases "„Odskocz” lowers no…", "a blow that missed wears…", "a waiting „płomyk”…" |
| Guard, „Rozbłysk”, spells through a guard | cases "a blow, a throw and…", "with „Rozbłysk”…", "„Żar”, „Szron” and „Zawierucha”…" |
| Kick, toppling, „Podcięcie” | cases "a kick wounds…", "with „Podcięcie”…" |
| Lost turns, „Dłuższy szron”, frost of a weapon | cases "lost turns count…", "each rank…", "the frost of a weapon…" |
| Fire, throw, protection, „Kontra”, „Kruchy lód” | a case each |
| Data, `strikeDamage` against `moves`, signs at the attack inside a function | the last three cases |

An attack is always by the creature in these fights, so "also when the character was attacked" is what every case shows. No code was broken on purpose to test the tests.

## Walk

Not made, as the handoff says. To do 1 to 9 are left to Slice 16 for the chronicle and to Slice 25 for the scene. Until then, from reading the code: a guard reads in the chronicle as a creature getting up from the ground, and the scene plays it as a bite held off; the frost of a weapon keeps its old sign to the end of the fight.

## Adaptations (outside *Change*)

- `src/browser/sim/saved-game.ts`: `CREATURE_ACTIONS` is typed over every kind of the creature's action, so the new kind `guard` needed an entry or the build fails. Four lines; the reader accepts `{kind: "guard"}`.
- `src/browser/view/scene-fight-frame.ts`: `combatHas(step, "reducesNextDamageBy")` became `combatHas(step, "avoids")`. The name is a plain string there, so the build would not have caught it, and a dodge would no longer be recognised.

## Choices

- **Practice of a dodge is given when the blow misses**, at the creature's part. A dodge whose „Kontra” beats the creature, or a turn in which the fire beats it first, gives none. Rejected: at the character's action. The Goal says practice comes for a dodge "after which a strong blow missed". Cost if wrong: one practice at the end of some fights; one line to move.
- **`bounced`, `toppled` and `missed` are always written, true or false.** Rejected: only when true. Cost if wrong: Slice 18 reads them as optional.
- **The effect „loses turns” keeps the kind `stun`; `slow` and `blowCut` stay in the types** though nothing makes them, because the pictures still name them. Slice 17 removes them.
- **New names in the data:** `avoids`, `missesGuard`, `topples` on actions; `lostTurns`, `losingDamage`, `throughGuard` on branches. Later slices that quote the old names need these.
- **The descriptions of actions and branches are my wording**, with no numbers. The human has not seen them.
- The comment at about line 269 of `combat.ts` that named „Parowanie” went with its function.

No invariant test was changed.

## Reaches beyond the dispatch

- `plan.md`: goals of Slices 8 to 11 (first lines) and passages of Slices 16, 17, 18, to learn the shape of the record and who removes `slow` and `blowCut`; its headings; and searches for which slice names a test file.
- Decisions D-140, D-141, D-144, D-151, D-193, D-487, D-498, D-581, D-582, D-774, D-791, D-1021, D-1240, D-1241, some in part, for the quotations and the rules.
- `slice.md` and `walkthrough.md` of the method.
- Code read in whole or part to find readers of what changed: `program.ts`, `saved-game.ts`, `skills.ts`, `run-readouts.ts`, `rule-faults.ts`, `game.ts`, `data/enchanting.ts`, and in the view `combat-line.ts`, `scene-turn-looks.ts`, `scene-fight-frame.ts`, `fight-effects.ts`, `creature-movements.ts`, `gear-lines.ts`; and several tests and fixtures.

## Working copies

`.runs/executor-7/base`, a detached worktree at `767fad517`, removed with `git worktree remove --force` and `git worktree prune`. My scripts and logs in `.runs/executor-7/` are deleted too, so the logs of the runs above are gone.

**Other places that state what changed:** searched the tracked files outside `.the-way` for the old names (`slowTurns`, `slowedDamage`, `firstStrike`, `weakening`, `reducesNextDamageBy`, the removed functions) and, outside foundations and tests, for the words slowing, slowed, spowoln, "acts first", weaken. Changed: the two under "Adaptations". Only named, all outside my *Change*:

- `src/browser/sim/data/enchanting.ts:8` "for `frost` the turns of the slowing"; `src/browser/view/gear-lines.ts:66` the same.
- `src/browser/sim/saved-game.ts:1252`, `:1260`, `:1276`, `:1311` and `guidelines/coding-saved-game.md:230`: what slowing did in a turn.
- `src/browser/view/combat-line.ts:103`, `:109`, `:123`, `:225` and `src/browser/view/scene-turn-looks.ts:107`, `:159`: a turn taken by slowing, and who acts first.
- `src/browser/view/map-lines.ts:341` prints „{health} zdrowia · cios {strikeDamage}”: with the new meaning it shows the strongest blow, so the wolf reads „36 zdrowia · cios 16”.
- `tests/sim/data.test.mjs:1078`, `tests/sim/spells-data.test.mjs:513`, `:541`, `:542`, `tests/sim/weakening.test.mjs:216`, `:221`: the old names in the data.
- `foundations/decisions.md`: the Verification of D-140, D-141, D-144, D-193, D-582, D-791, D-1240 and D-1241 says that no test checks parts that `tests/sim/fight-turns.test.mjs` now checks. Which slice corrects these I did not find out.

I merged no repeated code from other files and searched for none.

**Unread material:** `cycle.md` and the other files of the record directory, which the handoff keeps from me; of `plan.md` only the passages above.

**Searches not found or unclear:** the plan names no slice for `tests/sim/saved-game-tiers.test.mjs` (searched by its name). The plan does not mention the reader of `reducesNextDamageBy` in `src/browser/view/scene-fight-frame.ts`, nor the entry `guard` in `saved-game.ts` as needed here.

## Problems

- The hook at the start of a session reported `.the-way` at `9614d4fdd` instead of the pinned `d1746f451`. In this worktree `.the-way` stands on the pinned commit. The warning is then probably about the main checkout, which I did not check.

## Addition after the return: two comments, changed outside *Change*

The orchestrator sent me back to these two files, since no slice of the plan holds them. Commit `0aef0d14f` changes comments only:

- `src/browser/sim/data/enchanting.ts:8` (+1 -1): "for `frost` the turns of the slowing" is now "for `frost` the turns the creature loses". Changed outside my *Change*.
- `src/browser/view/gear-lines.ts:66` (+1 -1): "the turns of the slowing" is now "the turns the creature loses". Changed outside my *Change*.

This replaces what "Other places that state what changed" says of these two places, which it lists as only named.

Checks, before the commit: `npx prettier --check` on both files, exit code 0; `npx eslint` on both, 0; `python .runs/heavy/heavy.py -- npm run build`, 0. `git grep -n "turns of the slowing" -- ':!.the-way'` finds nothing more (exit code 1). No test was run again, as no code changed.

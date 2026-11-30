PASS 5dbd86b543d6f38f46a4586ed7e5d394ed861098

# Review report — Slice 12 (stage `review-change`)

**Reviewed range:** `176fc89b..5dbd86b5` on the branch `task/kamien-i-tluk`. This is one commit, `5dbd86b5`, with 15 files, 470 lines added and 43 removed. `git rev-parse HEAD` in the task worktree showed `5dbd86b5`, the head I was given. I reviewed the commits, not the working tree. The task worktree holds uncommitted edits of `src/browser/sim/data/items.ts` and `src/browser/sim/previous-programs.ts` that are not mine. They come from another agent: the handoff says the repair of Slice 5 is in progress. I neither read nor judged them.

**Counts:** 0 blocking, 3 Minor, 0 out of scope.

## Findings

### Critical

none

### Important

none

### Minor

1. **`src/browser/sim/wear.ts:26-28`: `blowLimit` takes an `ItemId` and throws at run time for an item that is no weapon. It could take the `WeaponId` the slice defines.**
   - **What is wrong.** The parameter type admits every item, so the type check does not catch a wrong caller. The guard `if (row === undefined) throw …` catches it only when the code runs, and no test reaches that guard.
   - **Evidence.** StrykerJS left `if (false) throw …` at `wear.ts:28:7` surviving, and the message at `wear.ts:28:42` had no coverage. Both are in `reports/review-12/stryker-out.txt`.
   - **How I classify the survivor.** It is behaviour not worth pinning in a test, not a gap in a requirement. With the guard removed, `row.blows` on `undefined` still throws, so a wrong caller still fails, only with another message. The one caller in the product, `wear()` in `saved-game.ts`, passes only weapons from `weaponItems()`.
   - **Why it matters.** Slice 13 will call `blowLimit` from combat. Typing the parameter as `WeaponId` would turn a wrong item into a type error there, instead of a fault at run time.

2. **`guidelines/coding-saved-game.md:116-127`: the guideline's list of what the load checks against the data does not name the new limit of blows.**
   - **What is wrong.** The list covers chest capacity, archetype predispositions, branch prices and more. Since this slice, the load also refuses counts at or above a weapon's `blows` plus the bonus of „Mocne wiązanie”, and the list does not say so.
   - **Consequence.** An author who later lowers `ITEMS.stick.weapon.blows` or `ITEMS.club.weapon.blows`, as Slice 28 may, reads that guideline and finds no warning. After such a change, every saved game of the current version whose count stands at or above the new limit is refused whole as `shape`, and the player starts anew. The guideline accepts that consequence for the data checks it lists. This one is a new entry the list lacks.
   - **Scope.** The guideline is outside the slice's *Change*, so the slice could not update it. It is a note for the guideline's maintainer or a later slice, not a defect of this commit's code.

3. **`tests/sim/weapon-wear.test.mjs`: no test case puts a `__proto__` or `constructor` key into the counts of blows.**
   - **What I checked.** The handoff asks for both crafted keys. The reader `fields` refuses them in a generic way: own keys must be exactly the weapon items. I confirmed this with a probe on the real load, a document the game wrote and changed as JSON text. `{"stick":…,"club":…,"__proto__":0}`, `{"stick":…,"__proto__":0}`, `{"stick":…,"constructor":0}`, and a `__proto__` object at all three places were each refused as `shape`. The probe is `reports/review-12/probe-wear.mjs`, its output `reports/review-12/probe-out.txt`.
   - **Why it is only Minor.** The protection exists today, and the case "no value a document can hold, at any place of it, throws" in `tests/sim/saved-game.test.mjs` will sweep these places once Slice 16 rewrites that test's document. A line in the table of crafted values of the refusal case would pin the refusal now. This is broader coverage, not a missing protection.

## The orchestrator's points

1. **Crafted input at `saved-game.ts`.** Each kind of input the handoff names is refused as `shape`:
   - in the case "a count of blows at its weapon's limit, …", at each of the three places: a non-weapon key (`rope`), a missing weapon, a negative, fractional or non-safe count (`2**53`), text, `null`, a count at the limit for the character's ranks, the club at its limit with the rank bought, a list in place of the counts, no counts at all, and the rank taken from the team's character or from the map run's character;
   - in the case "the mark of a broken weapon …": `broke` as `null`, `0`, text or missing, and a kick that broke a weapon;
   - in my probe: `broke` as `1` or `{}`, `broke: true` on a „Załóż” turn, an extra key beside `broke`, `1e400`, a missing `result.wear`, and the result's club at the base limit (`reports/review-12/probe-out.txt`).

   The tests reach the real load. Each document comes from `savedGame` of a state that `send` and `resolveCombat` built, goes through `loadSavedGame` and is compared with `{ ok: false, reason: "shape" }`. A precondition checks that the unchanged document loads.

   I checked that the refusals for a rank taken are not vacuous: they refuse because of the counts, not for another reason. With the rank taken and the counts lowered below the base limit, the document loads. With the rank taken alone, it is refused (`reports/review-12/probe-ranks.mjs`, `probe-ranks-out.txt`).

   `wear()` cannot throw on any value a document holds. It calls `fields`, `count` and `blowLimit`, and `blowLimit` gets only weapons and skills that `characterSkills` has already read. The load accepts `-0` as a count, as it does for every count it reads with `count`. That is harmless and existed before the slice.

   Refusing `broke: true` on a turn that is no strike is allowed by the guideline: "Wolno odmówić więcej" (more may be refused). Slice 13 must set the mark only on strikes, as the executor's report says.

2. **Earning loops, judging, death, the rule of wear.** These are not judged; see Declined to judge.

3. **The six test files outside the slice's *Change*.** Each edit keeps what its test checks:
   - `tests/sim/combat.test.mjs` (3), `gear-combat.test.mjs` (1), `gear-combat-wear.test.mjs` (1) and `pressure.test.mjs` (7): these compare whole turn records, and gain `broke: false`. The Goal requires the new field and gives its value: false until Slice 13. Every other field of each record is unchanged.
   - `tests/sim/team.test.mjs`: the created characters gain `wear: { stick: 0, club: 0 }`, which is the Goal's "0 at a character's creation". Only the counts of zero are written, never 8 or 20.
   - `tests/sim/data.test.mjs`: `blows` is taken out of each weapon row and checked by shape, a whole number from 1. The rest of each row, `damage` 6 and 12 included, is still compared by equality. The test still fails if `blows` is missing, and it writes no limit, as the Goal requires. This weakens nothing the test checked before: the rows' old content is compared as strictly as before.

4. **Failures owned elsewhere.** I confirmed that `tests/sim/saved-game.test.mjs` fails with the same 25 of its 53 cases on the base and on the head; comparing the cases by name gave no difference (`reports/review-12/saved-base.txt`, `saved-head.txt`). `gear-combat-wear.test.mjs` "alsoInCombat" and the foundation-check error at `tests/sim/gear-combat-wear.test.mjs:155` appear as the handoff says. I do not report them.

5. **StrykerJS.** It ran on the changed lines of `wear.ts`, `saved-game.ts`, `run.ts`, `combat.ts` and `game.ts`: 92 mutants, 72 killed, 14 survived, 6 without coverage.
   - The run used a config copy in my working directory (`reports/review-12/stryker-review.json`). It holds 14 test files of `tests/sim/`, the files that reach these lines, and leaves out `saved-game.test.mjs` and `gear-combat-wear.test.mjs`. Those two fail on the base, and a failing initial run stops Stryker.
   - Every survivor on a line the slice changed is `wear.ts:28`, classified under Minor 1.
   - The other survivors sit on unchanged lines inside my ranges: `saved-game.ts:580`, `:581`, `:797`, `:800`, `:802`, `:855` and `:1095`. They are guarded by `saved-game.test.mjs`, which I had to leave out, so they say nothing about this slice.
   - All mutants of `wear()` (`saved-game.ts:673-683`), of the check of `broke` (`:804-805`), of `run.ts:423-439` and `:782-788`, and of `combat.ts` were killed. The mutant `wear: {}` at `run.ts:787` was killed through the strict load in the pressure save case.

## Against the task and the foundation

- **The Goal, point by point.**
  - Met: the counts on `Character` and `RunCharacter`, one key for each weapon item, 0 at creation; `broke` on each turn, false; `wear` on `CombatResult`; `blows` 8 and 20 in the items' data; `newWear` and `blowLimit` with Slice 11's `bindingBlowsOf`; `newMapRun` taking the counts, a new character's where none are given; `startRun` giving `listed.wear`; `finishMinute` taking `result.wear`; the strict load; the version left at 12; the new test file in `stryker.config.json`; the three Goal cases; the limits read from data.
  - Not testable in this slice: "the run's character takes the result's counts". No rule moves a count yet, so dropping the line `wear: { ...result.wear }` in `run.ts:787` leaves behaviour the same, and Stryker cannot tell the difference either. Slice 13 is the first slice that can test it.
- **D-145.** The counts are held by the character, one for each kind of weapon, and a map run starts from them. The type comment of `Wear` and the comment of the reader restate the limit as "below the weapon's limit … since the blow that reaches the limit breaks the piece and sets its count to 0". That agrees with D-145's "a break sets the count of its kind to zero".
- **The limit for the map run's character.** The executor's choice 4 checks the map run's character and the encounter's result against the skills of the map run's character. This fits the Goal's "the character's ranks": the map run's character carries its own skills from the start of the run. I found no state the game can reach where this disagrees with the team's own check:
  - ranks only grow during a map run;
  - the death that takes ranks (D-190) also sets the counts to zero, in Slice 14;
  - a kept map run is checked against its own copy of the skills.
- **D-452 and D-183.** The gear is untouched. The counts follow the same copy pattern as the gear in `newMapRun` and `finishMinute`.
- **Invariant `simulation-inputs`.** `newMapRun`, `resolveCombat` and `finishMinute` copy the counts (`{ ...wear }`), and `createCharacter` makes new ones. No argument is changed.
- **Invariant `save-version`.** The new refusal cases are marked `// invariant: save-version`. The executor reports seeing them fail, and Stryker's killed mutants of `blows >= blowLimit(...)` and of `broke && acted.kind !== "strike"` confirm it. No existing invariant test was changed.
- **D-213 and D-206.** The load still turns every value into a state or a refusal, and the new reader adds no thrown error.
- **D-425.** `saved-game.ts` is one of D-425's two exceptions. `node tests/quality/eslint-size-rules.mjs` reports 0 functions or files over a threshold, and `wear.ts` is 30 lines.
- **Guidelines.**
  - Simulation isolation: `wear.ts` imports only simulation files.
  - Content data: the `WeaponId` type is derived from the rows by type, as the exemplar derives the identifier.
  - Testing, "Test inputs and expected values": the data are picked by identifier, `ITEMS.stick` and `ITEMS.club`. The +5 of „Mocne wiązanie” comes from D-379.
  - Testing, "Behaviour, not implementation": the preconditions are marked as such.
- **Reserved choices.** None are taken: no new library, store of data or language.
- **Code made to pass a test.** None: no branch, value or comment exists for a test's input.
- **The executor's own-work check and walk.** It names the weakest requirement correctly: the run taking the result's counts. Its check, the pressure case that saves and loads a fight's state, catches the counts being missing or `{}`, but not the run's own counts being kept. That matches what I found above. The walk's conclusion holds: no screen reads the counts and none of them moves, so no behaviour a user sees changes.

## Declined to judge

- `src/browser/sim/loop.ts:81` and `src/browser/sim/judging.ts:92` call `newMapRun` without the counts, so earning-loop and judging map runs start with a new character's counts. The handoff's note 2 gives the counts' use in earning loops and the judging to Slice 14.
- The counts going back to the team's character at the end of a map run (`teamAtRunEnd`, `teamAtRunStop`), through „Restart” and „Zakończ”, and their reset at a death that takes the gear. No rule moves the counts in this slice, so these ends change nothing yet. The handoff gives the death to Slice 14 and the wear rule to Slice 13. See Searches not found or unclear for which slice holds the return at a map run's end.
- Leaving `SAVED_GAME_VERSION` at 12 while the shape changed. At this head, a version-12 save already on the server would be refused as `shape`, with no previous save kept. The Goal mandates the version staying until Slice 16, and the branch is not merged before then. The guideline's pair of the version and the test document is reviewed at Slice 16.
- The failures of `tests/sim/saved-game.test.mjs` (Slice 16), of `gear-combat-wear.test.mjs` "alsoInCombat" (Slice 13), of the four view tests (Slices 19, 23, 24), of the foundation check at `tests/sim/gear-combat-wear.test.mjs:155` (Slice 13), and of `tests/sim/rules.test.mjs` S2 (Slice 5's repair). The handoff says other slices own them.

## Checks run

My worktree was a detached worktree of `5dbd86b5` at `.runs/review-12/head`, with `.the-way` initialized at `6ed3cb36…` (equal to the gitlink) and `npm ci` run.

| Command | Exit / result |
|---|---|
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 (6 of 6 pass) |
| `npm test -- tests/sim/combat.test.mjs` | 0 |
| `npm test -- tests/sim/data.test.mjs` | 0 |
| `npm test -- tests/sim/gear-combat.test.mjs` | 0 |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` | 1: only "a stick put on in a turn is the stick the strike of the next turn takes…", owned by Slice 13 |
| `npm test -- tests/sim/pressure.test.mjs` | 0 |
| `npm test -- tests/sim/team.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npm test -- tests/sim/saved-game.test.mjs`, at head and at base `176fc89b` | 1 both times: 25 of 53 fail, and the failing cases are the same by name |
| `npm run typecheck` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 ("0 functions and files over a threshold in 389 files") |
| `npx eslint` on the 14 changed `.ts`/`.mjs` files | 0 |
| `npx prettier --check` on those files and `stryker.config.json` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1: one error, `tests/sim/gear-combat-wear.test.mjs:155`, owned by Slice 13 |
| StrykerJS, `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/stryker-review.json --mutate <the changed ranges of wear.ts, saved-game.ts, run.ts, combat.ts, game.ts>` | 0: 72 killed, 14 survived, 6 without coverage (point 5 above; `reports/review-12/stryker-out.txt`) |
| Probe of crafted values on the real load, `node .runs/probe-wear.mjs` | 19 lines, every crafted value refused as `shape`, the controls loading (`reports/review-12/probe-out.txt`) |
| Probe of the rank refusals, `node .runs/probe-ranks.mjs` | 7 lines: the refusals come from the counts (`reports/review-12/probe-ranks-out.txt`) |

**Not run:**
- The full `npm test`: the handoff reserves it for the orchestrator or CI.
- The view tests: the slice changes no view file.
- StrykerJS on the cases of `saved-game.test.mjs` and `gear-combat-wear.test.mjs`: both fail on the base, and a failing initial run stops Stryker.

## Reach beyond the dispatch

- `src/browser/sim/saved-game.ts`, its readers `plainObject`, `own`, `fields`, `list`, `flag`, `finite`, `integer` and `count` (lines 126-235), and the callers of `combatResult`, `plainMapRun` and `team`. I read them to judge how `__proto__` and `constructor` keys and every place of the counts are refused.
- `src/browser/sim/skills.ts`, `skillBonus` and `bindingBlowsOf` (lines 100-135): to judge whether `blowLimit` can throw on validated skills.
- `src/browser/sim/game.ts`, `startRun` and `restart` (lines 320-380, 575-601), and the calls of `newMapRun` in `loop.ts` and `judging.ts`: to find every start of a map run and the skills it uses.
- `tests/sim/understanding-fixture.mjs` and `tests/sim/program-fixture.mjs`, as the probes used them, and `tests/sim/gear-combat-wear.test.mjs:28-29` for the form of a „Załóż” action.
- `a note of the author's vault`, which the handoff requires before any script.

## Working copies

- `.runs/review-12/head` was a detached worktree of `5dbd86b5` with its own `node_modules` from `npm ci`, the probes and the Stryker config copy. `.runs/review-12/` held the probe outputs and the Stryker log.
- Inside the worktree I briefly checked out `176fc89b` to run `saved-game.test.mjs` on the base, then returned to `5dbd86b5`.
- I removed the worktree with `git worktree remove --force` and then ran `git worktree prune`. I deleted the directory `.runs/review-12/`, and `Test-Path` returned False. `git worktree list` no longer shows it.
- I kept the evidence the report cites in `.runs/task-cycles/kamien-i-tluk/reports/review-12/`: `probe-wear.mjs`, `probe-ranks.mjs`, `probe-out.txt`, `probe-ranks-out.txt`, `stryker-review.json`, `stryker-out.txt`, `saved-base.txt` and `saved-head.txt`.
- No product file of the reviewed worktree was changed, nor its index or branch.

## Unread material

none. I read whole:
- the method `.the-way/task-cycle/review/SKILL.md`, the handoff and the executor's report;
- `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md` and `testing.md`, each in parts with Read;
- `foundations/part_map.md:34-126`;
- D-145, D-452, D-183, D-190, D-206, D-213 and D-425, at their present ranges;
- the invariants `save-version` and `simulation-inputs`;
- the passages of the task, as the handoff carries them word for word.

## Searches not found or unclear

- **Which later slice returns the counts at the end of a map run.** I did not find out which slice makes `teamAtRunEnd` and `teamAtRunStop` give the run's counts back to the team's character, as D-145 requires for „Restart”, „Zakończ”, completion and `restart`. The handoff names Slice 13 for the wear rule and Slice 14 for the loops, the judging and the death; the return at an ordinary end is in neither phrase. `plan.md` is not mine to read. Recommended: the orchestrator confirms that Slice 13 or 14 holds it.

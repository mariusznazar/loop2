FAIL 23cf7cb0ccdee7fa67487a87d02c8899f60fcc95

# Review 1 — Slice 1 (the counts of Wiedza in the game state and the saved game of version 24)

Range `00b5a86b..23cf7cb0` (commits `f5225cf9`, `23cf7cb0`); `git rev-parse HEAD` in the worktree is `23cf7cb0`, the head given. `.the-way` stands at `fad4c659`, the commit the gitlink records.

## Findings

### Important

**I1. The new simulation test is not registered with the mutation runner, so the gate's test `tests/quality/test_mutation_test_selection.py` fails.**
- Place: `stryker.config.json` (`tap.testFiles`), with the new file `tests/sim/knowledge-seen.test.mjs`.
- What is wrong: the slice adds `tests/sim/knowledge-seen.test.mjs` but does not list it in `stryker.config.json`. The invariant `mutation-test-selection` (`foundations/invariants.md:618`: "The StrykerJS configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`.") and the rule "Test files in the gate" of `guidelines/testing.md` require that listing.
- Why it matters: the one command fails on a test that the slice does not name among the failures it leaves on purpose. The slice names only `previous-programs`, `saved-game-pieces` and `saved-game-spells`, and Slice 2 fixes only those. The plan never mentions `stryker.config.json`, so no later slice fixes this. While the file is unregistered, a mutation run of `knowledge-seen.ts` runs none of its own tests.
- Evidence: `npm test -- tests/quality/test_mutation_test_selection.py` at the head fails with `AssertionError: Items in the second set but not the first: 'tests/sim/knowledge-seen.test.mjs'`.
- Fix: add `"tests/sim/knowledge-seen.test.mjs"` to `tap.testFiles` in alphabetical order (after `judging.test.mjs`).
- Contradiction: yes — invariant `mutation-test-selection`.

**I2. The tests of `enterKnowledge` show growth in only one list on its own (the items). Dropping the growth check of trees, actions, conditions or creatures passes every test.**
- Place: `src/browser/sim/knowledge-seen.ts:25-29` (the `grown` disjunction) and `tests/sim/knowledge-seen.test.mjs`. The case "an entering that finds one list grown sets every count to the length of its list and changes nothing it was given" grows only `items`. The case "an entering sets the counts of all five lists at once …" grows all five together, so any one of the five checks is enough to pass it.
- What is wrong: D-531 (`foundations/decisions.md:5008`) requires the entering to set the counts wherever any kind has grown. Its *Rationale* names the case of one kind alone: "an entering after a new condition alone changes the game state and saves it though nothing on the screen is new". Its *Verification* names the test "an entering of the screen Wiedza setting each count to the number of things of its kind". For four of the five kinds, no test fails if that kind's growth is ignored. The most likely regression — someone drops `conditions` from the check because the screen does not show conditions — would go unseen. The counts would then stay behind, and a condition discovered later would never make the entering save.
- Why it matters: by the rule "Mutation testing" of `guidelines/testing.md`, each surviving mutant that is a real gap in required behaviour needs an assertion. These are real gaps, not equivalent mutants. The executor's own mutation check ("setting only the grown counts: caught by the five-lists test") does not cover this mutation.
- Evidence: StrykerJS on `src/browser/sim/knowledge-seen.ts` (run in a worktree of the head, with `knowledge-seen.test.mjs` added to the runner's list) left 8 survivors, all in the `grown` expression. `counts.trees > seen.trees` → `false`, `counts.actions > seen.actions` → `false`, `counts.conditions > seen.conditions` → `false` and `counts.creatures > seen.creatures` → `false` each survived, as did the `||` → `&&` variants among the first three. Score 71.43 % for the file: 20 killed, 8 survived. The lines of `saved-game.ts` (1843–1864) scored 100 %, 7 of 7 killed.
- Fix: run the "one list grown" case once for each of the five lists (for example a table over `trees`, `actions`, `conditions`, `items`, `creatures`). Each run grows that one list and asserts a new state with every count at its length.
- Contradiction: no

### Minor

**M1. The comment on the field says only `enterKnowledge` sets the counts, but `newGame` sets them too.**
`src/browser/sim/types.ts:708`: "What the Understanding held at the player's last entering of Wiedza (D-531); only `enterKnowledge` sets it." `newGame` sets the field (`src/browser/sim/game.ts:426`) to what the Understanding holds from the start, and that is no entering. The load also builds it. Reading "sets" as "changes after a new game" makes the comment true, but it reads more narrowly than the code. A suggested wording: "…; a new game starts it at what its Understanding holds, and only `enterKnowledge` changes it."

**M2. A Polish plural form in the guideline sentence.**
`guidelines/testing.md:174`: "a dla każdego z pięciu kluczów". The standard genitive plural of „klucz” is „kluczy”. The sentence reads correctly either way.

## Declined to judge

- `src/browser/sim/knowledge-seen.ts` has no row in the table "Files of this kind" of `guidelines/coding-simulation-module.md`. The coding template (`.the-way/product-guidelines/coding/template.md:279-282`) says a file added after the audit takes no row until the guidelines are refreshed, so this is no finding.
- `tests/sim/previous-programs.test.mjs`, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` fail at this head (StrykerJS's first run showed `previous-programs` failing). The slice's goal leaves them failing, and Slice 2 is planned to fix them.
- The 7 errors of `foundation_check.py`: 6 quotations of D-416 in `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs`, and `understanding-order` cited by no test. They belong to later slices (18, 21 and 3), as the plan's *Foundation entries* gives. None is in a file of this slice.
- A count of `-0` loads as `-0`. `count` takes any safe integer from 0, as for every other count of the document, and JSON can carry it. The load has always behaved this way, outside this change.
- `enterKnowledge` hands back the very state where a count stands above its list's length. The load refuses such a state, so a game never holds it. This matches D-531's "no kind has grown".

## Checks run

All checks ran at the head. Those that build ran in my working copy, a detached worktree of `23cf7cb0` under `.runs/review-1/head`.

- `npm test -- tests/quality/test_mutation_test_selection.py`, in the reviewed worktree (Python, no build): exit 1, the failure of I1.
- `npm test -- tests/sim/knowledge-seen.test.mjs`: exit 0, 6 pass.
- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 77 pass (81 s).
- `npm test -- tests/sim/hints.test.mjs`: exit 0, 16 pass.
- Seen failing: in the copy, `SAVED_GAME_VERSION` set back to 23, then `npm test -- tests/sim/saved-game.test.mjs`: exit 1. Among the failures were "the document of version 23 is refused as version, whatever its game holds" and the current-version cases. The constant was restored afterwards. This supplies the evidence the executor lacked for the version-23 case (rule "Trust boundaries": seen once failing).
- `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/knowledge-seen.ts,src/browser/sim/saved-game.ts:1843-1864,src/browser/sim/game.ts:426-426"`: the first run stopped with a configuration error because `previous-programs.test.mjs` fails (planned). The second run, with the three planned-failing files removed from the copy's list and `knowledge-seen.test.mjs` added, exited 0 in 3 min 59 s. Result as in I2: 35 mutants, 27 killed, 8 survived, all in `knowledge-seen.ts:25-29`.
- `npm run typecheck`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npm test -- tests/invariants/test_simulation_inputs.py`: exit 0 (2 tests, 32 s). It calls the new exports `understandingCounts` and `enterKnowledge` among every export of the simulation.
- The guideline-size command of the slice's *Checks*: prints `126864` (≤ 127 000).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 7 errors, all from later slices (Declined to judge).
- Manual check of hostile input at the trust boundary `src/browser/sim/saved-game.ts`, `knowledgeSeen()`:
  - Only the five own keys are accepted. `fields` compares `Reflect.ownKeys` with the five, so an own `__proto__`, a symbol key, a missing key or an extra key is refused.
  - Each value must be a safe integer from 0 (`count` → `integer`), so text, `null`, a list, a fraction, a negative number, `2**53` and `Infinity` are refused.
  - A count may not exceed the length of its list in the already-validated Understanding, and the comparison does not use the value as a key.
  - The version is checked before the game is read, so a version-23 document is refused as `version`, and a version-23 game under version 24 is refused as `shape`. Both are tested.
  - D-386 holds: `newGame` makes counts (0, 1, 1, 0, 0) within lengths (0, 1, 1, 0, 0), and `enterKnowledge` sets lengths. The only writes of `understanding` (`game.ts:899`, `:932`) come from `discover`, which appends, so no state the game makes has a count above its list's length. The test "a count of the Wiedza from 0 up to the length of its list loads, and the document saved by the game gives it back" shows the round trip.
- Not run: the full gate (held back by the handoff).

No command ran longer than 15 minutes.

## Agreement with the task, the plan and the foundation

- Task *To do* 9: the counts stand beside the Understanding under the keys `trees`, `actions`, `conditions`, `items` and `creatures`. A new game holds the counts of its starting Understanding. `enterKnowledge` hands back the very object where nothing grew and a new state otherwise. The version is 24, and the save and load carry the counts. The view part of item 9 belongs to later slices. Task *To do* 11: the entry of `saved-game.ts` names the case of version 23 by the pattern for N from 12 to 23 and lists the crafted entries of the counts and the positive load case. The plan's *Choices* (the strict load, the module and field names, the single pattern sentence, no other rule shortened) are followed.
- D-531, D-206 and D-386, and the invariants `save-version` and `simulation-inputs`: the code does what they say, except for the test gap of I2. No invariant test was changed. The new `decision:` lines quote D-531, D-206 and D-386 sentences that the foundation check accepts.
- Walk: the executor says no behaviour a user sees changes. That agrees with the change, since nothing in the view reads `knowledgeSeen` yet and the cycle deploys nothing.
- Reserved choices: none taken.

## Reaches beyond the dispatch

- `foundations/invariants.md`, entry `mutation-test-selection` (line 618), read whole, to judge I1.
- `stryker.config.json` and `tests/quality/test_mutation_test_selection.py`: StrykerJS is the reviewer's tool by the rule "Mutation testing", and running it showed the new test missing from its list.
- `tests/invariants/test_simulation_inputs.py`, its docstring, to judge whether the invariant test reaches the new module.
- `.the-way/product-guidelines/coding/template.md:271-282`, to judge whether the missing row of the table "Files of this kind" was a finding.
- `src/browser/sim/game.ts:880-939` and a search of every `understanding:` assignment in `src/`, to check D-386 for the counts.
- `foundations/decisions.md` D-531, D-206, D-386 and D-403, read whole. D-399, D-400, D-401 and D-402 came along inside the read range and were not needed.
- `.the-way/product-guidelines/reading.md`, to select the guidelines.

## Working copies

- `.runs\review-1\head`: a detached worktree of `23cf7cb0`, with junctions to the reviewed worktree's `.the-way` and `node_modules`, and logs in `.runs/review-1/`. Removed: junctions unlinked first, then `git worktree remove --force` and `git worktree prune`, then the directory `.runs/review-1` deleted. Afterwards the reviewed worktree was clean, still at `23cf7cb0`, and its `node_modules` and `.the-way` were intact.

## Unread material

- `.runs/task-cycles/wiedza/plan.md`: read the *Foundation entries*, *Choices* and the headings of the slices. The bodies of slices 2–23 and *Coverage* were not read, apart from a search for `stryker`, which found nothing.
- `tests/sim/saved-game.test.mjs`: read the diff of the range and the passages at lines 2523–2529 (`assertRefused`), 3461–3468 (`defineProto`), 5941–5943 (the loop over `CRAFTED`) and 2397. The rest of the 6 500-line file was not read.
- `src/browser/sim/saved-game.ts`: read the diff and the helpers `fields`, `list`, `integer` and `count`. The rest was not read.
- `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md` and `guidelines/testing.md`: read whole.

## Searches not found or unclear

- `tests/sim/saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` were not run on their own. The first StrykerJS run reported only `previous-programs.test.mjs` failing, so whether the other two fail at this head, as the plan says, was not checked.
- The executor reports 11 errors from `foundation_check.py`; I get 7, all from later slices. The difference is unclear (perhaps its run came before its own fix of four `decision: D-531` lines).

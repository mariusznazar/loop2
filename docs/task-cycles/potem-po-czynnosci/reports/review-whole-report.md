FAIL 92b047f43f9fd9480688bd87032d316c361f2190

# Review of the whole change — potem-po-czynnosci

Range `f38cb91e8e5c00f40d5262aa69ae13dfecfb385f..92b047f43f9fd9480688bd87032d316c361f2190`
(commits `84f9cfdf` refactor, `92b047f4` feat). `git rev-parse HEAD` in the reviewed worktree is
`92b047f43f9fd9480688bd87032d316c361f2190`, the head given; `.the-way` stands at the pinned
`06d828db98251f6433149fa2faf33df354b0a15a`. No spec and no plan: the change has no slices, so no
blocking finding comes from a slice.

Counts: blocking 2, Minor 4, out of scope 1 (the D-309 rationale, Minor).

## Findings

### Important

**1. The tests of the forecast's window pass without the code they stand for: the death and the completion in the window, the minute an attack resolves, and a forecast from a later minute of the action.**

- Place: `tests/sim/rule-signs.test.mjs`, tests „a death of cold before the end of the action gives
  the rule that wins now, which the pick would not take” and „a completion before the end of the
  action gives the rule that wins now, which the pick would not take”; code
  `src/browser/sim/game.ts:305-313` (`nextLine`).
- What is wrong: in both tests the rule that wins now (explore, rule 7) is also the rule of the
  action under way. After a death or a completion the forecast state still holds that same action in
  `current` (no pick follows a death or a completion), so a `nextLine` with no death/completion
  fallback at all — one that returns `pickedLine(after.current)` — also names rule 7, and both tests
  pass. The tests' own titles claim „which the pick would not take”, but they never set up a state in
  which what the row would name without the fallback differs from the rule that wins now.
- Why it matters: To do 2 and the binding sentence of D-335 („Where an attack, a discovery, the death
  of the character or the completion of the map falls in the minutes up to that end, the end minute
  included, the row names the rule that wins now”) and its *Verification* („an attack, a discovery, a
  death or a completion up to the end minute giving the rule that wins now”) give this part of the
  sentence a test. As written, no test fails when the death or completion part breaks; a later change
  that drops `mapRunEnded(after)` and the start-minute check together would show the rule under way
  after a death that comes before the end — which is the rule that wins now only by the accident of
  these fixtures. The author's mutation check went the other way (forecast replaced by the winner
  now), so it could not see this; the author's own-work check names exactly this requirement as the
  weakest and its check would not catch it unmet.
- Evidence: probe `reports/review-whole-probe-death-completion.diff` (removes
  `mapRunEnded(after) ||` and `after.current?.startMinute !== current.endMinute` from the condition in
  `nextLine`), applied in the head worktree, then `npm test -- tests/sim/rule-signs.test.mjs`: exit 0,
  47 pass, 0 fail, the death and the completion tests among the passes. File restored with
  `git checkout`.
- What would make them protect it: a fixture where the rule that wins now differs from the rule under
  way, e.g. the program changed after the action started so another rule wins now (as the test „a
  change of the program during the action changes Potem at once” already builds), then the death or
  completion in the window: the expected value is the new winner, which a missing fallback would not
  give.
- The same holds for more of `nextLine`, by the StrykerJS run the testing guidelines give the
  reviewer for changed simulation files (`reports/review-whole-stryker-survived.txt`, 22 survivors of
  101). I classify them so:
  - Real gaps (a test that fails is missing):
    - `game.ts:296` `false` and `game.ts:298` `!==` — the whole branch of the minute an attack
      resolves removed: the only test of To do 3 (the assertion added to „Teraz names the creature
      fought in every minute of an attack …”, rule 12 at minute 186) passes, because the forecast
      from that minute also lands on rule 12. D-335's sentence „In the minute an attack resolves …
      the row names the rule of the action that the game started in that minute” has an assertion
      that cannot see it broken.
    - `game.ts:301` `endMinute + run.minute` in place of `endMinute − run.minute` — every forecast
      test starts at minute 0 of the run, where the two are equal; no test forecasts from a later
      minute of an action (as the walk's „zostało 9 z 20” at minute 33), so a forecast over the wrong
      number of minutes passes.
    - `game.ts:297` `true &&` — after any earlier fight with a result, every minute in which an action
      starts would name that action itself instead of the forecast; no test has an earlier fight and
      a later action.
    - `game.ts:302` `minutes <= 1` — a one-minute action (the wait, `waitMinutes: 1`) would get the
      winner now instead of the forecast; no test has a wait whose next pick differs from the winner
      now.
  - Equivalent (the redundant guards of `nextLine` cover each alone): `game.ts:279` (signs are null
    exactly when the run is), `:294` both (an ended run returns itself from `advanceMinutes`, an
    attack leaves no current action), `:298` `true` and optional chaining, `:302` `false` and
    `!current &&` and `|| false` (outside combat and the end a current action always stands),
    `:306` both, `:309` both, `:311` `false` (each of the four window checks is covered by the
    start-minute check or the reverse — the probe above removes two together, which is not
    equivalent), `:319` optional chaining, `now-next.ts:50` optional chaining (code moved unchanged).
- Contradiction: no

**2. The doc comment of `nowAndNext` states two different rules for „Potem”.**

- Place: `src/browser/sim/game.ts:266-274`.
- What is wrong: the comment, rewritten by this change, keeps the old sentence „„Potem” is the winner
  of the judgement `ruleSigns` gives for the same state, the combat rule the turn would choose in the
  minutes of an attack and the rule that wins at the stopped minute after the end, or none (D-308,
  D-309).” and then adds „„Potem” (D-335) names the rule the game picks in the minute the action under
  way ends …”. The first sentence, without any qualification, restates D-335 as the old rule (the
  winner now in every state), which the second sentence and the code contradict.
- Why it matters: a reader of the exported function's contract gets two answers to what „Potem”
  names; the first is the one D-335 as rewritten by this change removed. Per section 3 of the review
  method (WAY-263), a change's file that restates an entry the change writes differently, or more
  broadly, is Important.
- Evidence: the lines quoted above, at `src/browser/sim/game.ts:266-268` and `:269-274` at the head.
- Contradiction: yes — D-335 (as this change writes it: „Under „Teraz” the row „Potem” holds … the
  program rule that the game picks when the action under way ends …”)

### Minor

**3. A comment of the view still says „Potem” names the rule that wins now** (within the task).
`src/browser/view/now-rows.tsx:2-4` reads „The rows „Teraz” and „Potem” … what the character does
now and the rule that wins now, in the words of a rule's row.” After this change the row names the
rule the pick takes when the action ends. The author's report lists `now-rows.tsx` as „Not changed,
still true”, which it is not. No behaviour depends on it; it misleads the next reader of the module.

**4. The new simulation module is missing from the table of its kind** (within the task).
`guidelines/coding-simulation-module.md`, section „Files of this kind”, lists every `.ts` file of
`src/browser/sim/` except the new `src/browser/sim/now-next.ts` (checked: it is the only one
missing). Earlier changes added their new modules to the table (e.g. `hints.ts`, `gathering.ts`), so
the table is kept whole by practice; no check enforces it, the foundation check passed. A row
`src/browser/sim/now-next.ts | copy | —` (or the status the owner of the guidelines picks, through
`the-way-maintain-coding-guidelines`) would close it.

**5. The forecast runs on every draw of the rows** (within the task, accepted by D-335).
`nowAndNext` runs `advanceMinutes` over the minutes left to the action at each draw of
`src/browser/view/now-rows.tsx:107`. D-335's rationale accepts this („a drawing of the row runs the
minutes up to the end of the action again”). The longest ordinary action in
`src/browser/sim/data/actions.ts` is 40 minutes; the author measured about 0.7 ms for 20 minutes,
so about 1.4 ms per draw at worst for an ordinary action. `hint-moments.ts:47` also calls
`nowAndNext` but only after `rulesInCopy(run) === 0`, when the forecast is at most a one-minute wait.
No finding beyond naming the cost; noted so it is not rediscovered.

**6. The rationale of D-309 still names „Potem” among the signs that name the rule that wins now**
(outside the task: D-309 is in *Decisions in play* as unchanged).
`foundations/decisions.md`, D-309 *Rationale*: „Fixing it once keeps every sign that names the rule
that wins now, „Potem” among them, from counting those minutes in its own way.” It is still true for
the minutes of an attack, where „Potem” does name the combat rule that wins now, but read alone it
says „Potem” names the rule that wins now. The author named it; it is for the human to decide whether
D-309 is touched.

## Against the task

- To do 1: met. `nextLine` runs `advanceMinutes(state, endMinute − minute)` on the state, with its
  generators, and reads the activity started at the end minute; `advanceMinutes` is pure (D-04,
  invariant `simulation-inputs`; test „Teraz and Potem change nothing in the state they read” passes).
  Test „Potem names the rule the pick takes when the action under way ends, which differs from the
  rule that wins now” fails without the forecast (author's mutation, confirmed by reading).
- To do 2: met in the code; the discovery test (end minute included) fails without a fallback, since
  the pick at minute 20 there is a wait; the attack test I did not probe alone; the death and the
  completion tests pass without their fallback (finding 1).
- To do 3: met in the code; its one assertion (rule 12, wander, at the resolution minute 186) passes
  with the branch removed (finding 1).
- To do 4: met; `run.activeCombat` and `mapRunEnded(run)` give the winner now, existing tests kept.
- To do 5: D-335 rewritten; its four paragraphs carry rows 1–4 of *Settlements to record* and the
  three answers under *Questions to settle*, the „so the two never disagree” rationale is gone and the
  rejected ways are in *Rejected*. Nothing in it goes beyond the task's sources that I found; the
  added *Relations* (D-22, D-20, D-118) are links, not new rules.
- Acceptance criterion: met; test „a change of the program during the action changes Potem at once,
  and Teraz stays with the rule that started”.
- Nothing added that nobody asked for; the refactor commit `84f9cfdf` moves the row types and
  `nowLine` to `src/browser/sim/now-next.ts` with no change of behaviour (only `mapOf(run.mapId)`
  became `MAPS[run.mapId]`, the same lookup).

## Against the foundation and the guidelines

- Invariant `rule-state-from-pick` (review method): „Potem” still comes from the picking function —
  the pick `finishMinute` makes inside the forecast, or `judgeProgram` through `ruleSigns` for the
  fallback. Holds.
- `simulation-isolation`, `simulation-inputs`, `cross-part-imports`: `now-next.ts` imports only
  simulation files; nothing written to inputs. `minute-span-split`, `map-run-repeatability`: the
  forecast reuses `advanceMinutes` unchanged. No invariant test was changed.
- D-425 / `function-and-file-size`: the size test passes on the base and on the head; the change
  pushed nothing over a threshold. File sizes (from `change_file_sizes.py`): `game.ts` 1062 → 1060,
  `now-next.ts` new at 58, `rule-signs.test.mjs` 1223 → 1354 (tests are outside the file limit).
- Testing guidelines: test names describe behaviour; preconditions are marked; data chosen by
  identifier (`forestDeep`). The attack test searches seeds `seed * 7919 + 1` for 1–399 rather than a
  fixed number; it asserts its precondition, so it cannot pass vacuously. „Changing an existing test”:
  the replaced test and the `world-area` expectation (`Eksploruj` → `Wędruj`) name their cause, the
  change of D-335 by the task.
- Styleguide: the change alters no markup, style, role or control; the `warning` role of „żadna reguła
  nie pasuje — postać stanie” is unchanged (Roles table row `warning`).
- No reserved choice taken; no trust boundary touched; no screenshot file in the range.

## Author's walk

The judgement that the change alters what the player sees is right; the cases follow the task's
requirements (empty program, program change at once, discovery at the end minute), and each case left
unchecked gives a reason. Case 3 shows the fallback at a discovery at the end minute as D-335 states.

## Declined to judge

- The performance of the forecast beyond the longest ordinary action and the frequency of the
  screen's draws: D-335 accepts the cost; no requirement sets a bound.
- The „2 errors” in the browser console the author saw at page open before any action: not tied to
  this change by anything I read, and not reproduced.

## Checks run

- `python -B .the-way/task-cycle/change_file_sizes.py f38cb91e… 92b047f4…` (reviewed worktree): exit 0.
- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head): exit 0,
  „0 error, 0 warn, 114 info”.
- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree): exit 0, „0 errors”.
- `npm ci` in the head and base worktrees: exit 0 both.
- `npm test -- tests/sim/rule-signs.test.mjs` (head worktree): exit 0, 47 pass.
- `npm test -- tests/view/now-lines.test.mjs`: exit 0, 13 pass.
- `npm test -- tests/view/world-area.test.mjs`: exit 0, 20 pass.
- `npm test -- tests/view/hint-moments.test.mjs`: exit 0, 10 pass.
- `npm test -- tests/view/run-screen.test.mjs`: exit 0, 25 pass.
- `npm test -- tests/quality/test_function_and_file_size.py` in the base worktree: exit 0 (2 tests
  OK); in the head worktree: exit 0 (2 tests OK).
- Probe of finding 1: `reports/review-whole-probe-death-completion.diff` applied to `game.ts` in the
  head worktree, `npm test -- tests/sim/rule-signs.test.mjs`: exit 0, 47 pass, 0 fail; restored.
- `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/game.ts:276-326,src/browser/sim/now-next.ts"`
  (head worktree, 23:10:25 to 23:12:24, about 2 minutes): exit 0; 101 mutants, 79 killed, 22
  survived (game.ts 47/21, now-next.ts 32/1); survivors and their classification in finding 1, the
  list in `reports/review-whole-stryker-survived.txt`.
- Not run: the full `npm test` (the handoff leaves it to CI).

## Reaches beyond the dispatch

- `src/browser/view/hint-moments.ts`, `src/browser/view/now-rows.tsx`, `src/browser/view/now-lines.ts`
  (grep): the callers of `nowAndNext`, to see what else the forecast reaches.
- `src/browser/sim/data/actions.ts` (grep of `minutes:`): the longest action, for the cost of the
  forecast.
- `src/browser/sim/game.ts` `ruleSigns`, `passRealTime`, `advanceMinutes`: the contract the forecast
  relies on.

## Working copies

- `.runs/review-whole/head` (worktree of the
  head) and `…/.runs/review-whole/base` (worktree of the base), with `.the-way` populated and
  `npm ci` run (StrykerJS's `.stryker-tmp/` and `.runs/stryker/` inside the head worktree); logs, the
  decision index and extraction scripts in `…/.runs/review-whole/`. Both worktrees removed with
  `git worktree remove --force`, then `git worktree prune`; the directory
  `.runs/review-whole` removed whole. No
  remainder. The reviewed worktree, its index and branch were not changed.
- Kept in `reports/`: `review-whole-probe-death-completion.diff` (the probe of finding 1; command
  `npm test -- tests/sim/rule-signs.test.mjs` in a worktree of the head with the diff applied) and
  `review-whole-stryker-survived.txt` (the survivors of the StrykerJS run, with their diffs).

## Unread material

Decisions of my index read whole: 18 of 76 listed in full (D-335, D-308, D-309, D-22, D-20, D-118,
D-334, D-147, D-291, D-311, D-201, D-425, D-71, D-336, D-122, D-142, D-123, D-35); the other 58 read
in the index, by their binding sentences. Of the 319 listed by heading I ran through the questions
and opened none beyond those. Bearing on the change and not read whole: D-04 (binding sentences read
in the index; the change keeps the simulation pure). Invariants read whole: `rule-state-from-pick`,
`simulation-inputs`, `simulation-isolation`, `minute-span-split`, `action-in-progress`,
`map-run-repeatability`, `simulation-randomness`, `program-rule-pick`, `function-and-file-size`,
`cross-part-imports`, `player-map-run-pace`; the other invariants whose *Part* names simulation,
browser-view or every (about 80, most of the account server, icons, tokens and deployment) read by
heading and *Part* only. Part map: the entries `browser-view`, `simulation` and `product-foundation`
read whole. Glossary: not read; the change adds no term. Guidelines: `guidelines/coding.md`,
`guidelines/coding-simulation-module.md`, `guidelines/testing.md` read whole;
`guidelines/styleguide-browser-view.md` read in part — lines 1-997 and 1407-1661 (roles, the general
rules, Program editor, the window of a rule, Hints of the tutorial) and the headings of the rest plus
every line naming „Potem”; the sections on the screens Mapy, Wiedza, Postać, the scene, the body row,
Siedziba, the chronicle, the end-of-run window, the list of accounts and mockups were not read, since
the change alters no markup, style or control of them. `guidelines/coding-browser-module.md` not read:
its kind row („Przed dodaniem lub zmianą modułu browser-view w katalogu widoku”) does not match a
change that alters no module of `src/browser/view/`.

## Searches not found or unclear

- none

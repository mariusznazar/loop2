# Findings of the review of the whole change, in the reviewer's words

Reviewed head `92b047f43f9fd9480688bd87032d316c361f2190`.

## Blocking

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

## Minor, within the task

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

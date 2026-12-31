FAIL 035271cef3dd48e210c87a903747577e09f6f3f0

Range `c05aa1b29..035271cef`, the return step. HEAD is the head given, `.the-way` stands on the pinned commit, the tree is clean.
Two blocking findings, three Minor, none out of scope.

## Blocking

### I1 (Important). D-487: nothing holds that the chance in the description of „Odskocz” is computed, and the step removed the pair that did
- **Place:** `foundations/decisions.md:9676-9678` (*Verification* of D-487); `tests/sim/fight-turns.test.mjs:753-756`.
- **What:** the binding sentence says that the row "computes [the chance] from the number the fight draws with (D-1261)". The step took "where the chance in that of „Odskocz” comes from" out of the unchecked part, and "the chance of „Odskocz” written by hand into its description" out of `violates:`. The one test with a line for that sentence only matches the literal `/\b70 %/`. A description written by hand passes it.
- **Evidence:** probe 1 (`reports/review-return-probe.mjs`) writes "70 %" by hand and lets the fight draw with 60. The description then lies to the player, and the case "the description of „Odskocz” gives the chance the fight draws with" still passes; the five cases that fail are about the draws. (`src/browser/sim/data/actions.ts:610` itself is right today.)
- **Why it matters:** the numbers are to be tuned at the end of this very task. A part that had a pair now has no invariant, no test and no mention (WAY-419), though the entry says otherwise.
- **Fix:** compare the description with `ACTIONS.dodge.dodgeChance` in a way that a hand-written number fails, or put the unchecked part and its pair back. Reading the expected number from `dodgeChance` catches drift between the two at the next tuning.

### I2 (Important). D-580: the part "a mechanism of combat that any combat action may use" is left with neither a test line nor a pair
- **Place:** `foundations/decisions.md:8207-8224`.
- **What:** the step altered the binding sentence and removed the `tests:` clause "a combat action that is no spell leaving the effect its row of the data gives, for the turns the data give". On `origin/main` a test carried a line `decision: D-580` for this sentence (`tests/sim/combat-effects.test.mjs:228`); this change removed that test earlier. The entry now calls the whole decision unchecked, but its pair speaks only of a new spell of the mage. Nothing covers an effect kept for spells alone, or a number of turns written in the engine.
- **Why it matters:** WAY-419: a part the base gave a test must not end with no test and no pair, and naming it unchecked is not enough.
- **Evidence:** the entry at HEAD and at `origin/main`; `git grep "decision: D-580" -- tests` finds nothing.
- **Fix:** either a line `decision: D-580` at a test that holds the part, or a second half of the pair. Tests of effects left by actions that are no spell exist: „Podcięcie” in `tests/sim/weakening.test.mjs:63`, the frost of a weapon in `tests/sim/fight-turns.test.mjs:632`. Probe 7 shows the first fails when „Podcięcie” leaves no effect. Whoever adds the line has to see that it also holds "for the number of turns the data give". An earlier form of the pair was "violates: the number of turns of an effect written in the engine; an effect over turns that the engine gives to the spells alone".
- The new wording itself, "the creature's turns", agrees with D-140, the glossary and the code.

## Minor

### M1. D-1262: the test that holds two parts of the sentence on the counterattack has no line
- **Place:** `tests/sim/fight-turns.test.mjs:495`, "a character the counterattack beats ends the fight, and a beaten bear gives none".
- **What:** "the character does not dodge it" and "a creature that the character's blow beats does not give it" are no longer named unchecked, and the pair "„Odskocz” avoiding a counterattack" is gone. The one case with the line (`:458`) has no rule of „Odskocz” and no beaten bear, so it holds neither. Probes 3 and 4 break each part, and only the case at `:495` fails, which has no line. The author's report gives "counterattack: lines, `fight-turns`", which is not so for these two parts.
- **Grade:** Minor, because a gate run does catch both breaks; only the line is missing. Fix: add the D-1262 line to that case.

### M2. D-581: *Verification* still calls unchecked what tests with its lines check
- **Place:** `foundations/decisions.md:9054`.
- **What:** the step rewrote this field and left "the tiers, prices, descriptions and previews of these branches, what the ranks of „Mocniejszy żar” and „Dłuższy żar” give, what „Podsycenie” does". `tests/sim/effect-branches.test.mjs:56` (tiers, prices, descriptions, previews), `:167` and `:196` („Podsycenie”) and `tests/sim/spells-data.test.mjs:519` (what the ranks give) carry lines `decision: D-581` and check these. This is the same fault as N1. It was there before the range, and nobody is led to break code by it, hence Minor.

### M3. Other comments still name a wolf as the attacker of Las — głębiej
- **What:** N2 was mended in `catch-up.test.mjs` alone; the author's search for the word was made in that file only. The map's one attacker is the fox (`src/browser/sim/data/maps.ts`, `forestDeep`). Still false:
  - `tests/sim/simulation-randomness.test.mjs:29` and `:226` (with `T_WOLF`, `WOLF_MIXED`, `WOLF_RUN`)
  - `tests/sim/run-record.test.mjs:33`
  - `tests/sim/craft-and-tend.test.mjs:566-572` (with the constant `wolf`, which holds the fox)
  - `tests/balance/check-map.test.mjs:324`
- **Why:** WAY-420 asks for every place that states as true today what the change altered. Only comments and local names in tests are wrong, no assertion.

A slip too small for a finding: the binding sentence of D-580 is broken after "for the number of the" (`foundations/decisions.md:8210`); rewrap it with I2.

## Parts opened against their tests
Held by a case with its line, as I read it:
- D-21 slower clock; D-22 draw of a dodge; D-177 the passed-over action and its reason
- D-144 dodge, „Kontra”, one sum; D-147 sequence, defence, announcement, reactions, lost turn
- D-178 cell of stamina; D-193 which dodge gives practice; D-290 place of „Wytrzymałość”; D-379 „Rozbłysk”; D-774 a throw always hits
- D-581 „Dłuższy szron” and „Kruchy lód”; D-791 waiting powers, dodged blow, order before the protection
- D-831 announcement in both turns; D-1021 the counterattack
- D-1243 signs; D-1260 archetype, passing over, return; D-1262 first three sentences save the cost of a failed dodge, which is named unchecked; D-1263

D-1261 "nothing else of a fight is drawn": its own lined cases barely hold it, but a drawn damage fails many cases of `fight-turns` (probes 5 and 6), and for the creature also the case of D-1240 "with no draw". No finding.
No invariant and no invariant test is changed in the range.

## Declined to judge
none

## Checks
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings
- `npx prettier --check` on the four changed test files: exit 0
- `heavy.py -- node --test --test-concurrency=2` on `fight-turns`, `catch-up`, `saved-game-spells`, `fight-clock`: exit 0, 100 of 100. It used the `dist` that stood in the worktree; the range changes no source, and I did not rebuild it.
- `node .runs/review-return/probe.mjs`: seven runs of `fight-turns`, `skills`, `random`, `weakening` on a copy of `dist` and `tests/sim`. Unchanged copy: 93 of 93. Six deliberate breaks, results quoted above. Probes 5 and 6 use `Math.random`, so their lists of failed cases vary. Each probe ran four test files, not only the test expected to fail, because the question was which tests notice the break.
- Free memory before the tests: 19.1 GB
- Not run: the full suite (CI on the request).

To repeat the probe: copy `dist`, `tests/sim` and `package.json` to `.runs/review-return/w/` and run the script from the worktree's root.

## Reaches beyond the dispatch
- `.the-way/elements/decisions/template.md`, "Verification" and nearby lines: what counts as a test of a part
- D-140, D-146, D-1242, D-1244, D-1245, D-1264 and the glossary's "combat turn" and "round of a fight": to judge the new words of D-580
- `origin/main` and commit `0487d48f5`: where the test of D-580 stood
- The sources, tests and map data named above

## Working copies
`.runs/review-return/` (scripts, a copy of `dist` and `tests/sim`): removed. The probe is kept as `reports/review-return-probe.mjs`.

## Unread material
- `task.md`: about the first 28 KB of 72 KB read; the rest, the end of the reactions' *Context* and the description of the announced move, not read.
- `guidelines/testing.md` and `guidelines/coding.md`: only searched or read in part, so the changes were not compared with each of their rules.
- D-141, D-143, D-151, D-175, D-309, D-388, D-498, D-582, D-830, D-833: not opened whole; the range does not change them.

## Searches not found or unclear
- The author's report says the change of D-580 is "marked the cycle's"; neither the entry nor the commit message holds such a mark. The commit message gives the reason for the change only.

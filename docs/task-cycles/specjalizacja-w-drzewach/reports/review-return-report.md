PASS 00a0ec1811c44fe246961d394e307111f5eb06db

# Review of the return step

- **Range:** base `aba08caa86a29c105dd36e5724d615144feea661`, head `00a0ec1811c44fe246961d394e307111f5eb06db`, one commit (`docs: :memo: say that a take-back catches up no time, name the tests of the trees and correct what still stated the old ones`), 20 files, +70 −59. `git rev-parse HEAD` printed the head given.
- **Method:** `.the-way/task-cycle/review/SKILL.md`, section 2, against the task, the spec and the foundation entries the return step writes or corrects: D-409, D-379, D-494, D-495; D-492 and D-04 for the new sentence of D-409.
- **Counts:** blocking 0, Minor 1, out of scope 4 (the lines of *Declined to judge*).

## Findings

### Critical

none

### Important

none

### Minor

1. **`foundations/decisions.md:8047-8060` (D-379, *Verification*): „Pożywny posiłek” on every food beyond the berry has an example of a violation and none of compliance.**
   - **What is wrong:** the commit moves the berry to the tests ("„Pożywny posiłek” adding 5 satiety for each rank, a berry eaten with it never above the starting satiety", line 8025) and drops the example of compliance "two ranks of „Pożywny posiłek” making a berry give 35 satiety". The part that is left without a test, "„Szybki posiłek” and „Pożywny posiłek” on every food beyond the berry" (line 8048), still has its example of a violation, "„Pożywny posiłek” raising the satiety of the berry alone" (line 8059). No example of compliance names a food other than the berry. „Szybki posiłek” has one: "„Szybki posiłek” shortening „Zjedz — Grzyb”".
   - **Why it matters:** an agent comparing a later change has a violation to recognise but no example of what complies for this part. This is not graded under WAY-419: at the base, the only example of compliance for „Pożywny posiłek” was about the berry, so this part had no example of compliance before the commit either.
   - **Proposed:** add "„Pożywny posiłek” raising what „Zjedz — Grzyb” gives by 5 satiety for each rank" to the complies line.
   - **Evidence:** `git diff aba08caa..00a0ec18 -- foundations/decisions.md`, hunk `@@ -8038,22 +8044,20 @@`. Within the task (point 13 of *To do*).

## Each claim of the return step's report, checked

- **D-409, new sentence** ("A new character, the purchase of a branch rank and the take-back of a rank (D-492) do not catch up time"): true. The code sends the take-back through `actWithoutCatchUp`, as the purchase is sent (`src/browser/view/character-entry.ts:47-50`). `takeBackBranch` has no other caller in `src/`. The doc comment `src/browser/view/state-store.ts:79` says the same, and so does `guidelines/coding-browser-module.md:283`, which was not changed. The sentence agrees with D-04: real time enters the simulation only as an argument, and the take-back passes none. It also agrees with D-492 and with the task ("na tych samych zasadach co kupowanie").
- **D-409, *Verification***: the new part, „Cofnij” going through the act without catch-up, is held by `tests/view/character-screen.test.mjs:722-754`. That test asserts `store.log` equals `["actWithoutCatchUp"]`, so it fails if the take-back goes through `act`. The *Relations* entry `derives from D-492` and the word changed in *Rationale* are correct. *Rejected* stays `unknown`. The pair of examples is unchanged and still covers the part that no test holds.
- **D-379, *Verification***: each part that the commit moves to "tests" has a test.
  - The six branches of the second paragraph, with their prices, descriptions, effects and previews in the data: `tests/sim/deeper-branches.test.mjs:80`.
  - „Czujny krok” 4 minutes, with the floor of one minute: line 131.
  - „Zwinne palce”, „Szybkie dorzucanie” and „Szybka odnowa” for each rank: lines 147, 163 and 179.
  - „Trwała otulina”, +30 minutes and nothing under „Druga skóra”: line 195.
  - „Pożywny posiłek”, 5 satiety for each rank and the cap at the starting satiety: lines 214 and 272.
  - The one rank of „Zwinny odskok”: `tests/sim/counter.test.mjs:176`. That test alone bounds the price at 2 or less. The price of exactly 2 and the one rank are held by `tests/view/character-skills.test.mjs:333` ("Zwinny odskok 0/1 … cena 2"), which is read from the data.
  - The examples dropped from the pair of examples are exactly the parts these tests now hold.
- **D-494, *Verification***: "„Tańsza zawierucha” giving nothing without „Zawierucha”" is held by `tests/sim/cheaper-spells.test.mjs:203-216`, whose new `decision:` line quotes D-494 word for word. That test writes ranks into the skills and buys nothing, so keeping the pair of examples for the purchase is correct.
- **D-495, *Verification***: "the thresholds of the fifteen character skills, each giving a level and a point" is held by `tests/sim/skills.test.mjs:114-152`. It covers every threshold of all fifteen skills, the third point of „Kopanie” at 60 among them, which was the dropped example of compliance.
- **Comments in the code**:
  - `src/browser/sim/spells.ts:49-68` and `src/browser/sim/saved-game.ts:891-898` agree with `wrapMost`, which adds `skillBonus(skills, "wrapMinutes")`. Both „Dłuższa otulina” (20) and „Trwała otulina” (30) carry that kind (`src/browser/sim/data/skills.ts:547,574`).
  - `src/browser/sim/combat.ts:131` agrees with `creatureTurn`: `pendingDodge` gates the practice (lines 157-168), and `weakenedAfter` clears it (line 187).
  - `src/browser/sim/data/skills.ts:538-540` agrees with the order of the data, and with the comment at line 119 of the same file on the order of the spell trees.
- **`guidelines/coding-saved-game.md:128`**: "z dwiema rangami „Dłuższej otuliny” 100, a z nimi i z „Trwałą otuliną” 130" is correct: 60 + 2 × 20 + 30. `guidelines/testing.md:176` names „Dłuższa otulina” alone, and that matches its test, which buys only `longerWrap` (`tests/sim/saved-game-spells-cast.test.mjs:115`).
- **`guidelines/styleguide-browser-view.md:1212`**: „Eksploracja” has 4 branches in the data (`practicedStep`, `longStep`, `scout`, `waryStep`). Lines 1449-1453 say what D-287 now says.
- **Balance documents and the names of two tests**: the wording "as far as the practice reaches" matches `skillsFor` buying through `buyBranch`, which refuses a tier not reached (D-494). Both copies of `loop2-balance/SKILL.md` are byte for byte equal (`git hash-object`: `d9d81900…` twice). No other place still says "points reach".
- **The search for other places that state what changed**, repeated:
  - The old D-409 sentence and the acts that skip the catch-up, by "catch up time", "without catch-up", "nie dolicza", "reads no clock" and `actWithoutCatchUp`: nothing stale is left.
  - „Dłuższa otulina” outside the tests: nothing stale. Line 6516 is the example of another decision.
  - Thresholds cited as D-379: only `tests/sim/tending.test.mjs:6`, which is correct now.
  - "points reach" and "practice's points": none left.
  - Counts of branches and trees in `guidelines/`, `foundations/` and `src/`: nothing stale. D-416 counts "about 59 rows" at fifteen trees and 44 branches, which matches the data.
- **The *Settlements to record* already in the foundation** (the report's claim "the foundation holds all ten already"), spot-checked: row 6, the sentence of D-287, at `foundations/decisions.md:11820`. Row 7 at `.claude/skills/loop2-balance/SKILL.md:441-443`. The take-back in D-440 and D-463 and the entries D-492 to D-498.

## Declined to judge

- D-144, third paragraph, says the shield is taken "after the reduction of a dodge", while `creatureTurn` takes it after any waiting reduction, the weakening of „Parowanie” or „Podcięcie” included. Outside this range: D-144 is not among the entries the return step writes or corrects. The return step's report names this too.
- `tests/sim/deeper-branches.test.mjs:274`: the `decision:` line for the satiety cap quotes the warming half of D-59 ("Warming raises a character's body temperature up to its starting body temperature"), not its eating half. Outside this range: the file is not in the diff.
- `src/browser/view/character-entry.ts:40,46`: the comments cite D-04 for the take-back and the purchase not catching up time, where D-409 is now the entry that names them. Outside this range: the file is not in the diff.
- The inserted part of D-494 *Verification* (`foundations/decisions.md:8179`) is not wrapped at the width of the lines around it. This is cosmetic, has no effect on a reader, and is below the grade of a finding.

## Checks

| Check | Command or method | Result |
|---|---|---|
| Head of the range | `git rev-parse HEAD` | `00a0ec1811c44fe246961d394e307111f5eb06db`, as given |
| The diff and the commits | `git diff aba08caa..00a0ec18`, `git log aba08caa..00a0ec18`, `git diff --stat` | read whole |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| Formatter | `node node_modules/prettier/bin/prettier.cjs --check` on the 15 changed `.ts`/`.mjs` files | exit 0 |
| Linter | `node node_modules/eslint/bin/eslint.js` on the same 15 files | exit 0 |
| Whitespace | `git diff --check aba08caa..00a0ec18` | exit 0 |
| Copies of the balance skill | `git hash-object` of both `loop2-balance/SKILL.md` | equal |
| Focused tests | `node --test --test-reporter=tap <file>` for each file below | each exit 0 |

The focused tests, by file and count passed:

- `tests/sim/deeper-branches.test.mjs`: 9/9
- `tests/sim/skills.test.mjs`: 27/27
- `tests/sim/cheaper-spells.test.mjs`: 6/6
- `tests/sim/counter.test.mjs`: 10/10
- `tests/sim/tending.test.mjs`: 8/8
- `tests/view/state-store.test.mjs`: 17/17
- `tests/view/character-screen.test.mjs`: 28/28
- `tests/balance/progression.test.mjs`: 38/38
- `tests/balance/progression-character.test.mjs`: 9/9

How the focused tests ran: with `node --test` on the existing `dist/`, not with `npm test -- <file>`, so that no build writes into the reviewed worktree. The worktree's handoff makes it read-only. `dist/` was built at 00:32:03, before the commit at 00:32:56. The commit changes only comments in `src/`, and the tests read their own files directly, so the build they ran against behaves as the head does. `git status --short` printed nothing after every check.

Not run:

- The full gate, `npm test` with no file, which the cycle's rules give to the cycle's own run before the request.
- The Python tests `tests/quality/*` and `tests/agent_workflow/*`. The prettier, eslint and byte-equality checks above stand for the rules of these tests that this range reaches.

No check ran longer than 15 minutes; the longest was about 20 seconds.

## Reaches beyond the dispatch

- D-496, D-497 and D-498 (`foundations/decisions.md:8205-8251`), read whole: the diff and the report cite them, and the counter test quotes D-498.
- D-59, its binding sentence (`foundations/decisions.md:6530-6532`): to check the `decision:` line of the test that D-379 now relies on for the satiety cap.
- D-416's count of rows (`foundations/decisions.md:4913`), by search: to check that no count of branches is stale.
- The test files that hold the newly named parts, in the passages found: `tests/sim/deeper-branches.test.mjs` whole; `tests/sim/skills.test.mjs:60-160`; `tests/sim/cheaper-spells.test.mjs:185-225`; `tests/sim/counter.test.mjs:170-215`; `tests/view/character-screen.test.mjs:700-755`. Also grep hits in `tests/view/character-skills.test.mjs` and `tests/sim/saved-game-spells-cast.test.mjs`. Reason: to verify each "tests:" claim of D-379, D-494, D-495 and D-409.
- Code, in the passages found: `src/browser/view/character-entry.ts` whole; `src/browser/sim/combat.ts:120-210`; `src/browser/sim/spells.ts:30-80`; `src/browser/sim/saved-game.ts:880-918`. Also grep hits for `tier:`, the spell actions and `wrapMinutes` in `src/browser/sim/data/`. Reason: to check the changed comments against the code.
- `.claude/skills/loop2-balance/SKILL.md:441-443`, by search: row 7 of *Settlements to record*.

## Working copies

None made. No directory `.runs/review-return/` was created. The checks ran in the reviewed worktree without writing to it: the formatter and linter only check, and the tests read the existing `dist/`.

## Unread material

D-04 was read from its heading through its *Verification* and the first part of its *Rationale* (`foundations/decisions.md:59-160`). The rest of its *Rationale* was not read. The dispatch names D-04 only where the new sentence of D-409 touches it, and the part read covers the inputs of the browser view and the catch-up.

Everything else the dispatch names was read whole:

- the task (`task.md`, lines 1-324);
- the spec;
- the return step's report;
- D-409, D-379, D-494, D-495 and D-492;
- `guidelines/coding.md`;
- `guidelines/testing.md` (lines 1-511);
- `guidelines/coding-saved-game.md`;
- `guidelines/styleguide-browser-view.md`, lines 1208-1490.

## Searches not found or unclear

none

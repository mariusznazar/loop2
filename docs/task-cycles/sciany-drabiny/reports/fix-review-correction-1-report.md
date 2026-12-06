FAIL c08ed3af7e7a207520a65e55665ae467eda17c69

# Review of the fix of the review of correction 1 — task cycle `sciany-drabiny`

- **Range:** `c8ef035573ee10c30f4157134d6c8a572d763f05..c08ed3af7e7a207520a65e55665ae467eda17c69`, 3 commits.
- `git rev-parse HEAD` is the head named.
- **Method:** `.the-way/task-cycle/review/fix.md`.
- **Findings file:** my `reports/review-correction-1-report.md`.
- **Fix report:** `reports/correction-1-d-report.md`.

## The findings, each

**1. The club no longer reached any map — fixed** (`c08ed3af`).

- **The change:** `ownItemsOf` in `balance/progression.mjs` now takes as an own item of a candidate also an item that no map of the data lays and that the candidate's best program brings out (its list „Wynieś”).
- **My run** (seeds 1-500, `--jobs 18`) gives exactly the author's numbers:
  - Las — matecznik: 47.4 % with P40, and its stock is complete.
  - Martwa strefa: P40 at 45.4 %.
- **The test** `progression-feed.test.mjs` (made-up maps Loom and Forge):
  - with the instrument file put back to `c8ef0355`: fails, exit 1, 1 of 15 tests (`reports/fix-review-correction-1-feed-without-change.txt`);
  - at head: passes.
- **The sentences made false in the first round are true again:** D-438 *Rationale* („the club made with it reach the measurement of every map after Zbocze”) and the *Rejected* reasons about the club in D-438, D-448, D-468 and D-477. D-477 *Rationale* gains the new measurement beside the old one.
- **Holes I looked for:**
  - **A wrong item taken as own.** `ALL_OUT` names only items some map lays (sticks, berries, moss, fibre), so it adds nothing. The rule reads the candidate's best program, which `candidatesOf` gives.
  - **A fed attempt where none should run.** Only a list missing an item no map lays can add one, and a fed attempt replaces the stock only where it is strictly better.
  - **A changed verdict of another map.** The author's whole ladder on 1-500 shows only Las — matecznik and Martwa strefa moving. My run of those two agrees.
- A new finding in the fix diff follows below (Important 1).

**2. The rule of which map a program is written for — fixed** (`e8c254ed`).

- D-427 gains: „The map a program is written for is the first map, in the order of the rows of the game maps' data, that the program was written or needed for…”, with `forestBest` and `forestSettledWrap` as its examples.
- D-438 reads the map the same way.
- The file's comment and both copies of the skill say the same.

**3. Pustkowie let through without the human's word — remains, in a narrower form** (`4e23b07a`).

- **Reconciled.** The two *Rejected* reasons now agree with the exception:
  - D-448 *Rationale* says its rejected „exception for Las” is the general way;
  - D-438 *Rationale* says its rejected „best share equal … let pass” is refused for every map.
- **The end of the exception is consistent with the measurement.** It ends only with a change of Pustkowie's numbers. I measured the reason in round 1 and it holds: P27 solves Pustkowie in 0.2 %, P33 in 99.6 %.
- **What remains.** Both new *Rationale* sentences give the exception to the human:
  - D-448: „Pustkowie's exception is the one the human's remark on the request made, by putting its numbers back to those of the main branch while keeping this check”;
  - D-438: „the one map let through by name, Pustkowie (D-448), is the one the human's remark kept at the numbers of the main branch though the check fails it”.

  The remark put the numbers back. It did not let Pustkowie through: it rejected way (c) because it „would make the check silently say nothing”. The exception is the cycle's answer to the conflict, and no answer of the human stands behind it yet. The fix report itself says the question goes to the request; `request.md` is not rewritten yet (dated 08:14), so it does not ask it.
- **Why it matters:** the foundation states as the human's decision a choice the human has not made. That is the very thing finding 3 asked to avoid, and task 16 would read it as settled.
- **Fix:** small. Word both sentences as the cycle's response to the remark that stands until the human answers the question in the request. Or keep the wording only once the human has answered „let it through”.
- Contradiction: yes — remark 1 (way c); task To do 8.

## New findings in the fix diff

### Important

**1. D-477's first paragraph still forbids the fed attempt that the new code makes** (`c08ed3af`).

- **The paragraph at head:** „Only where no such attempt holds the whole list does a candidate get one fed attempt too, where its map lays, at a density above 0, an item of the list that the attempt holding the most pieces of the list holds fewer of than the list asks, its own item, and its own best program took its stock from a map, its supplier.”
- **What the code now does:** it makes a fed attempt for Zbocze, whose map lays no missing item. The stone is held; only the club, which no map lays, is missing.
- **Where the new rule stands:** only in a sentence added to the second paragraph („… is an own item of that candidate too, so that a fed attempt brings out …”). The binding „Only where … its map lays” is left unchanged.
- **Why it matters:** a reader of the condition — the next author of a wall or the reviewer of task 16 — reads a narrower rule than the code runs. Under WAY-263 the code does what the entry, read by its own condition, forbids.
- **Fix:** one clause in the first paragraph: „where its map lays … an item of the list …, or its best program brings out an item of the list that no map lays, its own item”.
- Contradiction: yes — D-477.

### Minor

- **D-448 *Verification*, the „violates” example:** „Pustkowie still let through after a change of its numbers”. The binding sentence ends the exception only with „the change of the numbers of Pustkowie that makes it measure harder than Las”. One reading of the example forbids any change of Pustkowie's numbers that leaves it not harder; the other example of the binding sentence allows one. Say which is meant.
- **D-477's new sentence (the clause „that no map of the game's data lays”):** no test or pair of examples holds it. The author says dropping it keeps the test passing. It is a new part, not a part the base had, so it is Minor rather than WAY-419.

## Las — matecznik „harder”

D-448 compares the map's best share **measured with the opener's character** with the opener's own best share. That is 0 % against Las — wataha's 46.6 %: harder, with a margin of 233 runs. The 47.4 % against 46.6 % pair compares the map on its own character with its opener. That is not the check, so the verdict is no rounding of the rule. With the opener's character the map has no club: Zbocze stands after Las — wataha in the data. So the margin is large by the design of D-448, not by a close number.

## Decisions read whole in round 1 that these commits make false

- D-427, D-438, D-448 and D-477: their changed passages read again whole (word diff). D-477 is new Important 1; D-438 and D-448 carry finding 3 as it remains.
- D-468: its *Rationale* „can reach the row with the club” is true again; its *Rejected* reason holds.
- No other decision is touched or made false: the commits change only the instrument's own-item rule, the test, one comment, the skill and these four entries.

## Checks

| Command | Exit / result |
|---|---|
| `npm run --silent balance -- progression --maps forestLair,deadZone --seeds 1-500 --jobs 18` (head worktree, 10:06:21-10:12:45) | 0. Las — matecznik: 47.4 % (P40), opener 46.6 %, with the opener's character 0 %, harder: yes. Martwa strefa: 45.4 % (P40), opener 99.8 %, with the opener's character 45.4 %, harder: yes. Equal to the author's table. Output: `reports/fix-review-correction-1-ladder-lair-deadzone-500.md` |
| `node scripts/test-node-file.mjs` on `tests/balance/progression-feed`, `progression`, `progression-character`, `cli` (`.test.mjs`) | 0 each (15, 35, 9, 32 passing) |
| `progression-feed.test.mjs` with `balance/progression.mjs` of `c8ef0355` (restored after) | 1: the new test fails, 14 pass |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0 error, 0 warn, 120 info |
| `python -B .the-way/task-cycle/change_file_sizes.py c8ef0355… c08ed3af…` | 0; +99 lines, `progression.mjs` 1010 to 1019 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold in 472 files |
| `npm run --silent typecheck`; `npx eslint` and `npx prettier --check` on the changed JS | 0 each |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`; `cmp` of the skill copies | 0; 0 |

- I read the two Python checks by their last line, so the shell gave the exit of `tail`, not of the check. Round 1 ran them with exit 0 on the base of this fix.
- Not run: the full gate (the handoff), and a whole ladder (the author's 1-500 ladder covers it; I re-ran the two maps named).
- No command ran longer than 15 minutes.

## Declined to judge

none

## Working copies

- `.runs/fix-review-correction-1/head`: a worktree of `c08ed3af`, with `.the-way` populated, `npm ci` and a build. It was the place of the reverted instrument file, restored before removal. Removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/fix-review-correction-1`: removed whole by its full path. No remainder.
- Kept beside this report: `fix-review-correction-1-ladder-lair-deadzone-500.md` and `fix-review-correction-1-feed-without-change.txt`.
- The reviewed worktree is unchanged.

## Unread material

- `correction-1-d-ladder-100.md` and `correction-1-d-summary-500.md`: only their rows of Las — matecznik and Martwa strefa.
- The rest of `correction-1-d-ladder-500.md`: not read.
- D-449: not read again; the fix changes no sentence of it, and I read it whole in round 1.

## Searches not found or unclear

- `request.md`: not yet rewritten, so I could not see the question on Pustkowie that the fix report leaves to the orchestrator.

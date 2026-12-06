FAIL c8ef035573ee10c30f4157134d6c8a572d763f05

# Review of correction 1 — task cycle `sciany-drabiny`

Range `defb49c335d84076c6493982360af9e28fe88f8b..c8ef035573ee10c30f4157134d6c8a572d763f05` (7 commits), branch `task/sciany-drabiny`; `git rev-parse HEAD` is the head named; `.the-way` at the pinned `0e88493b`. Method: `.the-way/task-cycle/review/SKILL.md`, `whole_change.md` (for the wide reading of the foundation) and `fix.md` (a correction: the remarks take the findings file's place), each read whole.

## Findings

### Important (blocking)

**1. The club no longer reaches any map, and the foundation still says it reaches every map after Zbocze.** Commits `83b5bf8d` (cause), `3481f13b` (edits D-438 and leaves the sentence), `c8ef0355` (only the comment of `forestLairClub` corrected).

- `foundations/decisions.md`, D-438 *Rationale*: „the stone that Zbocze lays, and the hatchet and the club made with it, reach the measurement of every map after Zbocze”. At head the club reaches none. The author's probe (`reports/correction-1-b-probe-lair-stock.txt`) shows club 0 from every candidate. Las — matecznik is measured with its stock „not gathered in full” after 100 runs (`correction-1-b-ladder-after-500.md`, line 604). Martwa strefa's best fell from P40 at 45.4 % with the club to P10 at 2.8 %. Before the correction, in Slice 17's ladder (`executor-17-probe-ladder-500.md`, line 604), Matecznik's stock came in full after 9 runs and the program solved 54.8 % with the club.
- Other places rest on the same claim and are stale too. The *Rejected* reason „Las — matecznik would have to be set so that it can be solved without the club, though it is to ask for it” stands in D-438, D-448, D-468 and D-477; at head Las — matecznik is solved without the club (38.6 %). D-477 *Rationale* still explains the fed attempt by Zbocze's best program, which „solved none of them from an empty chest … so the stone of Zbocze … reached no list „Zabierz” from an empty chest”. At head Zbocze's best, `slopeStoneCarrier`, brings 60 stones from an empty chest, and that is exactly why no fed attempt runs and the club is lost.
- **Why it matters:** the task settled that the club made from Zbocze's stone reaches the measurement of maps after Zbocze. That is answer 6.1 c, answer 2 („mierzona postać ma kamień na tłuk”) and To do 5 („program wzorcowy Matecznika z … tłukiem”). The correction undid that outcome. The foundation still says it holds, and task 16 (the rungs) will read it — the risk remark 4 names.
- **The orchestrator's choice „the request carries it”:** the measured share itself is no requirement (D-449), so carrying the shortfall in the request is acceptable. Leaving the foundation saying the opposite is not.
- **Fix:** either (a) make the club reach the stock — part B's way (b), a change of D-477 so that a fed attempt is made where an item of the list comes from no empty-chest attempt; or (b) correct D-438's *Rationale* (and the reasons resting on it) to what the instrument does now, and put the loss of the club before the human as a question in the request.
- Contradiction: yes — D-438 (*Rationale*), and the task's answers 6.1 c and 2 and its To do 5.

**2. The rule for which map a program „is written for” is wider in the file and the skill than in the decision.** Commits `83b5bf8d`, `3481f13b`.

- D-427 and D-438 say „the map it is written for”. The comment of `REFERENCE_PROGRAM_MAPS` (`tests/sim/reference-programs.mjs:1439-1445`) and both copies of `loop2-balance` say something wider: „the first map, in the order of the rows of the game maps' data, that it was written or needed for”.
- The difference shows in the same file. `forestBest` is described as „The best program found for Las” (`tests/sim/reference-programs.mjs:316`), yet `REFERENCE_PROGRAM_MAPS` names `forestEdge` for it (line 1450), by the „needed” reading (the first-pass test on Skraj lasu, D-404).
- **Why it matters:** this is the weak point the human named in remark 1: the author decides where a program counts. The rule an author must follow is only in a code comment and a skill, while the decision states a narrower one. A reader of D-427 who adds a program assigns it by another rule than the file does.
- **Fix:** small. Write the „written or needed for, the first in the order of the data” reading into D-427 (and D-438's sentence), or make the file follow D-427's wording.
- WAY-263: the change's files state the entry more broadly.
- Contradiction: yes — D-427, D-438.

**3. The orchestrator's first choice — Pustkowie let through by a new paragraph of D-448 — overrides, without the human's word, a requirement of the task and a way the human rejected.** Commit `6d33ef90`.

- Remark 1 binds Pustkowie to main's numbers and makes the instrument's rule the check. Under that rule, Pustkowie fails D-448. My run: 100 % with Las's character against Las's 94 %, the same as part B. The task requires every map to be harder than its opener (To do 8), and the human rejected way (c) because „(c) would make the check silently say nothing”.
- The new paragraph has exactly that effect for Pustkowie. Its own *Rationale* says „Accepted with it: the check says nothing of Pustkowie until the exception ends”.
- It also stands against D-448's own *Rejected*, which turns down „an exception for Las … — the cause lies in the measure, not in Las”. The new *Rationale* puts Pustkowie's cause in the measure too (Las counts no „Otul” program).
- And against D-438's new *Rejected* (same correction): „a best share equal to that of the map that opens it let pass as harder — the check would then say nothing of the early maps”.
- **The stated cause is only part of the story.** In my run on Pustkowie's own character, the general „Otul” program P27 `forestSettledWrap` solves 0.2 %, while the Pustkowie-tuned P33 solves 99.6 % and the Las — wyręb programs 100 %. So Pustkowie at main's numbers is easy for a program tuned to it. A Las program that casts „Otul” — the exception's end condition — would end the exception without making Pustkowie pass.
- **My judgment:** letting Pustkowie through may well be the right answer, since remark 1 puts its numbers back on purpose. But it settles a conflict between a binding remark and a requirement of the task, and only the human can settle that.
- **Fix:** no code. The request asks the human this as an explicit question, beyond an item accepted by merging: let Pustkowie through with D-448's paragraph, make it harder, or change the rule. The two *Rejected* reasons above are reconciled with the paragraph whichever the human picks.
- Contradiction: yes — task To do 8 and D-448 (its second paragraph and its *Rejected*); remark 1 on way (c).

### Minor

- `tests/sim/reference-programs.mjs:1352-1393`, `forestLairClub`, within the task:
  - It keeps the rule `[healthBelow(50), pressure("bandage")]`. Its own comment says that rule acts only for a character that bought „Ucisk”, and the maps before Las — matecznik do not give the practice 60 it needs. So a reference program still shows something that does nothing for the measured character. Remark 3 names gear only, and the gear is fixed.
  - Its needs name the club, which at head never reaches it (finding 1).
- Commit `83b5bf8d` alone fails `foundation_check.py`: its `decision:` lines quote sentences that only `3481f13b` writes (the author's concern 4). This harms only bisecting. Within the task.
- `tests/sim/reference-programs.mjs:1-6`: the comment at the head of the file names only `REFERENCE_PROGRAMS`, not `REFERENCE_PROGRAM_NEEDS` and `REFERENCE_PROGRAM_MAPS` (the author's own defect). Within the task.
- There is no glossary entry for „reference program”, though D-427, D-438, D-448, D-468 and D-477 give it a meaning of the product. No sentence is misread for lack of it. Within the task.

### Out of scope

none

## The remarks, each

1. **Made, except the check of Pustkowie (finding 3).**
   - `git diff origin/main -- src/browser/sim/data/maps.ts` adds only the three walls. The only removed lines are the two lines of Pustkowie's comment. No number of an old map differs from main.
   - D-388 at head equals main's entry, byte for byte (script comparison).
   - The rule stands in `balance/progression.mjs` (`countsOn`, `countingOn`, `uncountedMap`, `checkCounting`). The map of each program is in the data beside the programs (`REFERENCE_PROGRAM_MAPS`), not in code.
   - The tests fail without the rule. With `countsOn` mutated to count every program everywhere, 5 of 35 tests of `progression.test.mjs` and 1 of 32 of `cli.test.mjs` fail (`reports/review-correction-1-mutation.txt`).
   - The list of every program with its map is in part A's report, for the description. I could not check the description itself, since the orchestrator rewrites it.
   - Of the walls only Las — wyręb needed retuning (one number). Pustkowie — legowisko and Zbocze — grań pass unchanged.
2. **Made as far as the reports go.** Part B measured the margins on seeds 1-100 and 1-500, and my run matches its numbers for Las — wyręb and Pustkowie. The open question for task 16 belongs to the project plan, outside the repository, so I could not check it.
3. **Made for the gear.** The bandages are gone from `forestLairClub`'s needs and from `forestClearcutMaker`. Only three programs name gear:
   - `slopeStoneCarrier`, the carrier: room for the stones of Zbocze;
   - `slopeRidgeTunic`, the tunic: the wall's thing, 63.8 % against below 7.6 % without it;
   - `forestLairClub`, the club: a weapon when present, absent at head (finding 1).

   The sentence on „Ucisk” and practice 60 is in part A's report for the description. The open question goes to the plan, which I could not check. A rule that does nothing remains (Minor).
4. **Made by this review:** 106 decisions read whole (below).
5. **Not shown.** No report of the correction says whether the screenshots of the completion texts were taken or let through in one line. Part B says „part C makes the screenshots”, and part C's report does not mention them.
6. **Nothing to do.**

The orchestrator's two choices: the first (Pustkowie) is finding 3. On the second (the club and the request) I accept carrying the measured share, but not the foundation text (finding 1).

## The decisions read whole (remark 4)

My index (`decision_index.py`) was built with the same seven sections, `--decision` for the 17 decisions of *Decisions in play* and the 37 that the altered tests' added `decision:` lines quote, and `--part` simulation, browser-view and balance-tools. It lists **106 in full** and 294 by heading, not 101 / 299. I read all 106 whole: binding sentences, *Verification*, *Rationale* and *Rejected*.

Made false or stale by the head:

- **D-438** (*Rationale*, *Rejected*): finding 1.
- **D-477** (*Rationale*, *Rejected*): finding 1.
- **D-448** (*Rejected* against its new paragraph): finding 3.
- **D-468** (*Rejected*): the reason about the club in finding 1. Its *Rationale* says „can reach the row with the club”, which is still true of the rule.

Checked and still true at head:

- **D-388:** equals main.
- **D-466:** the order of the data and the tests.
- **D-427:** apart from the wording of finding 2.
- **D-449:** no test expects a share.

Not compared line by line with code: the other decisions, whose subjects the correction does not touch (saved game, time, discovery, gear, the screens). The correction changes none of their code, data or tests, apart from the revert that puts main's numbers and tests back. I read them for a sentence the correction could have made false and found none.

## Checks

| Command | Exit / result |
|---|---|
| `npm run --silent balance -- progression --maps forestClearcut,wasteland --seeds 1-500 --jobs 18` (head worktree, 09:37:20-09:39:52) | 0. Las — wyręb: 84 %, opener 68.2 %, with the opener's character 53.2 %, harder: yes. Pustkowie: 100 %, Las 94 %, with Las's character 100 %, harder: no. Equal to part B's table. Output: `reports/review-correction-1-ladder-wyreb-pustkowie-500.md` |
| `node scripts/test-node-file.mjs` on `tests/balance/progression.test.mjs`, `cli.test.mjs`, `progression-character.test.mjs`, `progression-feed.test.mjs`, `tests/sim/data.test.mjs` (what `npm test -- <file>` runs after its build) | 0 each |
| the same two balance files with `countsOn` mutated to count every program (restored after) | 1 and 1: 5 of 35 and 1 of 32 tests fail |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`; `cmp` of the two skill copies | 0; 0 |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0, 0 error, 0 warn, 120 info |
| `python -B .the-way/task-cycle/change_file_sizes.py defb49c3… c8ef0355…` | 0; +435 lines over 26 files, the largest `progression.test.mjs` +198 and `progression.mjs` +83 (927 to 1010) |
| `node tests/quality/eslint-size-rules.mjs` (head) | 0, „0 functions and files over a threshold in 472 files” |
| `npm run --silent typecheck`; `npx eslint` and `npx prettier --check` on the changed JS and `maps.ts` | 0 each |
| `git log -S"export const <id> "` for 12 programs: `forestBest`, `emptyProgram`, `forestBandages`, `measureFireOnly`, `deadZoneNoFire`, `wastelandCleanFlame`, `slopeStoneCarrier`, `forestClearcutMaker`, `wastelandDenGust`, `forestOldAcceptance`, `forestSettledPatrol`, `forestDeepSparkBest`; and `git show 5287a987` for `forestSettledWrap` | Each first commit agrees with part A's table. `forestSettledWrap` is rightly on Las — głębiej (its test: „both on Las — głębiej, a map of 7 °C”). `forestBest` is given an earlier map than its comment says (finding 2). |

Not run:

- The full gate: forbidden by the handoff.
- StrykerJS on the changed simulation file: the correction's change to `src/browser/sim/data/maps.ts` is data only — a revert to main's numbers and one number — with no logic to mutate.
- A whole ladder: the handoff allowed one wall and Pustkowie.

No command ran longer than 15 minutes.

## Declined to judge

none

## Reaches beyond the dispatch

- `request.md` lines 37 and 41: what the ways (a), (b) and (c) of item 1 were.
- `executor-17-probe-ladder-500.md` (line 604 and the rows of Las — matecznik): whether the club reached the stock before the correction.
- `git show 5287a987`: the evidence for `forestSettledWrap`.
- `src/browser/sim/data/maps.ts`, via the diff against main.

## Working copies

- `.runs/review-correction-1/head`: a worktree of `c8ef0355`, with `.the-way` populated, `npm ci` and a build. It was the place of the mutation, restored before removal. Removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/review-correction-1` (the index, the extract of the 106 decisions and its script, the logs): removed whole by its full path. No remainder.
- Kept beside this report: `review-correction-1-ladder-wyreb-pustkowie-500.md` (the balance run) and `review-correction-1-mutation.txt` (the failing tests under the mutation).
- The reviewed worktree is unchanged: `git status --short` is empty.

## Unread material

- **Decisions:** 106 of the 106 that my index lists in full were read whole; the 294 listed by heading were not read.
- **`guidelines/testing.md`:** lines 1-172 and 250-436 read. Lines 173-249 — the table of the trust boundaries — not read, because the rows did not fit my reading budget. The correction touches no trust boundary. Lines 437-509 („Where in code”) not read.
- **`guidelines/coding-balance-instrument.md`:** read whole.
- **`reports/review-whole-handoff.md`:** not read. The correction changes no shape of the saved game and no trust boundary.
- **`plan.md`:** not read.

## Searches not found or unclear

- The request's description after the correction: not yet rewritten, so I could not see whether it lists the programs with their maps (remark 1), the „Ucisk” sentence (remark 3) or the screenshots (remark 5).
- Remark 5: no report of the correction states its outcome.
- Remark 2's open question for task 16: it lives in the project plan, outside the repository.

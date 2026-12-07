# Correction 1 for the human's remarks: report (task `stopnie-drabiny`)

**Status:** done with concerns. Items (b), (c) and (d) are done. Item (a) is not done in this request: I found no form cheaper than a design of its own. The reasons and the numbers are below, with the point for the *To do* of the task of item 2.

## Commits and files

- `30dcc471` on `task/stopnie-drabiny` (base `1386b7da`): `docs: :memo: the skill of the balance instrument says its 19 min 25 s run measured four maps at the end of a ladder of 31, the comment of Las — wyręb II gives 168 as the margin with its one rung, on the data of that moment, and the styleguide says „Postęp” lists the opened maps, solved and not, in the order of the data`
- `.claude/skills/loop2-balance/SKILL.md`: +4 / -3 (item b)
- `.agents/skills/loop2-balance/SKILL.md`: +4 / -3 (item b; still byte-for-byte equal to the other copy)
- `src/browser/sim/data/maps.ts`: +5 / -5 (item c; comment only)
- `guidelines/styleguide-browser-view.md`: +4 / -2 (item d: the sentence, plus D-466 added to the rule's **Decision** line)

## The remarks, each as made and how

### (a) The one-point margin of practice for „Ucisk”: not done. No form costs less than a design of its own

The human's words: "fix in this request … If no form costs less than a separate design, say so in the description with the reason, and put it into the task of item 2 as a point of its *To do* instead." I changed nothing for (a). Below are the forms I weighed and why each one fails.

**What the premise depends on.** The measured character of Las — matecznik gets the practice of „Opatrywanie małych ran” only from the first solvings of the 20 maps before it in the data. Each of those maps pays only through its best program, taking the median of that program's solved runs (`balance/progression.mjs` `measureMap`, `medianPractice`). Today the 11 comes from `forestClearcut2Bandages` on Las — wyręb II (5) and `slopeBandages` on Zbocze II and III (3 + 3) (`executor-8-report.md:46`). Two things make that number:
- which of the 42 programs is best on each of those maps;
- the character each of those maps is measured with.

Both need every program measured on every map before the lair. The stock runs pay no practice (`stockOnMap`: "a run pays no practice"), so nothing cheaper in the instrument pays practice.

**Forms weighed:**

1. **A gate test that runs the real measurement** (`measureProgression({ mapIds: ["forestLair"] })` on seeds 1-500, then reading `maps[0].practiceIn.tending >= 10`).
   - Cost: this is what `progression --maps forestLair` does. It took **13 min 31 s on 19 threads** (`executor-9-report.md:46`). That number holds today too:
     - `git diff bcd86cd5 HEAD` shows no change since Slice 9 in `tests/sim/reference-programs.mjs`, `balance/` or `src/browser/sim` other than `maps.ts`;
     - in `maps.ts` the only changes are the rows `deadZone2/3`, `forestRavine2/3`, `forestPack2/3` and comments, all standing after Las — matecznik.
   - Against that: CI's whole gate takes 8 min 7 s. The CI runner (`.github/workflows/tests.yml:31`, `ubuntu-24.04`, `timeout-minutes: 60`) has far fewer threads than 19. Its time for this measurement is not measured; on fewer threads it is longer than 13 min 31 s.
   - The foundation blocks it as well. `guidelines/testing.md`, "Where the expected value comes from", says a requirement a test needs goes into the foundation first. D-449 makes a number of a map a requirement only where a decision or an invariant names it. "The maps before Las — matecznik pay at least 10 practice of dressing" stands only in D-379's *Rationale* ("reaches the first threshold of the tree and no other … a measurement of the product's own people"), not in its statement. So the test needs a new decision or invariant first, and that is a design. (A balance invariant of this kind exists: `first-map-balance`, D-397/D-398.)
2. **The same test on seeds 1-100.** About one fifth of the cost (estimated, not measured). On 100 seeds the same chain read exactly 10, not 11 (`executor-8-report.md:9`). So it does not hold the reading of the 500-seed measurement: the margin is 0 and the result can go either way. Item 3 (e) of the remarks says the same about 100-seed runs elsewhere. Rejected.
3. **A cheap test of the pinned chain**: the three bandage programs swept alone on their three maps with a fixed character.
   - Seconds, but it does not fail when another program becomes best on one of those maps, or when a map before them changes the character. Those are exactly the breaks the premise fears.
   - Its pins (which program is best, which character) are today's output of the measurement. `testing.md` rejects that as an expected value.
   - Rejected: it would be a green test that does not hold the premise.
4. **A check of the instrument**: `progression` flags a map whose best program has a rule whose branch-action its built character did not buy, as `forestLairClub`'s `pressure` would if the practice fell under 10.
   - It costs no gate time, apart from a unit test on overlay maps (seconds).
   - It "fails loudly" only by changing what the rung check calls a failure. Today the skill says a rung passes where „Can be solved” and „Harder than the opener” are `yes` (D-438, D-448). A third failure condition is a new rule of the balance check, which needs a decision (section "Balance measurement").
   - Whether it would fire falsely on today's best programs of other maps needs a full `progression` run (26 min 1 s).
   - It only fires when someone runs `progression`. A change of D-379's thresholds or of the healing would not prompt such a run.
   - It is a design of its own. A warning on standard error without a verdict would need no decision, but it fails nothing, so I rejected it.
5. **"The bandage in a pocket stops healing there"**: already held by two existing tests, which together cover the path.
   - `tests/sim/gear-state.test.mjs:173` holds D-187: a manual run enters Las — matecznik, whose entry cap is 0, with the character's gear whole.
   - `tests/sim/pressure.test.mjs` holds a turn of „Ucisk” taking its bandage from a pocket and healing (on Las).
   - Las — matecznik suppresses nothing. A matecznik-specific test would add only the combination. The one matecznik-specific way it could break is a `suppresses` entry on its row, which is a deliberate data change. So that half of (a) does not need a new form; the practice half is what is unheld.

**What it costs in test time, and how I saw it fail:** nothing chosen, so nothing added to the gate and nothing to show failing. No working-copy variant was run, since no form was chosen.

**Proposed point for the *To do* of the task "Speed up the full balance measurement" (item 2), for the orchestrator to carry:**
> Hold the margin of practice for „Ucisk” (11 against the threshold 10) so that it fails loudly when the practice of dressing that the maps before Las — matecznik pay drops under the price threshold. The cheapest honest test runs `measureProgression({ mapIds: ["forestLair"] })` on seeds 1-500, 13 min 31 s on 19 threads today, 20 maps × 42 programs, more than the whole CI gate (8 min 7 s), so it waits for this speed-up. It needs first a decision or invariant that makes the premise a requirement: today it stands only in D-379's *Rationale*, and D-449 makes such numbers data of the moment. The alternative is a check of `progression` that fails a map whose best program has a rule its built character cannot take, which is a new failure condition of the rung check and needs a decision in "Balance measurement". Seeds 1-100 read the same chain as exactly 10 and do not hold it. The pocket bandage on Las — matecznik is already held by `gear-state.test.mjs` (D-187) and `pressure.test.mjs`.

### (b) The timing sentence of the skill (M-1): done

`.claude/skills/loop2-balance/SKILL.md:454-457` and the same lines of `.agents/skills/loop2-balance/SKILL.md` now read:
"`--maps forestLair` on seeds 1-500 took 13 min 31 s when the data held fewer maps, and a run that measured four maps at the end of a ladder of 31, the 28 maps of the data before Las — wataha III and three variants of it laid by an overlay, took 19 min 25 s; the four maps were Las — wataha II, the last of the 28, and the three variants."

Checked against the evidence:
- `.runs/executor-11-2/ladder1.txt` has 31 entries. They are the 28 data maps from `forestEdge` to `forestPack2`, which is the order of `maps.ts` without `forestPack3`, followed by `v3a,v3b,v3c`.
- `q1.out` measures `forestPack2`, `v3a`, `v3b`, `v3c`.
- `q1.log` ends with `seconds 1165`, which is 19 min 25 s.
- `executor-11-report.md:93-100` agrees.

`cmp` of the two copies: equal.

### (c) The comment of `forestClearcut2` (M-2): done

`src/browser/sim/data/maps.ts:439-443` now reads:
"The line of Las — wyręb stops at this one rung: in the measurement of a second rung, on the data of that moment, the second paid the practice of „Otul” that lifted the character of Zbocze over the third threshold of that spell, and the margin by which Zbocze — grań, which stands after this line, measures harder than Zbocze fell from 168, its margin with this one rung, to 1 run of 500. That margin still read „yes”; it was taken as the check overturned, so the line is shortened (D-449, D-485)."

Checked against `executor-4-report.md`:
- 168 with the one rung, against the 219 baseline: `:87`, `:92`.
- 1 run of 500 with two rungs: `:42`.
- Practice 37 with two rungs, against the threshold 35 of `wrapSpell`: `:44-45`.

The past tense and "on the data of that moment" keep the claim to that measurement (Slice 4, 16 maps).

### (d) The styleguide on „Postęp”: done. No decision requires open maps first

`guidelines/styleguide-browser-view.md:1047-1052` now reads:
"„Postęp”: w regionie wiersze wszystkich map, które gracz już otworzył — rozwiązanych i nierozwiązanych razem, w kolejności danych gry, bez osobnego miejsca dla rozwiązanych (D-466) — a za nimi po jednym pustym miejscu na każdą mapę, której gracz jeszcze nie otworzył. Puste miejsce …"

D-466 is also added to the **Decision** line of the rule "The screen Mapy" (`:1000`).

The code agrees:
- `src/browser/view/catalog-lines.ts` `postepRegion` takes the rows of `shown`, which is `sendMaps(solvedMaps)` filtered by the search. `sendMaps` (`map-lines.ts:16-22`) gives "the maps a character can be sent to, in the data's order", solved ones included, with no reordering.
- The empty places come after the rows (`map-catalog.tsx:185-205`).

The decisions I read for it, with the words that settle or leave the order open:
- **D-466** (whole) settles it: "The catalog of the screen Mapy, within the groups each of its views makes and after the place each view gives the solved maps among them (D-325, D-331, and for „Co daje” the rule of the screen Mapy in `guidelines/styleguide-browser-view.md`) … show[s] the maps in the order of the game maps' data." No decision gives „Postęp” a place for the solved maps, so its rows follow the data's order. Its *Verification* also tests „Postęp” showing the rungs "in the region Las after Las — wataha and before Las — wyręb".
- **D-325** (statement and *Verification*) leaves the order open: "three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name". It names no order of the rows and no place for solved maps.
- **D-149** (whole) leaves it open: "an empty place with no name stands for it in the view „Postęp”, and it counts in the counter of its region".
- **D-331** (statement and *Verification*) gives a place for the solved maps only through the fold, which is in „Dokąd”: "where the solved maps of its region stand folded, it stands above the row that folds them". Nothing about „Postęp”.

So no decision requires open maps first, and I changed the styleguide.

## Checks

| Command | Exit |
|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `06d828db…` |
| `npx prettier --check src/browser/sim/data/maps.ts` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 0, "0 errors" |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, "0 error, 0 warn, 120 info" |
| `fc /b` of the two skill copies | equal |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0, 3 tests (log `.runs/correction-1/skill.log`) |
| `npm test -- tests/sim/data.test.mjs` | 0, 66 pass (log `.runs/correction-1/data.log`) |
| `npm test -- tests/view/catalog-lines.test.mjs` | 0, 17 pass (log `.runs/correction-1/catalog.log`) |

- Not run: the full gate (`npm test` with no file). The handoff and `make-change` give it to the cycle and CI. No check ran longer than 15 minutes; the three focused runs took 4 s together.
- No test was written or changed: (b), (c) and (d) are prose and a comment, and (a) adds nothing.

## Own-work check

- **Requirement most likely not met:** that the new sentence of (d) says what the game does, solved and unsolved rows mixed in the data's order. The existing order tests mostly show solved maps at the top only by coincidence of the data.
- **Check:** a one-off script in `.runs/correction-1/` calling the built `catalogLines` for `view: "postep"` with `forestEdge, forest, forestDeep, forestDeep2` solved.
- **Result:** Las reads `forestEdge* forest* forestDeep* forestPack forestDeep2* forestDeep3 | empty 9` (`*` = solved). The unsolved Las — wataha stands before the solved Las — głębiej II, so the rows are in the data's order with solved and unsolved together, and the empty places come after. This matches the new sentence. Exit 0.
- **Walk:** none. A correction reports no walk, and this one alters no behaviour a user sees: it changes prose, a comment and a skill.

## Reaches beyond the dispatch

- `guidelines/coding-content-data.md` (whole): `guidelines/coding.md`'s table names it before changing a file in `src/browser/sim/data/`, for the comment in `maps.ts`.
- D-331 (statement and *Verification*), `foundations/decisions.md:11236`: D-466 names it as giving the place of solved maps in the catalog; needed for (d).
- `.runs/executor-11-2/ladder1.txt`, `q1.out`, `q1.log`: the evidence of (b), named by the review.
- `executor-9-report.md:46`, `:61-63`, `executor-4-report.md:36-96`, `review-whole-report.md` (by grep): the timing and practice facts for (a) and (c).
- `git diff bcd86cd5 HEAD` over `tests/sim/reference-programs.mjs`, `balance/` and `src/browser/sim`: whether the 13 min 31 s of Slice 9 is still today's cost (a).
- `.claude/skills/the-way-maintain-styleguide/SKILL.md` (frontmatter only): whether one sentence fixed to match the code needs that skill. Its description covers creating, auditing or refreshing a styleguide with the human, so I edited the sentence directly.
- `.github/workflows/tests.yml` (by grep): the CI runner and its timeout (a).

## Working copies

- `.runs/correction-1/` holds evidence of the checks above and stays:
  - `index.md` and `sections.md`: the decision index and the list of sections;
  - `skill.log`, `data.log`, `catalog.log`: the three test logs.
- The script `postep.mjs` and the commit message file `msg.txt` were removed.
- No worktree or clone was made. The worktree is clean after the commit.

## Other places that state what changed

- **Searched:** `git grep` outside `.the-way` for `ladder of 29`, `a run naming`, `from 219`, `19 min 25`, `wiersze otwartych map`, `otwartych map, a za nimi`, and `Postęp` outside `foundations/decisions.md`, the styleguide, `tests/view` and `src/browser/view`.
- **Found and changed:** the two skill copies (b) and `maps.ts:441` (c).
- **Found, still true, not changed:**
  - `src/browser/maps-screen.css:72` and `:189`: comments naming a region of „Postęp” and its empty place; they state no order.
  - `src/browser/view/catalog-lines.ts:84` and `map-catalog.tsx:184`: "its maps, then one empty place … per map not yet opened"; no order of the maps, so they agree.
  - D-466 states the data order already.
- `.the-way` and the records of earlier cycles are left as they are.

## Defects left uncorrected

- `.claude/skills/loop2-balance/SKILL.md:454` and its copy: "`--maps forestLair` … took 13 min 31 s when the data held fewer maps". True as written, but it reads as if a run today would take longer. Since Slice 9 only maps after Las — matecznik were added, and the run measures only the maps up to it, so 13 min 31 s is also today's cost. Not part of M-1; the same paragraph, not changed.
- `guidelines/styleguide-browser-view.md:1033` („Dokąd”: "najpierw otwarte, nierozwiązane mapy …") gives no order within the open maps or within the solved ones. D-466 gives the data's order. It is not false, only silent, and is outside (d).
- `.runs/task-cycles/stopnie-drabiny/reports/executor-9-report.md:61` names an acceptance criterion of the task: "the program of Las — matecznik has no rule that never acts for the measured character". After this correction nothing in the repository holds it. This is the substance of (a), carried into the proposed *To do* point above.

## Unread material

- **Decisions of "Balance measurement":** D-427, D-428, D-429, D-468, D-477 and D-483 were read as their statements in the index (`.runs/correction-1/index.md`), not as whole entries with *Verification*, *Rationale* and *Rejected*.
- **Decisions read whole:** D-379, D-438, D-448, D-449, D-466, D-485 and D-149. D-325 was read for its statement and the start of its *Verification* (lines 11069-11093), not its *Rationale*.
- **Invariants:** of those whose test cites a map or the instrument, I read `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`, `first-map-stock`, `first-map-balance`, `map-run-repeatability` and `map-run-tiles`. Not searched further: invariants that cite a map only inside their test.
- **Guidelines:** `guidelines/coding-balance-instrument.md` was not read, because I touched nothing in `balance/`. `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md` were read whole.
- **Reports:** `executor-14-report.md`, `return-step-report.md`, `review-whole-report.md` and `executor-11-report.md` were read in the lines found by grep (named above). `executor-8-report.md` was read at lines 1-50, the rest by grep. `review-return-report.md` was read for M-1, M-2 and the parts that follow them.

## Searches not found or unclear

- `rg` is not installed; `git grep` and the Grep tool served, as the handoff says.
- The time of the narrowest real measurement on the CI runner is not measured. The runner's thread count is not stated in the repository; only `runs-on: ubuntu-24.04` is.
- The first Bash call of a heredoc script and the first `git commit` were each held once by the session's rule hook, which shows a rule file; both were run again unchanged in substance.

## Choices

- **(a): no change rather than an instrument check.** Rejected way: adding the dead-rule check to `progression` now. Cost if I am wrong: the margin stays unheld until the task of item 2. Against that, the check would add a failure condition no decision gives, untested on today's data for false alarms, which needs a 26-minute run to see.
- **(d): "razem … bez osobnego miejsca dla rozwiązanych" with the citation of D-466.** Rejected way: keeping "otwartych map" and only adding the order. "Otwarta" in the same rule (`:1054`) means open and not solved, which is how executor 14 misread the sentence. Cost if I am wrong: a longer sentence.
- **(d): D-466 added to the rule's Decision line.** The sentence now rests on it. The foundation check passes with it.
- **(b): "the 28 maps of the data before Las — wataha III" rather than "of the 29".** The first form M-1 offered; it says both counts. Rejected way: keeping "of the 29" for the data and dropping "ladder", which loses the ladder's length that sets the time.

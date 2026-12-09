FAIL 42d7572157a20bfacd1a0f6f159d93156d5f773f

# Review of the whole change — task `przyspieszyc-pomiar-balansu`

Range `8e70d4b7..42d75721` (`git rev-parse HEAD` = `42d7572157a20bfacd1a0f6f159d93156d5f773f`, the head given), three commits of the one author: `53b19e1d` (code and tests), `5aeaddc9` (D-488, skill copies, `AGENTS.md`), `42d75721` (section "Timing"). No plan, no spec, no slices: every finding below comes from no slice (the change of the one author). I read the full diff (`git diff 8e70d4b7..42d75721`, 14 files) and `git log` of the range.

Summary: the instrument's result is the same as the base's (verified on the full run's output and on narrowed runs of my own), `skillBonus` is equivalent, D-488 and the process rule are where the task puts them. Two tests of the change do not fail when the behaviour they name breaks (mutation probes below); one of them is the test D-488's *Verification* names. Both block.

## Findings

### Important

**I-1. The test of D-488 passes when the check reads the caller's starting practice instead of the character built for the map.**
Place: `tests/balance/progression.test.mjs:433` ("a map fails where its best program has a rule whose action a branch opens that the character built for it did not buy, and the line under the two tables says so"), protecting `balance/progression.mjs:363` (`usesEveryRule: usesEveryRule(best.programId, practiceIn)`).
What is wrong: the test changes the practice given to `measureProgression` (`{}` against `{ smallItemGathering: 160 }`), and that given practice alone already decides whether „Obchód” is bought, so the test cannot tell the practice of the built character (`practiceIn`, the given practice plus what the maps before paid) from the given practice. The mutant `usesEveryRule(best.programId, practice)` passes the test (exit 0, 1 pass, 0 fail).
Why it matters: with that mutant every full `progression` (whose given practice is `{}`) would fail every map whose best program needs a branch — Las — matecznik for „Ucisk” first — and no test of the gate would fail. D-488's *Verification* says a test holds "a map failing where its best program has a rule whose action a branch opens that the character built for the map did not buy, and passing where that character bought it"; the "built for the map" part of that sentence is held by no test, and the entry's pair of examples was written only for the parts the author took to be untested. Acceptance criterion 4 ("seen failing") is met only for the check as a whole (the author's always-true mutant fails), not for the character it reads.
Evidence: `reports/review-whole-probes/m3-d488-starting-practice.patch`, `m3.out`, command in `reports/review-whole-probes/README.txt`.
Fix that would answer it: give the test a starting practice that buys nothing alone but does with what the maps before Las — głębiej pay (or assert a precondition that the given practice and `deep.practiceIn` buy different ranks), so the test fails where the check reads anything but the built character.
Contradiction: yes — D-488, its *Verification* (`tests:` clause), which the change writes: it names a test as holding the "character built for the map" part that the test does not hold.

**I-2. The test of `--tuning-seeds` passes when the opener or the tuned map measured with the opener's character is counted on the full seeds.**
Place: `tests/balance/progression.test.mjs:500` ("with tuning seeds a map and its opener are measured on them, with the character the maps before it give on the measurement's seeds"), protecting `balance/progression.mjs:716-717` (`seeds: tuningSeeds ?? seeds`, `openerSeeds: tuningSeeds` in the call of `withOpenerOf`).
What is wrong: the test's own comment says it "catches … a tuned map or its opener measured on other seeds than them". Two mutants pass it (each exit 0, 1 pass, 0 fail): (m1) the tuned map measured with the opener's character on the measurement's seeds (`seeds,` in place of `seeds: tuningSeeds ?? seeds,`) — no assertion reads `withOpenerShare`; (m2) the opener's best share taken from its measurement on the full seeds (`openerSeeds: undefined`) — the asserted share of Skraj lasu is the same on seeds 1–4 and 1–8, so the assertion cannot tell them apart.
Why it matters: point 4 of the task asks that the tuned map and the map that opens it get fewer seeds and nothing else changes; both mutants make the `Harder than the opener` verdict of a tuning run compare a share on 100 seeds with a share on 500 — the reading the task set out to make trustworthy — and the gate would stay green. The behaviour of the head is right today (run d prints the opener at 100 % and the map with the opener's character at 51 %, figures of seeds 1–100, against 99.8 % and 50.8 % of the full run), so the defect is the missing protection, not the code.
Evidence: `reports/review-whole-probes/m1-tuning-with-opener-on-full-seeds.patch`, `m1.out`, `m2-tuning-opener-share-on-full-seeds.patch`, `m2.out`, command in `README.txt`.
Fix that would answer it: assert `withOpenerShare` against an independent sweep of Las on the tuning seeds with the opener's character and stock, and pick tuning seeds on which the opener's share differs from its share on the measurement's seeds (with a precondition saying so), or name in the comment only what the test catches.
Contradiction: no

### Minor

**M-1 (within the task). The pool's `programStock` chunk has no user after the change.** `balance/threads.mjs:47` (`CHUNKS.programStock`) and `balance/threads.mjs:185` (`measurement.stock ?? (await run("programStock", …))`): every measurement `progression` now makes passes a stock — `measureMap` from `runStocks`, `withOpenerOf` from the opener's rows, and the tuning measurement of the opener only programs those rows hold — so the pool never counts that chunk; `measureFrom`'s doc (`balance/progression.mjs:281`, "`stocks`, where given") still describes the stocks as optional. Below the size threshold, so Minor (WAY-363). `measureProgram`'s own fallback stays used by `tests/balance/pieces.test.mjs` and `progression-character.test.mjs`.

**M-2 (within the task). The line of D-488 with several maps is untested.** `balance/progression.mjs:841-849` (`rulesLine`): the plural `N maps checked` and the names of several failed maps joined by `, ` are reached only by the full run (`29 maps checked, none failed.`); no test has two maps checked or two failed. Broader coverage.

**M-3 (within the task). D-488's pair of examples covers a part a test holds.** `foundations/decisions.md:13530` — the *violates* item "the line printed only where a map fails" is held by the D-488 test, whose second case asserts the line `1 map checked, none failed.` on a passing map (and whose second `decision:` line quotes "Under the two tables of the measurement the mode always prints one line…"). The decisions template gives a pair "only for the part no test holds". Form only; content agrees with the code (WAY-364).

**M-4 (within the task). D-488's *Rejected* turns a figure of its source.** `foundations/decisions.md:13535`: "a measurement of several to some tens of minutes"; the source, the task's question 2, *Not chosen*, says „pomiar rzędu kilku do kilkunastu minut” — several to about a dozen and a half minutes, not tens. The rest of the item is faithful.

**M-5 (within the task). Two sentences of the skill say more or less than holds.** Both copies, `.claude/skills/loop2-balance/SKILL.md:414-417` (same lines in `.agents/…`): "a share on 100 of the 500 seeds lies within about 9 percentage points either way of the share on all 500" reads as a bound, while two standard deviations of a draw of 100 of 500 cover about 19 draws in 20 (the figure itself is right: 2·√(0.25/100·400/499) ≈ 8.95 points), and the seeds 1–100 are one fixed slice, not a draw. `SKILL.md:500-501`: "A run narrowed to a map that stands late in the data takes nearly as long as the maps before it" — the comparison it makes is unclear (the earlier wording compared with the full run; 3 min 48 s against 6 min 36 s is no longer "nearly as long").

## Coverage of the task

| Item | Verdict | How checked |
|---|---|---|
| Point 1 — faster, same result | met | `diff` of the reference (`git show ec943c0f…:docs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md`) against `reports/after-progression.md`: exit 1, the only difference two lines added after line 1254, an empty line and `Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.`; `cmp` of the reference against the same number of leading bytes of run b: equal (the reference is a byte prefix). `diff` of `before-forestLair.md` against `after-forestLair.md`: the same two lines only. Run b was made on the code of `53b19e1d` (the next two commits touch no code: `git diff --stat 53b19e1d 42d75721` lists only the two skills, `AGENTS.md`, `decisions.md`), and `dist/browser/sim` of the reviewed worktree equals my fresh build of the head (`diff -rq`, exit 0). Time 6 min 36 s from `fullruns.log`, against the 15 min target. The empty line is kept as the human's advisor accepted; the request has to say so. |
| Point 2 — "Timing" in both copies | met (wording: M-5) | Both copies byte-identical (`cmp`, exit 0); the figures agree with `fullruns.log` (b 396 s, c1 790 s, c2 228 s, d 243 s) and `chain-100.json` (206 s ≈ "about 3 min 30 s"); the conditions are given. |
| Point 3 — cause of the Martwa strefa reading | met (the request must carry it) | `author-evidence/chain-100.md` reproduces the task's figures (P40 4 %, P41 15 %); from `tuning-deadZone.json` and `chain-100.json` (a probe that printed, for the longest list of candidates in each file's `dump`, each candidate's best program and the stock of `forestLairClub`; removed with my directory): on 1–500 Zbocze II's best is `slopeBandages` and P40's stock (`forestLairClub`) comes from Zbocze II fed by Las — wyręb II, complete in 25 runs with the club and 10 stones; on 1–100 Zbocze II's best is `slopeStoneCarrier` and the stock comes from Las — wyręb II, not complete after 100 runs, no club, no stone. The cause is named in the author's report for the request's description; the request is not written yet. |
| Point 4 — tuning method | met in code and skill; its test weak (I-2) | Code read: the chain on `--seeds`, the tuned map on the tuning seeds from the chain's summaries (`shown`), the comparison measuring map and opener with the opener's character on the tuning seeds. Run d: Martwa strefa 51 % (full 50.8 %), opener 100 % (99.8 %), within the stated spread. Spread figure recomputed (≈ 8.95 points near 50 %). |
| Point 5 — third condition, D-488 | met; its test weak (I-1) | Code: `usesEveryRule` reads the program's rules (`neededBranches`, every group) and the ranks of the character built by `skillsFor` with the same arguments as `seedRunsOf`, so firing is irrelevant; each action branch opens one action today (probe: `patrol`, `pressure`, `repair`, `galeOpening`, one branch each), so "every needed branch bought" equals "every rule usable". Line always printed, names maps only, the two tables unchanged (full-run diff). Probe `probe-d488.mjs`: `forestLairClub` needs `pressure`; 9 practice of `tending` → false, 10 and 11 → true (the *complies* example holds). Failing run: the author's always-true mutant fails (`.runs/author/d488-red.log`: 0 pass, 1 fail); on the base the field does not exist. |
| Point 6 — process rule | met | New section "Changes that need a full measurement before the merge" in both copies, and the paragraph of `AGENTS.md:19`, with the task's list (curves and prices D-379, healing items, „Opatrz”, „Ucisk”, health regained by itself, reference programs). |
| Acceptance 1 — full `--out` same but the line | met (plus the accepted empty line) | As point 1. |
| Acceptance 2 — every touched command same | met | The author's nine commands (`author-evidence/compare/`): `sweep`, `trace`, `loop`, `campaign`, `check-map` byte-same; four `progression` runs differ by the empty line and the check line only (with `--thing-program` the line stands before the third table). Mine, base `.runs/author/base` against my head worktree (`reports/review-whole-probes/compare.log`): `progression --maps forestDeep --seeds 1-10 --jobs 1` (the one-thread path, not in the author's list) and `progression --maps wasteland --seeds 1-10` differ only by the two lines; `check-map … --programs forestBest,forestNaive --jobs 1` byte-same. |
| Acceptance 3 — no map fails on today's data | met | Run b's line: `29 maps checked, none failed.` |
| Acceptance 4 — seen failing | met for the check as a whole | As point 5; see I-1 for the part not seen. |
| Acceptance 5 — stop where no 15 min | not triggered | 6 min 36 s. |
| Settlement row 1 → decision | met | D-488 at the end of "Balance measurement" (`foundations/decisions.md:13520`); *Rejected* holds the *Not chosen* of questions 2 and 4 (M-4 on one figure); Relations derive from D-438 and D-448, which stay unchanged (the diff adds only D-488). |
| Settlement row 2 → skill and `AGENTS.md` | met | As point 6. |
| Questions 1–6 | followed | 1: 15 min target met. 2: check in `progression`, new decision, one full run with no false alarm, process rule. 3: tuning fixed, not only explained. 4: line, not column, always printed. 5: same character, fewer seeds for the two maps only, within the spread. 6: decision in this task, D-438 and D-448 unchanged. |
| Out of scope | respected | No change under `src/browser/sim/data/`, no change of D-379's numbers, of the maps or of D-483's default (`threads.mjs` changes only the pool's order and the stock chunks). |

## The judgments the handoff asked for

1. Result identical: as acceptance 1 and 2 above.
2. `skillBonus` (`src/browser/sim/skills.ts:102-119`): `for … in BRANCHES` walks the own enumerable string keys of a plain object literal in the same order as `Object.entries` (integer-like keys first, then insertion order; nothing enumerable on `Object.prototype` in the simulation), `continue` stands where `return sum` stood, and `sum += rank * amount` adds the same products in the same order from the same start 0, so every floating-point sum is the same for every input, not only those the tests reach. Mutation: StrykerJS by the product's config on the lines of `skillBonus`, `src/browser/sim/skills.ts:102-119` — 11 mutants, 11 killed, 0 survived, 0 timeout, 0 without coverage (score 100 %); no survivor to classify. The run of the whole file was stopped (below, "Long checks"); the other functions of the file are unchanged by the change.
3. The third condition: as point 5; its test as I-1. D-488 against the template: question, binding sentences (two paragraphs, within the limits — `foundation_check.py` 0 errors), Scope, Based on `none`, Relations, Verification with `tests:` and a pair, Origin `none`, Rationale with the product's own measurement marked as not open, Rejected from the source: in form, save M-3 and M-4; in content, I-1.
4. Tuning: same character as the full run, as point 4; the spread "about 9 points near 50 %" is right as two standard deviations of a draw of 100 of 500 with the finite-population correction (M-5 on its wording).
5. "Timing" and the process rule: both copies identical; `check_instructions.py` 0 error, 0 warn; the description of the skill is unchanged; size within the checks (no warning).
6. Speed claim: the report and the skill state it faithfully — run a stopped unfinished at 33 min 2 s (no "before" time), run b 6 min 36 s, `--maps forestLair` 13 min 10 s before and 3 min 48 s after, the earlier 26 min 1 s named as measured beside other tests. The cause of run a's 33 min against the task's 26 min stays unverified, as the author says.
7. Other places: my searches (`git grep` over the tree outside `docs/task-cycles` and `.the-way` for "second table", "two tables", "third table", "sentence under", "26 min", "25 minutes", "13 min", "22 min", "5.7 times", "seeds 1-100", "full measurement", "progression" in Markdown) found no place the author missed; the remaining hits are the two skill copies (changed), D-483's and D-477's *Rationale* (records of their measurements), `balance/check-map.mjs` and its test (the earning loop's seeds 1-100, another thing).
8. Tests' failing runs: D-488's test and the two tests of several lists were seen failing on the code they catch (`.runs/author/d488-red.log`, `lists-red1.log`, `lists-red2.log`: each 0 pass, 1 fail); the invariant test `balance-instrument-threads` was seen failing with the stocks handed back reversed (author's report). The tuning test and the CLI tests of `--tuning-seeds` have no red run in the author's evidence; my probes show what the tuning test and the D-488 test miss (I-1, I-2).

Changed invariant test: `tests/balance/threads.test.mjs:187-195` (`invariant: balance-instrument-threads`) now passes `runStocks: measure.programStocks`, so the stocks are counted by the pool too — a widening, not a weakening.

## Structure of the code the change leaves

`python -B .the-way/task-cycle/change_file_sizes.py 8e70d4b7 42d75721` (exit 0): `balance/progression.mjs` 1019 → 923 lines, `balance/stock.mjs` new, 366, `balance/threads.mjs` 221 → 262, `balance/cli.mjs` 769 → 783, `src/browser/sim/skills.ts` 336 → 338, the skills 465 → 516 each. The size rule (`node tests/quality/eslint-size-rules.mjs`, the run of the test of `function-and-file-size`): head "0 functions and files over a threshold in 480 files", base "0 … in 479 files" — the change pushed nothing over a threshold; the move of the stock code to `balance/stock.mjs` kept `progression.mjs` under 800. Code with no user: M-1. No name that stopped being true found.

## Declined to judge

- The cause of run a (the base full run) not ending in 33 min where the task's data give 26 min 1 s: it bears on the base, not on the change; the change's speed stands on run b and on c1/c2.
- Whether `--tuning-seeds` should keep the balance-instrument-threads invariant with its own test: the invariant names the same flags on any number of threads; the tuning path uses the same pool and keyed results, and no change of the pool's keying is in it.

## Checks run

| Check | Command or method | Result |
|---|---|---|
| Head | `git rev-parse HEAD` | `42d75721…`, the head given |
| Pin | `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `1c4e3df4…` |
| Instruction files (reviewed worktree) | `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 error, 0 warn, 126 info |
| Foundation (my head worktree) | `python -B .the-way/elements/common/foundation_check.py` | exit 0; 0 errors |
| Skill copies | `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | exit 0 |
| File sizes | `python -B .the-way/task-cycle/change_file_sizes.py 8e70d4b7 42d75721` | exit 0 |
| Size rule, head and base | `node tests/quality/eslint-size-rules.mjs` | exit 0 both; 0 over a threshold |
| Head worktree setup | `git worktree add --detach …/.runs/review-whole/head 42d75721`, `git submodule update --init -- .the-way`, `npm ci`, `npm run build` | exit 0 each (16:00:58–16:01:33) |
| Built simulation used by run b | `diff -rq dist/browser/sim .runs/review-whole/head/dist/browser/sim` | exit 0 |
| Balance tests (head) | `node --test tests/balance/*.test.mjs` | exit 0; 202 pass, 49 s |
| Simulation tests (head) | StrykerJS's initial run of the 92 files of `stryker.config.json` | succeeded (2 min 11 s) |
| Balance invariants (head) | `npm test -- tests/invariants/test_balance_instrument_file_writes.py`; `… test_balance_instrument_repeatability.py` | exit 0; 3 and 2 tests OK |
| Full run against reference | `diff` and prefix `cmp` (above) | only the two added lines |
| Narrowed comparisons | `bash .runs/review-whole/compare.sh compare-list.txt` (kept in `reports/review-whole-probes/`) | 1: base 17 s / head 6 s, 2: base 109 s / head 35 s, both differ only by the two lines; 3: same |
| Mutation probes m1, m2, m3 | patch applied, `node --test --test-name-pattern=… tests/balance/progression.test.mjs` | each exit 0 (mutant survives) — I-1, I-2 |
| D-488 probe | `probe-d488.mjs` | `needed [ 'pressure' ]`; 9 → false, 10 → true, 11 → true |
| Mutation of `skillBonus` (head worktree) | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/skills.ts:102-119"` (16:08:16–16:10:02) | exit 0; 11 killed, 0 survived (summary in `reports/review-whole-probes/stryker-skillBonus.txt`) |
| Mutation of the whole `skills.ts` | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/skills.ts"` (from about 16:01:15) | stopped by me unfinished at about 16:08, after its initial test run succeeded (16:03:59); no mutant result read — unverified for the unchanged functions of the file |

Not run: the full `npm test` (the human's rule; the cycle's own run before the request) and any full `progression` (the human's rule; run b is the author's).

Long checks (WAY-421): no check of mine ran longer than 15 minutes. The run of StrykerJS on the whole of `skills.ts` printed no progress after its initial run (the config has no progress reporter) and, since nearly every test file of the simulation reaches `skillBonus`, I judged it likely to pass 30 minutes, so I stopped it after about 7 minutes and ran the changed lines instead (1 min 46 s); it counts with `"concurrency": 4` of `stryker.config.json`. The author's run a (the base full `progression`) was stopped unfinished at 33 min 2 s on 19 worker threads, one core busy at its end; the same measurement after the change takes 6 min 36 s.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-126 (read whole): what the simulation does with a rule outside the repertoire — to judge D-488's "the rule does nothing".
- `balance/character.mjs` (whole): `neededBranches` and `skillsFor`, which `usesEveryRule` stands on.
- `foundations/invariants.md`, the invariants of `balance-tools` (`instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`, `function-and-file-size`), whole.
- `foundations/part_map.md`, entries `simulation`, `account-server`, `build-tools`, `balance-tools`, `agent-workflow`, `product-foundation`.
- `foundations/glossary.md`: `character skill`, `manual map run`, `practice`, `overlay`, `wall`, `rung`.
- `.the-way/elements/decisions/template.md` (whole) — to judge D-488's form.
- The author's run logs and outputs in `.runs/author/` (`d488-red.log`, `lists-red*.log`, `fullruns.log`) — the red runs the report claims.

## Working copies

- `.runs/review-whole/head` — a detached worktree of `42d75721` with `.the-way` initialized, `npm ci` and build; used for the tests, the probes and StrykerJS (each mutant reverted with `git checkout -- balance/progression.mjs`, `git status --short` empty after). Removed with `git worktree remove --force` (exit 0) and `git worktree prune` (exit 0); `git worktree list` names it no more.
- `.runs/review-whole/` — diffs, the index of decisions, logs and scripts of my checks. Removed (exit 0). The files `.runs/build.log` and `.runs/npm-ci.log` of the reviewed worktree date from 13:35, before my work, and are not mine.
- The reviewed worktree: no file of the repository changed (`git status --short` empty).
- The author's base worktree `.runs/author/base` was used read-only (commands that print, nothing written into it) and left as it stands; it is the author's to remove.
- Kept in `reports/review-whole-probes/`: the three mutant patches and their outputs, `README.txt` with the commands, `compare.sh`, `compare-list.txt`, `compare.log`, `probe-d488.mjs`.

## Unread material

Decisions read whole: 9 of the 32 the index lists in full (D-438, D-448, D-449, D-379, D-429, D-477, D-483, D-488, and D-126 reached beyond the index); the other 23 read in the index (binding sentences and Scope), none of them changed, gone against or left open by the change. Of the 237 listed by heading, none had a question bearing on the change beyond D-126.
Guideline files: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-simulation-module.md` read whole; `guidelines/testing.md` read whole except the rows of the table of trust boundaries at lines 176–185, which hold 4 600 to 14 200 characters each about parts with a trust boundary (`balance-tools` has none, and `simulation`'s boundaries are `saved-game.ts` and `previous-programs.ts`, which the change does not touch), read by their first characters only.

## Searches not found or unclear

- The request's description does not exist yet, so point 3's "named in the description of the request" can only be checked as the author's sentence for it.
- The handoff asks for StrykerJS "on that file"; the whole file's run was stopped and only the lines of `skillBonus` were run (above), so mutants of the unchanged functions of `skills.ts` have no result.
- Run a's 33 min against the task's 26 min 1 s for the same data: cause not found (declined above).

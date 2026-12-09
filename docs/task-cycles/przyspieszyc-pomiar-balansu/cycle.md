# Cycle record — loop2: przyspieszyć pełny pomiar balansu (full balance measurement under 15 minutes) and explain the Martwa strefa reading on seeds 1–100

- Task source: the task's note in the author's backlog, `Status: ready for cycle`, settlements accepted 2026-12-08; frozen copy `task.md` beside this record
- Task relation: independent
- Product repository: https://github.com/mariusznazar/loop2
- Process pin: `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178` (the task did not move it)
- Target branch and base: `main`, `8e70d4b7eaf8d6d980db4b2cced5a9562bf16c69` (merge of #207)
- Task branch: `task/przyspieszyc-pomiar-balansu`, worktree `.runs/worktrees/przyspieszyc-pomiar-balansu`
- Status: request open

## Two questions at start

- Trust boundary: no — the change is in `balance/**`, `tests/balance/**`, `foundations/`, the two copies of the `loop2-balance` skill and `AGENTS.md`; the part map names no trust boundary for `balance-tools`, and none of the files is one of the trust-boundary files of another part.
- Irreversible operation: no.

## Spec and execution route

- Open design choice at start: none. The task settles the outcomes (obie tabele co do znaku, ≤ 15 min, same character for the tuned map and its opener within the spread, a third condition with its line, the process rule); how to reach them — which speed-up, which tuning method — is "how to make what the task settles", chosen by the author from measurement (task point 1 and 4 say the cycle chooses). Settlement rows 1 and 2 settle their entries.
- Reserved choice: none (no language, framework, library, store, login or place to run is involved).
- Execution route and reason: one author without a plan. The change is one coherent piece in one instrument (`balance/progression.mjs` and its callers, one new decision, two copies of one skill, one line set in `AGENTS.md`); one agent can hold it. Class `strongest` — the speed-up and the cause of the Martwa strefa reading are measurement-driven design.
- Author: `the-way-author`, class strongest, asked for opus and worked on `claude-opus-5-5` (stages.md); resumed for the fix and for the return step; strongest because the speed-up and the cause of the Martwa strefa reading are measurement-driven design
- Strongest class: probe 1 — asked for `opus`, the probe's agent worked on `claude-opus-5-5`; model fixed: `claude-opus-5-5` (orchestrator session `73887cdf-28e1-45c8-a005-018e5c08b60e`).
- Plan: none on the one-author route
- Discarded attempt: none
- Slices returned too large: none
- Agent waiting: native completion notification of the harness (background agents); no smaller limit.
- Whole-change review: reviewer `the-way-stage`, opus (`claude-opus-5-5` by the probe), `review-change`; range `8e70d4b7..42d75721`, first line `FAIL 42d7572157a20bfacd1a0f6f159d93156d5f773f` (`reports/review-whole-report.md`), 14 files, 1042 insertions and 397 deletions; every task point 1–6, settlement rows 1 and 2 and the answered questions covered; after the fix `PASS 60bc339ddab0cd59cca2c5b92a8fc72ee9704312` (`reports/review-whole-fix-report.md`); no slice (one author)
- Review rounds:
  - findings `reports/correction-1-remarks.md`, contradiction no: correction 1 for the human's remarks (items 1 and 4), one commit `36bfc84a`, reviewed by the same reviewer, `reports/review-correction-1-report.md`, `PASS 36bfc84a`, no finding, no blocking finding remained
  - findings `reports/review-whole-findings.md`, contradiction yes: review of the whole change `reports/review-whole-report.md`, range `8e70d4b7..42d75721`, `FAIL 42d75721`; blocking: I-1 (the test of D-488 passed when the check read the given practice instead of the character built for the map; contradiction yes with D-488's *Verification*) and I-2 (the test of `--tuning-seeds` passed on two mutants); five Minor findings within the task fixed with them; fix range `42d75721..60bc339d` (`449f716e`, `50427d83`, `60bc339d`), review of the fix by the same reviewer `reports/review-whole-fix-report.md`, `PASS 60bc339d`, no blocking finding remained; one new Minor finding (N-1, doc of `withThreads`) left for the request's list
- Weakest-point checks: author, point 1 (same result across the whole ladder): full run b against the reference of `ec943c0f`, only the empty line and the check line differ (`reports/author-report.md`); reviewer: mutants m1–m3 of the tests, StrykerJS on the lines of `skillBonus` (11 of 11 killed), narrowed comparisons against the base (`reports/review-whole-report.md`)

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|

One author, no plan.

## Events

| Time | Stage | Actor and model | Handoff, skill and inputs | Output or full report | Short result and next step |
|---|---|---|---|---|---|
| 2026-12-09T12:25Z | start | orchestrator, claude-sonnet-5-5 | entry point `the-way-implement-task`; human's instructions: strongest model allowed `opus`; branch and worktree from `origin/main` after `git fetch`; before the full gate of tests and before every full balance measurement, write it and wait for the start signal of the day advisor | — | pin checked: gitlink and `git -C .the-way rev-parse HEAD` both `1c4e3df4`; fetch brought `origin/main` to `8e70d4b7` |
| 2026-12-09T12:27Z | step 4 clean-up | orchestrator | `python -B .the-way/task-cycle/remove_merged_worktrees.py --apply --target main` | — | exit 0; removed `.runs/worktrees/opisy-czynnosci-i-przedmiotow`; the script listed no directory of a cycle kept for a human decision |
| 2026-12-09T12:29Z | step 4 branch | orchestrator | `git worktree add --no-track -b task/przyspieszyc-pomiar-balansu .runs/worktrees/przyspieszyc-pomiar-balansu origin/main`; `git submodule update --init -- .the-way` | — | worktree stands at `8e70d4b7`; `.the-way` at `1c4e3df4` |
| 2026-12-09T12:31Z | model probe 1 | the-way-stage, asked for opus, worked on claude-opus-5-5 | prompt "Answer with the single word: ready" | answer `ready` | model fixed `claude-opus-5-5` |
| 2026-12-09T12:40Z | step 9 author | the-way-author, asked for opus (model worked on: to be read) | `reports/author-handoff.md`; `make-change` as the whole change by one author; task frozen `task.md`; no full run without the human's start signal | `reports/author-report.md` | dispatched in the background; Author: `the-way-author`, class strongest (needs measurement-driven design across the instrument, a decision and the skill) |
| 2026-12-09T13:58Z | step 9 author returned | the-way-author | `reports/author-report.md` (commits `53b19e1d`, `5aeaddc9`) | status `questions` | asks the start signal for full runs a (base full `progression`), b (task full `progression`), c1/c2 (`--maps forestLair` base/task), d (Martwa strefa chain), later e (`npm test`); the author changed `skillBonus` in `src/browser/sim/skills.ts` (game code, same result) and moved stock code to `balance/stock.mjs`; the new check line stands after an empty line (two added lines against the reference) — orchestrator waits for the human's start signal, no run started |
| 2026-12-09T13:54Z | start signal | orchestrator | the day advisor's relayed message: start for runs a, b, c1, c2, d one after another; e (`npm test`) to be asked separately; Q1 keep `skillBonus` (reviewer checks by mutation; b must equal the reference or revert); Q2 keep the empty line and say it in the request | — | author resumed (SendMessage) with the signal |
| 2026-12-09T14:56Z | step 9 author returned (2nd) | the-way-author | `reports/author-report.md` (commits `53b19e1d`, `5aeaddc9`, `42d75721`) | status `questions` | runs: a (base full progression) stopped unfinished after 33 min 2 s (WAY-255, no output; counts as a check that did not run — the task's 26 min 1 s stands as the only earlier time); b 6 min 36 s, equal to the reference but for the empty line and the check line; c1 13 min 10 s, c2 3 min 48 s; d 4 min 3 s. Asked the start for run e (`npm test`); orchestrator declines: CI runs on the request and is the final gate (step 10), so no full gate runs here and none needs the human's signal |
| 2026-12-09T14:58Z | step 9 whole-change review | the-way-stage, asked for opus, worked on claude-opus-5-5 | `reports/review-whole-handoff.md`; `review-change`; range `8e70d4b7..42d75721`; frozen task; author report | `reports/review-whole-report.md` | dispatched in the background |
| 2026-12-09T15:11Z | step 9 whole-change review returned | the-way-stage (opus) | `reports/review-whole-report.md` | `FAIL 42d7572157a20bfacd1a0f6f159d93156d5f773f`: 2 blocking (I-1 contradiction yes with D-488's *Verification*; I-2 no), 5 Minor within the task; StrykerJS on lines 102–119 of `skills.ts`: 11 mutants, 11 killed; on the whole file stopped unfinished after about 7 minutes (a check that did not run) | findings file `reports/review-whole-findings.md`; author resumed for the one fix |
| 2026-12-09T15:12Z | step 9 fix | the-way-author (resumed), asked for opus, worked on claude-opus-5-5 | `reports/author-fix-handoff.md`, findings `reports/review-whole-findings.md` | `reports/author-fix-report.md`, `done`, commits `449f716e`, `50427d83`, `60bc339d` | removed the unused `programStock` chunk from the pool (full run b made before it; narrowed comparisons the same as the base); defect left: `programStock` still exported from `balance/progression.mjs` though nothing outside imports it |
| 2026-12-09T15:19Z | step 9 review of the fix | the-way-stage (opus, worked on claude-opus-5-5), same reviewer resumed | range `42d75721..60bc339d`; findings file and fix report | `reports/review-whole-fix-report.md` | `PASS 60bc339d`; no blocking finding; one new Minor finding N-1 (doc of `withThreads`) goes to the request's list |
| 2026-12-09T15:26Z | step 11 return step | the-way-author (resumed), asked for opus, worked on claude-opus-5-5 | `reports/author-return-handoff.md`, `return_step.md` | `reports/author-return-report.md`, `done`, no commit | nothing in the foundation no longer matched the code; no review of the return step since nothing was committed |
| 2026-12-09T15:30Z | step 12 | orchestrator | `git fetch` | — | `origin/main` still `8e70d4b7`: no decision renumbered, no merge; scripts `cycle_stages.py` and `cycle_measures.py` exit 0; remarks check run twice (first listed 5 items, appended to the process remarks, last run 0 missing), `record_form_check.py` exit 0 |
| 2026-12-09T15:55Z | correction 1 start | orchestrator | the human's remarks of comment #208-7556568637 (day advisor, `/the-way-implement-task` with the link), word for word in `reports/correction-1-remarks.md`: item 1 repeat the full measurement on the final head in this request (start signal given), 2 and 3 let through, 4 fix both leftovers in this request, 5–10 accepted | `reports/author-correction-handoff.md` | `origin/main` still `8e70d4b7`: no renumbering, no merge; *Reserved choice* reads `none`; author resumed for the correction |
| 2026-12-09T15:41Z | correction 1 author | the-way-author (resumed), asked for opus, worked on claude-opus-5-5 | `reports/author-correction-handoff.md`, remarks `reports/correction-1-remarks.md` | `reports/author-correction-report.md`, `done`, commit `36bfc84a` | item 4: the doc of `withThreads` says when it gives the same as the plain function, `programStock` no longer exported; item 1: full `progression` on `36bfc84a` 6 min 22 s, byte-identical to run b |
| 2026-12-09T15:50Z | correction 1 review | the-way-stage (opus, worked on claude-opus-5-5), same reviewer resumed | range `004e4a7d..36bfc84a`, remarks | `reports/review-correction-1-report.md` | `PASS 36bfc84a`, no finding |

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Spec or one author? (step 4, WAY-135) | One author, no spec | Task points 1 and 4 leave the way to the cycle; outcomes are fixed by the task's criteria | Spec: a spec writer runs no check and cannot measure which speed-up pays | A larger redo if the author finds a design fork: it returns `returned` and the cycle goes to a spec | author |
| Q2 | Does a full run (`npm test`, full `progression`) start without the human's signal? | No: the author returns `questions` before each; the orchestrator tells the human and waits for the day advisor's start signal | Human's instruction in the entry point's arguments | Running them under the delegation | A 26-minute run on a machine the advisor wanted free | author |

## Artifacts

| Kind | Path or commit | Author or agent | Review result |
|---|---|---|---|
| frozen task | `.runs/task-cycles/przyspieszyc-pomiar-balansu/task.md` | orchestrator | — |
| code and tests | `53b19e1d`, `50427d83`, `449f716e` | the-way-author | `PASS 60bc339d` |
| decision D-488, skill copies, `AGENTS.md` | `5aeaddc9`, `42d75721`, `60bc339d` | the-way-author | `PASS 60bc339d` |
| reports | `reports/author-report.md`, `reports/author-fix-report.md`, `reports/author-return-report.md`, `reports/review-whole-report.md`, `reports/review-whole-fix-report.md`; outputs of the full runs `reports/after-progression.md`, `reports/before-forestLair.md`, `reports/after-forestLair.md`, `reports/tuning-deadZone.md` | agents | — |

## Verification

| Command or manual check | Actor, commit and environment | Exit code and result | Failed or unchecked |
|---|---|---|---|
| list of checks failing before the change, taken from request #207 (base `8e70d4b7` is the merge commit of #207 whose tree equals that of its second parent `74c51600`; the copy `docs/task-cycles/opisy-czynnosci-i-przedmiotow/cycle.md` at `7e245172` says the final gate ran in CI; the list was read from *Checks* of #207) | orchestrator, base 8e70d4b7 | check `tests`: success (10 min 2 s) on the last head `74c51600`; no check failed | none |
| full `progression` before the change (run a): `npm run --silent balance -- progression --out …` in a checkout of the base, 19 threads | the-way-author, base `8e70d4b7` | stopped unfinished after 33 min 2 s (WAY-255), exit 1, no output file | did not run to the end; the only earlier time is the task's 26 min 1 s (beside other tests) |
| full `progression` after the change (run b) | the-way-author, `5aeaddc9` (code as of `53b19e1d`) | exit 0, 6 min 36 s; the output differs from the reference of `ec943c0f` only by an empty line and the line `Every rule of the best program usable by the character built for its map: 29 maps checked, none failed.` | made before `50427d83` (the removal of an unused chunk of the pool); narrowed comparisons of the base and the final head give the same outputs (reviewer, `reports/review-whole-fix-report.md`) |
| `progression --maps forestLair` before (c1) and after (c2) | the-way-author, base and `5aeaddc9` | exit 0, 13 min 10 s and 3 min 48 s; same output but for the empty line and the line `1 map checked, none failed.` | none |
| tuning run of Martwa strefa (d), 1–500 before it, 1–100 for it and its opener | the-way-author, `5aeaddc9` | exit 0, 4 min 3 s; P40 51 % (full run 50.8 %), opener 100 % (99.8 %) | none |
| balance tests `node --test tests/balance/*.test.mjs` (202), simulation tests (1672), typecheck, ESLint, Prettier, size rule, two invariant tests, `foundation_check.py`, `check_instructions.py` | the-way-author, `60bc339d`; reviewer on `60bc339d` | exit 0 each | the full `npm test` (not run on this computer) |
| StrykerJS on lines 102–119 of `src/browser/sim/skills.ts` | reviewer, `42d75721` | 11 mutants, 11 killed, 0 survived | StrykerJS on the whole of `skills.ts` stopped unfinished after about 7 minutes (no progress): the unchanged functions of that file have no mutation result |
| mutants m1, m2, m3 of the tests of the change (reviewer) | reviewer, `42d75721` and `60bc339d` | pass on `42d75721` (the finding), fail on `60bc339d` on real assertions | none |
| final gate: the CI run (`.github/workflows/tests.yml`, on `pull_request`) on the request's last head; the cycle has no local time of it; its result stands in *Checks* of the request's description and not in the copy of this record. No full `npm test` ran on this computer: the one command is run by CI, the day advisor's start signal for the author's request of it was not given since the cycle declined it (step 10) | orchestrator | the request is open; the result stands in *Checks* of its description | full `npm test` not run locally |
| `python -B .the-way/elements/common/foundation_check.py` without `--skip-test-citations` on `60bc339d` | orchestrator | exit 0, "0 errors", no `listed:` line | none |
| `python -B .the-way/task-cycle/review_reminder.py origin/main` | orchestrator | exit 0: merges 92, threshold 60, `reminder: yes`; the backlog holds an open line of the review of the foundation of loop2 | none |
| final gate result: CI run 48337398574, check `tests` on head `004e4a7d` (tree of `60bc339d`) | CI | success, 6 min 39 s (15:31:51 to 15:38:30); no check failed, none long | none |
| full `progression` on the final head (correction 1, item 1): `npm run --silent balance -- progression --out …/reports/after-progression-final.md`, 19 threads | the-way-author, `36bfc84a` | exit 0, 6 min 22 s (16:42:31 to 16:48:53 on the computer's local clock); the output is byte-identical to run b and differs from the pattern of `ec943c0f` only by the empty line and the check line (`29 maps checked, none failed.`); nothing else heavy ran | none |
| balance tests (202), typecheck, ESLint, Prettier, size rule, `foundation_check.py`, `check_instructions.py` on `36bfc84a` | the-way-author; reviewer | exit 0 each | the full `npm test` (not run locally) |

## Return step

- Foundation compared with code: D-488 and the ten decisions the task names (D-438, D-448, D-449, D-379, D-427, D-428, D-429, D-468, D-477, D-483), the invariants `balance-instrument-file-writes`, `-repeatability`, `-threads` and `instrument-game-agreement`, the part map, the guideline table and the glossary compared with the code and searched by the names the code adds: nothing no longer matched (`reports/author-return-report.md`, no commit, head stays `60bc339d`)
- Decisions written or changed: D-488 (written in `5aeaddc9`, corrected in `60bc339d`)
- Invariants written or changed: none
- Environment facts: none
- Glossary terms: none
- Part-map changes: none
- Projected entries written whole or in part: none
- Correction 1: the return step was not repeated; the correction changed no foundation entry (a doc line and one `export`)
- Rows of *Settlements to record* written: row 1 — D-488; row 2 — the skill `loop2-balance` in both copies and `AGENTS.md`

## Request handoff

- Request URL and status: https://github.com/mariusznazar/loop2/pull/208, ready (opened as a draft 2026-12-09, set ready after the CI run on the last head passed)
- Description: `request.md` beside this record, by `task-cycle/skill/request_template.md`; `request_check.py` exit 0 and `private_paths_check.py` exit 0, 1 run each before the first publication; the record's link and the runs of the four checks on the copy are written in the next edit; after correction 1 the description is rewritten for the state after the correction, written and checked after the second pair of commits
- Writes to the task's line in the backlog: the request link (`[url::…/pull/208]`) added after the estimate; the state left as it was (`[/]`)
- Working copies left: none yet
- Directories of earlier tasks kept: none
- Corrections after the request opened:
  - correction 1, remarks `reports/correction-1-remarks.md`: item 4 · defect, item 8 · not-required
- Process remarks on the-way:
  - step 9 author, .runs/task-cycles/przyspieszyc-pomiar-balansu/reports/author-report.md: The skill gave no spread for a number of seeds, though the task's point 4 measures against "the spread the skill gives"; I wrote one (two standard deviations of a draw of 100 of 500 seeds, about 9 points near 50 %).
  - step 9 author, .runs/task-cycles/przyspieszyc-pomiar-balansu/reports/author-report.md: The handoff names "part-map line" among the entries to keep; the change needs none, since the new file falls under `balance/**`.
  - review of the whole change, .runs/task-cycles/przyspieszyc-pomiar-balansu/reports/review-whole-report.md: The request's description does not exist yet, so point 3's "named in the description of the request" can only be checked as the author's sentence for it.
  - review of the whole change, .runs/task-cycles/przyspieszyc-pomiar-balansu/reports/review-whole-report.md: The handoff asks for StrykerJS "on that file"; the whole file's run was stopped and only the lines of `skillBonus` were run (above), so mutants of the unchanged functions of `skills.ts` have no result.
  - review of the whole change, .runs/task-cycles/przyspieszyc-pomiar-balansu/reports/review-whole-report.md: Run a's 33 min against the task's 26 min 1 s for the same data: cause not found (declined above).

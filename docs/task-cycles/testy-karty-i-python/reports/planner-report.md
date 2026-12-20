# Planner report — testy-karty-i-python

- Status: done with concerns
- Plan: `.runs/task-cycles/testy-karty-i-python/plan.md` (30 slices, 4 foundation entries)
- Size report: `.runs/task-cycles/testy-karty-i-python/plan-size.md` — every slice fits; Slices 1–10 fit by ranges of `tests/view/account-screen.test.mjs` (about 150 000 tokens alone, so their agents change it by search); the largest reading is Slice 28, about 142 000 tokens, most of it the styleguide.
- Check result: `slice_size.py` reports 30 of 30 fit, none too large or unchecked. Nothing of the product was run but `node tests/quality/eslint-size-rules.mjs` on the base (0 functions and files over a threshold in 617 files), read-only.
- Note for the orchestrator: this report is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it); a subagent's write of a file named `planner-report.md` is the case that note leaves open. No subagent wrote it: I wrote it myself.

## Shape of the plan

- Slice 1 dedups the ten pairs of point 1; Slices 2–10 split `tests/view/account-screen.test.mjs` one area per slice after a shared module `tests/view/page-setup.mjs`, the last deleting the file and the three references to it (`tests/view/memory-limit.test.mjs` precondition, comments of `tests/view/login-card-focus.test.mjs` and `tests/view/password-reset.test.mjs`). Point 6 is applied by each moving slice to the tests it moves.
- Slices 11–19 move the 23 Python tests in groups of 1–4 files, each deleting the originals, taking their paths out of the part map (a pattern that matches no file fails the foundation check, `.the-way/elements/common/foundation_check.py:1083`) and extending `stryker.config.json`; each sim slice runs StrykerJS on a working copy of the configuration limited to its new files, so that a file that cannot run in Stryker's sandbox is caught by its own slice. Slice 17 trims `tests/invariants/program_fixture.py` to what the test of isolation imports.
- Slice 20: points 11, 12, 14, 15. Slices 21–24: point 13 (code, then three slices of tests that call `newMapRun` with more than four arguments — 26 files, found by parsing every call; tests left failing between are named as the method requires).
- Slice 25: points 7–8; Slice 26: points 9–10 (both `src/server/**`, trust boundary). Slice 27: point 16. Slice 28: point 17. Slice 29: point 18. Slice 30: point 5's diagnosis and shortening.
- Order relation to the styleguide's example („Plan of a user-interface change”, `guidelines/styleguide-browser-view.md:1749-1756`): the change touches no screen, token or control; only Slice 28 edits the styleguide's text and two tests, so the example's order (environment, values, one screen, its states) does not apply, and nothing departs from it.

## What stays for the orchestrator (points 5 and 19)

No slice runs the whole gate or the whole of `tests/invariants`. The orchestrator:

1. On a worktree of the base b6e03ef6 (any time, the base is fixed): `python -B .the-way/gate/run_tests.py --slowest N tests/invariants` for the time of each file, the time of the directory, and the full `npm test`; and the peak memory of the files that import `tests/view/page-document.mjs` (105 at the base), measured before the split, e.g. by running those files in one `node --test` as the gate's Node stage runs them while sampling the working set of the `node` processes every 100 ms.
2. Gives Slice 30 the base measurement and one taken on the branch after Slice 19, in its handoff (Slice 30's *Goal* says it receives them).
3. After the last slice: the same measurements on the finished change on the same computer, then dispatches the foundation step for Foundation entries row 3 (D-268) from the measured peak.
4. Writes into the request the times per file, of the directory and of `npm test` before and after, the cause Slice 30 named with its measurement, and, where the cause lies outside the repository, the ready command to change the setting and the command that measures again (Slice 30's report holds them); the request does not wait for Mariusz.

## Foundation entries and their timing (concern)

- Row 1 (D-83) is written before Slices 11–19; Row 4 (the place of the frame of a step) before Slice 28.
- Row 2 (rule of `guidelines/coding.md`) names the module Slice 25 creates, `src/server/operator-command.ts`, so I placed it after Slice 25; Row 3 (D-268) rests on the measurement after the change, so after the last slice. Both depart from "entries before any code". Proposed answer: the orchestrator dispatches the foundation step twice (rows 1 and 4 first; rows 2 and 3 at the end, before the request). Evidence: the table's last column in the plan.
- Row 4 is an entry beyond the rows of *Settlements to record*, which section 2 of the method treats as an open design choice. I judged it is none and wrote the plan: its content is the behaviour the code already has (`src/browser/view/controls/react-tutorial-step.tsx:54-61`, `GAP = 12`, `EDGE = 8`, `stepPlace`, `standingScroll`), the task carries exactly this question to the cycle (`task.md:103-105`), and `the-way-record-decision` covers "a decision recovered from existing code", the human accepting it at the merge (`.the-way/elements/decisions/skill/SKILL.md:3`, `:37-39`). If the orchestrator reads section 2 strictly, the alternative is `returned` for a spec of that one entry; the rest of the plan stands without it but Slice 28.
- Where point 6 would leave a decision held by nothing, the slices keep the line and name it in their reports; the foundation step then has to give that decision `complies`/`violates` lines before the line can go. Proposed: collect those names from Slices 3–19 and dispatch the foundation step once, with a short return slice, before the review.

## Answer to the question carried to the cycle (point 17)

- Held by the foundation: the step lights up its element on the dimmed screen and stands beside it (D-501); it lies over the screen and moves nothing (D-482); its frame moves with its element when the page or a strip of a region scrolls (D-529); it stands only while its element is on the screen (D-525); one hint at a time (D-526). D-528 holds when a hint stands again, not where.
- In the styleguide only (`guidelines/styleguide-browser-view.md:1531-1533`, „Reguły, których nie mówi decyzja ani reguła ogólna”): the frame and the window never on the menu bar or the line of warnings under it, never making the page scroll sideways, a later step's frame never on the header of the screen of a map run.
- Only in code and tests: the order under, above, beside at the right then the left, falling back to under; 12 px from the element; at least 8 px from the left and right edges of the window; level with the element's top beside it, held at the window's top; never beside the element on a zone kept clear; stuck to the bottom of the window in the phone layout 8 px over its edge; the scroll a step makes (`standingScroll`, `laterScroll`, to the middle or to the nearest). The code and both tests name the mockup `samouczek.html` and `showPop` as the source (`tests/view/tutorial-step.test.mjs:24`, `tests/view/tutorial-step-place.test.mjs:5`); the tokens of 12 and 8 px (`--space-m`, `--space-s`) carry "Mariusz's choice from the review of the mockups of 2026-12-11" in `src/browser/tokens.css`.

## Guidelines found missing or uncertain

- `guidelines/testing.md` says nothing of how a file on the list of StrykerJS must behave in Stryker's sandbox (for example that asking git for files finds none there); this matters for `tests/sim/content-identifiers.test.mjs` and is why I added a Stryker check to the sim move slices.
- `guidelines/testing.md` has no rule for shared helper modules of tests in `tests/view/` (several exist: `strip-layout.mjs`, `rule-reading.mjs`, `branch-words.mjs`); the split's `page-setup.mjs` follows them by example.
- `guidelines/coding-simulation-module.md` does not say whether a new file of the simulation (Slice 20's `src/browser/sim/run-end.ts`) gets an entry in its table of files; the browser-module guide says a file added after its last audit has none, the simulation guide is silent.
- `guidelines/coding.md` has no rule for a new command of the operator; Settlements row 2 fills it.
- The size limit of the styleguide that point 17 names is stated nowhere I searched (see below).
- `AGENTS.md` asks to read `guidelines/styleguide-browser-view.md` before changing any file of the part `browser-view`, and `tests/view/**` is in that part (`foundations/part_map.md:15`). Following the handoff, only Slice 28 reads it; Slices 1–10 and 19 change files of `tests/view/` without it. Adding it (about 70 000 tokens) would push Slices 1, 3, 7 and 9 to about 145 000–148 000 tokens, near the limit. Proposed: leave it out, as the handoff directs, since the styleguide binds screens and styles, not test files.

## Reaches beyond the dispatch

- `.runs/planner/tutorial-decisions.md` (removed): `decision_index.py --decision` for D-482, D-518, D-525, D-526, D-529, D-27, D-354, D-137, D-400, D-410, D-231, D-04, D-22, D-18 — for point 17, the operator's commands and the decisions the moved invariants derive from.
- Ranges of entries computed by a script over `foundations/decisions.md` and `foundations/invariants.md` headings (identifiers listed in the plan's *Read* fields), and `foundations/decisions.md:1036-1049`, `:1111-1124` (D-77, D-83) read to confirm the ranges.
- `foundations/invariants.md:309-317` restart-seed — whether invariant entries name test paths (they do not, so no invariant changes with the moves).
- `.the-way/elements/decisions/skill/SKILL.md:1-60` — whether a decision recovered from code can be written in a cycle (it can, the human accepting at the merge).
- `.the-way/elements/part-map/skill/SKILL.md:1-40`, `.the-way/elements/common/foundation_check.py` by search (paths matching no file, citations), `.the-way/task-cycle/slice_size.py` header and limits, `.the-way/gate/run_tests.py --help`.
- Code, by search and short reads: `tests/invariants/program_fixture.py`, `tests/invariants/test_restart_seed.py`, the headers of `test_content_identifiers.py`, `test_icon_credits.py`, `test_terrain_drawing_numbers.py`, `test_simulation_inputs.py`; `tests/sim/rules.test.mjs:1-60`; `tests/quality/test_mutation_test_selection.py`; `stryker.config.json`; `tests/view/memory-limit.mjs:1-60`, `tests/view/memory-limit.test.mjs:115-160`; `tests/view/tutorial-step*.test.mjs` headers; `src/browser/view/controls/react-tutorial-step.tsx:45-75`, `:205-235`; `src/server/account-role.ts:1-60`; `src/server/account-routes.ts` by search; `src/browser/sim/run.ts:439-451`, `:505-520`, `:772-800`; `src/browser/sim/skills.ts:280-300`; `src/browser/sim/game.ts` guards; `balance/engine.mjs:300-320`; `tests/account-backup.test.mjs:660-682`; the outline of `tests/view/account-screen.test.mjs` (sections, tests, `decision:` counts, sizes).
- `guidelines/styleguide-browser-view.md:1749-1756` (its order-of-work example), as the method asks.
- `guidelines/coding-balance-instrument.md` is named in the *Read* of Slices 20–21 as the guideline of the part `balance-tools` they touch; I did not read it whole.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part, as the handoff directs — lines 1–12, 1522–1535 („Hints of the tutorial”), 1749–1756, and searches for a size limit.
- The decisions the handoff names: read through `.runs/planner/decision-index.md` (their binding sentences) and the extra index above; not whole entries with *Verification*, *Rationale* and *Rejected*, except the first lines of D-77 and D-83. The plan gives each slice the whole entries by range.
- `tests/view/account-screen.test.mjs`: read by outline and by the test ranges of point 1, not whole.
- The 23 Python tests: four headers read, the rest by size, markers and imports only.
- `tests/http.test.mjs`, `tests/account-owner.test.mjs`, `src/server/database.ts`: not read (by search only).

## Searches not found or unclear

- The size limit of the styleguide (point 17, „granica rozmiaru”): searched `guidelines/styleguide-browser-view.md` (words of size and limit), `.the-way/product-guidelines/**`, `.the-way/elements/common/foundation_check.py`, `foundations/decisions.md`, `tests/quality`, `tests/agent_workflow`, `scripts`, `AGENTS.md` and the git log. Not found. The plan takes "no more bytes than at the base, 174 079" (*Choices*). Proposed: the orchestrator confirms the limit or the reading.
- Context of the task, `task.md:94`: the line of `src/browser/view/password-reset.ts` in the table of trust boundaries of `guidelines/testing.md:204` names no test since Group A, so point 1 changes nothing there.
- `tests/sim/rules.test.mjs` already checks the invariant `content-identifiers` (its S2) without an `invariant:` line; the Python test is a second check with a tripwire. The plan moves it to its own file as point 4 asks, not into `rules.test.mjs`.
- The comment of `DEFAULT_LIMIT_BYTES` in `tests/view/memory-limit.mjs:9-12` cites the measurement behind D-268 (1076 MiB, 24 files, 2.9 GiB). If Foundation entries row 3 changes what D-268 says, that comment may no longer agree; point 19 keeps the harness's code, so the plan has no slice for it. Proposed: the orchestrator decides after the measurement whether a one-line comment edit goes with the return step.
- Code comments outside tests also name `samouczek.html` as a source (`src/browser/view/controls/react-tutorial-step.tsx:56`, `:216`, `src/browser/styles.css:2135`, `src/browser/program-panel.css:509`); point 17 speaks of the test, so the plan leaves them.
- Whether the split raises the peak memory of the Node stage: it adds about eight files on a document imitation (plus two from Slice 19), each its own process; the measurement of point 19 will show it.

## Questions still open

1. Row 4 and section 2 of the method — accept the recovered decision as an entry of this cycle (plan as written), or return for a spec? Proposed: accept (evidence above).
2. Timing of rows 2 and 3 after the slices — proposed: yes, a second dispatch of the foundation step before the request.
3. The styleguide's size limit — proposed: the base size, unless the orchestrator knows the limit.

## Working copies

All under `.runs\planner\`: four Python scripts (`bounds.py`, `count_args.py`, `ranges.py`, `tests_ranges.py`) with their outputs (`ranges.txt`, `test_ranges.txt`), a first size run (`size1.txt`) and `tutorial-decisions.md`. All removed before return; nothing kept in `reports/`. `decision-index.md` and `wc.txt` in the same directory were there before me and stay. No worktree or clone was made.

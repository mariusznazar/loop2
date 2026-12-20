# Report — the foundation step for Settlements row 3 (D-268) and the return step

**Status:** done with concerns

The concern is an observation, not a defect of this step: `tests/sim/saved-game.test.mjs`, a test on no document imitation and with no limit, reached 1959 and 2024 MiB in two of three measured runs on the head. Under the sentence D-268 now holds (and held before), "memory running away in a test on none" reopens how the limit is held; whether that is running away or a steady peak, and what it was on the base, nobody measured. The request should put it before the human.

## Files changed and commits

- `foundations/decisions.md` — f33fd018 (+26 −11): D-268 changed (Part A).
- `foundations/decisions.md` — 8bc58654 (+3 −5): D-536's pair of examples replaced by its clause `tests:`; the clauses `tests:` of D-501 and D-482 corrected (Part B).

No other file changed. Branch `task/testy-karty-i-python`, head 8bc58654.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` after the D-268 edit — exit 0, `0 errors`.
- `python -B .the-way/elements/common/foundation_check.py` after all edits — exit 0, `0 errors`.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 134 info`.
- No test file was run: the step changed `foundations/decisions.md` alone, in fields no test reads except the quotations of `decision:` lines, which the foundation check compares (D-268's changed sentence is quoted by no test; the D-536, D-501 and D-482 binding sentences did not change). The full gate was not run, as the handoff says; nothing but the cycle runs it before the merge.

## Own-work check

- Requirement most likely missed: D-268 "says what really holds the memory limit today". Check: compared each number written into the rationale with the measurement files under `.runs/measure/`. Result: the handoff's "5.2–5.9 GiB" were MiB read as thousands; the files give base 5517 and 5863 MiB (5.4–5.7 GiB) and head 5666, 5437, 5222 MiB (5.1–5.5 GiB), so the rationale says 5.4 to 5.7 and 5.1 to 5.5 GiB. Largest real file: base `tests/view/account-screen.test.mjs` 1279 MiB, head `tests/view/shared-controls.test.mjs` 644 MiB. "No file was killed": `Memory limit: killed` appears 0 times in every `*.stdout` and `*.stderr` of the five runs; Node reports 5420/5420 passing on the base, 5515/5515 on the head in each run. The computer: 20 logical processors, 34 121 449 472 bytes of memory (read with `Get-CimInstance Win32_ComputerSystem`), so "20 cores and 32 GB". The method: `.runs/measure/peak-memory.ps1` runs `node --test` on the four globs of the Node stage by itself and samples working sets every 500 ms.
- Requirement: the D-536 pair dropped only where tests hold every part. Check: listed each `decision: D-536` line (29 lines in `tests/view/tutorial-step.test.mjs` and `tests/view/tutorial-step-place.test.mjs`, all six sentences cited) and matched each pair item to a test: frame 12 px under its element (`tutorial-step.test.mjs:32`), beside a too-tall element (`:242`, `tutorial-step-place.test.mjs:19`), a later moment leaving a mostly-visible element (`tutorial-step-place.test.mjs:123`, `tutorial-step.test.mjs:808`), the bar pinned to the bottom (`tutorial-step.test.mjs:918`), the open menu „Konto” (`:864`), beside where under fits (`:32`, `tutorial-step-place.test.mjs:19`), a later moment scrolling a whole-visible element (`tutorial-step-place.test.mjs:123`). Every part is held, so no pair stays.

## The walk

The change of this step alters no behaviour a user sees: it edits only entries of the decision log.

## Part A — Settlements to record, row 3

Row (word for word): „D-268 mówi to, co naprawdę trzyma limit pamięci testów na imitacji przeglądarki dziś, albo traci próg czterdziestu plików, jeśli nic go nie potrzebuje.” Goes to: sentence of D-268 — written there, `foundations/decisions.md`, D-268 (edited in place, through `.the-way/elements/decisions/skill/SKILL.md`; answer 5 of "Where it goes", the log already answers the question).

The sentence written, replacing „More than forty test files on a document imitation, or memory running away in a test on none, reopens how the limit is held.”:

> That limit on the process of each file, and no count of files on an imitation, keeps those files from taking the machine's memory; a test file on an imitation that the limit kills though none of its cases runs away, or memory running away in a test on none, reopens how the limit is held.

- English: The per-process kill at 2 GiB, not a count of files, is what keeps tests on a document imitation from taking the machine's memory; a file killed though none of its cases runs away, or memory running away in a test with no imitation, reopens how the limit is held.
- Polski: Pamięć komputera przed testami na imitacji dokumentu chroni limit 2 GiB na proces każdego pliku, a nie liczba plików; ponowne otwarcie sposobu trzymania limitu wywołuje plik zabity przez limit, choć żaden jego przypadek nie zjada pamięci bez końca, albo pamięć rosnąca bez końca w teście bez imitacji.
- Mark: `the cycle's` — the binding sentence is row 3's meaning, but the pair of examples was reworded for it, a part the row does not give (`foundation_step.md`); no test of this change holds the sentence, so the pair stays. The human accepts it at the merge.

The pair of examples, as now written (word for word, for the request to quote; the items before the last `;` of each line are unchanged):

> - complies: a throwaway file outside `tests/` that imports `tests/view/memory-limit.mjs` first and starts the limit before it loads jsdom; new test files on a document imitation added in any number while the process of each stays under the limit; how the limit is held taken up again once the limit kills a test file on an imitation though none of its cases runs away
> - violates: a helper under `tests/` that works on jsdom's elements and takes `assert` from `node:assert` without importing the harness; a file outside `tests/` that loads jsdom with no limit, or starts the limit after it has loaded jsdom; a test file on a document imitation that the limit kills though none of its cases runs away, or a test on none whose memory runs away, met with the limit left held as it is and how it is held not reopened

*Rationale*: the sentence „The threshold counts files, not memory, because the count is the one measure that can be checked with no measurement, and it is set at forty files.” went; in its place the new measurement (105 and then 121 files on an imitation, 5.4–5.7 then 5.1–5.5 GiB summed, the largest file 1279 then 644 MiB, no file killed, sixteen more files within a noise of about 300 MiB), the statement that the measurements are the product's own and their record not open to a reader, and the reason: the per-process limit is what keeps a run's memory in bounds, no count reopens the question, and a kill shows in the run without a measurement, as the count did. The old measurement (24 files, 2.9 GiB, 1076 MiB), which the 2 GiB value rests on, stays.

*Rejected*: the old ways stay whole (template: a rewritten sentence keeps its old ways). Added, from question 6 of the task, which the row's *Source* names: „the threshold of forty test files on an imitation kept as it stood — a dead threshold in a decision is a contradiction someone builds on, the next author reading forty and taking the number of files of today for an error or for a permission” (Not chosen a) and c), which differ only in whether the request names the gap, a way of the process that stays out); „how the limit is held taken up anew together with the threshold — the work grows by a decision and perhaps by the code of the harness” (Not chosen b)).

Choice made: what reopens the question is a kill of a file whose cases do not run away, not a share of the limit such as half of it. Way rejected: "a file whose process goes above half of the limit" (the room the rationale's old measurement and its rejected 1.5 GiB limit speak of). Why: a share needs a measurement nobody runs as routine, so it would rarely be seen, which is the reason the old threshold counted files; a kill shows in the gate's output. Cost if wrong: the question reopens only once a healthy file is killed, which fails the gate, not before; the human can ask for an earlier trigger at the merge.

Step 4.4 of the decisions skill: the one invariant that derives from D-268, `document-test-memory-limit`, speaks of the harness, `assert` and the 2 GiB kill, not of the threshold, so it stays; no decision derives from or narrows D-268.

Unchanged code outside this task, as the handoff asks: `tests/view/memory-limit.mjs:9-12` keeps its comment „D-268: about twice the 1076 MiB the largest file of tests peaked at, measured over 24 files on a document imitation (the whole Node stage peaked at about 2.9 GiB …)”. It gives the reason of the 2048 MiB value, and D-268's rationale still holds that measurement, so it states nothing the change made false. `tests/view/page-document.mjs` holds none of the old numbers (see Searches).

## Part B — the return step

### Compared entries

- D-268 — changed here; compared with `tests/view/memory-limit.mjs` (2048 MiB, 100 ms, reading `process.memoryUsage.rss()`) and `tests/view/page-document.mjs`: consistent.
- D-83 — changed by the cycle (5e34af60, 915f14a0); compared with `guidelines/testing.md` ("Test files in the gate", the three recipes, "Mutation testing"), `stryker.config.json` and the 23 moved tests: consistent. The rule "Test files in the gate" and the recipes say what D-83 says; "Mutation testing" names the files of `tests/sim/` but `rules.test.mjs` and "żaden test Pythona".
- D-536 — written by the cycle; the pair of examples went (below).
- D-501 — its clause `tests:` said „standing beside it in the window, off its element and the zones it keeps clear”; the zones are D-536's sentence, which the tests now cite under D-536, so the clause now ends at „off its element”.
- D-482 — its clause `tests:` said „a step of a later moment leaving the page in reach, its frame off the open menu „Konto””; the test at `tests/view/tutorial-step.test.mjs:864` holds the frame off the menu under D-536 and, under D-482, that the menu stands over the dimming and stays in reach, so the clause now says „the open menu „Konto” standing over its dimming”.
- D-94, D-393, D-77, D-405, D-406, D-264, D-425, D-112, D-430, D-436, D-437 — compared with the changed code by the names it adds and removes (`operator-command.ts`, `readArguments`, `changeAccountDatabase`, `existingFile`, `stop`, `run-end.ts`, `mapRunEnded`, `requireSafeMoment`, `newMapRun`, `signedInAccount`, `emptyBodyOnly`, `LinkMessageOutcome`, `registrationAndResetProblems`): no entry names a removed name or states what changed.
- The rule „A command of the operator on the server” of `guidelines/coding.md` (row 2, ae9c97d9, 633c8b0d): its names `readArguments`, `changeAccountDatabase`, `stop()`, `existingFile` are the exports of `src/server/operator-command.ts`: consistent.
- `guidelines/coding-simulation-module.md` has its row for `src/browser/sim/run-end.ts`; `guidelines/coding-balance-instrument.md:37` and `guidelines/coding-browser-module.md:292` name `newMapRun` and `purchaseOpen`, which still exist.
- Invariants: each of the 23 invariants whose test was a moved Python file is cited by an `invariant:` line in a file that exists — map-run-layout, map-run-tiles, map-run-repeatability, move-reach, walk-target, walk-feasibility, exploring-reveal, program-closed-lists, program-rule-pick, program-world-reference, saved-program-edit, streak-program-change, copy-save, action-in-progress, minute-span-split, player-map-run-pace, simulation-inputs, simulation-randomness, restart-seed, character-team, content-identifiers (each in its new `tests/sim/*.test.mjs`), terrain-drawing-numbers and icon-credits (in `tests/view/`); also expired-session-unsaved-progress in `tests/view/page-saved-game.test.mjs`, document-test-memory-limit in `tests/view/page-document.test.mjs` and `tests/view/memory-limit.test.mjs`. No invariant sentence names `tests/invariants/`, Python, a copy of the tree or a written program.
- Part map, `foundations/part_map.md`: `simulation` lists `src/browser/sim/**` (holds `run-end.ts`), `tests/sim/**` (the new tests, `source-text.mjs`, `program-fixture.mjs`) and the two Python files that stay, `program_fixture.py` and `test_simulation_isolation.py`; `browser-view` lists `tests/view/**` (the split files, `page-setup.mjs`, the two moved view tests) and no deleted file; `account-server` lists `src/server/**` (holds `operator-command.ts`), and its responsibility, the commands it gives, is unchanged by a shared module; `test-helpers` still holds `source_lexer.py`, whose users are `test_simulation_isolation.py` (simulation) and `balance_source_scan.py` (balance-tools), still several parts. No change needed; the foundation check claims every tracked file.
- Glossary: the change adds no word in a meaning that needs an entry; „operator”, „step of the tutorial”, „unit test” and „integration test” are used as their entries give them.

### Decisions changed

- D-268 — `foundations/decisions.md`, D-268 (row 3; mark `the cycle's`).
- D-536 — `foundations/decisions.md`, D-536, *Verification*: the pair of examples replaced by the clause „tests: the order of the places of the frame — under its element, stuck to the bottom of the window in the phone layout, above it, beside it at its right then at its left — with their distances of 12 px and 8 px, the frame level with the left edge or the top of its element and kept off its element and off the zones kept clear, the header of the page, the open menu „Konto” and a bar pinned to the bottom of the window among them; the frame under its element, else above it, out of the window where no place holds it, past each zone it would lie on; the one scroll of a step of a first visit or of the first map run, to the least of the element out of the window, then above it, then nearest the middle, or the element's top to the top of the window where no scroll holds the frame whole; the scroll of a step of a later moment only where most of its element or its frame stands out of the window, the least from where the page stands; and no scroll again until the step stands at another element.” Binding sentences unchanged. English: D-536's checks now stand in tests that cite all six of its sentences, so its examples went. Polski: Wszystkie sześć zdań D-536 trzymają już testy, więc para przykładów zniknęła, a *Verification* mówi, co trzymają testy. Mark: `the cycle's` (the entry was already the cycle's; no row carries the change).
- D-501 — *Verification*, clause `tests:` (zones taken out, as above). English: D-501's test clause no longer claims the zones a step keeps clear, which D-536 holds. Polski: Opis testów D-501 nie przypisuje już sobie stref, których krok unika — trzyma je D-536. Mark: `the cycle's`; binding sentences unchanged.
- D-482 — *Verification*, clause `tests:` (as above). English: D-482's test clause says the open menu „Konto” stays over the dimming of a later step, and leaves the frame's place to D-536. Polski: Opis testów D-482 mówi, że otwarte menu „Konto” stoi nad przyciemnieniem kroku późniejszej chwili, a miejsce ramki zostawia D-536. Mark: `the cycle's`; binding sentences unchanged.

### Invariants changed

none

### Environment facts changed

none

### Glossary changed

none

### Part map changed

none

### Rows of Settlements to record written

- Row 3 — `foundations/decisions.md`, D-268 (this step).
- Rows 1 and 2 were written earlier in the cycle (D-83; the rule of `guidelines/coding.md`); compared above, nothing to correct.

### Choices that bind after the merge

The plan's choice that a helper which tests of two files need goes into `tests/view/page-setup.mjs` (or `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/source-text.mjs`) and is not copied gets no entry: the general rule against taken-over code already binds later work, and `guidelines/testing.md` lists `tests/view/page-setup.mjs` under "Where in code". No other choice of the cycle binds after the merge beyond what D-83, D-536, D-268 and the coding rule hold.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/examples.md` and WAY-03 in `.the-way/foundations/decisions.md` — the decisions skill's step 1 names them.
- `foundations/invariants.md` `document-test-memory-limit`, and the `## ` headings and the entries „unit test”, „integration test”, „operator”, „hint of the tutorial”, „step of the tutorial” of `foundations/glossary.md` — for step 4.4 and the glossary comparison.
- `guidelines/testing.md:286-440` and `:480-545` (rules "Mutation testing", "Tests on a document imitation", "Test files in the gate", the three recipes, "Where in code") and `guidelines/coding.md:350-366` — for the comparison of D-83, D-268 and row 2.
- `tests/view/tutorial-step.test.mjs:860-920` and the names of the tests of both tutorial-step files — to check that tests hold each part of D-536's pair.
- `.runs/measure/*` (the measurement files and `peak-memory.ps1`) and `Get-CimInstance Win32_ComputerSystem` — to take the numbers of the rationale from their source.

## Working copies

I made no working copy; `.runs/return/` was not created. The untracked `.runs-npm.log` at the root was there before this step and is not mine.

## Other places that state what changed

- D-268's threshold: searched the tracked files outside `.the-way` for `forty|czterdzie|41st|forty-first|\b40\s+(test\s+)?files|1076|2\.9\s*GiB|24\s+(test\s+)?files` and for `number of files on|files on (a )?document imitation|count of files`. Found: D-268 itself (changed), `tests/view/memory-limit.mjs:9-12` (named above, unchanged: it gives the reason of the 2048 MiB value, which still stands), and unrelated uses („czterdzieści pięć minut” in `src/browser/sim/data/maps.ts:548`, forty dodges, forty-four branches). `guidelines/testing.md`, rule "Tests on a document imitation", states no threshold.
- The 23 deleted Python files and `tests/view/account-screen.test.mjs`: searched for every file name, `account-screen\.test` and `account_screen` — no match anywhere (positive control: `test_simulation_isolation` found in `guidelines/testing.md` and `foundations/part_map.md`). `README.md` names `tests/invariants/` only for `test_account_server_default_address.py`, which exists.
- The names the change's code adds or removes (listed under Compared entries): searched across the tracked files; the foundation and guidelines name only those that exist. The browser's own `ConfirmationMessage` (`src/browser/account-api.ts`) and `registrationProblems` (`src/browser/view/account-rules.ts`) are other identifiers than the renamed ones of `src/server/account-routes.ts`, outside point 10 of the task.
- D-536's pair, D-501's and D-482's clauses: the clause `tests:` is read by no script; no other place states them.

## Defects left uncorrected

- `tests/sim/saved-game.test.mjs` — no document imitation and no memory limit; its process reached 1959 and 2024 MiB in two of three head runs (`.runs/measure/head-node-memory.txt`, `head-node-memory-run2.txt`), next to the 2048 MiB at which a file on an imitation is killed. Under D-268 memory running away in a test on none reopens how the limit is held; whether this is running away is not established, and its base value was not measured. Not fixed, as the handoff says; for the request's findings outside the task's scope (the saved-game tests belong to group A).

## Unread material

- `foundations/decisions.md` — read whole: D-268, D-264, D-83, D-536, D-501, D-482; not read whole: the rest of the log (selected by search, as the skill gives for a change of one entry).
- `.runs/task-cycles/testy-karty-i-python/reports/foundation-1-report.md`, `foundation-2-report.md`, `fix-whole-report.md`, `executor-28-report.md` — named in the handoff as context; not read, since the commits and entries they report could be read in the repository directly and nothing in this step depended on their text.
- `guidelines/testing.md` and `guidelines/coding.md` — read in the parts named under Reaches, not whole.

## Searches not found or unclear

- The handoff says `tests/view/page-document.mjs` carries comments with the old numbers (1076 MiB, 24 files, 2.9 GiB); a search of that file for `MiB|GiB|files on|memory|1076|24 |2\.9|forty` finds none of them. Only `tests/view/memory-limit.mjs:9-12` carries them.
- The handoff gives the Node stage's summed peaks as "about 5.2-5.9 GiB"; the measurement files give them in MiB (5222-5863 MiB), which is 5.1-5.7 GiB; D-268 uses the latter.
- Whether other work ran on the computer during the orchestrator's measurements is not recorded, so D-268's rationale states the stage was run by itself and does not say whether other gates ran beside it, unlike the old measurement.

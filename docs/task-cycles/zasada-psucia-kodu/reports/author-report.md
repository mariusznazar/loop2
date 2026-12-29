# Author report — zasada-psucia-kodu

**Status:** done with concerns

## Commits and files

- `eddbcab6d` test(simulation): the four gaps (task point 5)
- `3aea79d59` docs: the new rule of the mutation tool (task points 1-4)
- Base `aa9dd939f`.

| File | Added | Removed |
| --- | --- | --- |
| `README.md` | 1 | 1 |
| `foundations/decisions.md` (D-94) | 13 | 9 |
| `foundations/environment_facts.md` | 6 | 0 |
| `guidelines/testing.md` | 36 | 17 |
| `tests/sim/judging-whole-take.test.mjs` | 29 | 2 |
| `tests/sim/waited-things.test.mjs` | 30 | 0 |
| `tests/sim/whole-take.test.mjs` | 11 | 0 |

No product code of the game changed; `stryker.config.json`, the runner and the invariant `mutation-test-selection` are unchanged.

## Foundation entries

### D-94 (changed) — the cycle's

- EN: The mutation tool runs only on the altered statements of changed game rules, with the test files that concern them (and on rule code before it is moved), once a request at the review of the whole change, for at most 15 minutes, as guidance and not a merge condition; loop2 departs here from WAY-253.
- PL: Narzędzie psujące kod sprawdza tylko zmienione instrukcje reguł gry z testami, które ich dotyczą (oraz kod reguł przed przeniesieniem), raz na prośbę o scalenie w przeglądzie całości, do 15 minut, jako wskazówka, nie warunek scalenia; loop2 odchodzi tym od WAY-253.
- *Relations* changed from `derives from D-73` to `narrows D-73`: this records the precedence. D-73 says loop2 departs from the testing template "with only" the ten decisions it lists, and D-73 stays unchanged as the task orders. Passages that give the outcome: task "Decisions in play", "D-73, bez zmiany: loop2 przyjmuje szablon the way z odstępstwami zapisanymi w decyzjach; to jest takie odstępstwo." and point 2, "Zapisać w D-94, że loop2 odchodzi tym od WAY-253".
- The changed pair of *Verification*, word for word:
  - `complies: the reviewer of the whole change runs StrykerJS once on the altered statements of a changed rule of the simulation, each whole and each range written from its first line to its last, with the test files that concern them and without a type-checking plugin, and the report names what the 15 minutes left out; a change of data alone gets no run; other parts retain the author's mental mutation check`
  - `violates: installing a type-checking plugin; counting an author's mental check as the tool run for a changed rule of the simulation; the limit of the initial test run left at the default of the tool; a single line given with no end of its range; a request held for a human's agreement to leave a part of the run out; extending the tool to browser-view without changing the decision`
- *Rationale* takes the measurements from the task's "Context" and says they are the product's own. *Rejected* gains the three ways of the task's "Not chosen".

### stryker-test-file-limit (new) — the cycle's

- EN: StrykerJS 10.0.0, given `--testFiles` patterns that match, runs only those files, in the initial run and on a mutant.
- PL: StrykerJS 10.0.0 z wzorcami `--testFiles`, które trafiają w pliki, puszcza tylko te pliki, w pierwszym przebiegu i na zepsutej wersji.
- Sources fetched from raw.githubusercontent.com at the commit the other stryker facts cite, read 2026-12-29. D-94 names it in *Based on*.

## The command of task point 3

`node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "<file:from-to,…>" --testFiles "<test files,…>"`, no other way needed.

Verified empirically: the log says `Found 3 test file(s) matching --testFiles patterns` and the initial run `Ran 3 tests` (one per file). From the installed package (`testFilesProvided` is `length > 0`): where no pattern matches any file, the tool takes all files of the configuration. The guideline says so; I did not run that case.

## Checks

| Command | Result |
| --- | --- |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on the three changed test files (before the judging test was added) | 0, 28 pass |
| `node --test tests/sim/judging-whole-take.test.mjs` with the final test, `judging.ts:73` broken (`-` to `+`) | 1, only the new test fails |
| the same, code restored | 0 |
| `python .runs/author/breaks.py` (kept as `reports/author-breaks.py`, output `reports/author-breaks.txt`; run from the worktree root) | each of 5 hand breaks fails its new test (exit 1); code restored |
| Stryker through `heavy.py`, ranges `waited-things.ts:62-62,102-102`, `game.ts:469-469`, `judging.ts:73-73`, three test files, `--concurrency 2` | 0; 15 mutants, 15 killed, 9 s |
| Stryker through `heavy.py`, the example command of the guideline plus `--concurrency 2` | 0; 10 of 10 killed, 7 s |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |
| Prettier `--check` on the changed `.mjs`, README, testing guidelines; ESLint on the changed tests | 0 |
| `unittest discover -s tests/quality -p` for `test_mutation_test_selection.py`, `test_function_and_file_size.py`, `test_node_test_selection.py` | 0 each |

One failed run of my own making: `python -m unittest tests.quality.<three modules>` exited 1 on `ModuleNotFoundError: gate_fixture` (wrong way of calling; `discover -s tests/quality` passes). Not run: the full gate (CI does it), by the handoff.

The first run of the tool (s1), with a first version of the judging test, left `judging.ts:73` surviving. That test compared runs that never reached the extra pieces.

## Own-work check

Requirement most likely unmet: task point 5.4, the judging test, since extra pieces are invisible in most runs. Check: break line 73 and run the test. First version passed with the break (it did not meet the requirement); the reason was that the default character is a mage, whose program drops the flint lighting, and that lighting needs a revealed tile and a campfire. The final version (craftsman; drop flint, explore, craft campfire, light) fails with the break and passes without it.

## Walk

The change alters no behaviour a user sees: tests, one decision, one fact, guidelines and README.

## Choices

- **Who runs the run before a move.** "Once a request, at the review of the whole change" cannot hold a run that comes before the move, so the text says: whoever moves the code runs it on that code before the move. Rejected: the reviewer runs on the moved code (then it is not "before"). Cost if wrong: one sentence in D-94 and in the guideline; a request that both moves and changes rules has two runs.
- **Sentence on moved or weakened tests dropped** (the cycle's choice from the handoff). Effect: a weakened test is left to the review itself, which may break the guarded code by hand.
- **`narrows D-73`** and a sentence in the header of `guidelines/testing.md`, so that its "ten departures" stays true. Rejected: rewriting D-73's list (excluded by the task).
- The 15 minutes apply to each run, the run before a move included.
- The example command of the guideline has no `--concurrency 2`: that is a rule of this computer; the product's configuration gives 4.
- The judging test stands on flint pieces, the only way found to see the extra pieces through `judgeOnSeeds`. Its expectation comes from D-439 (a new flint of the chest equals a missing one), not from a run. Cost if wrong: it depends on the dropping and lighting rules staying as they are.

## Concerns

1. D-73's binding sentence now reads as incomplete beside D-94's `narrows D-73`. The precedence is recorded, but a human may want D-94 added to D-73's list.
2. The pinned the-way still tells agents to run the tool at every review (WAY-253). Only loop2's D-94 and guideline say otherwise; a reviewer of a slice or a fix must read them.

## Other places that state what changed

Searched over `git ls-files` without `.the-way` for: `mutant|mutation|mutacj|mutacyjn|StrykerJS|stryker|zepsut|psuj|whole function|całe funkcj|D-94|WAY-253`, and `stryker|mutacj|mutation|psuje|psuć` at the start.

- Changed: `README.md:111`; `guidelines/testing.md` chapter "Mutation testing" (rule, command, range, skip condition, initial run, which files take part) and its header list of departures; D-94.
- Read and left, still true: D-83 (`foundations/decisions.md:1166-1179`), D-95 (`:1373-1384`), invariant `mutation-test-selection`, `foundations/part_map.md:82`, `guidelines/testing.md` "Test files in the gate" and the `browser-view` paragraph, `scripts/stryker/parallel-tap-runner.mjs:1-3`, `stryker.config.json`, `tests/mutation-test-runner.test.mjs` (its two quotations of D-94 still stand in it), `tests/quality/test_mutation_test_selection.py`.
- Only named, outside the product: `.the-way/task-cycle/change/SKILL.md` section 2 (author does not mutate in the head where the tool is adopted) and WAY-253.
- Repeats of code taken over: none.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md`'s foundation files: `elements/decisions/template.md` (binding sentences, relations, verification), `elements/decisions/skill/SKILL.md` and `decide_entry.md`, `elements/environment-facts/template.md`, `skill/SKILL.md`, `draft.md`, `write.md` — to write the entries.
- `.the-way/product-guidelines/testing/template.md` (mutation rule) and WAY-252, WAY-254 — to see what the departure departs from.
- Product code and test fixtures behind the four gaps: `waited-things.ts`, `game.ts`, `judging.ts`, `program.ts`, `run.ts`, `pieces.ts`, `camp-fixture.mjs` and the consumers of backpack pieces, searched.
- The installed `@stryker-mutator` package and four source files of StrykerJS — how `--testFiles` acts.

## Working copies

`.runs/author/` in the worktree (probe scripts, logs, the four fetched source files): removed by its full path. Kept in `reports/`: `author-breaks.py`, `author-breaks.txt`. `.runs/stryker/` and `.stryker-tmp/` are the tool's own.

## Unread material

`.the-way/elements/decisions/skill/SKILL.md` and `decide_entry.md` read from the "Draft" section and whole respectively; `decisions/skill/read.md`, `elements/common/rules.md` and `way_of_working.md` not read; `elements/decisions/template.md` read by sections. All the dispatch's own reading was read.

## Searches not found or unclear

- Unclear: task point 1.1 ("before moving such code") against 1.3 ("once a request, at the review of the whole change") — see the first choice.
- Unclear: D-73 "bez zmiany" against its "only the departures of" list — see concern 1.

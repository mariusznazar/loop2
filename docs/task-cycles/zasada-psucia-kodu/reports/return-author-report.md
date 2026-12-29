# Return step — zasada-psucia-kodu

**Status:** done

Range compared: `aa9dd939f..8538673b7`. Commit of this step: `8a700b9c5`.

## Corrections made

- `foundations/decisions.md`, D-94 *Verification*: the unchecked part now also names how often the run is made and what a run that does not fit leaves out, reports and breaks by hand. The binding sentences are unchanged.
- `tests/sim/waited-things.test.mjs` (two new cases) and `tests/sim/whole-take.test.mjs` (the new case): each gained its `decision:` line (D-244 twice, D-179 once). I missed them when I wrote the tests.

## Settlements and their places

The task's *Settlements to record* reads `none`, and it has no projected entry. What the change writes:

| Settlement | Place | Mark |
| --- | --- | --- |
| When, on what, how often, how long, and that the result is no merge condition (task point 1) | D-94, binding sentences; the rule "Mutation testing" of `guidelines/testing.md`; `README.md:111` | the cycle's |
| loop2 departs from WAY-253 (task point 2) | D-94, third paragraph; *Relations* `narrows D-73` | the cycle's |
| The command (task point 3) | `guidelines/testing.md`, "Mutation testing" | no entry (guideline) |
| Who runs the tool before a move of code (a choice that binds) | D-94, second paragraph | the cycle's |
| How `--testFiles` limits the run | `foundations/environment_facts.md`, `stryker-test-file-limit`, named in D-94 *Based on* | the cycle's |

The two entries' meanings in English and Polish, and the changed pair of examples word for word, stand in `author-report.md` and still hold.

- No glossary term: the change uses no word in a new meaning.
- No new environment fact. The guideline also says the tool takes every configured test file where no `--testFiles` pattern matches. I read that in the installed package (`testFilesProvided`); no decision or invariant rests on it, so it gets no fact.
- Part map: no file added, moved or removed.
- No invariant written; `mutation-test-selection` is unchanged and still matches `stryker.config.json`.

## Parts and their checks:

D-94, the only decision whose binding sentences the change alters:

| Part | Held by |
| --- | --- |
| StrykerJS for simulation, without a type-checking plugin | unchecked |
| Run on a changed rule of the game and before rule code is moved; data, texts and screens alone bring none | unchecked |
| Altered statements whole, the test files that concern them, the moved code before a move | unchecked |
| Once a request by the reviewer of the whole change; the mover before a move | unchecked |
| At most 15 minutes with the initial run; dangerous places first, the report of what was left out, breaking by hand | unchecked |
| Guidance, no merge condition, no human agreement, no "Needed from you" | unchecked |
| Departure from WAY-253 | unchecked |
| One pattern takes in the simulation tests except `rules.test.mjs` (sentence reworded only by its neighbours) | invariant `mutation-test-selection` |
| Initial run limit of 60 minutes; range written `<from>-<to>`; browser-view joins on a defect | unchecked |
| Initial run takes several test files at once | test with a line `decision:` in `tests/mutation-test-runner.test.mjs` |
| A mutant meets its test files in the runner's order | test with a line `decision:` in `tests/mutation-test-runner.test.mjs` |

## Checks

| Command | Result |
| --- | --- |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/waited-things.test.mjs tests/sim/whole-take.test.mjs` | 0, 23 pass |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |
| Prettier `--check` on the two tests | 0 |

Not run: the full gate (CI does it) and the mutation tool (no line of product code changed).

## Other places that state what changed

Searched `Needed from you` and `testFiles` over `git ls-files` without `.the-way`, on top of the search in `author-report.md`. Nothing further says otherwise.

## Working copies

None made in this step; one build log under `.runs/` was removed.

## Unread material

`return_step.md` read whole. `foundation_step.md` was read whole at the start and not changed since.

## Searches not found or unclear

none

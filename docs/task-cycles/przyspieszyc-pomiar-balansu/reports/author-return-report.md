Status: done

# Return step of the one author — task `przyspieszyc-pomiar-balansu`

Worktree `the task worktree`, branch `task/przyspieszyc-pomiar-balansu`, head `60bc339d` (reviewed, `PASS`). `return_step.md` and `foundation_step.md` read whole. **No commit**: the comparison below found nothing that no longer matches; the head stays `60bc339d`.

## Comparison of the foundation with the code

| Entry or place | What I compared | Verdict |
|---|---|---|
| D-488 (written by the change, row 1) | Binding sentences against `usesEveryRule` and `rulesLine` (`balance/progression.mjs`): the check reads the program's content and the ranks `skillsFor` buys from the map's `practiceIn`; one line under the second table always, with the maps checked, the maps failed and their names, no branch or skill named; checked for each map of the second table (the requested maps), with or without `--tuning-seeds`. *Verification* `tests:` against the test "a map fails where its best program has a rule whose action a branch opens…" and its two `decision:` lines. The pair: "whether or not that rule fires" — no test makes a rule fire and asserts the verdict; "the line naming „Ucisk” or „Opatrywanie małych ran”" — the D-488 test anchors its regular expressions at the end of the line only, and the D-428 test of names reads a text in which no map fails, so no test holds it. | matches; the pair holds only parts no test holds, so it stays as it is |
| D-438, D-448 | The two conditions and their readings unchanged; `--tuning-seeds` measures the maps before on `--seeds` and the tuned map and its opener with the same characters, both maps of the D-448 comparison with the opener's character, on the same seeds. D-438's "can be solved … one of the seeds 1 to 500" is the reading of the full run, which the skill keeps as the run that decides (a tuning run is a reading while tuning). | matches |
| D-449, D-379, D-427, D-428 | No number of a map, curve, price or reference program changed; programs read from `tests/sim/reference-programs.mjs`; tables still name programs by labels alone. | matches |
| D-429, invariant `balance-instrument-file-writes` | `balance/stock.mjs` and the changed files write no file; `cli.mjs` alone writes the `--out` file (the invariant's test passed after the change). | matches |
| D-468 | The comparison's rows are those of the wall's check, on its seeds — with `--tuning-seeds`, the rows of the measurement on those seeds, the stock from the same candidates. | matches |
| D-477 | Binding: for each candidate, runs from an empty chest until the list is held or the bound; the attempt holding the whole list in the fewest runs; fed attempts only where none completes it. `stockAttempts` keeps each list's attempt at the run where it first holds the list (one line of runs serving every list) and `fedAttempts` runs the fill-and-candidate part once for lists whose own items are alike, then each list's closing fill; the tests of several lists hold that each stock is the one its list gets alone. | matches |
| D-483, invariant `balance-instrument-threads` | Default number of threads, `--jobs`, the warning and the line of threads unchanged; the pool now ranks chunks and counts the stock attempts, the result the same on any number of threads (the invariant's test, now with the stocks in the pool, passes). | matches; D-483 unchanged, so no change of the default |
| Invariants `instrument-game-agreement`, `balance-instrument-repeatability` | Map runs still stepped through the game's functions; no clock or random source in `balance/stock.mjs`. | match |
| Part map `balance-tools`, `agent-workflow`, `simulation`, `product-foundation` | `balance/stock.mjs` under `balance/**`; skill copies under `.claude/**` and `.agents/**`; `src/browser/sim/skills.ts` under `simulation`; D-488 under `foundations/**`. The descriptions of the parts say nothing the change altered. | matches |
| `guidelines/coding-balance-instrument.md` | The table of the kind lists `balance/stock.mjs` as a copy. | matches |
| Glossary | The change uses "stock", "rung", "overlay", "character built for the map" as before; "tuning seeds" is a flag's plain name, no term in a special meaning (WAY-95). | no entry |

Search by the names and words the code adds (`git ls-files -z -- ':!.the-way' ':!docs/task-cycles' ':!foundations/decisions.md' | xargs -0 rg -n -U -i 'tuning-seeds|usesEveryRule|stock\.mjs|stockAttempts|fedAttempts?\b|two\s+tables|programs\s+of\s+a\s+map\s+all\s+at\s+once|marked\s+`first`|stockOnMap'`, and `rg -n -i 'tuning|progression\.mjs|stock\.mjs|stockAttempts|fedAttempt|usesEveryRule|programStock|threads\.mjs|seeds 1 to 100|skillBonus' foundations/ guidelines/ AGENTS.md src/browser/AGENTS.md`): every hit states what holds today — the skill's flag, rung and timing text, `cli.mjs`'s usage and refusal, the code and its tests, the guideline's table; no foundation entry names `balance/progression.mjs`'s stock code or the removed `stockOnMap`; the hits of "tuning" in the decision log are other senses (tuning a program, retuning a map) in *Rationale* and *Rejected*. Two test names say "under its two tables" (`tests/balance/progression.test.mjs:1017`, `tests/balance/cli.test.mjs:758`): the third table still stands under the two tables, after the line, so they stay true.

## Settlements and choices, and where each went

- Row 1 (the third condition and its line) — **decision D-488**, section "Balance measurement", written in the foundation step; unchanged here.
- Row 2 (a full measurement before the merge of a change of practice, branch prices, healing or reference programs) — **the skill `loop2-balance`, both copies, section "Changes that need a full measurement before the merge", and `AGENTS.md`**; no entry, as the row's *Goes to* gives.
- The tuning method of point 4 (`--tuning-seeds`: the maps before on `--seeds`, the tuned map and its opener on the tuning seeds with the full run's characters) — a choice that binds after the merge; by the decisions template's "Where it goes", question 1, it is an instruction for how an agent tunes a rung: **the skill, both copies, section "Adding a rung of the ladder and checking it"**, with the flag in "Flags"; its behaviour is held by the tests of `--tuning-seeds` in `tests/balance/progression.test.mjs` and `tests/balance/cli.test.mjs`. No entry.
- The ways of speed (shared stock runs, grouped fed attempts, the opener's measurement with the counting programs, ranks of chunks, `skillBonus` without a list) — no choice that binds after the merge: the result is the same to the character, which the invariant `balance-instrument-threads`, the tests of several lists and the full run b hold; no entry.
- The empty line before the line of the check — a form of Markdown (a line right under a table reads as its row), not a choice of the product; it goes to the request's description, as the coordinator gave.
- Environment facts: the change rests on no source outside the product that the foundation does not hold (the speed figures are the product's own measurements, in the skill's "Timing" with their conditions). None written.
- Projected entries: none (the task is independent of a project).

## Checks

Nothing changed in this step, so no check ran again; the checks of the fix stand (`author-fix-report.md`): balance tests 202 pass, simulation tests 1672 pass, typecheck, eslint, prettier, size rule, `foundation_check.py` (0 errors) and `check_instructions.py` (0 errors), all exit 0. No full measurement and no gate on my system, as the handoff gives.

## Unread material

- `reports/review-whole-report.md` and the review of the fix: not read (the handoff names N-1, which is not mine).
- Decisions outside the ten the handoff names and those my searches found: not opened.

## Searches not found or unclear

none

## Working copies

None made in this step; `.runs/author/base` was removed in the fix (`git worktree remove --force`, then `git worktree prune`). `.runs/author/` keeps the scripts and logs of the work.

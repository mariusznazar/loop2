# Fix of the review of the whole change: zaklinanie

## Status

Done. Every finding of `review-whole-findings.md` is fixed; none is contested. Not pushed.

## Commits (on top of `ba38a4b0`)

- `db3f8dfc` test: :white_check_mark: mutate with the tests of enchanting and hold the hour of „żar” and „szron”, „Kontra”, the refusal of „Szron” and a held grip
- `e4fc7214` docs: :memo: bring the comments on enchanted things and the count of reference programs up to date
- `d7a70219` docs: :memo: name in each Verification what the tests of enchanting hold

## Files changed (added / removed lines)

| File | + | - |
| --- | --- | --- |
| `stryker.config.json` | 5 | 0 |
| `tests/sim/completed-understanding.test.mjs` | 2 | 1 |
| `tests/sim/enchanting.test.mjs` | 8 | 0 |
| `tests/sim/weapon-powers.test.mjs` | 32 | 1 |
| `tests/sim/reference-programs.mjs` | 7 | 5 |
| `tests/sim/saved-game-fixture.mjs` | 4 | 3 |
| `balance/progression.mjs` | 2 | 2 |
| `balance/stock.mjs` | 6 | 4 |
| `src/browser/run-screen.css` | 2 | 2 |
| `.claude/skills/loop2-balance/SKILL.md` | 1 | 1 |
| `.agents/skills/loop2-balance/SKILL.md` | 1 | 1 |
| `foundations/decisions.md` | 373 | 153 |

## I1: stryker test list

Fixed. The five test files (`enchanted-piece`, `enchanting`, `enchanting-tree`, `warm-clothing`, `weapon-powers`) are added to `tap.testFiles`. Check: `tests/quality` passes, 103 tests (below).

## Minor 1: Verification of the decisions

Fixed. 26 entries: D-548, D-71, D-58, D-120, D-121, D-144, D-147, D-290, D-306, D-327, D-380, D-450, D-467, D-470, D-471, D-477, D-495, D-496, D-497, D-509, D-582 and D-790 to D-794. Each names what the tests hold; an example pair stays only for a part no test holds. A script check found the file identical between `ba38a4b0` and `HEAD` outside the *Verification* blocks, so no binding sentence, rationale or rejected way changed.

Left as unheld, with a pair:

- D-71: the warmth of clothing standing before the ending action in the step of the body.
- D-120: „żar” and „szron” on a map that suppresses enchanting.
- D-470: an enchanting that chance does not make fail.
- D-791: „Podsycenie” on the burning of a weapon; a waiting weakening at the end of an encounter.
- D-792: the practice of an enchanting whose clothing breaks; the piece lying in the backpack.
- D-793: „Żar w broni” and „Szron w broni” giving no number; the time of an enchanting.

Choice: each changed block is rewrapped whole at 100 columns. Rejected: editing sentences in place, which leaves ragged lines. Cost: a larger diff of `decisions.md` to read.

## Minor 2: comment over `DOCUMENT`

Fixed: the rewrite without a raise now holds only until the change reaches a server, then every change of the shape raises the version (D-206).

## Minor 3: the hour of „żar” and „szron”

Fixed in `tests/sim/enchanting.test.mjs`: the piece is asserted unchanged after 60 minutes and enchanted after 61. With the case of `enchantEmber` removed from `run.ts`, the test fails (actual `ember` 5, expected `flame` 4). With the case of `enchantFrost` removed, it fails (actual `frost`, expected no enchantment).

## Minor 4: comment over `forestClearcutMaker`

Fixed: the fang is for the enchantment of the tunic on Zbocze — grań.

## Minor 5: weapon powers

Fixed in `tests/sim/weapon-powers.test.mjs`. Each break was made by hand in `src/`, built, run and restored:

- New test, „Kontra” carries no power. With a power given at the dodge: actual `flame, flame, flame`, expected none.
- New test, „Szron” is refused while a weapon slows. With slowing left out of the refusal in `program.ts`: actual `strike, frost, frost`, expected `strike, strike, frost`.
- The vacuous assertion now reads `exchanges[3].creatureEffects`. With a second „żar” let through after „płomyk” and its `power` field dropped, the test fails on that line with a `burn` object.

The first break tried for the third point (`powerActed` not set by „płomyk”) failed other tests first and did not show that assertion, so it was replaced by the narrower one.

## Minor 6: held grip

Fixed: `grip` is among the held items. With a held item taken as proof of a crafting in `completed-understanding.ts`, the test fails (actual adds `renew`, `swing` and the condition `worn`).

## Minor 7: comments on `enchanted`

Fixed: (a) the comment over `REFERENCE_PROGRAM_NEEDS`; (b) the comments over `stocksFor` and `stockFor`; (c) the comment over `renderProgression`.

## Minor 8: count of reference programs

Fixed: 47 in both copies of the skill, which stay byte-identical. `Object.keys(REFERENCE_PROGRAMS).length` gives 47.

## Minor 9: comment over `.frame-warming`

Fixed: it names Otulina and worn enchanted clothing too. Comment only, so no check in a browser.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `node --test` on `enchanting`, `weapon-powers`, `completed-understanding` | 0 | 49 tests, before the breaks |
| the breaks above, one test file each | 1 each | as meant; outputs in `fix-whole-breaks.log` beside this report |
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| `node --test` on the three changed test files, `saved-game` and `progression-character` | 0 | 154 tests, 0 failed |
| `prettier --check` on the changed JSON, CSS, `balance/`, `tests/sim`, `tests/balance` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `heavy.py -- python -B -m unittest discover -s tests/quality` | 0 | 103 tests, OK |

Unchecked: `npm test` whole (excluded by the handoff), so the other test files did not run; no full `progression` measurement (excluded; only a comment changed in `reference-programs.mjs`); no Stryker run, so the new list is checked only by the quality test.

## Own-work check

Requirement most likely unmet: a *Verification* naming something no test holds. I read the test text again for „Tańsze zaklinanie”, the line of enchanted things (D-327), the order of reasons (D-380) and the three sentences of the powers (D-147); all match. The other clauses rest on my reading of the tests earlier in this run, partly from a summary of that reading made at a context compaction, not on a second reading; a reviewer should spot-check them.

## Reach beyond the dispatch

None. Every edit answers a finding.

## Working copies

`.runs/fix-whole/` under the worktree held my scripts and logs; it is removed. The outputs of the breaks are kept as `.runs/task-cycles/zaklinanie/reports/fix-whole-breaks.log`. The breaks edited files under `src/browser/sim/` in the worktree itself; each was restored with `git checkout --` of that file, the build was run again, and `git status` showed only my test changes. The foreground call of the first round of breaks passed to the background and ran to its end.

## Other places that state what changed

- Searched `further raise`, `either list may`, `45 programs`, `the one place that names` and comments on the amber frame over the tracked files: no other place to change; the matches left are unrelated or already right.
- Searched `no test holds` near enchanting words in `foundations/` and `guidelines/`: the only matches are the unheld parts named under Minor 1.

## Defects left uncorrected

None found.

## Unread material

- `plan.md` of the task.
- Guidelines `coding-simulation-module.md` and `coding-content-data.md` (no file of those kinds was changed).
- Of the test files and of the foundation, only the parts the findings touch.

## Searches not found or unclear

None.

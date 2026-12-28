FAIL 7fd82ab5549667f9e947aef369dca952a2772143

Review of the whole change, range `e3bcef95774a12db03308b86aac9283b74fcfbce..7fd82ab5549667f9e947aef369dca952a2772143`.

## Findings

### Critical

None.

### Important (blocking)

1. **The part "the campfire and the furnace appear and go at once" of D-1012 is written by this change and held by no test, and its *Verification* does not name it as unchecked.**
   - Place: `foundations/decisions.md`, D-1012 (new, from line 14754), the end of the first binding sentence and *Verification*. Slice: none.
   - What is wrong: *Verification* names one unchecked part only, that a prop on its way looks neither darker nor lighter on the drawn canvas. The tests of the fire and the furnace read either a first draw or a change between two burning fires (`tests/view/scene-timeline.test.mjs`, the smaller flame). None reads a state with a campfire or a furnace after one without it, or the other way round.
   - Why it matters: WAY-419 grades this Important. The part reads as checked. The props now fade right beside the fire, so a later change that lets the fire fade like a prop would pass every test of the scene.
   - Evidence: I altered the built code in a copy so that a campfire or a furnace that comes in a later reading fades in over 300 ms. The probe showed the campfire at opacity 0, 0.25 and 1 at 0, 75 and 300 ms after the reading; the unaltered build showed 1, 1 and 1. With the alteration, all 902 tests of `tests/view/scene*.test.mjs` and `tests/view/run-screen*.test.mjs` passed, exit code 0.
   - Limits of the evidence: the probe drew the campfire only, though the alteration covers the furnace too. The going of either was not altered; that no test holds it comes from reading and searching the tests. The other files of `tests/view` were not run against the alteration.
   - Input and commands: `mutate-fire.mjs` and `probe-fire.mjs` beside this report. In a built copy at `.runs/review-whole/head`, with both files in `.runs/review-whole/`: `node ../mutate-fire.mjs dist/browser/view`, `node ../probe-fire.mjs`, `node --test --test-concurrency=2 "tests/view/scene*.test.mjs" "tests/view/run-screen*.test.mjs"`.
   - The code itself does what the sentence says; only the check, or the mention that there is none, is missing.

### Minor

None.

### Out of scope

None.

**Declined to judge:** none.

**Parts neither checked nor named:** D-1012, "the campfire and the furnace appear and go at once" (finding 1).

## Checks

**Checks the product gives this review:**

- Mutation testing with StrykerJS (`guidelines/testing.md`, D-94): run on the one function of the simulation with a changed line, `stockHere`. `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate "src/browser/sim/program.ts:380-384"`: exit 0, 7 mutants, 7 killed, none survived. `src/browser/sim/data/scene.ts` changes a comment only, so it was not mutated. Two files at once in place of the configured four, for the rule of two processes on this computer.

Other checks run:

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py e3bcef95774a12db03308b86aac9283b74fcfbce 7fd82ab5` | 0 | 21 files, 26926 to 27454 lines |
| `git diff e3bcef95 7fd82ab5 --check` | 0 | nothing reported |
| `npm ci` (in the copy) | 0 | |
| `node scripts/build.mjs` (in the copy) | 0 | |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 | 2 tests passed |
| `node --test --test-concurrency=2` on the eight changed or new test files of the scene | 0 | 284 tests passed |
| `node ../probe-gather.mjs` (`probe-gather.mjs` beside this report) | 0 | „Zbierz” at 1×, 4× and 16× with 1, 2 and 3 sticks: no reading shows a movement of gathering on a tile that no longer holds a stick |

`probe-gather.mjs` also tried „Obchód”, but the character only waited there, so the probe says nothing of „Obchód”.

Two pictures of the author's walk in the browser were looked at (the scene by tile at the computer's width, and a phone half way through a change). They show props half visible during a change, and different props on different tiles.

Checks not run:

- `npm test`, the full gate: the handoff leaves it to CI. The result of CI was not looked at.
- The other files of `tests/quality`, and the tests outside those named above.
- The game in a real browser: not run by me; the walk is the author's claim, seen here in two pictures only.
- Not observed by anyone, as the author's report says: in the browser, the renewal of a stock, a death and a solving, a campfire or a furnace beside a changing prop, and „Przywołaj”.

Checks longer than 15 minutes: none. StrykerJS took 11 minutes 16 seconds.

## Reaches beyond the dispatch

- `npm ci` read the npm registry, and making the copy's `.the-way` ran `git submodule update --init`.
- The two pictures were fetched from the public address on `raw.githubusercontent.com` where the author put them.
- Larger runs went through the shared queue `<main checkout>.runs/heavy/heavy.py`.

## Working copies

- `.runs/review-whole/head`, a worktree of 7fd82ab5 with `.the-way` and its own dependencies: removed with `git worktree remove --force`, then `git worktree prune`. The altered build stood only in its `dist`.
- The logs, the index and the two pictures in `.runs/review-whole` were removed with the folder. The three probe files are kept beside this report.

**Unread material:** 40 decisions of the index had their binding sentences given whole, and those were read; 491 were given by heading. Of the headings, the output cut the last part of the list (after D-337), which was searched by word and not read in order. Of the decisions touched or relied on, D-316, D-1012, D-555, D-314, D-373, D-720, D-622, D-365, D-554, D-67, D-84 and D-78 were read with their *Verification* and rationale, some with long lines cut. D-601 was not read. Of the invariants, only `scene-picture-coverage` was read whole; the rest were searched by word. The glossary was searched by word. The part map's entry of `simulation` was not read.

**Searches not found or unclear:** a search of `src`, `tests`, `.claude/skills` and `README.md` for a sentence that still says every resource of the map stands in the scene found none; it was by a few wordings, so another wording could have been missed. A search of the scene's tests for a campfire or a furnace that comes or goes between two readings found none.

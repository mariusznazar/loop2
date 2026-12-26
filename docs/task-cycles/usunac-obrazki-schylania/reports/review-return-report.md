FAIL 55dd5d9e0386a49a43c00e536ea0a3520702fd2d

Review of the return step, range `30c7237c..55dd5d9e` (one commit).

## Findings

### Critical

none

### Important

**1. D-539 loses the only check of "never by the build".** Blocking, within the task (D-539 is an entry the task changes).

- Place: `foundations/decisions.md:6138-6140` (*Verification* of D-539).
- What is wrong: the step removed the violating example "a script that joins parts run by the build of the application". The binding sentences say of both scripts "run by hand before the commit and never by the build". No invariant and no test holds that part, and *Verification* does not name it as unchecked. The tests at `tests/mage-sprites.test.mjs:582` and `tests/craftsman-sprites.test.mjs:157` quote the whole sentence in their lines `decision: D-539`, but they only run the script on a copy and compare its pictures with the committed ones. They never look at the build. The return report says so itself under *Choices*.
- Why it matters: WAY-419 and section 3 of the review method grade as Important a part that the base gave a pair and the change leaves with no invariant, test or pair. The template of a decision keeps the pair for "the part no test holds", so a line that quotes a whole sentence does not make every part of it held. A later change that runs the joining in the build would pass the gate's relevant tests, and a reviewer would have nothing to compare it with.
- Evidence: probe `reports/review-return-probe-build.py` makes `scripts/build.mjs` run both scripts. With it, both tests that carry the line `decision: D-539` for this sentence pass (56 of 56 and 7 of 7), as do `test_application_build_output.py`, `test_sprite_file_content.py` and `test_application_build_drawings.py`.
- Limit of the evidence: the container tests were not run on the probe. By reading, `Dockerfile` does not copy `assets/sprite-sources/`, so an image build would fail for the missing materials. That is a side effect which one more `COPY` line removes, and it holds nothing of D-539.
- Fix: put the example back and name "that the scripts are never run by the build" among the unchecked parts, or write a test that holds it.

**2. D-710 loses the only check that a movement is written once for every archetype.** Blocking, within the task (D-710 is an entry the task changes).

- Place: `foundations/decisions.md:14828-14829` (*Verification* of D-710).
- What is wrong: the step removed the whole pair ("a blow of a new action written once in the data of movements, for every archetype" / "a movement written once for the mage and once for the craftsman"). The report says tests hold the first sentence. They hold only parts of it:
  - `tests/view/scene-figure.test.mjs:692` shows that one made-up description can move each figure. It does not look at the game's movements.
  - `tests/view/branch-fight-movements.test.mjs:13` shows that "Rzuć" and "Kopnij w łapę" have a described movement no other row repeats. It names no archetype and covers two actions.
  - Neither fails when the game gives the craftsman a movement of its own, and *Verification* does not name that part as unchecked.
- Why it matters: this is the case WAY-419 names as an example, a return step that removes the whole pair while no test holds one part the pair held. It is also the main point of the decision: a new character takes the movements with none written anew.
- Evidence: probe `reports/review-return-probe-movement.py` is the removed violating example written as code. It adds a second description of the blow, `strikeCraftsman`, with its own beat, and plays it for the craftsman alone. The game builds (exit 0) and all of `tests/view/*.test.mjs` with `tests/ready-hands.test.mjs` pass, 4134 of 4134, both tests above among them.
- Fix: put the pair back and name "that no movement of the game is written separately for one archetype" as unchecked, or write a test that holds it.

### Minor

none

### Out of scope

none

## What was checked and holds

- The new name of the test in `tests/mage-sprites.test.mjs:538` is true: the case passes `surplus`, an argument the script does not know. No assertion changed. The like-named test in `tests/craftsman-sprites.test.mjs` stays true, since that script takes no argument.
- The binding sentences, *Rationale* and *Rejected* of D-539 and D-710 match the task's *Decisions in play*: the sentence on the sheet of bending, "bending" and the passages the task names are gone.
- Unchecked parts still named: which picture code the scripts join with (D-539); that gathering uses no sheet while standing, running and dying stay on the sheets (D-710).
- Repeated search for `bend` and `schyl` in the foundation, guidelines, README, source, scripts, tests, the `.claude` skill and the materials: the hits are the ravine, the heat that bends the landscape, a player's posture in "Eksploruj" and the *Rationale* or *Rejected* of decisions, which stay (WAY-420). None states the sheet of bending as current. The hits in `tests/deploy/test_loop2_backup.py` and `tests/view/scene-stage-weather.test.mjs` I judged by file name alone.
- No invariant test changed in the range. No reserved choice. No screenshot committed. No code written to satisfy a test.
- Trust boundary `assets/sprites/**`: the range touches no file there and no code that reads one. Over the whole branch (`e0543db6..55dd5d9e`) git shows two deletions there and no other change, so every other file is byte-identical. Files from outside with crafted content are refused by `test_sprite_file_content.py`, which passed; it ran on a tree with the first probe in place, which does not touch that check.
- The walk: none is right, since the range changes nothing a player sees.

## Declined to judge

none

## Checks

Node tests ran as `npm test -- <file>`, Python ones as `python -B scripts/test.py <file>`, through `heavy.py` unless noted.

| Check | State | Exit |
|---|---|---|
| `tests/mage-sprites.test.mjs` | head | 0 (56 pass) |
| `node --test "tests/view/*.test.mjs"` (not through `heavy.py`) | head | 0 (4130 pass) |
| `tests/mage-sprites.test.mjs` | build probe | 0 (56 pass) |
| `tests/craftsman-sprites.test.mjs` | build probe | 0 (7 pass) |
| `tests/invariants/test_application_build_output.py` | build probe | 0 (9 tests) |
| `tests/invariants/test_sprite_file_content.py` | build probe | 0 (6 tests) |
| `tests/invariants/test_application_build_drawings.py` | build probe | 0 (14 tests) |
| `npm run build` | movement probe | 0 |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/ready-hands.test.mjs"` | movement probe | 0 (4134 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | head | 0 (0 errors) |
| `prettier --check tests/mage-sprites.test.mjs` | head | 0 |

- A first run of the two sprite tests through `scripts/test.py` directly exited 1 with `KeyError: 'npm_execpath'`, before any test ran. That was my wrong command; the rows above are the rerun through `npm test`.
- The run of `tests/view` on the head did not go through `heavy.py` and set no limit of concurrency, against the machine limits of the handoff (at most 2 test processes). It ended without trouble.
- Not run: the full gate (the handoff forbids it), and the container tests on the build probe (the finding does not rest on them).

No check ran longer than 15 minutes.

To repeat a probe: in a directory that holds a worktree of the head named `head`, with `.the-way` populated and `npm ci` done, run the probe script, then the commands above in `head`.

## Reaches beyond the dispatch

- WAY-419 in `.the-way/foundations/decisions.md` and "Verification" of `.the-way/elements/decisions/template.md`: the rule on removing a pair and its grade.
- The tests carrying lines `decision:` for D-539 and D-710, and `src/browser/sim/data/movements.ts`, `movements-fight.ts`, `src/browser/view/scene-movement.ts`, `scripts/build.mjs`, `Dockerfile`: to see what holds the parts.
- The diff of the branch before the range, for scripts, assets and foundation: context.

## Working copies

`.runs\review-return\` held the worktree `head` (with its `.the-way` and `node_modules`), the two probe scripts and logs. The worktree was removed with `git worktree remove --force` and `git worktree prune`, and the directory was deleted. The probes stay in `reports/`.

## Unread material

none

## Searches not found or unclear

- No test or invariant found that watches whether the build runs a joining script, or whether the game has a movement for one archetype alone.

PASS c61989b7e09d17689b946bc8c8a35de73500fa7d

# Review of slice 10, range `042656b2..c61989b7`

One commit, one file: `tests/invariants/test_sprite_file_content.py`. No blocking finding, 2 Minor.

The slice does what its *Goal* says. The test carries `invariant: sprite-file-content`; `npm run build` and `npm run drawings -- --build-only` refuse the probes and name them; the variant picture is refused. Red runs I repeated myself: drawings check out, 2 failures; variant check out, 1 failure. The build's red run is the executor's (`.runs/executor-10/red-build.log`), which I did not repeat. Crafted input at both boundaries let nothing through, so leaving `scripts/` unchanged is right.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The variant test can pass with the picture check gone.** `tests/invariants/test_sprite_file_content.py:105-119` asserts only a non-zero exit and that the output holds the file name. For `picture.png`, any other refusal of that path satisfies both, because `scripts/drawing-variants.mjs` puts the full path into every refusal. Shown: with `checkPng(bytes, path);` removed and the dust's part renamed in the data (`dust: ["picture"]` to `dust: ["cloud"]`), all 4 tests pass (`review-10-red.log`, last case; `review-10-probe.py red`). The test holds today. The comment at lines 43-44 claims a property that nothing asserts. Possible fix: for `picture.png`, also assert `pixels alone` in the output (the upper-case probe is refused by another message, so assert it per case).

2. **The test names `npm run build` and runs `node scripts/build.mjs`.** `tests/invariants/test_sprite_file_content.py:64,81`, with the docstring at line 1 and the invariant both about `npm run build`. `package.json:11` makes the two equal today. A later change of the `build` script that dropped or bypassed the check would leave this test green. The drawings tests go through `copy.npm`. The lines are older than the slice, but the slice makes this file the permanent test of the invariant. Possible fix: `copy.npm("run", "build", ...)`.

## The removal of an earlier `dist/drawings/` (the executor's point)

Not a finding. Item 10 of the task and the slice's *Goal* ask for a refusal that names the file, and both hold. Spec decision 10 says the check comes before either command writes anything: `checkSpriteFiles` is the first step of `writeDrawings` (`scripts/drawings.mjs:142`), before the compiler and every copy, and a removal is not a write. What is removed is the command's own earlier output, which the same command rebuilds. The file's header states the rule ("A command that stops leaves no dist/drawings/"), which also keeps an outdated page from being copied to the lab. The game's build is stricter (it checks before removing), and nothing requires the page's command to match it.

## Declined to judge

- `guidelines/testing.md` (lines 11, 157, 212, 226-227, 465-466) still states the deferral of D-273 that the third bullet of item 10 says ends. After this slice it contradicts D-273, the invariant's `test` method and this test. It is inside the task and outside this slice's *Change*; I could not read the plan to see which step holds it. **The orchestrator should confirm one does**, or the whole-change review will meet it.
- `copySpriteFiles` copies only lower-case `.png` while the check covers any case (`scripts/static-files.mjs:62-69`): a valid `X.PNG` passes and is not copied. Nothing unchecked leaves the repository, and the slice did not change it; outside the slice.
- A `.png` in a subfolder of `assets/sprites/` is neither checked nor copied by either build (both list the directory without recursion). It does not leave the repository through them; outside the task's refusal of files the builds take.
- The full `foundation_check.py` reports 2 errors: `application-build-drawings` and `drawings-server-access` read `test` and no test cites them. Neither is this slice's invariant.

## Checks

- Focused test, `python -B tests/invariants/test_sprite_file_content.py` in a detached worktree of the head: exit 0, `Ran 4 tests in 72.119s OK`. I ran the file directly, not through `npm test -- <file>`.
- Same, `checkSpriteFiles` removed from `scripts/drawings.mjs`: exit 1, `failures=2` (both sprite probes of the drawings test).
- Same, `checkPng` removed from `scripts/drawing-variants.mjs`: exit 1, `failures=1` (`picture.png`).
- Same, check removed and the dust's part renamed: exit 0 (finding 1).
- Crafted input (`review-10-probe.py crafted`, `review-10-crafted.log`), every case exit 1:
  - in `assets/sprites/`, at both builds: bytes after IEND under `.PnG`, bytes after the zlib stream, `iCCP`, a private chunk, a file named `.png`, a directory named `probe-dir.png` (this one stops with `EISDIR` and no name; it is no file);
  - at the drawings build: bytes after IEND in a variant picture, `picture.PNG`, a stray file at the top of `assets/sprite-variants/`.
- Clean `node scripts/build.mjs` in the same worktree: exit 0. With `probe-x.PNG`: the build and the drawings command both name it (the log's `[]` for the build is only my filter on the word `Error`).
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, `0 errors`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors (under Declined).
- `ruff check` and `ruff format --check` with `ruff.toml` on the test file: exit 0 both (ruff from the main checkout's `.runs/quality-venv`, read only).
- Invariant and decisions against the code: `sprite-file-content`, D-271 and D-273 agree with what the two builds do.
- Walkthrough: the executor's "not applicable, test file only" agrees with the diff.
- Not run: `npm test` (CI's run, per the dispatch).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/drawings.mjs`, `scripts/static-files.mjs`, `scripts/png-check.mjs`, `scripts/drawing-variants.mjs`, `scripts/build.mjs` (matching lines), `package.json` (script lines): the callers of the checks the test holds.
- `foundations/decisions.md`, D-600 (its first lines): to see whether it settles what a refused build of the page leaves.
- `tests/invariants/loop2_invariant_support.py:325-440`: the rest of `TreeCopy` and its users.
- `git grep`-style search for `D-271`, `D-273` and `assets/sprites` over `guidelines/`, `foundations/`, `scripts/`: the other places that state the deferral.

## Working copies

- Detached worktree `.runs/review-10/wt` of `c61989b7`, with a junction to the task worktree's `node_modules`. The junction was removed first (the target stayed), then the worktree with `git worktree remove --force` and `git worktree prune`. Its `.the-way` was not populated: none of the checks run in it needs it.
- `.runs/review-10/probe.py`, `red.log`, `crafted.log`: kept beside this report as `review-10-probe.py`, `review-10-red.log`, `review-10-crafted.log`; the originals removed. To run the probe again, put it beside a worktree of the head named `wt` with `node_modules` linked.
- The test's own `TreeCopy` directories are its own files and are removed by it.

The reviewed worktree's tracked files and branch were not changed.

## Unread material

None of the dispatch. The plan's section, the passages of the spec and the task, D-271, D-273, `sprite-file-content`, the three guideline files and `loop2_invariant_support.py:252-332` were read whole.

## Searches not found or unclear

- Which later step removes the D-273 deferral from `guidelines/testing.md`: not visible to this review.

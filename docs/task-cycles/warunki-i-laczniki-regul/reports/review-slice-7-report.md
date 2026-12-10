PASS 0735066e5b3c97db4a740e17e81d6381d410e180

# Review of slice 7 — the saved game's version rises (fc2e8aea..0735066e)

Range: commits 3e848792 and 0735066e. `git rev-parse HEAD` in the reviewed worktree gave
0735066e5b3c97db4a740e17e81d6381d410e180, the head given. The branch has no remote ref (`git branch -vv`,
`git for-each-ref refs/remotes`): nothing was pushed.

Verdict: no blocking finding in the range. Six Minor findings; one Important finding outside the
reviewed range (out of scope for this review, but it will fail the full gate — see the last section).

## Risks of the slice

### Operation that cannot be undone — only prepared

- The range changes `SAVED_GAME_VERSION` from 20 to 21 (`src/browser/sim/saved-game.ts:133`) and the
  history comment above it (`saved-game.ts:129-131`); nothing else in `src/`. No file of `src/server/`,
  `deploy/` or `.github/` changed; `src/server/` does not mention the constant. The branch is not
  pushed. The discard of version-20 saves happens only when the merge deploys (D-206), and the
  executor's report states that for the request, as the slice asks.

### Trust boundary — crafted input

- `saved-game.ts` reads every program, the copy and its base through one function, `program`
  (`saved-game.ts:310-319`, `copy` at `saved-game.ts:1291-1309`), which calls `checkProgram` and
  `matches`, turning only `ProgramCheckError` into a refusal. The check of a list
  (`src/browser/sim/programs.ts:216-239`) checks the depth before it reads the parts, so no value takes
  it deeper than `CONDITION_DEPTH_BOUND` (`programs.ts:196`).
- The crafted cases the slice names stand in the `CRAFTED` table (`tests/sim/saved-game.test.mjs:4461-4496`):
  an empty list, a top list of one condition of the closed list, a connective outside the data, a
  kind off the closed list in a list, a bracket of no part, a part that is no condition, a list 101
  deep and one 100000 deep; each goes through `assertRefused`, which also asserts no throw
  (`saved-game.test.mjs:2358-2364`). The bound 100/101 has its own case (`saved-game.test.mjs:2944-2965`).
  The hostile-value sweep (`saved-game.test.mjs:6170-6214`) now walks a document whose programs,
  loop, copy and base hold lists, so every place of a list gets every hostile value.
- The reader (`src/browser/sim/previous-programs.ts`, unchanged) reads a document of each version 1 to
  21 (`tests/sim/previous-programs.test.mjs:358-420`); a program over the bound is skipped and named,
  one 100 deep read, and one 100000 deep skipped with no throw (`previous-programs.test.mjs:422-466`).
- Mutation probes (`reports/review-7-probes.md`, section "Mutation probes"; script
  `reports/review-7-run-mutants.sh`): accepting an empty list, a top list of one, any connective, a
  bound of 101, or no depth check at all each turns a test of the range red; removing the depth
  check makes the reader test fail with `RangeError: Maximum call stack size exceeded`, which shows the
  100000-deep case does reach the stack. The new reader test, which the executor never saw fail
  (its report, concern 3), is seen failing by mutants M4 and M5.

## Findings

### Critical

none

### Important

none in the range (one outside it, below under "Out of scope").

### Minor

1. **The copy and its base of the version-21 document hold no joined group and no bracket.**
   `tests/sim/saved-game.test.mjs:2189-2229` (`joinedProgram`) joins group 2 only, and the copy and its
   base have group 1 alone; `saved-game.test.mjs:2242-2243` applies it to them. Probe
   (`reports/review-7-probes.md`, "probe-document"): `run.copy.program` and `run.copy.base` hold joined
   rules 1 and 3 and „Mam co najmniej”, but `"list":false,"bracket":false` for their only group. The
   slice's goal asks the document to hold, "in its programs, its copy and its base and the program of
   an earning loop a rule and a group with a joined condition, a bracket among its parts, and a
   condition „Mam co najmniej”". Why only Minor: the copy and the base are read by the same `program`
   function as the program list (`saved-game.ts:1293-1294`), which the programs and the loop already
   exercise with a joined group and a bracket, so no behaviour stays unchecked; a later change that
   read the copy by another path would not be caught on a group condition, though. The executor names
   this as its own choice ("Choices made").

2. **The version-20 program is read, not appended.** The slice asks that "a program of a document of
   version 20 is read and appended with exactly its content". `tests/sim/previous-programs.test.mjs:398-409`
   reads version 20 as `LAS` and stops; no `appendPrograms` call follows, unlike the other "read and
   appended" cases (`previous-programs.test.mjs:944`, `:984`, `:1089`). The comment at
   `previous-programs.test.mjs:410-412` speaks of version 20 but stands above the assertion for version
   21. Why only Minor: `appendPrograms` (`src/browser/sim/programs.ts:633-653`) puts the read program into
   the game as it stands, so reading with exact content already decides the appended content. The
   executor's report names "the reader test „Version 20 is read with its conditions as they stand”" as
   meeting settlement 12; no test has that name — it is that comment.

3. **A test comment points at the task, a document outside the foundation.**
   `tests/sim/saved-game.test.mjs:2945`: "The number 100 is the depth bound of the change's task, not a
   sentence of D-491". `guidelines/testing.md:104-105` ("Komentarz testu nie wskazuje dokumentu spoza
   fundamentu"); after the merge "the change's task" names nothing a reader can open. The same bound is
   tested in `tests/sim/condition-tree.test.mjs:151-157` with the D-491 quote alone. Minor: a comment, no
   behaviour.

4. **The reader's hostile sweep does not reach a list of conditions, and the load's sweep does not
   assert that it does.** `tests/sim/previous-programs.test.mjs:1361-1382` sweeps `DOCUMENT`
   (`previous-programs.test.mjs:102-114`), whose programs hold `LAS`, with no list. In
   `tests/sim/saved-game.test.mjs:6173-6193` the list of places the sweep must reach names none inside a
   list, so a later rewrite of `DOCUMENT` without lists would silently drop that coverage. Why only
   Minor: the reader and the load use the same `checkProgram`, and the load's sweep, which does walk
   lists today, fails on any non-refusal error, so a throw inside the list check is caught there.

5. **The trust-boundary rows of `guidelines/testing.md` do not name the new cases of the lists.**
   `guidelines/testing.md:176` adds "od wersji 21 także przypadek „the document of version 20 is
   refused as version, whatever its game holds”" and `:177` "od 1 do 21, a 21 jest bieżącą", exactly
   as the slice gives them. The row of `saved-game.ts` names the `CRAFTED` entries of other features
   (Plecy, maps, hints) but not those of the lists nor the case „a bracket that stands more than 100
   deep is refused whole as shape, one that stands 100 deep loads”; the row of `previous-programs.ts`
   does not name „a program whose conditions stand over the bound is skipped and named, a bracket 100
   deep is read, and nothing throws”, which carries `// invariant: previous-save-programs-reader`. A
   reviewer of a later change of the boundary reads the row to find the direct checks. Minor, since
   the plan prescribed the text added.

6. **The version-21 document does not hold „Mam co najmniej” in its Understanding.** The slice raises
   the version partly because of Slice 2: a save where an ingredient's first piece had come never gets
   „Mam co najmniej” into its Understanding. The document's `understanding.conditions` lacks
   `itemAtLeast` (probe "probe-understanding", `reports/review-7-probes.md`), so no saved-game test loads
   a document holding the condition where the new game puts it (D-386: the load admits every state
   the game makes). The probe shows it loads today, with it in the Understanding and in the discovery.
   `guidelines/coding-saved-game.md:104-106` asks the document of the current version to fill every
   optional branch; this is a value of a list, not a branch, hence Minor.

### Out of scope (outside the reviewed range)

- **Important, outside the range: `tests/sim/craft-and-tend.test.mjs` fails at the head and at the base
  of the range.** The test „the first gathered moss reveals the bandage and „Wytwórz”, and „Opatrz” and
  the condition „Zdrowie poniżej” stay hidden” (`tests/sim/craft-and-tend.test.mjs:809`, assertion at
  `:824`) expects `conditions: []` in the discovery of the first moss and gets `['itemAtLeast']`.
  `npm test -- tests/sim/craft-and-tend.test.mjs`: exit 1, 35 pass, 1 fail at 0735066e, and the same at
  fc2e8aea, so the range did not cause it; `git log -S itemAtLeast` points at dace0726 („add the
  condition „Mam co najmniej” to the data and the simulation”), an earlier slice. Found because
  StrykerJS's initial run stopped on it. The full `npm test` before the request will fail on it; the
  test's expectation or the reveal of Slice 2 needs a decision (D-121 rows of what the first moss
  brings). It is no finding of slice 7.

## Declined to judge

- Whether the program check should refuse a program condition that the document's Understanding has
  not discovered (the executor's "Searches not found or unclear"): the load did not check it before
  this range either; outside the slice.
- The executor's walk with a hand-written version-20 document sent through `PUT /api/saved-game`: it
  shows the page's refusal and the D-206 sentence, not how a real old save reaches the page; the
  executor names that limit and gives the reason. Accepted as it stands.

## Checks run

Focused tests in the reviewed worktree (`npm test -- <file>`, which builds `dist/` first), 13:22–13:24:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 71 of 71 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 23 of 23 |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16 of 16 |
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` | 0 | 3 of 3 |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 | 5 of 5 |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 39 of 39 |
| `npm test -- tests/view/previous-save.test.mjs` | 0 | 46 of 46 |
| `npm test -- tests/invariants/test_program_closed_lists.py` | 0 | 4 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (`.the-way` at c81d2fa3, the pinned gitlink) |

In a detached worktree of 0735066e (and of fc2e8aea for one run):

- Mutation probes M1–M6 (`bash run-mutants.sh`, kept as `reports/review-7-run-mutants.sh`): each exit 1,
  failing as `reports/review-7-probes.md` lists; worktree clean after each restore.
- Document probes "probe-document" and "probe-understanding": `node .runs/review-slice-7/probe-*.mjs`,
  exit 0; input and output in `reports/review-7-probes.md`.
- `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/saved-game.ts:126-133"`
  (`guidelines/testing.md`, "Mutation testing"): exit 1 in 33 s. It instrumented the changed lines with
  0 mutants (the change is a number literal and a comment, which StrykerJS does not mutate), then
  stopped in its initial test run on the failing `craft-and-tend` test above. Unverified as a mutation
  run; with 0 mutants it had nothing to report on the slice.
- `npm test -- tests/sim/craft-and-tend.test.mjs` at 0735066e: exit 1 (35 pass, 1 fail); at fc2e8aea:
  exit 1 (35 pass, 1 fail).
- Not run: the full `npm test` and the full `progression` measurement (the handoff forbids both).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md:9035-9064` (D-491), read whole: the tests of the range quote it and the
  slice's bound rests on it.
- `src/browser/sim/programs.ts:130-269` and `:625-653`: the check of a list and `appendPrograms`, to
  judge the crafted cases and finding 2.
- `src/browser/sim/saved-game.ts:296-338`, `:1288-1309`, `:1870-1939`: how programs, the copy and its base
  are read, for finding 1.
- `tests/sim/condition-tree.test.mjs:135-175`: how the bound was tested before this slice, for finding 3.
- `tests/sim/discovery.test.mjs:1000-1040`, `:1340-1370`: whether any test loads `itemAtLeast` in an
  Understanding, for finding 6.
- `tests/sim/previous-programs.test.mjs:1-420`, `:1361-1395`, and its test names by search; `scripts/test.py`,
  `scripts/test-node-file.mjs`, `stryker.config.json`: to run the checks.
- `reports/executor-7-red-saved-game.txt`, `executor-7-walk-send-v20.js`, `executor-7-walk-console.log`:
  the executor's evidence, to verify its claims.

## Working copies

- `.runs/review-slice-7/` in the reviewed worktree: logs of the focused runs, the foundation check
  log, the two probe files, the mutation script and its logs, the Stryker log, and the detached
  worktree `.runs/review-slice-7/wt` (with a junction `node_modules` to the reviewed worktree's). The
  junction was removed with `rmdir` first (the target stayed intact), the worktree with
  `git worktree remove --force` and `git worktree prune`, and the directory with `rm -rf`. Nothing
  remains. What the report needs is kept in `reports/review-7-probes.md` and
  `reports/review-7-run-mutants.sh`.
- The focused runs rebuilt `dist/` of the reviewed worktree, the product's own build output; no tracked
  file changed (`git status --short` empty).

## Unread material

- `guidelines/testing.md` read whole (lines 172-177 through the diff and line 176-177 rows in full).
  `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`
  read whole. D-206, D-401, D-213 and the invariants `save-version` and
  `previous-save-programs-reader` read whole at the current ranges.
- `tests/sim/saved-game.test.mjs`: the diff of the range whole, and lines 2290-2365, 6170-6230 around it;
  the handoff's ranges 181-343, 2444-2470, 2794-2830, 3060-3075, 5365-5398 and 5936-6071 were not read
  as such, only through the diff and the probes, which import the whole file.
- The task's passages: only the copies in the handoff.

## Searches not found or unclear

- The value 100 of the depth bound stands in no foundation entry (searched D-491 and `foundations/`
  for the bound; only `programs.ts:196` and the tests hold it). The handoff quotes it from the spec's
  Choice „depth bound”.
- No test named „Version 20 is read with its conditions as they stand” exists, which the executor's
  report cites; it is the comment at `tests/sim/previous-programs.test.mjs:410`.

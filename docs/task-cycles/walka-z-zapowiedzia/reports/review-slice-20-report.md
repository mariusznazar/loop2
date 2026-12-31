PASS f7d93ddf0536538819e4b01b179b891edd76df53

Slice 20, range `2fabade20..f7d93ddf0`. No blocking finding.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The test of a map run in a fight carries a run no older game could hold.** `tests/sim/carried-versions.test.mjs:1335-1339`.
   The test puts the finished `lastCombat`, its `result` included, into `activeCombat`, and leaves `current` and `lastCombat` as they stood. In versions 44 to 46 a run in a fight has an `activeCombat` of three keys (`creatureId`, `attackMinute`, `resolveMinute`), `current: null` and a `lastCombat` with `result: null` (`src/browser/sim/types.ts:480-487` and `src/browser/sim/saved-game.ts:1183-1194, 1809-1816` at `089ac980d`; the strict load of that commit refuses the test's shape by its exact keys and by `current !== null`).
   Why it matters: the test would not notice a reader that goes wrong on the real shape, such as one that takes `current: null` or a null `result` for an end.
   Evidence that the code is right all the same: `reports/review-slice-20-probe-fight.mjs` carries the real shape for 44, 45 and 46; each answer equals that of the document with no fight, with nothing lost. Hence Minor. To mend: use the shape of the probe.

2. **D-1244, *Verification*, says „No invariant and no test checks any part of this decision”, which is no longer true.** `foundations/decisions.md`, D-1244.
   `carried-save.test.mjs:181` now holds for whom the sentence is true, and `carried-versions.test.mjs:1306` (with `former-names.test.mjs:489`, older than this slice) holds „Kopnij” in place of „Kopnij w łapę”. The author's report names it as outside *Change*. A reader is misled only into thinking less is checked than is. Slice 21 tests the sentence and its place, so the entry is best corrected there; it must not be forgotten.

Beyond the task: none.

## What was checked against the section

- `fightChanged` (`src/browser/sim/carried-save.ts:83-84, 658-660`): older than 47 and a creature in the Understanding of the carried game. The constant is its own, so a later raise of the version does not show the sentence to players of version 47. No code computes on 46.
- `carried-document-46.mjs` is deep-equal to `DOCUMENT` of the fixture at `089ac980d`, which is in `origin/main`, whose version is 46.
- „Kopnij w łapę”: programs, functions, the copy and its functions hold „Kopnij”; a loop's program is not carried (D-546), and the test holds that nothing else differs.
- Trees: a removed branch, the second rank of „Podcięcie”, ranks over today's points, ranks within them, practice above the removed levels, all ranks of „Mocne plecy”. The expected values follow from the thresholds and costs in `data/skills.ts`, compared by hand, and are not computed by the code.
- „Przeciwnik szykuje” and „Wytrzymałość” come with a known creature only.
- 45 is on `main`, so no exception is written in `carried-fields-versions.test.mjs`; the file asks for that of 46, which stands.
- Trust boundary, crafted input (`reports/review-slice-20-probe-crafted.mjs`): `creatures` as a text, an object like a list, null, unknown names, `__proto__`/`constructor`/`toString`, a mixed list, 20000 repeats; the Understanding absent or a list; versions 23, 24, 46, 47, 48, 46.5, "46", NaN, -1, null; an own `__proto__` key in the game. None throws, none changes the document, and only a creature of today's data gives `fightChanged` true.
- The irreversible operation: the reader gives a new state and a report and stores nothing; the document is not changed. The slice only prepares.
- No branch or value in the product made for a test, no reserved choice, no screenshot, no changed invariant test. `decision:` lines quote standing sentences; the one dropped in `f7d93ddf0` (D-143) was never what that test holds, and D-143 still names that part as unchecked.
- Own-work check of the author: fits the weakest point (the field on real documents of every version). Its walk, „nothing a user sees changes”, is right: no file of the view reads the field.

## Declined to judge

- The words and the place of the sentence above the game: Slice 21.
- `tests/view/carried-notice.test.mjs:20-22`, whose made-up report lacks `fightChanged`: Slice 21, which reads the field.

## Checks run

In a worktree of the head commit, built there:

- `heavy.py -- npm run build`: ended with no error, `dist` made (its exit code was not read, the output went through a pipe).
- `heavy.py -- node --test --test-concurrency=2` on `carried-fields-44`, `-45`, `-46`, `-versions`, `carried-fields`, `carried-versions`, `carried-save`, `carried-trees`, `carried-programs`, `carried-functions`, `carried-outings`, `carried-team`, `former-names` (all `tests/sim/`) and `tests/view/carried-notice.test.mjs`: exit 0, 319 passed.
- `heavy.py -- node --test --test-concurrency=2 tests/sim/carried-sweep-{1,2,3,4}.test.mjs`: exit 0, 4 passed, 3.5 minutes.
- Five breaks in that worktree's `dist`, each restored, each failing the test that should detect it: the constant at 46; no creature asked for (`carried-save`); the row of `kickPaw` gone; a held creature proving no attack (`carried-versions`); points spent not compared (`carried-trees`).
- The two probes above: exit 0. They import `./head/...` and `./old-fixture.mjs` beside them: `head` is a built worktree of `f7d93ddf0`, `old-fixture.mjs` is `git show 089ac980d:tests/sim/saved-game-fixture.mjs`.

In the reviewed worktree, read-only:

- `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK, 2 tests.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx prettier --check` on the six files of the range, `npx eslint` on them without the document: no finding.

Not run: the full suite (CI's run), as the handoff says. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-143 and D-1244 whole: the handoff gives only their rows, and the tests rest on them.
- `reports/merge-5-report.md`: the lines on Slice 20 and version 46, by search, as the section says.
- `src/browser/sim/carried-outings.ts`, `carried-trees.ts`, `completed-understanding.ts`, `former-names-lookup.ts` and `src/browser/view/carried-notice.ts`: what the new tests and the field rest on.
- At `089ac980d`: `types.ts`, `saved-game.ts` (the shape of a fight) and the diff of `data/skills.ts` and `data/former-names.ts` to the head.
- `plan.md`: a search for D-1244 and `fightChanged` only.

## Working copies

`.runs/review-slice-20/` held the worktree `head` (with a junction to the task's `node_modules`, taken away first), the old fixture, the probes and the outputs. All removed; the probes are kept in `reports/` as named above.

## Unread material

None. `src/browser/sim/carried-programs.ts:225-310` of the section is a stale range; `src/browser/sim/carried-elements.ts`, where that code now stands, was read whole in its place.

## Searches not found or unclear

- The section says 46 for the new record in places; 47 was followed, as the handoff says.

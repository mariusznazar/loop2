# executor-28 (Slice 28)

**Status:** done

## Change

Commit `1c60bf820` "test: :white_check_mark: show the new animals in the lines and the record of a map". No product code changed.
- `tests/view/map-lines.test.mjs` (+22 / -10): „dwa pokonane lisy” on Las — głębiej; the attacker lines of the fox („30 zdrowia · cios 10”, 2.8 %, 54 min, ≈ 90) and, added, of the wolf of Las — jar („24 zdrowia · cios 10”, 3.4 %, 45 min, ≈ 74); the wolf of Zbocze — żleb „cios 10”; „24 ze 66”; the map with no record creature is Las — jar.
- `tests/view/maps-record.test.mjs` (+30 / -30): „ze 66” in place of „z 70”, „66 zdrowia · cios 24”, comments and title; the record line cases use Las — jar; in „a judging on the page offers the largest damage…” the two programs swap roles.

## Checks

- Seen failing first: `python …/heavy.py -- node --test --test-concurrency=2 tests/view/map-lines.test.mjs tests/view/maps-record.test.mjs` on the base, after the build: exit 1, 37 tests, 26 pass, 11 fail (4 in map-lines: goal sentence, attacker lines, record line, żleb; 7 in maps-record).
- `python …/heavy.py -- npm run build`: exit 0.
- The same test command on the commit's content: exit 0, 37/37.
- `npx prettier --check` on both files: exit 1 once (layout of maps-record), fixed by `--write`, then exit 0 and the tests rerun 37/37. `npx eslint` on both: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 7 findings, all quotes in files a later slice's *Change* names (saved-game-spells, chronicle-game, gear-words, program-editor, spell-trees, tabs-area), as the slice's *Checks* allow.
- Free memory before build and test: 10.8 GB or more.

## One failure with a cause of its own (the Goal asks to report it)

`maps-record` „a judging on the page offers the largest damage…”: its precondition `0 < small < large` failed, and not on a text of the line. With the numbers of Slice 9 the largest damage to the bear of the old pair is turned round: `forestSettledPatrol` 42, `forestDeepBest` 36 (before, the test required the opposite order). The cause is the data of the task, so I swapped the two programs' roles and left the assertions as they were. Probe: `reports/executor-28-damage-probe.mjs` (run from `.runs/executor-28/` of the worktree with `node`, after a build); largest damage of twelve seeds: forestDeepBest 36, forestSettledPatrol 42, forestDeepNaive 42, forestDeepSoup 63.

## Own-work check

Requirement most likely missed: „the form of the health follows the number”. The line is computed by the product from `CREATURES.bear` and the tests hold the written-out „24 ze 66” and „0 ze 66”: pass. The one negative assertion moved with it (`includes("ze 66")` before the first judging), since „z 70” would have passed with anything.

## Walk

The slice alters no behaviour a user sees: it changes two test files only.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-1240, D-388, D-327, D-328 whole: the dispatch named them by row, the numbers and roles come from them.
- `src/browser/sim/data/maps.ts` (forestDeep, forestRavine, forestLair rows) and `src/browser/view/map-lines.ts` (lines 300–355): the expected values and the functions under test.
- `tests/sim/reference-programs.mjs`, `tests/sim/understanding-fixture.mjs`: imported by the probe, not read.
- `plan.md`, searched for the names of other test files that state the old numbers, to see that a slice owns them; a few lines read.

## Other places that state what changed

Searched with `rg -U` over tracked files without `.the-way`: `cios\s+(7|12)`, `z\s+70`, `bear's\s+70`, the wolf of Las — głębiej. Changed: the two files of *Change*. Only named, all outside my *Change*:
- `tests/view/map-catalog.test.mjs:518,732-759`, `tests/view/catalog-lines.test.mjs:116,346,636-645`: „z 70”; each in a later slice's *Change*.
- `tests/view/map-page.test.mjs:318,335`: the wolf of Las — głębiej; in a later slice's *Change*.
- `tests/sim/loot.test.mjs:243`: a comment with „the bear's 70 health … 12 damage a turn”; not run, and I did not look for the slice that owns it.
- `src/browser/view/map-lines.ts:319`: the comment's „z 70” is an example of the Polish rule, not a statement of the bear's health; product code is not to change here.
No code was taken over, so no repeat.

## Unread material

none (guidelines named by the section read whole; `creatures.ts`, `AGENTS.md` of src/browser whole).

## Searches not found or unclear

none

## Choices

- Added the wolf of Las — jar to the attacker-lines case, for the Goal's „the wolf on Las — jar”; rejected: only replacing the wolf by the fox. Cost if wrong: one assertion that follows a change of that map's attack numbers.
- Swapped the roles of the same two programs; rejected: `forestDeepSoup` as the larger. Cost if wrong: the next tuning of the bear may turn the order round again, and the precondition says so.

## Working copies

`.runs/executor-28/` in the worktree: the probe, an edit script and run outputs. Removed; the probe is kept beside this report.

## Added on the orchestrator's message

The orchestrator sent me to `tests/sim/loot.test.mjs:243` (changed outside my *Change*; no later slice changes the file). Commit: the second of this slice, "test: :white_check_mark: state the blows of the bear and the wolf in the comments of the loot" (+4 / -3). Comments only:
- line 243: the bear's 66 health, its blows of 7, 7 and 24 and its counterattack of 15 (was 70 health and 12 damage a turn);
- the comment of „an attack that leaves its creature at the limit of turns leaves nothing”: „40 blows of 4 and 10 in turn” (was „40 strikes of 7 damage”). The same staleness for the wolf in the same file, which the message did not name.

Checks, on the build of the first commit (no source changed since): `python …/heavy.py -- node --test --test-concurrency=2 tests/sim/loot.test.mjs` exit 0, 14/14; `npx prettier --check` and `npx eslint` on the file exit 0. Free memory 11.4 GB. The run's output under `.runs/executor-28/` was removed with the directory.

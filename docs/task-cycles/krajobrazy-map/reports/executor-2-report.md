# Report — executor of slice 2, task krajobrazy-map

## Status

done

## Commits and files

Base 09ae19da. Branch task/krajobrazy-map, not pushed.

- 8cd780f8 `feat: :sparkles: name the place, layout, hour and weather of every map`
- 1c0f191e `docs: :memo: list the words of the landscapes and what a rung's row gives of its look`

| File | + | - |
|---|---|---|
| src/browser/sim/data/landscape-words.ts (new) | 84 | 0 |
| src/browser/sim/data/maps.ts | 126 | 4 |
| tests/sim/map-landscapes.test.mjs (new) | 199 | 0 |
| tests/sim/data.test.mjs | 9 | 1 |
| tests/sim/archetype-meeting.test.mjs | 1 | 1 |
| guidelines/coding-content-data.md | 1 | 0 |
| .claude/skills/loop2-balance/SKILL.md | 3 | 1 |
| .agents/skills/loop2-balance/SKILL.md | 3 | 1 |

## Checks

- `npm test -- tests/sim/map-landscapes.test.mjs`, written first, with empty word lists and `ROWS` only exported: exit 1, 6 tests, 1 pass, 5 fail on assertions (the passing one is the snow check, vacuous without weathers).
- `npm test -- tests/sim/map-landscapes.test.mjs`: exit 0, 7/7.
- `npm test -- tests/sim/data.test.mjs`: exit 0, 67/67.
- `npm test -- tests/sim/archetype-meeting.test.mjs`: exit 0, 10/10.
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0, 6/6.
- `npm test -- tests/sim/catalog-maps.test.mjs`: exit 0, 3/3.
- Beyond the slice's list: `tests/balance/overlay.test.mjs` exit 0 (6/6), `tests/balance/check-map.test.mjs` exit 0 (8/8), `tests/view/drawings-list.test.mjs` exit 0 (14/14).
- `npm run typecheck`: printed no error.
- `npx eslint src/browser/sim/data tests/sim/map-landscapes.test.mjs`: clean. `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold.
- `npx prettier --check` on the changed .ts and .mjs files: no warning for them; it warns for Markdown and for .js files of the skill loop2-play, which this slice does not change (the gate's Prettier check covers TS/JS by D-32).
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: 19 errors, all quotations in `tests/view/*` (D-314, D-316, D-551, D-552, D-553), none about a file of this slice. Without the flag: 22 errors (the same 19 and three invariants no test cites: application-build-drawings, drawings-server-access, sprite-file-content). Before the change it showed 24, two of them the D-464 quotations this slice repairs.
- Full `npm test`: not run (session rule; CI on the request is the gate).

### Balance

`npm run --silent balance -- progression` with the default maps, programs and seeds (1-500), one run at a time.

- Base (a `git archive` copy of 09ae19da, `--jobs 6`): exit 0 after 1880 s.
- Result (the worktree at 1c0f191e, `--jobs 12`): exit 0 after 1001 s.
- `cmp` of the two outputs: identical (80782 bytes each, sha256 f1c5f9db...4b). The thread count does not change the result (D-483). Compared is the progression output, which sums the seeds per map and program; it writes no row per seed.
- The output of the result is kept as `reports/executor-2-progression.md`.
- Longer than 15 minutes: both runs. The command counts on several threads (`--jobs`); 6 threads took 31 min 20 s, 12 threads 16 min 41 s on 20 logical processors.
- The base run passed the 30-minute mark by 80 s before it ended; I did not stop it, since it ended while I waited.
- A first start of the base run exited 1 after 3 s: the archive copy had no `node_modules`. A junction to the worktree's `node_modules` fixed it.

## Own-work check

Requirement: "a rung cannot give a kind, by its type, and must give the last three". A probe .ts compiled with `tsc --noEmit --strict`: a full rung row passes; a row with `kind` fails (TS2322, type not assignable to undefined); a row without `time` fails (TS2741). The made-up rows of the test hold the same at run time.

## Walk

No behaviour a user sees changes: the fields are read by nothing but composing and the tests.

## Choices

- Keys. Kinds: forestEdge, forest, deepForest, packGround, clearcut, lair, ravine, wasteland, den, deadZone, slope, ridge. Layouts: the kind's key and the number of the map within its kind (forest1, ravine2). Times: dawn, morning, noon, afternoon, sunset, dusk, night. Weathers: clear, overcast, fog, lightSnow, heavySnow, blizzard, dust, heat. Rejected: map identifiers as layout keys, which would tie a layout to a map by its name. Cost if wrong: a rename in two data files.
- `composeRung` takes layout, time and weather through `defined({...})`, as its other row values. Rejected: direct assignment, which would give a made-up rung without them `undefined` in place of the opener's and change the existing composeMaps tests. A row that leaves one out is stopped by its type and by the row check on `ROWS`, not by composing ("Composing checks nothing about them").
- The check "known words" compares with the lists of `landscape-words.ts`; the snow words and 7 °C stand as literals in the test.
- The test does not check that no two maps name the same layout: the checks of layouts come with slices 3 and 4.
- `ROWS` is exported for the test.
- No map of project 3 stands in the data at this base, so none got values.
- The new test carries `decision:` lines for D-314, D-464, D-620 and D-621. D-621's *Verification* has no `tests:` clause (it names only an agent's comparison); I did not change the entry, which is outside my *Change*. For the orchestrator: add the clause where the foundation is next written, or drop the two D-621 lines.

## Other places that state what changed

Searched over the tracked files, `.the-way` excluded, with `rg -U`: `numbers\s+alone`, `only\s+the\s+numbers`, `numbers\s+that\s+differ`, `composeRung`, `a\s+rung\s+differs`, `row\s+of\s+a\s+rung`, `rung.s\s+row`, and `D-464` in tests, code, skills and guidelines.

- Changed: the doc comments of `RungRow` and `composeRung` in maps.ts, step 2 of both copies of the balance skill, the D-464 quotations in data.test.mjs and archetype-meeting.test.mjs, the file table of guidelines/coding-content-data.md.
- Left as true: the "by its numbers alone" of D-18, D-448, D-465 and D-466 in foundations/decisions.md (about maps in general or rationale), and the D-464 quotations of single later sentences in data.test.mjs and held-items.test.mjs.
- Repeated code taken over: none.

## Reach beyond the dispatch

- foundations/decisions.md D-620 and D-621 whole: the sentences the tests quote.
- .the-way/elements/decisions/template.md, the passages on `decision:`: the form of a quotation.
- .claude/skills/loop2-balance/SKILL.md, sections on threads and on the full measurement: how to compare and how many threads.
- balance/*.mjs, searched for `composeRung`/`composeMaps`: whether the instrument composes added maps (it does not).
- tests/balance/overlay, check-map and tests/view/drawings-list: tests of code that reads the maps' data.
- foundations/part_map.md, `tests/sim/**` and section "simulation": the new files belong to it.

## Working copies

- `.runs/executor-2/` (base copy with a junction `base/node_modules`, probe.ts, three edit scripts, test logs, both measurement outputs): removed; the junction first, the worktree's `node_modules` stands.

## Unread material

- tests/sim/data.test.mjs: of the named ranges I read lines 1-30, 30-100 and 250-470 in parts; all named lines were seen.
- guidelines/testing.md: read whole, its second half after the commits; nothing in it changed the work.
- Otherwise none.

## Searches not found or unclear

- The method stops a run that has not ended 30 minutes after its start, and the slice asks for a full measurement that took 31 minutes on 6 threads.

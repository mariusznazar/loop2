# Executor report — retry of slice 15 (`make-change`, a slice), task `mapy`

**Status:** `done with concerns`. Two concerns, both for the orchestrator: the old words of the card stay in the module (concern 1), and the page's „10 × kamień w plecaku” row has two readings in the styleguide (concern 2).

## Commits (branch `task/mapy`, base `f16045b7`)

- `131ba9ca` test: the words of the page of a map as pure functions … failing until the functions give them — `tests/view/map-lines.test.mjs` (+150 / −51 lines).
- `54e2295c` test: the layout of one added line in the test of the map lines, as Prettier gives it — `tests/view/map-lines.test.mjs` (+1 / −1). A line of my first test commit had a wrong indent; a commit of its own, not an amend.
- `26a6a6d8` feat: the words of the page of a map as pure functions … — `src/browser/view/map-lines.ts` (+78 / −5).

Whole slice against the base (`git diff f16045b7 --stat`): 2 files, 228 insertions, 56 deletions (`map-lines.ts` 83 lines changed, the test 201).

## The page's functions (for Slice 16), all in `src/browser/view/map-lines.ts`

- `stateTag(solved: boolean): { text, role }` — `{ "✓ rozwiązana", "positive" }` once solved, `{ "● czeka", "accent" }` before (type `StateTag`).
- `goalBars(map: MapDef): GoalBar[]` — `GoalBar = { name, numbers }`: one for each requirement of the solving condition in the order of the header of a map run, `name` as the header writes it (`requirementText` of `status-row.ts`, the numbers cut off, so the names have one source), `numbers` = `0 / {required}`, the streak by `streakText` („0 / 8 h”, „0 / 90 min”), the attacks and the pieces as numbers („0 / 2”, „0 / 10”); no requirement, no bar.
- `goalSentence(mapId)`, `solvingSentence(mapId)` — unchanged: the short sentence above the bars, the sentence of the condition under them (and under the row of the pieces).
- `holdRow(map)` — unchanged: the row of the pieces under the bars (icon, „{n} × {przedmiot} w plecaku”, the sentence of the same minute), null where the condition asks none.
- `terrainRows(map)` — unchanged („Teren” as today).
- `resourceLines(map)` — now also gives `icon` (the icon file of the resource's data) beside `id`, `name`, `spread` and `renewal` („nie odnawia się” with `warning: true`).
- `attackerLines(map, record = null)` — now also gives `name` (the page draws it in `danger`) and `strength` („24 zdrowia · cios 7”) apart; `odds` and `record` as before (the record of D-440 at the creature the map's data name, only where a number is given). `head` (name and strength in one line) stays for the card.
- `capLines(map)` — unchanged („Odbiera”; a map with no cap and no suppressed skill gives `[]`).

## Checks (command, exit code)

- Failing run first: `npm test -- tests/view/map-lines.test.mjs` with only stubs of `stateTag` and `goalBars` in `map-lines.ts` (stubs not committed): exit 1, 5 of 22 failing at their assertions (`stateTag`, the bars, the resource lines twice, the attacker); output in `.runs/task-cycles/mapy/reports/executor-15-retry-red-run.txt`. Two new cases pass already in that run, by design: „the record stands at the creature …” (it holds behaviour `attackerLines` already has, now bound to D-327) and „a part the map lacks gives nothing” (the `goalBars` stub returned `[]`; the other cases hold the bars).
- `npm test -- tests/view/map-lines.test.mjs` after the change: exit 0, 22 pass, 0 fail.
- `npm run typecheck`: exit 0.
- `npm test -- tests/invariants/test_content_identifiers.py`: exit 0 (5 tests).
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (2 tests).
- `node node_modules/prettier/bin/prettier.cjs --check` on the two files: exit 0 (it exited 1 once, on my first test commit — an indent of one line; fixed in `54e2295c`, the passing rerun is the one above).
- `node node_modules/eslint/bin/eslint.js` on the two files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 as on the base (143 errors on the base, 126 now); the 17 errors of `tests/view/map-lines.test.mjs` are gone and no line is about that file; the other 126 are the same lines as on the base (`diff` of the two outputs, the 17 lines taken out, differs only in the closing count).
- Tests of the code I touched: `tests/view/maps-screen.test.mjs` exit 0 (59 pass); `tests/view/catalog-lines.test.mjs` exit 0 (17 pass); `tests/view/maps-record.test.mjs` exit 1, 3 pass and 7 fail — **the same 7 fail on the base** (`f16045b7`, measured in a working copy of the base made in my directory: exit 1, 3 pass, 7 fail, `TypeError: Cannot read properties of undefined (reading 'querySelector')`); not this slice's.
- Not run: the full gate (`npm test` with no file argument), CI — held back by the handoff.

## Own-work check

- Requirement of the task my work most likely does not meet: To do 9, „liczby z funkcji symulacji … i zdanie warunku rozwiązania pod paskami wymagań (D-133)”, in particular that the bars have the names and the order of the header of a map run (D-133, D-327).
- Check: a probe (`.runs/executor-15-retry/probe.mjs`, removed with the directory) that, for every one of the 29 maps of the game's data, builds the requirements through the simulation's own `solvingRequirements` (a zero run) and writes each through the header's `requirementText`, then compares the name and the order with `goalBars`. Result: 48 bars checked, 0 mismatches.
- Second check: the cases of the file for the break each catches — stateTag roles swapped (the violation named in D-327: „czeka” in `positive`), a streak in the wrong unit, a missing or extra bar, bars out of order, a creature name left in the strength line, the record on every attacker.

## Walk

The change alters no behaviour a user sees: the module draws nothing and the old card, which still draws the page's neighbours, reads the same fields as before (added fields only). The walk is Slice 16's.

## Concerns for the orchestrator

1. **The old words of the card stay in the module.** The slice's *Goal* says „The words of the old card that the page no longer writes are gone from the module”, and the orchestrator's answer 1 says keep every export `map-card.tsx` and others import. I followed the answer: `cardHeading`, `demandRows`, `streakText`, `TableRow`, `attackerLines.head`, the old labels, `holdRow` and the rest stand until `map-card.tsx` goes. But **Slice 16's *Change* does not name `src/browser/view/map-lines.ts`**, so nothing in the plan removes them afterwards. Recommended: add `map-lines.ts` and `tests/view/map-lines.test.mjs` to Slice 16's *Change*, with the removal of `cardHeading`, `demandRows`, `TableRow`, `CardHeading`, `AttackerLines.head`, and the four old-card cases of the test that carry no `decision:` line (the two of the heading, the two of the table „Żąda”; their titles say „old”).
2. **The pieces of an item have a bar and a row.** D-327's text and *Verification* read as „a bar at zero for each requirement … in the order of the header” and, separately, „the row of the pieces with the item's icon and the sentence of the same minute”; the styleguide's *Good* example gives under the bars the row „10 × kamień w plecaku” with the icon and the sentence, and its „Cel” paragraph puts the icon and the sentence at the requirement. I made both available (`goalBars` gives the pieces bar „Kamień w plecaku 0 / 10”; `holdRow` gives the row). If Slice 16 draws both, Zbocze shows the stones twice; whether the bar of the pieces stands or only the row is for the entry's owner to say. Smallest reversible: Slice 16 draws the bars and the row as the entry's *Verification* lists them; dropping the pieces bar later is one line of `goalBars`.

## Choices made

- Names of the page's functions and their types (answer 2): `stateTag`/`StateTag`, `goalBars`/`GoalBar`; no `hereLines` wrapper (`resourceLines` and `attackerLines` already give „Co tu jest”, `capLines` „Odbiera”). Rejected: one aggregate function for the whole page — it adds a shape Slice 16 would unpack again. Cost if wrong: Slice 16 renames.
- Bar names from `requirementText` of `status-row.ts` with the numbers cut off, not a second copy of the header's words. Rejected: copying „Passa” and „Pokonane napaści” into `map-lines.ts` (two sources). Cost if wrong: the cut depends on the header's format „{name} {count}/{required}”; the cases with literal names catch a change of it.
- Fields added to the existing types (`ResourceLine.icon`, `AttackerLines.name` and `.strength`) instead of new types, so the card compiles unchanged and the page and the card share one source. Rejected: separate page-only types — duplicated lines.
- The `decision:` lines (answer 3). Re-pointed to the current binding sentences: D-327 — the „Cel” sentence (`goalSentence`, the bars, the row of the pieces), the „Teren” sentence (two cases), the „Co tu jest” sentence (resources, the non-renewing resource, the attacker, the record), the „Odbiera” sentence (caps), the tag sentence (`stateTag`), the sentence „Each number of the page comes from the map's data … and a part the map lacks stands nowhere.” (the empty parts); D-133 — „The page of each open map shows the sentence of its solving condition …”; D-149 — „The same availability determined from the game’s solved maps governs sending in the simulation, …”. **No sentence holds** the old heading (`cardHeading`: „otwarta”, „odsłania ją {mapa}”, the creature icons in the heading) and the old table „Żąda” (`demandRows`: the labels „passa”, „do pokonania”): the entry names them only in *Rejected*. Those four cases keep no `decision:` line and say so in their comments; they go with the old card.
- Cases changed and the entry that forces each: the resource lines (D-327, „Co tu jest” holds each resource with its icon) gained `icon`; the attacker case (D-327, „Co tu jest”, its name in `danger`) gained `name` and `strength`; `goalSentence`, the condition sentence and `sendMaps` changed only their quotation; the titles of the three old-card cases changed to say „old”.

## Unread material

- `tests/view/map-lines.test.mjs`, lines 120-549 at the base: read whole in this run (the first executor's gap is closed).
- `guidelines/testing.md`: lines 1-165 and 165-250 (the *Trust boundaries* table, read as pages), 251-510 read; the whole file read.
- `foundations/decisions.md`: D-327, D-328 (its first paragraph and the start of *Verification*, then cut at line 11569), D-333 (to line 11673 of its *Verification*), D-133, D-149, D-464, D-440 read whole except D-328's *Verification* tail and D-333's *Rationale*/*Rejected*.
- `src/browser/sim/data/maps.ts`: read lines 1-110 (types, regions) and the lines the greps showed (`recordCreature`, `solving`); the 29 map rows not read.
- `.runs/task-cycles/mapy/task.md`: lines 30-69 read (To do 2-19, which holds 8 and 9); the rest not read.
- `.runs/task-cycles/mapy/plan.md`: the *Foundation entries* table (lines 8-77), my slice by the handoff, and Slice 16 (lines 728-775) read; the other slices not read.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read; the slice alters no behaviour a user sees (stated above).
- Mockup M:305-329 read (the range named, plus nine lines of the card).
- `src/browser/view/status-row.ts` (read whole) and `src/browser/sim/map-card.ts`, `src/browser/sim/solving.ts` (the requirement type and function, lines 1-60): reaches beyond the *Read* — see the section below.

## Reaches beyond the dispatch

- `src/browser/view/status-row.ts` whole, `src/browser/sim/solving.ts:1-60`, `src/browser/sim/map-card.ts`: the header's names and order of the bars (D-133 says „the names of the bar in the header of a map run”) live in `status-row.ts`; I needed them to give the bars one source.
- `foundations/decisions.md` D-328 and D-333 beyond the *Read* (named in the slice's *Goal* through „the functions of D-333”).
- `.the-way/elements/common/foundation_check.py:70-95` (the rule of a quotation: it must begin at the start of a sentence and stand in the paragraphs before the first field) to choose the quotations.
- `a folder of the author's private notes.ai\rules\git.md` (the commit rules).

## Searches not found or unclear

- The old sentences quoted before („The card of a map follows the card of the predecessor game”, „It departs from the card of the predecessor game, … in five things only”): not in the current D-327; their entry was rewritten whole by the foundation step. No current sentence holds the old heading and the old „Żąda” table (see *Choices made*).
- The styleguide's „Cel” paragraph and its *Good* example differ on whether the pieces of an item stand in a bar of their own or in a row under the bars (concern 2); D-327 gives both lists without saying which.
- The plan's Slice 15 says the old words are gone from the module, and Slice 16's *Change* does not name `map-lines.ts` (concern 1).

## Other places that state what changed

Searched: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "ResourceLine|AttackerLines|attackerLines|resourceLines|goalBars|stateTag|map-lines"` over the files git lists (not the pinned `.the-way`), for the types I changed and the new names. Found: `src/browser/view/map-card.tsx` (reads `attackerLines`, `resourceLines`; reads no field I changed, so nothing says the old shape), `src/browser/view/catalog-lines.ts`, `maps-entry.ts`, `maps-screen.tsx`, `tests/view/maps-record.test.mjs` (read `recordLine`, `recordCreatureOf`, `sendMaps`, `attackerLines().record`, unchanged), and `guidelines/coding-browser-module.md:60` (lists the file, `copy`, no content). None states the shapes I changed. Changed: none outside my two files. Named for others: `tests/view/maps-record.test.mjs:234` and `:467` still quote the removed D-327 sentence „It departs from the card of the predecessor game …” (reported by the foundation check on the base too; that file is Slice 26's or the card's, not in this slice's *Change*).

## Working copies

- `.runs/executor-15-retry/base` — a worktree of `f16045b7`, with junctions to this worktree's `node_modules` and `.the-way`, made to measure `tests/view/maps-record.test.mjs` on the base; the junctions were taken off with `rmdir` (the targets untouched, checked), then removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-15-retry/` (outputs of runs, the probe): removed before return. The red run stays in `reports/executor-15-retry-red-run.txt`.

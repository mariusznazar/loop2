FAIL 31272157

# Review of the whole change — task mapy-maga

Range `0f1152a84ec842d7822184526f4aff871ba999fb..31272157`, 26 commits; `git rev-parse HEAD` in the
reviewed worktree is `3127215753049651c17cf6690d4fa7156c90bcd6`, the head given. Method:
`.the-way/task-cycle/review/SKILL.md` with `whole_change.md`.

## Findings

### Critical

none

### Important

**I-1. The two free numbers moved by slice 14 are not the smallest change that passes, by the slice's own measurements.**

- Slice: 14, commit `31272157`.
- Place: `src/browser/sim/data/maps.ts:523` (`attackers: [{ id: "wolf", chancePerMinute: 0.03, cooldownMinutes: 25 }]`, Martwa strefa) and `src/browser/sim/data/maps.ts:425` (`solving: { streak: 195 }`, Pustkowie).
- What is wrong: *To do* 5 (`task.md:41`) gives, for a new map that cannot be solved or is not harder than its opener, „cykl zmienia liczby tej mapy, których nie trzyma żadna decyzja (punkt 6), najmniejszą zmianą”. The slice measured on seeds 1-500, with the same instrument and characters, values that pass and are strictly smaller moves than the ones committed:
  - Martwa strefa: at the same chance 0.03, cooldown 29 gives a best share of 5.4 % with the jar's character against the jar's 6.4 %, so it is harder than Las — jar; the committed 25 moves the cooldown 4 minutes further (65 against 61 from 90). The report says so itself: „if the request wants the strictly smallest cut at chance 0.03, it is 29”.
  - Pustkowie: streak 196 solves one seed (0.2 %), as 195 does; the committed 195 is one minute further from 480. The report calls 196 „the largest passing value” and rejects it for „an odd sentence”.
  The ambiguity of „smallest” over two numbers (the report's search note) does not reach these cases: each committed value is dominated by a measured passing value that moves the same numbers less. The reasons given — a multiple of 5, a round sentence of the card, a wider margin — are taste or tuning, which the task's rule is there to keep out; a wider margin is also tuning for the comparison's sake in spirit, which *To do* 6 forbids.
- Why it matters: the game ships Martwa strefa with a wolf that attacks more often than the measurement needed (mean gap ≈ 58 min, best share 4 % against 5.4 % at the smallest passing cut), and the request would tell the human a „smallest change” that is not one. The human sees only the description of the request, so the departure is invisible unless stated.
- Evidence: `reports/executor-14-screening.txt:89-90` (`w-streak-195`, `w-streak-196`: own P27 0.2 % each, opener best 99.4 %), `:117-118` (`d-chance-0.03-cooldown-25`: P10 4 %; `d-chance-0.03-cooldown-29`: P10 5.4 %; opener best 6.4 %); `reports/executor-14-report.md`, *Choices*, „Pustkowie: the streak, 195” and „Martwa strefa: the chance and cooldown of the wolf's attacks, 0.03 and 25”.
- Fix: cooldown 29 at chance 0.03 and streak 196 (or a stated reason grounded in the task, not in taste), the sentences of Pustkowie's card following the streak, the seeds of `tests/sim/saved-game-suppression.test.mjs` searched again where their preconditions break, and the full measurement of the two maps run again; or, where the orchestrator keeps the values, the request names them as larger than the smallest passing cut, with the cut, for the human.

Contradiction: no

### Minor

**M-1. The guidelines and the *Verification* fields that follow the change still describe the state before it** (within the task; the orchestrator left them to the return step).
- `guidelines/coding-saved-game.md:116-131` names `characterFirst` true „tylko u postaci, która kupiła „Rozbłysk”” and nothing of what a suppressing map refuses (the slice-9 review's M-1, graded here as Minor, within the task); the row of `src/browser/sim/saved-game.ts` in the trust-boundary table, `guidelines/testing.md:176`, does not name `tests/sim/saved-game-suppression.test.mjs` or its cases, nor the walk-end rule.
- `guidelines/styleguide-browser-view.md:1082-1083` names only „wnosisz najwyżej {n}” and „wynosisz najwyżej {n}” in `warning` under „Odbiera”, not the lines „gasi: {umiejętność}” of D-327.
- The *Verification* of D-120, D-289, D-308, D-310, D-327, D-468 and D-477 still put under „an agent compares a change with the part no test holds” parts that `tests/sim/suppression*.test.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/balance/progression.test.mjs` and `tests/balance/progression-feed.test.mjs` now hold by `decision:` lines; D-477 has no `tests:` clause at all.
- Consequence: no reader is led into wrong code today (the saved-game guideline lets one refuse more), but a later agent reading the guidelines or the entries gets the old state. The return step owns all three.

**M-2. The comment of Pustkowie says its numbers are the predecessor game's but the streak, while the row also leaves out the predecessor's stone** (within the task, slice 2 and slice 14). `src/browser/sim/data/maps.ts:412-414`: „The numbers are those of the predecessor game's map of this name but the streak”. The predecessor's map laid stone (0.3, 15, no renewal; `task.md:142`), which *To do* 1 leaves out on purpose; the comment does not say so, and the removed overlay's description did. A later cycle tuning the free numbers could read the row as the predecessor's whole. One clause of the comment fixes it.

**M-3. The skill of the instrument turns the task's exception for its own request tables into a standing rule for every wall** (within the task, mandated by the plan's slice 13; slice 13, `44d1c60f`). `.claude/skills/loop2-balance/SKILL.md:250-254` and its copy: „The cycle of a wall writes its comparison into the description of its request for the merge with one change: in each row it names … the thing the row holds or lacks … This is the one exception to the rule above”. *To do* 5 gives the exception for „Wiersze tych tabel” of this task („wyjątek od zdania skilla przyrządu”), not for later walls. The consequence is small — a request description naming the spell or the club stays within D-428, which governs the instrument's tables — but the skill now states a rule no human gave for later cycles. Something the plan mandates; still worth narrowing to „as the task of a wall asks” or keeping with the human's nod.

**M-4. The order between „nie znasz jeszcze celu” and „wygaszone na tej mapie” in the pick is the executor's and no test holds it** (within the task, slice 7, `7f110de1`). `src/browser/view/program-editor.ts:734-738` puts the reason of no target before the map's reason; D-289 lists both and gives no order between them, and row 11 of *Settlements to record* orders only the three reasons of D-310. The executor named it (its choice 1). Reachable only for „Wyczuj” or „Zapal — patyk” on Martwa strefa with no known target. A test case or a word in D-289 at the return step would close it.

**M-5. The last line of `outsideReason` is unreachable today and untested** (within the task, slice 6, `72b00af4`). `src/browser/sim/understanding.ts:352-353`: after the undiscovered, the branch and the suppression checks, the fallback `jeszcze nieodkryte: …` is reached only by a rule outside the repertoire for no listed cause, which one archetype that teaches every action cannot give. StrykerJS shows it: the mutant `if (true)` at 352:7 survives and 353:10 has no coverage. The executor named it as a guess („should be unreachable”). Code with no user; structure, Minor.

**M-6. `src/browser/view/program-editor.ts` stands at about 787 of the 800 lines of code D-425 allows a file** (within the task, slice 7). Below the threshold (the size rule passes on the head), so Minor by WAY-363; the next change of the rule panel will have to move a part out first.

**M-7. Two notions of a suppressed action** (within the task, slices 6 and 9). `suppressedActionOn` (`src/browser/sim/understanding.ts:101-108`) judges by the verb (any pair of a suppressed skill naming the verb), the load's `suppressedPair` (`src/browser/sim/saved-game.ts:435-445`) by the pair with every grower suppressed. They agree on today's data, where no verb is grown by a spell tree and another tree; the reasons of the rule state and the pick take `suppressedActionOn` only after the repertoire has closed the action, so no open verb is greyed. A later verb grown by two trees, one of them suppressed, would read differently in the two places.

### Out of scope

**O-1. A pair grown by two skills, one suppressed: the load would refuse practice the game pays** (the slice-9 review's M-2; Minor; outside the task — no pair of today's data has two growers). `src/browser/sim/skills.ts:207-214` pays practice to the first grower whatever the map suppresses, while `practice` in `src/browser/sim/saved-game.ts:452-465` refuses any practice in a suppressed skill.

**O-2. A chosen greyed cell of the pick shows no chosen frame** (Minor; outside the task — pre-existing in `src/browser/styles.css:662-667`, unchanged by the change). The executor of slice 7 saw it on Martwa strefa at „Zapal — ognisko”: class `selected greyed`, `aria-pressed="true"`, border the same as an unchosen greyed cell; D-289 says such a value shows „as picked and greyed”. The change makes it more frequent (every spell held by a rule on Martwa strefa), but the rule row still names the action.

## Declined to judge

- The program of Martwa strefa (`deadZoneClubAndBandages`, `tests/sim/reference-programs.mjs:913-959`) puts its groups of bandages and tools before „Zapasy”, and in the comparison it dies of hunger in 137 of 500 runs (P10: none) and makes a club in only 67 (`reports/executor-14-report.md`, the comparison table and „Whether the thing's row carries the stone and the club”). The task forbids tuning the program after its result and the orchestrator settled the order (`cd08d0af`); whether the row measures the thing or the program's priority of food is a question for the human at the blocked request, and the evidence above belongs in it.
- The comment of Pustkowie „Without Otul the map is passed with wood carried in” (`maps.ts:410-411`) carries row 8 of *Settlements to record* as written; the measurement shows it true only with „Czysty płomień” granted (94.6 %, `reports/executor-14-probe-output.txt`), which the comparison's practice does not buy. The orchestrator takes the probe to the request.
- On Martwa strefa the saved-program editor of Programy, during the map run, greys the spells too: D-196 gives it the run's repertoire and D-289 the reason; the decisions settle it.
- The full measurement of *To do* 5 was run as three runs split by `--maps` and assembled: each map is measured from its own chain, deterministically, so the rows equal those of one run; not judged further.
- The comparison on Martwa strefa coming out worse with the thing (P29 0.2 % against P10 4 %) and the comparison of Pustkowie coming out better by one seed: the cycle's stop rule of *To do* 5 and Q6, not a fault of the code; I found no fault of the measurement (below).

## The change against the task, the foundation and the guidelines

- *To do* 1, 2, 4, 6, 7, 9 and rows 6-10 of *Settlements to record*: met by `src/browser/sim/data/maps.ts` (both maps whole rows in region „Pustkowie”, last in `REGIONS`; openers `forest` and `forestRavine`; Pustkowie berries alone, cap of 10 carried in, none carried out, 5 °C; Martwa strefa the four resources of Las, no stone, no caps, 37 °C, the wolf's creature unchanged, `streak: 540, defeatedAttacks: 3`, the six spell trees suppressed; no entry condition, no wall mark), by the removal of the two overlays and `balance/overlays/example.json`, and by the fed stock of `balance/progression.mjs` (the rows with the club on Las — jar and Martwa strefa now carry their two stones, 14 and 12 runs on Zbocze fed by Skraj lasu). The order of the data follows D-466 read by its words (orchestrator's answer).
- *To do* 3 and rows 1-5 and 11: the repertoire (`repertoireOf`, `programOf` with the map, every map-run caller passing it — I checked each call site of `programOf`, `repertoireOf` and each read of a branch rank or bonus in `src/browser/sim/` and `balance/`), the passive branches (`skillsOn` in `run.ts`, `combat.ts`, `spells.ts`), the reasons and their order (`outsideReason`), the pick (`actionPick`), the prices and minutes of the panel, and the card's „gasi:” lines all say what D-120, D-289, D-308, D-310 and D-327 as changed say. Discovery is unchanged (D-119).
- *To do* 5: both maps can be solved and are harder than their openers; every map in the game keeps both (its rows identical before and after the slice's data change); Las — matecznik solved by no program. Smallest change: I-1.
- *To do* 8 and the foundation step: D-120, D-289, D-308, D-310, D-327, D-466, D-468 and the new D-477 say what the code does; D-468's *Rejected* unchanged and D-477's `unknown`, as the orchestrator answered. D-449 unchanged.
- Trust boundary `src/browser/sim/saved-game.ts`: the new refusals read only values already checked (the map from the data, the outcome by `oneOf`, the completion before `completedAt`); slice 14 changed only seeds of its test. `previous-programs.ts` and `judging-cache.ts` are untouched. No operation that cannot be undone.
- Reserved choices: none taken. No screenshot file among the commits.
- Guidelines (`coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `testing.md`): kept, save M-1 and M-6; content-identifiers kept in the view (`capLines` reads `map.suppresses`); the instrument reads which map lays an item from `MAPS` and runs every stock run through `send`, `advanceMinutes` and `end`.
- Changed invariant tests: `tests/invariants/test_map_run_tiles.py` (map-run-tiles: the two maps written out, the driver's solved maps gain `forestRavine`, an input, controls unchanged) and `tests/invariants/test_content_identifiers.py` (content-identifiers: two entries added); `tests/balance/agreement.test.mjs` (instrument-game-agreement) gained a case. Each change has its cause in the data.
- Slices without a review of their own (1-8, 10-15): judged as section 2 gives; their own-work checks fit where each was weakest (slice 11's byte-identical full measurement before and after, slice 15's driver check, slice 7's probe of `suppresses` changed in memory). The mismatches passed on: slice 5's `skillsOn` in `understanding.ts` (fits the plan's „beside the check of Slice 4”), slice 6's foundation error (fixed by slice 9, the check passes on the head), slice 7's order (M-4) and frame (O-2), slice 13's timing figures (they match slice 11's report: 1626 s and 1303 s), slice 14's test seeds (seeds only, no assertion; cause in the data). The walks: slice 6 left unwalked with a reason, its cases walked by slice 7; slices 1-3, 10-13 and 15 change nothing a user sees, as their reports judge.
- Code that passes a test without meeting the requirement (WAY-409): none found; no branch or value of the product made for a test's input.

## The structure of the code the change leaves

`python -B .the-way/task-cycle/change_file_sizes.py 0f1152a8… 31272157`: exit 0; the largest growths are `balance/progression.mjs` 670 → 879 lines, `src/browser/sim/saved-game.ts` 1871 → 2015 (an exception of D-425), `src/browser/sim/understanding.ts` 593 → 658, `src/browser/sim/data/maps.ts` 480 → 547; `src/browser/sim/run.ts` 961 → 914 (the solving condition moved to `solving.ts`). The size rule (`tests/quality/eslint-size-rules.mjs`, the test of the invariant `function-and-file-size`) reports 0 functions and files over a threshold on the base (423 files) and on the head (431 files): nothing pushed over. Near the threshold: M-6. Code with no user: M-5. No name stopped being true that I found (`capLines` keeps its name, its comment says what it gives).

## Checks

| Check | Where | Exit | Result |
|---|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree, head | 0 | 0 error, 0 warn, 120 info |
| `python -B .the-way/task-cycle/change_file_sizes.py 0f1152a84ec842d7822184526f4aff871ba999fb 31272157` | reviewed worktree | 0 | table above |
| `node tests/quality/eslint-size-rules.mjs` | worktree of the base | 0 | 0 over a threshold in 423 files |
| `node tests/quality/eslint-size-rules.mjs` | reviewed worktree, head | 0 | 0 over a threshold in 431 files |
| `npm test -- <file>` for `tests/sim/suppression.test.mjs`, `suppression-effects`, `suppression-reasons`, `saved-game-suppression`, `dead-zone-program`, `data`; `tests/view/suppressed-pick.test.mjs`, `map-lines`, `maps-screen`; `tests/balance/progression-feed.test.mjs`, `progression`, `cli`, `agreement` | reviewed worktree, head | 0 each | pass |
| `npm test -- <file>` for `tests/quality/test_function_and_file_size.py`, `test_mutation_test_selection.py`, `tests/invariants/test_cross_part_imports.py`, `test_content_identifiers.py`, `test_map_run_tiles.py`, `tests/agent_workflow/test_loop2_balance_skill.py` | reviewed worktree, head | 0 each | OK |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree, head | 0 | 0 errors |
| `git diff --no-index --exit-code` of the two copies of `loop2-balance/SKILL.md` | reviewed worktree | 0 | identical |
| StrykerJS, `--mutate "src/browser/sim/understanding.ts:87-165,src/browser/sim/understanding.ts:332-354"` | worktree of the head | 0 | 54 mutants, score 92.59 %; survived 149:36 (default `suppressed` array — equivalent: a non-skill string filters nothing), 115:7 (early return of `skillsWithout` — equivalent: the filter with nothing suppressed gives equal skills), 352:7 and no coverage 353:10 (M-5); 5 min 6 s; output kept as `reports/whole-review-stryker-understanding.txt` |

Not run: the full gate (`npm test` without a file), by the rule of this session — the cycle's own run; StrykerJS on the other changed simulation files (`run.ts`, `combat.ts`, `spells.ts`, `game.ts`, `program.ts`, `saved-game.ts`, `data/maps.ts`), for time — the hand mutants of the slice-9 review stand for `saved-game.ts`, and the executors' break scripts (`reports/executor-11-mutate.py`, slice 5's differential probe, slice 12's breaks) are claims I did not rerun; the measurements of the instrument (about 27 minutes a full run) — I took slice 14's tables and screening as the record and checked the code that produced them, not the numbers. No browser walk: no screen of the reviewer's own is needed beyond the executors' walks.

## Reaches beyond the dispatch

- `foundations/invariants.md`: simulation-inputs, content-identifiers, map-run-tiles, mutation-test-selection, save-version, rule-state-from-pick, first-exploration-discovery, instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, whole — the invariants of the touched parts the change reaches.
- `foundations/part_map.md` whole — the parts and trust boundaries.
- `git show 0f1152a8:balance/overlays/wasteland.json` — the predecessor's numbers behind M-2.
- `tests/sim/discovery.test.mjs:343-355` — that first-exploration-discovery runs on every map of the data, the new ones included.
- `tests/sim/reference-programs.mjs:175-200, 640-728` — `FIGHT`, `FIGHT_WITH_BANDAGES`, `DRESSING`, `deadZoneNoFire`, `forestBandages`, `slopeStoneKeeper` against the new program.
- `src/browser/sim/understanding.ts:60-360`, `src/browser/view/program-editor.ts:715-754`, `balance/progression.mjs:60-170, 420-580` read whole beyond the diff hunks; searches of `src/browser` and `balance` for `programOf(`, `repertoireOf(`, `skillBonus(`, `branchRank(`, `actsFirst(`, `.character.skills`, `outsideReason(`, `suppressedActionOn(`, `skillsOn(`, `suppressedOn(`; of `maps.ts` for `chancePerMinute` (the comment „more often here than on any other map” holds).
- `reports/executor-14-screening.txt` (searched for the passing values behind I-1).

## Working copies

- `.runs\review-whole\base` — detached worktree of `0f1152a8`, `node_modules` a junction to the worktree's own, for the size rule on the base.
- `.runs\review-whole\head` — detached worktree of `31272157`, same junction, for StrykerJS.
- `.runs\review-whole\` — the index of decisions, the runner of the focused tests, logs and diffs.

The junctions were removed first with `rmdir` (the shared `node_modules` checked present after), both worktrees removed with `git worktree remove --force`, then `git worktree prune`, and the directory `.runs\review-whole` deleted by its full path. No remainder. Kept: `reports/whole-review-stryker-understanding.txt`. The reviewed worktree is clean at `31272157`; the focused runs rebuilt only its ignored `dist/`.

## Unread material

- Decisions of the index of my selection read whole: 13 — D-438, D-448, D-449, D-464, D-465, D-466, D-120, D-289, D-308, D-309, D-310, D-468, D-477 (the last two through the whole text the diff gives). D-327 read in its binding sentences, *Rationale*, *Rejected* and the changed lines of its *Verification*, not whole. Read by their binding sentences in the index alone, with no bearing found that needed more: the rest of the 131 listed in full (among them D-18, D-24, D-58, D-136, D-140, D-142, D-144, D-187, D-196, D-200, D-206, D-213, D-325, D-333, D-386, D-388, D-398, D-425, D-427, D-428, D-429). D-327's *Verification* was read in the lines the diff shows, not its unchanged middle.
- `guidelines/styleguide-browser-view.md` (2256 lines): not read whole; read its rules list, the controls' states at lines 360-389 (the pick cell), „The screen Mapy” (968-1138), „Program editor” and „The window of a rule and of a rule group” (1349-1508). Every other guideline file of the touched parts read whole.
- `reports/executor-9-report.md` and the files of slice 9 beside it: not read; slice 9 had its own review and fix review, read whole.
- The glossary entries of the terms used (wall, rung, overlay, repertoire): not opened; the foundation step's report read them.

## Searches not found or unclear

- „najmniejszą zmianą” over two numbers has no measure in the task or the foundation; I-1 rests only on dominated choices, where no measure is needed.
- D-289 gives no order between „nie znasz jeszcze celu” and „wygaszone na tej mapie” (M-4).
- D-327's *Verification* was not read in its unchanged middle (see *Unread material*).
- The node test runner's pass counts did not appear in my one-line log (its lines start with a symbol my filter did not match); the exit codes stand, and `npm test -- <file>` fails a run with no test executed (`guidelines/testing.md:361-366`).

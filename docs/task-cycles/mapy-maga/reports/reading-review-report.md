PASS 3f71cb2e

# Reading of the decisions the review of the whole change left unread — task mapy-maga, correction 1, remark 6

Range: `0f1152a84ec842d7822184526f4aff871ba999fb..3f71cb2e`, read through git (`git show 3f71cb2e:<path>`,
`git diff 0f1152a8..3f71cb2e`); `git rev-parse HEAD` in the worktree gave `3f71cb2ee53589937f2ce7aa8043ba71d2daff60`.
Method: `.the-way/task-cycle/review/SKILL.md` with `.the-way/task-cycle/review/fix.md`, narrowed by remark 6 of
`reports/correction-1-remarks.md` to the decisions the handoff lists.

## Read whole (at 3f71cb2e, `foundations/decisions.md`), with rationale, rejected options and list of checks

- Added or changed by the change (8): D-120, D-289, D-308, D-310, D-327 (its list of checks whole), D-466, D-468, D-477.
- Unchanged, of *Decisions in play* about what the change touches (22): D-18, D-24, D-58, D-119, D-126, D-136, D-144,
  D-175, D-187, D-314, D-316, D-325, D-333, D-388, D-398, D-427, D-428, D-429, D-438, D-448, D-449, D-464.
- Glossary entry `wall` (`foundations/glossary.md`); invariants `first-exploration-discovery`,
  `instrument-game-agreement`, `content-identifiers` (`foundations/invariants.md`).
- The task's *Decisions in play* (`.runs/task-cycles/mapy-maga/task.md:167-213`), and the rest of the task for its
  *To do*, *Questions to settle* and *Settlements to record*.

30 of the 30 decisions the handoff names read whole.

## Findings

### Critical

none

### Important

none

### Minor

**N-1 — suppression judged over every skill that grows a pair, the repertoire over the archetype's predispositions.**
`src/browser/sim/understanding.ts:102` (`suppressedPair`), used by `outsideReason` (`understanding.ts:356-370`), by the
pick (`src/browser/view/program-editor.ts:737`, through `suppressedActionOn`) and by the load
(`src/browser/sim/saved-game.ts`, `neverPicked`, `characterAction`, `agreeFiresWithMap`, `record`).
`suppressedPair` is true only where *every* skill that grows the pair is suppressed, whatever the archetype, while
`repertoireOf` closes the pair where every grower *among the predispositions* is suppressed. For a pair grown by a
suppressed skill of the archetype and by a second skill outside the archetype, the rule leaves the repertoire, but
`outsideReason` falls through to „jeszcze nieodkryte: {label}” (against D-310's rationale: „a discovered action of a
suppressed skill reads as suppressed, never as undiscovered”), the pick shows the cell greyed with no reason, and the
load would admit what the simulation never makes. Why Minor: no such pair exists today — no pair of
`src/browser/sim/data/skills.ts` has two growers, and the one archetype, „Mag żywiołów”
(`src/browser/sim/data/archetypes.ts:21-37`), holds every skill, a case D-289's rationale sets aside („An action the
archetype does not teach has no case here”). It becomes real with a second archetype or a pair grown by two skills.
Evidence: reading of the two functions; the test `tests/sim/suppression-reasons.test.mjs:104-114` lays the second
grower in `kicking`, which the archetype holds, so it does not reach this case.

**N-2 — the screen case of „Odbiera” keeps a message that no longer holds.**
`tests/view/maps-screen.test.mjs:779-783`: the assertion message is „a map with no cap has no part „Odbiera””, while
D-327 now gives the part on a map with no cap that suppresses a skill. The assertion itself (Las — głębiej, no cap, no
suppression) stays right; the message misleads a reader of a failure. No screen-level case shows the part „Odbiera”
drawn on the card of Martwa strefa: `capLines` holds it (`tests/view/map-lines.test.mjs`, case „each skill the map
suppresses gives a line „gasi:” …”), and `src/browser/view/map-card.tsx:238` draws the part from `caps.length` alone, so
the gap is small. Polish.

**N-3 — load cases tied to free numbers of the two maps.**
`tests/sim/saved-game-suppression.test.mjs:99-105` and `:257-265`: the case of a map run completed in the minute in
which a walk ended needs Pustkowie's streak of 196 game minutes, „Wprawny krok” and seed 10, and on Martwa strefa seed
119 with the wolf's 0.034 and 29. These numbers are free by D-449 and the task's *Context* says the cycle of task 11
may change them. The case asserts its preconditions, so a change of the numbers fails loudly instead of passing
falsely; the cost is a re-picked seed at each tuning, as commits `d68d784f` and `ec5bad19` already show. Minor.

**N-4 — the invariant test of map-run tiles pins the stocks of the two new maps.**
`tests/invariants/test_map_run_tiles.py:106` and `:124-129` write out the stocks of Pustkowie and Martwa strefa,
numbers no decision names; D-449's *complies* example names „the resources of a new map set by the change as its check
needs them, with no decision or invariant naming them and no test expecting them”. The file already pins the stocks of
the other maps (Zbocze, Las — jar), so the change follows the file's pattern; a later tuning of a stock edits the test
too. Minor; the pattern predates this change.

## Against the decisions read — what the change does

- D-120 (changed): the second paragraph holds in the code — `repertoireOf` with `suppressedOn(mapId)` (`understanding.ts`),
  `programOf` with the map in `game.ts` (send, minutes), `loop.ts` (earning loop), `judging.ts`, `balance/engine.mjs`
  (instrument); `skillsOn` for the passive branches in `run.ts` (pick, minutes, landing, finish, body), `combat.ts`
  (turns, „Rozbłysk”), `spells.ts` („Głębsza odnowa”), and the view's minutes and prices; the character keeps its
  skills (`skillsOn` never written back). Each part of the list of checks has a test: `tests/sim/suppression.test.mjs`,
  `suppression-effects.test.mjs`, `suppression-reasons.test.mjs`, `saved-game-suppression.test.mjs`,
  `tests/view/suppressed-pick.test.mjs`.
- D-289 (changed): `actionPick` gives „gałąź niewykupiona” first for a branch not bought, „nie znasz jeszcze celu” for no
  target, then „wygaszone na tej mapie” (`program-editor.ts:720-738`); none outside a map run (`suppressedOn(undefined)`).
- D-308, D-310 (changed): `judgeRule` asks `outsideReason` before the condition (`program.ts:816-824`); order
  „jeszcze nieodkryte” → „gałąź niewykupiona” → „wygaszone na tej mapie”, the knowledge for the first taken from
  `knownRepertoire`, which leaves no skill out, so a discovered suppressed action never reads as undiscovered.
- D-327 (changed), list of checks whole: `capLines` (`src/browser/view/map-lines.ts:272-281`) puts „gasi: {name}” in
  `warning` after the caps, names from `SKILLS`, in the map's order, also with no cap, and nothing more on a map that
  suppresses nothing; tested in `tests/view/map-lines.test.mjs` (Martwa strefa with no cap; a made-up capped map whose
  order differs from the skills' data). The list of departures now counts five, and `„Odbiera” has no „gasi:”` is gone.
  Other checks of the list are untouched by the change.
- D-466 (changed): data order Skraj lasu … Las — głębiej IV, Pustkowie, Zbocze, Las — matecznik, Las — jar, Martwa strefa
  (`src/browser/sim/data/maps.ts`), as the rule gives (right after the line of rungs of Las — głębiej, the last map Las
  opened; Martwa strefa right after Las — jar, which opened none); tests in `tests/sim/data.test.mjs`,
  `tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `end-window-lines.test.mjs`.
- D-468 (changed): `programsWithoutThing` leaves the holders out of the row without the thing alone; the check and the
  candidates' measurement keep them (`balance/progression.mjs`); `--holder-programs` in `balance/cli.mjs`; the sentence
  names holders by label (D-428). Tested in `tests/balance/progression.test.mjs` and `cli.test.mjs`.
- D-477 (new): `stockFor`, `fedAttempt`, `feedOf`, `ownItemsOf` match each sentence — empty-chest attempts first, a fed
  attempt only where none completes and only for a candidate whose map lays an own item at a density above 0 and whose
  stock came from a supplier, fills up to what the candidate's own stock held, a closing fill, the bound on each, a short
  fill ending the candidate's runs, no feeding of a supplier, a fed attempt taken only where strictly better. Tested in
  `tests/balance/progression-feed.test.mjs`.
- Unchanged decisions: D-18, D-24 (region in data, `REGIONS` with „Pustkowie” last), D-58 (37 °C does not cool), D-119
  (discovery on Martwa strefa, test `suppression.test.mjs:252`), D-126, D-136, D-144 (creature data untouched), D-175,
  D-187, D-314, D-316 (both maps' conditions open with a streak), D-325 (region „Pustkowie · 0 z 2”), D-333, D-388 and
  D-398 (their maps' rows untouched), D-427 (new program in `tests/sim/reference-programs.mjs`, read by the test and the
  instrument), D-428 (new program last), D-429 (no result file in the range), D-438, D-448 (no entry or solving
  condition that asks for the thing), D-449 (D-449 unchanged; N-3, N-4), D-464 (both maps whole rows; a rung row cannot
  give `suppresses`), the glossary entry `wall`, and the three invariants (their tests iterate every map of `MAPS`, and
  `instrument-game-agreement` gets a case on Martwa strefa; `test_content_identifiers.py` lists the two maps): no
  departure found.

## The remarks of correction 1

- Remark 6 (the review read 13 of 131 decisions in full): made by this reading, narrowed as the remark gives — the 8
  decisions the change adds or changes and the 22 unchanged ones of *Decisions in play* about what it touches, D-327 with
  its list of checks whole, each read whole.
- Remarks 1–5, Minor 1, Minor 3, outside the scope 3 and 5: outside this reading's handoff (another agent fixes 4, 5 and
  the minor ones; 1–3 let through); not judged.

## Declined to judge

- The load's admission of a manual map run completed in the minute a walk ended (`saved-game.ts`, `currentActivity`,
  D-386): outside the decisions of this reading.
- Remark 4 (a chosen greyed cell shows no chosen frame, D-289's „shown chosen and greyed”): another agent fixes it.
- The sentences of the balance skill (`.claude/skills/loop2-balance/SKILL.md` and its copy): another agent fixes them.
- The changes to `guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`:
  guidelines are outside the narrowed reading.
- The measured results behind D-438, D-448 and the comparison of Q6 (solvable, harder, with the thing better): they
  stand in the request's description and are not re-measured; a heavy measurement is outside this session's rule.
- A rung opened by Martwa strefa inheriting its `suppresses` (D-464): no such rung exists.

## Checks run

- `git rev-parse HEAD` — exit 0, `3f71cb2ee53589937f2ce7aa8043ba71d2daff60`.
- `git log --oneline 0f1152a8..3f71cb2e`, `git diff --stat 0f1152a8..3f71cb2e`, `git diff 0f1152a8..3f71cb2e -- <files>` —
  exit 0.
- `gh pr view 192 --json headRefOid,statusCheckRollup` — exit 0: the CI job „tests” concluded SUCCESS on head
  `3f71cb2e` (CI's own run, not mine).
- Manual: each decision named above compared with the code and the tests that carry its anchors.
- Not run: no test file and no measurement (session rule: nothing heavy; tests need a built worktree of the head). The
  tests protecting the decisions are therefore unverified by me beyond CI's result.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md` — the method for a correction review.
- D-149, D-214, D-215, D-397, D-465, D-309, D-315, invariant `program-rule-pick` — read whole where they stood beside
  the named entries in the windows read; none bore on a finding.
- `src/browser/sim/data/skills.ts`, `src/browser/sim/data/archetypes.ts` — the growers of each pair and the archetype's
  predispositions, for N-1.
- `src/browser/view/map-card.tsx` (unchanged in the range) — how „Odbiera” is drawn, for D-327.
- The tests of the range named above — to compare each decision's list of checks with a test.

## Working copies

`.runs/reading/` held `decisions.md`, `glossary.md` and `invariants.md`, copies of
the foundation at `3f71cb2e` (`git show`), read in place of the working files; removed before return. No worktree,
clone or screenshot made.

## Unread material

30 of the 30 decisions the dispatch names read whole; the glossary entry and the three invariants read whole; the task
read whole. Not read, by the narrowing of remark 6 and the handoff: the guideline files, the author's and the
correction's reports (the handoff names none), and the decisions of the foundation outside the list.

## Searches not found or unclear

none

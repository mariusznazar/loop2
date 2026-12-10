# Report of the fix — review of the whole change

**Status:** done. All four findings are fixed; none is contested.

Range from the reviewed head `a95bc638`; new head `b824c7d1`.

| Commit | What |
|---|---|
| `f5d5c1e2` | the rename (M-1), the view case (I-1), the two places in the sweep (M-3) |
| `b824c7d1` | D-189's *Rationale* (M-2) |

## Findings

**I-1 (blocking) — fixed.** New case in `tests/view/world-area.test.mjs`, „a manual run of a map
another character completed shows the plain line of its practice in text, and no sentence that it
pays none”: a run sent on Las, which the account solved and the character has not completed. It
asserts the line „Wprawa w tym przejściu: Eksploracja +12”, the class `run-practice` with no
`unpaid`, the colour `var(--text)` through the real stylesheet, and no solved sentence. Shown with
the reviewer's probe `review-whole-probe-practice-line.diff` applied: exit 1, that case alone fails
(20 of 21 pass); probe removed with `git checkout -- src/browser/view/world-area.tsx`: exit 0, 21 of
21 pass. The code needed no change.

**M-1 — fixed.** `Character.solvedMaps` is now `Character.completedMaps`, and
`characterSolvedMapRun` is `characterCompletedMap`, in the types, the saved document and every
reader. `GameState.solvedMaps` and `solvedMapRun` keep their names and meaning. The save version
stays 20, as the handoff gives, and the test document of version 20 is rewritten in place. Name
chosen over `completedMapRun`, which would read as a map run that has completed; cost if wrong
after the merge: another raise of the version.

**M-2 — fixed.** The sentence „What decides that a map run is a manual map run of a solved map … and
the map is then solved.” is out of D-189's *Rationale*. D-214's *Rationale* already gives the point
about a restart, so nothing moved. D-189 stays marked `the cycle's`.

**M-3 — fixed.** `game.team.characters.0.completedMaps.0` and `game.run.characterCompletedMap` are in
the precondition list of „no value a document can hold, at any place of it, throws out of the load”;
the case passes, so the sweep reaches both.

## Checks

| Command | Exit |
|---|---|
| `node --test tests/view/world-area.test.mjs` with the probe applied / without it | 1 / 0 |
| `node --test "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"` (4123 pass) | 0 |
| `npm run typecheck`; `npx prettier --check` and `npx eslint` on the changed files; `node tests/quality/eslint-size-rules.mjs` (0 reports) | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `python -B -m unittest discover -s tests/invariants -p <file>` for `test_character_team`, `test_program_closed_lists`, `test_map_run_tiles`, `test_minute_span_split`, `test_simulation_randomness`, `test_player_map_run_pace`, `test_content_identifiers` | 0 |
| `python -B -m unittest discover -s tests/agent_workflow -p "test_*.py"` | 0 |
| `foundation_check.py` (0 errors); `check_instructions.py` (0 errors, 0 warnings); the two copies of `loop2-play` compared | 0 |

Not run: `npm test` whole and a full `progression` measurement (the handoff), the other Python tests,
StrykerJS. The browser check was not repeated: the fix changes no word, role or layout of a screen.

## Invariant tests changed

`save-version` and `solved-map-manual-run` (`tests/sim/saved-game.test.mjs`: the renamed keys and the
two added places), `solved-map-manual-run` (`character-maps.test.mjs`, `trip.test.mjs`,
`tests/balance/engine.test.mjs`: the renamed keys), and the renamed keys in `team.test.mjs`,
`loop.test.mjs` and `program_fixture.py`. No assertion is removed or weakened.

## Other places that state what changed

Searched with `git grep` over the repository without `.the-way` for `characterSolvedMapRun`, for
`solvedMaps` read from a character, and for every remaining `solvedMaps` in `src/browser/sim`,
`guidelines`, `foundations`, `.claude`, `.agents` and `tests`.

- Changed: the sources and tests above, `balance/engine.mjs`, the trust-boundary row of
  `guidelines/testing.md` (the mark's name), both copies of the play skill (`completedMaps` of the
  character).
- Left, because they are the game's own `solvedMaps`: the state key and its readers. No foundation
  entry names either of the renamed keys.

**Defects left uncorrected:** none.

## Working copies

`.runs/author/` (logs and the two edit scripts) — removed.

## Unread material

The findings file and the handoff were read whole, with `fix.md`. The files changed by the rename
were edited by exact replacements with counted matches and read at the changed places, not whole.

## Searches not found or unclear

none

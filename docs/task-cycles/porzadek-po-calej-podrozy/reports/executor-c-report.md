# executor-c report: part C (items 11, 12, 13, 14, 15, 18 and settlement row 1)

**Status:** done

## Commits

Branch `wip/porzadek-c`, base 99facb883, not pushed.

- 526969cef docs: :memo: say which picture and which screen the play recipes start from
- 93a804c81 docs: :memo: record the outline of the camp arrow and mark the tests of D-142, D-532 and D-1530

Files (git diff --stat): `.agents/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-play/SKILL.md` (8 lines each, +5 -3 before the rewrap, copies byte-equal), `foundations/decisions.md` (17 lines changed), `tests/sim/journey-attacks.test.mjs` (+1), `tests/sim/journey-run.test.mjs` (+7 -1), `tests/view/maps-record.test.mjs` (+1).

## Items

- 11: `decision: D-142` line on "an attack interrupts the action, ..." in `tests/sim/journey-attacks.test.mjs`.
- 12: `decision: D-532` line on "a screen built anew on the same storage shows the record again, and a storage of another game shows none" in `tests/view/maps-record.test.mjs` (a D-441 test of the creature's record number). This file is under `tests/view/`, which the handoff gives to part B, while it gives me "the D-440/D-441 test of item 12": check for a merge overlap (one comment line).
- 13: the test "the chest takes of „Wynieś” what it has room for" in `tests/sim/journey-run.test.mjs` is renamed to "a step of „Wędruj” onto the camp tile ends the journey, and the chest takes of „Wynieś” what it has room for", gets the `decision: D-1530` line and asserts the step is one of „Wędruj”. D-1530 *Verification* is now `invariants: journey-practice.`
- 14: D-128 *Rejected*, last part now "what was weighed is unknown".
- 15 and row 1: D-1476 new sentence in its own paragraph, `narrows D-41`, *Rejected*, *Verification*.
- 18: both copies of `loop2-play`: `.journey-screen .scene` in "Watch the border of two lands"; "Hold the clock" says its script starts on the screen of the map run.

## Foundation entries

**D-1476, `row 1`**
- EN: The outline of the arrow to the camp takes the colour of the role `tile-hidden` for contrast, and there that colour does not mean a place not yet known.
- PL: Obwódka strzałki do obozu bierze kolor roli `tile-hidden` dla kontrastu, a nie w znaczeniu „tego miejsca jeszcze nie znasz”.
- Also: `narrows D-41`; *Verification* "No invariant and no test checks the colour of the outline of the arrow to the camp." (no pair of examples: the boundary is clear and tests hold other parts); *Rejected* "for what the whole world holds and for the colour of the outline of the arrow to the camp, what was weighed is unknown".

**D-128, `the cycle's`** (task item 14, no row; only *Rejected* changes)
- EN: For an action or a condition that no event reveals and the journeys teach, nobody knows what other way was weighed.
- PL: Dla czynności i warunku, których nie odkrywa żadne zdarzenie, a uczą ich podróże, nie wiadomo, jaką inną drogę rozważano.

**D-1530, no mark** (only *Verification* changes; foundation_step.md gives such an entry no mark)
- EN: A journey ends well only by a walk back to the camp, any step onto the camp tile ending it, and a test now holds that for a step of „Wędruj”.
- PL: Podróż kończy się dobrze tylko powrotem do obozu, każdy krok na kafelek obozu ją kończy, i test trzyma to dla kroku „Wędruj”.

No new decisions.

## Checks

- `npm ci` through `heavy.py`: exit 0.
- `npm test -- tests/sim/journey-attacks.test.mjs`: exit 0, 15/15.
- `npm test -- tests/sim/journey-run.test.mjs`: exit 0, 22/22.
- `npm test -- tests/view/maps-record.test.mjs`: exit 0, 10/10.
- `npm test -- tests/agent_workflow/test_loop2_play_skill.py`: exit 0, 8 tests.
- `npx prettier --check` and `npx eslint` on the three test files: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- `npx eslint -c tests/quality/eslint-size-rules.mjs <three test files>`: exit 2, "No files matching the pattern" (that way of calling it does not work); not rerun. D-425 puts no file limit on `tests/`.
- Not run: the full suite and `tests/quality` (the cycle's run).

**Own-work check.** Requirement most at risk: item 13, that the marked test holds "any step onto the tile of the camp ending it". Break: in `src/browser/sim/run.ts` the good end of a journey was allowed only for „Idź” to the camp. `npm test -- tests/sim/journey-run.test.mjs`: exit 1, 18/22, the renamed test among the four failing. Restored with `git checkout` (a first attempt at the break did not type-check and was redone). The passing run above is from before the break.
The lines of items 11 and 12 were put on existing tests and were not seen failing. The D-142 test holds the counting of the quiet and the interruption, not the "reveals" and "gives way to the return to the camp" parts of the quoted sentence.

**Walk in the running product:** this part alters no behaviour a user sees (foundation, test comments, one test title, the play skill).

## Choices

- Item 13: marked an existing test whose „Wędruj” step ends the journey; rejected: a new test (one more test of the same setup). Cost if wrong: the title names two behaviours. `camp-walk.test.mjs` was not used: its „Wędruj” step does not reach the camp.
- Item 12: a view test that reads the number back from the browser's storage; rejected: the `tests/sim` judging tests, which compute or mark a judging and do not show that the view draws the record from that storage.
- D-1476 sentence has no "(D-41)" and no *Rationale* addition: anything beyond the row would make the entry the cycle's.

## Other places that state what changed

Searched for the removed D-1530 wording ("onto the tile of the camp"), the removed D-128 wording ("mark in its row of the data") and "screenshot of `.scene`": the only hits left are D-1530's binding sentence and the two test lines that quote it. The outline colour is also stated in `guidelines/styleguide-browser-view.md` (line 1356) and in the comment in `src/browser/journey-map.css`; both agree with the new sentence and were not changed. No repeated code taken over.

## Reaches beyond the dispatch

`.the-way` files of the record-decision method (`read.md`, `decide_entry.md`, `way_of_working.md`, `rules.md`, `examples.md`, `template.md`), D-425 (file size), `tests/agent_workflow/test_loop2_play_skill.py` (its run), all to write and check the entries and the skill copies.

## Working copies

The worktree `.runs/executor-c/wt` of the task worktree and the scripts and logs beside it in `.runs/executor-c/`; removed before returning (the branch `wip/porzadek-c` stays).

## Unread material

- Invariants of the touched parts: read `journey-practice` and `design-token-contrast` whole; of the invariants with part `every` or `agent-workflow`, the headings alone.
- Part map: the entries `agent-workflow` and `product-foundation`; not `simulation` or `browser-view`.
- Files changed but read only in part, by the passages searched: both `SKILL.md` of `loop2-play`, `journey-run.test.mjs`, `maps-record.test.mjs`, `foundations/decisions.md`.
- The example decision WAY-03 that `examples.md` names.

## Searches not found or unclear

- The handoff gives `tests/view` to part B and the D-440/D-441 test of item 12 to me; the only tests found that show the record number drawn from the browser's memory stand in `tests/view`.

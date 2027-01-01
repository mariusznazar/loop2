# Report — slice 23 (executor)

**Status:** done with concerns

## Files and commits

Base db4bb65d4. Branch `task/pierwsza-podroz-s23`, worktree `.runs/slice-23`.

- 6d8e94094 feat: keep the hints and the reset window true on a journey
- 6b6a20463 fix: name the character of the journey in a hint on its screen
- cf2a082de refactor: keep the tracker of the hints under the size of a function (the second commit state left `createTutorialTracker` at 201 lines; a helper `endsAtStop` brought it back under D-425)

Changed (`git diff --numstat` of base..6b6a20463; cf2a082de then moves a few lines within the tracker):

- `src/browser/view/tutorial-tracker.ts` (+27/-13 before cf2a082de)
- `src/browser/view/tutorial-moments.ts` (+11/-8)
- `src/browser/view/tutorial-layer.tsx` (+27/-11)
- `src/browser/view/start-anew-lines.ts` (+3/-3)
- `tests/view/journey-hints.test.mjs` (+182, new)

## Checks

`npm test -- tests/view/<file>.test.mjs`, last run on the final code:

- journey-hints: exit 0 (5/5)
- tutorial-moments: exit 0 (9/9)
- tutorial-tracker: exit 0 (16/16)
- tutorial-layer: exit 0 (18/18)
- start-anew-window: exit 0 (13/13)
- page-reset-scope: exit 0 (10/10)
- tutorial-first-run, tutorial-first-run-steps, tutorial-archetype-window: exit 0 (8, 5, 11)
- tutorial-menu-wait, tutorial-copy-amber: exit 0 (2, 7), run before the last two commits
- **function-save-lines: exit 1 (10/11)**, see concern 1. Run before the last two commits, which do not touch its subject.

Other checks: `node tests/quality/eslint-size-rules.mjs` (0 over a threshold at the end), Prettier and ESLint on the changed files clean, `foundation_check.py` 0 errors. Not run: the full gate and `tests/quality` (handoff; CI).

Failing runs seen first:

- journey-hints on the base code: exit 1, 4 of 5 failed on assertions (window of the first run twice, „w tej podróży”, pause of the journey). The discovery case passed on the base.
- All but the reload case, the discovery case included, were also seen failing with `screenLets` returning false on a journey and `journeyStop` forced false.
- The assertion „Jak Ala wybiera” failed before 6b6a20463 (it read „Jak Ola wybiera”).
- During the work, two first-run cases failed on my first implementation (`follow()` forgot the run on an ended journey). One of the two then still failed because the test used `send` where it needed `sendPlayer` (a test error).

## Concerns

1. **A test outside my Change and Checks now fails.** `tests/view/function-save-lines.test.mjs:189`, case „the window „Zacznij od nowa” says that „Programy” takes the functions and the run keeps its copies”, asserts the old explanation word for word. The cause is the requirement (To do 13): the sentence now reads „… Trwająca wyprawa, podróż i pętle idą dalej ze swoją kopią programu i funkcji.” The repair is that one literal. I left it for the orchestrator to place. I did not run it on the base; its expected literal is the base text of `start-anew-lines.ts`.
2. **For the slice that builds the journey screen (the pick animation).** The layer now pauses through `game.outing()`, but `options.pick` is the `screenState` of `game-view.ts`, which is built over the map store: its `playPick` reads the rows from the map run's state. Unless the journey screen gives a play of its own, or `screenState` reads the outing, the hint's animation and „Pokaż jeszcze raz” will not play (or not pause) on a journey. My test passes a stand-in `pick`.
3. **For the same slice (marks).** The journey screen must carry the `data-tutorial` marks of the later hints and `data-tutorial-window` for the archetype windows, as the run screen does.
4. **Edges the tracker cannot close from its inputs** (it sees only the shown outing; `state-store.ts` is outside my Change). Found by reading, not tested:
   - A later hint of a map run that has stood and was not closed counts as shown when the journey screen takes the view and the moment does not hold there, and the reverse. An archetype window of a journey left by the browser's back counts too, so D-1019's window at Siedziba does not follow.
   - „Pokaż podpowiedzi od nowa” pressed on the journey screen does not take `pausedForTutorial` off a map run left standing (D-519): `journey-store.ts` keeps the map run through `besideJourney`.
   - After a restore and a reload, `spentAtLoad` does not see an archetype meeting that stands on a journey, so its window stands at once instead of at Siedziba (D-528).

## Own-work check

Requirement most likely unmet: „the steps of the first map run never stand there” together with the Slice 21 note (a left first run is not forgotten by a journey). Checked by the two first-run cases of journey-hints (through `journeyEnded`, and a run left by reload): both pass now, both failed earlier as listed above. To do 13: read the diff of the three explanations; the sentences for a standing journey are unchanged.

## Walk and screenshot

The change alters what a user sees (hints on a journey, three explanations in „Zacznij od nowa”). Walk: not made; the plan leaves the walks to Slice 25, so To do 4 (hints part) and To do 13 are left to it. Screenshot and states in a browser: unchecked, the handoff allows no browser here and the journey screen holds only its heading.

## Choices

- „w tej podróży” is written by the layer at draw time, when the shown screen is `journey`, by replacing „w tym przejściu”. Rejected: a second text in `data/hints.ts` (outside my Change). Cost if wrong: a reworded hint of the data would silently keep the map words; the test catches it for `copyChange`.
- `mapRunGoesOn` keeps its name and now means the shown run, a journey included (as `mapRunEnded` does). Rejected: a rename, which would change `tutorial-moments.test.mjs`.
- The moment of the first map run now lasts while the tracker's `firstRun` holds, cleared by a stop of the run or by a shown map run that has ended. Rejected: reading it from the shown state, which a journey view makes blind to the map run.
- `TutorialLayerGame` now takes `outing` too.
- The character named by a hint on a journey screen is the journey's.
- The wording of the three explanations is mine: „oraz trwająca wyprawa i podróż”, „Trwająca wyprawa, podróż i pętle …”. No test of their own (a wording test).

## Reach beyond the dispatch

Read, to see how the tracker is fed and what a journey view holds: `sim/outing.ts`, `sim/hints.ts`, `sim/data/hints.ts` (the hint data), `view/state-store.ts`, `view/journey-store.ts`, `view/journey-entry.ts`, `view/screen-registry.ts`, `view/pick-pause.ts`, parts of `view/game-view.ts`, `view/run-screen-state.ts`, `sim/run-readouts.ts`, `sim/programs.ts`, D-425, and the test fixtures `journey-fixture.mjs`, `store-fixture.mjs`, `tutorial-tracker.test.mjs`, `journey-saving.test.mjs`.

## Working copies

A backup of `tutorial-tracker.ts` for the break-on-purpose run, in `.runs/slice-23/.runs/executor-23/tr.bak`; restored and removed, the directory removed too. Temporary test logs in the worktree root were removed.

## Other places that state what changed

Searched across tracked files for „wyprawa i pętle”, „w tym przejściu”, „screen of a map run alone”, „moments of a manual map run”.

- Found and left, outside my Change: `tests/view/function-save-lines.test.mjs:189` (concern 1).
- `src/browser/view/function-save-lines.tsx:53-55` holds the same pair „w tej podróży” / „w tym przejściu” for the lines of D-172. It chooses a phrase by the shown run, mine replaces one inside a text of the data, so I merged nothing.
- Left as they are (they state other things or still hold): `data/hints.ts:688` and `tests/sim/hints.test.mjs:134` (the map text), D-172 at `foundations/decisions.md:10623` (agrees).
- Updated in my files: the header comments of the tracker, the moments and the layer, and the doc comments of `screenLets`, `runStopped` and `characterName`.

## Unread material

None. `styleguide-browser-view.md` from line 1101 on was read after the commits, when its first read had been over the limit of the tool; it changed nothing in the slice.

## Searches not found or unclear

None.

## Addendum — concern 1 closed

The orchestrator added `tests/view/function-save-lines.test.mjs` to the slice's Change. Its one expected literal now names the journey; the cause is the requirement (To do 13). Concern 1 above and the failing line under Checks no longer hold.

- Commit 06f54336f test: expect the journey in the explanation of the programs reset (+1/-1 in that file).
- `npm test -- tests/view/function-save-lines.test.mjs`: exit 0 (11/11).

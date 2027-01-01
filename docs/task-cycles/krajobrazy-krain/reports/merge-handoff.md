# Handoff — the merge of the target branch into the task branch

- Stage: reconciliation with the target branch. Merge `origin/main` into task/krajobrazy-krain (head e4e5ff52). Main now holds the request of `porzadek-po-pierwszej-podrozy` (fights on the scene of a journey, `journeyStanding(run)`, `JOURNEY_LANDS` in `sim/data/lands.ts`).
- Known conflicts: `src/browser/view/journey-strip.tsx` and `src/browser/view/map-landscape.ts`. Keep both sides: the land of the character comes from `journeyStanding(run)`, the map of a land from `LANDS[land].shownAs`, `JOURNEY_LANDS` from `data/lands.js`.
- Beyond the conflicts, check that the two changes hold together in behaviour: what main brought onto the scene of a journey (fights, whatever the scene now remembers or draws) with a passage over a border and with the one scene per land this change holds. Fix in the merge commit or a following commit what does not hold, and name it.
- No decision numbers need renumbering unless `foundations/decisions.md` on main holds D-1490 or D-1491; say if it does.
- Run the tests of the files concerned (2 processes, larger batches and `tests/quality` through the shared queue), ESLint, the foundation check and the instruction check. No full test set, no full gate: CI runs them.
- Then look in one browser (headless, at least 6 GB free) at one passage between two lands, on the computer and at 360 x 740, frame by frame, and state what you saw; if main makes a fight possible during or right at a passage, look at that too. No new screenshots unless the picture differs from what the request shows.
- Commit, do not push. Private paths never in a commit or tracked file. Working copies in `.runs/author/`.
- Report: `.runs/task-cycles/krajobrazy-krain/reports/merge-report.md` (input of the cycle's scripts, write it as a file).

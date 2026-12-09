# Findings to fix — Minor findings of the review of the whole change

Source: the review of the whole change, `PASS 78f2e831777b4329555a2df9b932ef5860e0d153`, range
`f50dd9e3..78f2e831`. There is no blocking finding. The reviewer lists three Minor findings, each
marked within the task. They are quoted in the reviewer's words. Blocking findings: none, so no
mark `Contradiction:` applies.

### Minor

**M1 — `src/browser/view/program-panel.tsx:1018-1023` (`showProgram`) and
`tests/view/run-screen.test.mjs:962-981`, within the task.** `showProgram` resolves the program
through `savedShown` (`program-panel.tsx:359-366`), not through `asPlayed`, so a panel of the screen
of a map run that is asked `showProgram(<the played program>)` shows the program the character plays
as a saved program — the state the change's own D-166 sentence says never stands there („the panel of
that screen shows it as the copy alone, never as the saved program”), and its doc comment
(`program-panel.tsx:184`, „as a pick on the list „Program:” does”) no longer holds for that number,
since a pick can no longer reach it. No code of the product calls `showProgram` on a panel in mode
`run` today (`src/browser/view/programs-entry.ts:111` is the only caller, on Programy), so no player
reaches the state; the author's report says the same. The one place that does reach it is a test:
the D-336 case „while the program panel shows a saved program a click on Teraz scrolls nothing”
builds its precondition with `game.panel.showProgram(1)` on a game of one program whose copy belongs
to program 1 (`underway()`/`diverged()`, `run-screen.test.mjs:750-768`), i.e. on exactly the state
D-166 now forbids. The test still protects D-336 (a `scrollToRule` that ignored `shown.kind` would
fail it), so it is not vacuous, but it rests on an unreachable state and on an interface that
contradicts the decision the change wrote. Suggested fix: let `showProgram` of a panel in mode
`run` go through `asPlayed` (or say in its comment that it serves Programy alone), and give the D-336
case a second program to pick.

**M2 — `src/browser/view/program-panel.tsx:340-351` (`canSwitchTo`), within the task.** The
condition `run.copy.programId !== shown.programId` can no longer be false through the product: the
panel of a map run never shows the copy's program as a saved one. The probe
`reports/review-whole-probe.mjs` replaced it with `true` in the built panel and ran
`program-panel`, `account-screen`, `rule-signs` and `run-screen` tests: 0 failing
(`reports/review-whole-probe-result.txt`). The author kept it on purpose as the statement of D-174's
sentence and named the cost. A line no test can fail, under the threshold of the size rule; Minor
by WAY-363. Either drop it or keep it with a comment that it guards `showProgram` (see M1).

**M3 — `src/browser/view/program-panel.tsx:213-254` (`UNSAVED_MARK`, `programListOptions`),
mandated by the task (*To do* 1), within the task.** The mark is appended to a name the player
types, and D-169 keeps names unique precisely so that „two positions of one select list” never
read the same. A player who names a program „Las — niezapisane zmiany” and plays „Las” with unsaved
changes sees two positions reading the same; the top one is always the played program, so the
player can still tell them apart by place. The author names this as a side observation. A defect
of the format the task gives, rare and of small effect on the user; Minor.

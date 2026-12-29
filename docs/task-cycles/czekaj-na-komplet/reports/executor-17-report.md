# Executor report: slice 17, the card in Siedziba says what a character waits for

**Status:** done

## Commit and files

`c35754c7f` feat(browser-view): :sparkles: say on the card what a waiting character waits for (not pushed)

| File | + / - |
| --- | --- |
| `src/browser/view/waiting-lines.ts` | +105 / -1 |
| `src/browser/view/team-cards.tsx` | +47 / -2 |
| `src/browser/view/headquarters.tsx` | +21 / -3 |
| `src/browser/headquarters.css` | +31 / -0 |
| `guidelines/styleguide-browser-view.md` | +1 / -0 |
| `tests/view/waiting-card.test.mjs` | new, 245 |
| `tests/view/waiting-character.test.mjs` | +1 / -1 (outside *Change*, see below) |

`waiting-lines.ts` gives Slices 18 and 19: `waitingLoopLine(loop, nowMs)` (null for a loop on its map),
`waitedLines(state, characterId)` (`{ text, warning, hint }` for each line, the ready-set line among
them) and `waitedTime(minutes)`, the one function of the words of a time.

## Checks

| Command | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/view/waiting-card.test.mjs`, test written first, with an empty `waitedTime` | exit 1: all 5 cases failed; the four whose messages were read show the old line, an empty list or empty times |
| `node --test --test-concurrency=2` on `waiting-card`, `team-lines`, `headquarters-screen`, `camp-lines`, `page-earning-loops`, `waiting-character`, `page-headquarters-report`, `tutorial-headquarters` | exit 0, 118 pass |
| `waiting-card` again after the quotation fix | 5 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1 first (3 errors: quotations in the new test not beginning a sentence of D-244), fixed, then exit 0 |
| `test_styleguide_length.py` (through the queue) | exit 0 |
| `test_function_and_file_size.py` (through the queue) | exit 0 |
| `npx eslint src/browser/view tests/view/waiting-card.test.mjs` | exit 0 |

Not run: the full gate and `npm test` (the handoff forbids it).

## Own-work check

Requirement most likely to be missed: Siedziba draws again on a change that only the new lines show (the
hour, another character's program or stopped work) and not otherwise.
- Draws again: the case "Siedziba draws again when the hour of the time or who sees to a thing changes"
  failed before and passes; in the browser the open page went from „robi Bartek” to „robi Bartek (praca
  stoi)” when Bartek's work stopped.
- Not otherwise: checked by reading only. `drawnOf` compares the text of the lines, not `nowMs`. No test
  holds it, since React leaves the DOM unchanged either way.

## Walk

The built game, headless Chromium of `playwright-core` through `tests/browser/local-game.mjs`, on a local
start over HTTPS on this Windows computer, layouts 1280 x 720 and 360 x 740 with touch. Game states
composed with the simulation, with every hint of the tutorial marked as shown (its step holds clicks
outside it). Script and readings: `reports/executor-17-walk.test.mjs`, `reports/executor-17-walk.txt`
(the script was run from `.runs/executor-17/`, so its relative imports are from there). Last run: 6 pass.

| Case | By what | Verdict |
| --- | --- | --- |
| A loop that starts with waiting: line with „od 0 min · domknięte 0”, „Zatrzymaj”, things, camp line (point 4) | card text, both layouts | pass |
| Waits after a run whose things were gone: waiting line and the missing thing (point 5); state made by `passLoops` after emptying the run's backpack, `completed` 0 | card text | pass |
| „59 min” turns to „1 godz.” on the open page (point 9) | card text | pass |
| Order and words: „robi sama, Bartek, przynosi … (też czeka)”, „przynosi Celina, …”, nobody in `warning`, both forms of the hint, long name (points 7, 9, 10) | card text, computed colours, screenshots | pass |
| „(praca stoi)” after Bartek's work stops | card text on the open page | pass |
| The thing arrives: the first in the team order that can take it sets off, the other waits on. Here Bartek's flint lands after Ala's turn of that minute, so Celina takes it and Ala waits (points 5, 6) | card text, live, both layouts | pass |
| „Zatrzymaj” while waiting: „W obozie”, „Pętla zatrzymana”, „Wybierz mapę →” | click, card text | pass |
| Phone: nothing scrolls to the side, no text over its frame, no touch area under 48 px | `phone-measure.js` | pass |
| Side observation | screenshots, page errors | nothing; `onPage` reported no unhandled error |

Not checked: „komplet gotowy, kończy pracę” in the browser (it lasts only while an action ends; held by
the jsdom case); a real phone, Firefox, Edge, a screen reader. No requirement left to a later slice for
the card; the screen Postać still reads „Pętla: {mapa} · czeka na komplet” (Slice 18).

## Screenshots

Pushed to `mariusznazar/screenshots`, branch `loop2/czekaj-na-komplet`, commit
`e8d99667a22a562f15af677fea3f0bb4b788a586`; they show only the made-up game.

![The cards of waiting characters in Siedziba, computer layout](https://github.com/mariusznazar/screenshots/blob/e8d99667a22a562f15af677fea3f0bb4b788a586/loop2/czekaj-na-komplet/slice17-card-computer.png?raw=true)
![The same cards, phone layout](https://github.com/mariusznazar/screenshots/blob/e8d99667a22a562f15af677fea3f0bb4b788a586/loop2/czekaj-na-komplet/slice17-card-phone.png?raw=true)

## Choices

- `team-lines.ts`, named in *Change*, is not changed. `loopLine` keeps its waiting branch because the
  screen Postać (`character-screen.tsx`, Slice 18) still calls it; the card calls `waitingLoopLine` first.
  Way rejected: a `nowMs` argument of `loopLine`, which would change a file outside this slice. Cost if
  wrong: Slice 18 has to remove the then unused waiting branch of `loopLine`.
- `tests/view/waiting-character.test.mjs`, outside *Change*: one expected line became „Pętla: Las · czeka
  na komplet od 0 min · domknięte 0”. The cause lies in the requirement of this slice.
- Roles and sizes: a thing line in `text`, in `warning` where nobody sees to it; the hint in
  `text-secondary` at the detail size. Way rejected: the whole list at the detail size, as the report
  lines. Cost if wrong: a longer card on a phone, a change of CSS alone.
- The waiting character among several makers reads „sama” at its place in the team order
  („robi sama, Bartek”). Way rejected: putting „sama” first, which D-244's team order does not allow.
- A clock reading earlier than the start of the wait shows „0 min”.

## Other places that state what changed

Searched: `loopLine`, `waitedThings`, `sinceMs`, `drawnOf`, „czeka na komplet” over `src/` and `tests/`,
and the header comments of the changed files.
- Changed: the header of `headquarters.tsx` („a character that can be sent”, and `waiting-lines.ts` among
  the sources of texts), the comment of `createHeadquarters`, the headers of `team-cards.tsx` and
  `waiting-lines.ts`, the styleguide rule „The screen Siedziba”, the test line above.
- Named only: `tests/view/waiting-character.test.mjs:164` and `character-screen.tsx` (the screen Postać,
  Slice 18); `send-lines.ts` (the tile of „Wyślij na wyprawę”, whose words are unchanged by the task).
- Code taken over: none.

## Working copies

`.runs/executor-17/` in the worktree (edit scripts, walk, probe, logs, screenshots, clone of the
screenshots repository) and a stray `.runs/executor-17-build.log`: both removed. The browser closed with
the tests and each local start ended and removed its own directory.

## Reach beyond the dispatch

- `src/browser/sim/types.ts` (`LoopWait`, `EarningLoop`), `loop.ts` (`stopLoop`, to read a failed walk
  step), `trip-lines.ts`: searched and read in parts, to type and check the new functions.
- `src/browser/sim/data/items.ts` (names and the flint's recipe), for the expected words and the walk.
- `tests/sim/camp-fixture.mjs`, `waited-things.test.mjs`, `tests/view/waiting-character.test.mjs`,
  `headquarters-screen.test.mjs`, `tests/browser/local-game.mjs`: to write the test and the walk.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `slice.md`, as the method gives.
- Earlier executor reports of this cycle, searched for „screenshot” only, to see how they were shown.

## Unread material

None of the files the slice names was skipped. Read in part, by the ranges given: `task.md` (lines 1-90),
`headquarters.css` (270-499), `foundations/part_map.md` (3-35), the decisions D-244 and D-447 whole.

## Searches not found or unclear

none

## Problems observed

- A composed camp program from `tests/sim/camp-fixture.mjs` needs `nextProgramId` raised, or the loader
  refuses the document as `shape` (walk only).

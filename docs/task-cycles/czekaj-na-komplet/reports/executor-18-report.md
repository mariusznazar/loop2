# Executor report: slice 18, the screen Postać of a waiting character

**Status:** done

## Commit and files

`107176e4f` feat(browser-view): :sparkles: say on the screen Postać what a waiting character waits for (not pushed)

| File | + / - |
| --- | --- |
| `src/browser/view/character-screen.tsx` | +38 / -5 |
| `src/browser/view/character-gear.tsx` | +8 / -7 (prop `inLoop` renamed `onLoopRun`, header comment) |
| `src/browser/character-screen.css` | +37 / -0 |
| `guidelines/styleguide-browser-view.md` | +1 / -0 |
| `tests/view/waiting-character-screen.test.mjs` | new, 143 |
| `tests/view/waiting-character.test.mjs` | +1 / -1 (outside *Change*) |

`src/browser/view/waiting-lines.ts`, named in *Change*, needed no change. The skills tab holds no
sentence of the loop, so nothing changed there. `tests/view/waiting-character.test.mjs` expected the old
header line „Pętla: Las · czeka na komplet”; the requirement of this slice changes it.

## Checks

| Command | Result |
| --- | --- |
| `npm run build`, then `node --test --test-concurrency=2 tests/view/waiting-character-screen.test.mjs`, test written first | build exit 0, test exit 1: both cases fail on the old line „Pętla: Las · czeka na komplet” and on an empty list of things |
| `npm run build` after the code | exit 0 |
| `node --test --test-concurrency=2` on `waiting-character-screen`, `character-screen`, `character-gear`, `character-gear-pick`, `waiting-character` | exit 0, 91 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `test_styleguide_length.py` (through the queue) | exit 0 |
| `test_function_and_file_size.py` (through the queue) | exit 0 |
| `npx eslint src/browser/view tests/view/waiting-character-screen.test.mjs` | exit 0 |
| `npx prettier --check src/browser tests/view` | pass (a first check of the changed files named two, fixed with `--write` before the runs above) |

Not run: the full gate and `npm test` (the handoff forbids it).

## Own-work check

Requirement most likely to be missed: the sentence of the loop is gone while waiting and still stands on a
map run, and the waiting lines are drawn again at a later reading of the clock.
- Sentence: the two cases of the new test, and in the browser count 0 while waiting (also after a put on),
  „Postać jest w pętli. …” at a character on its map run.
- Redraw: in the browser the open screen turned from „od 59 min” to „od 1 godz.”.

## Walk

The built game, headless Chromium of `playwright-core` through `tests/browser/local-game.mjs`, local start
over HTTPS on this Windows computer, layouts 1280 x 720 and 360 x 740 with touch (taps). Composed game
states, hints marked as shown. Script and readings: `reports/executor-18-walk.test.mjs`,
`reports/executor-18-walk.txt` (run from `.runs/executor-18/`, so its relative imports are from there).
Last run: 4 pass.

| Case | By what | Verdict |
| --- | --- | --- |
| Header: loop line „domknięte 0”, things in the list's order with who makes or brings, the hint, `warning` where nobody, camp line, „Zatrzymaj” (point 9) | header text, computed colours, screenshots | pass |
| „59 min” turns to „1 godz.” on the open screen | text | pass |
| No „Wybierz mapę →” at the waiting character (point 11) | link count 0 | pass |
| No sentence of the loop on „Wyposażenie” (point 11) | element count 0 | pass |
| A put on and „Zdejmij” in a pocket act at once, between the chest and the character | tile name, counter, the pick's counts 1 and 2 | pass |
| A rank bought and taken back act at once, no sentence of a next run on „Umiejętności” | branch tile text | pass for the screen; the effect on the whole set is held by the simulation's tests of Slice 5, not walked |
| „komplet gotowy, kończy pracę” with the camp line, while the action goes on | header text | pass |
| On a map run: no waiting lines, the sentence stands | header and note text | pass |
| „Zatrzymaj” while waiting: „W obozie”, „Pętla zatrzymana”, focus on „Wybierz mapę →” | tap or click, focus | pass |
| Long name; nothing scrolls to the side, no text over its frame, no touch area under 48 px | `phone-measure.js` | pass |
| Side observation | screenshots, page errors | nothing; `onPage` reported no unhandled error |

Not checked: a real phone, Firefox, Edge, a screen reader. No requirement left to a later slice for this
screen.

## Screenshots

Pushed to `mariusznazar/screenshots`, branch `loop2/czekaj-na-komplet`, commit
`9d6bdb46f373e60c25e11e8c300d4069c7500020`; they show only the made-up game.

![The screen Postać of a waiting character, computer layout](https://github.com/mariusznazar/screenshots/blob/9d6bdb46f373e60c25e11e8c300d4069c7500020/loop2/czekaj-na-komplet/slice18-screen-computer.png?raw=true)
![The same screen, phone layout](https://github.com/mariusznazar/screenshots/blob/9d6bdb46f373e60c25e11e8c300d4069c7500020/loop2/czekaj-na-komplet/slice18-screen-phone.png?raw=true)

## Choices

- „Zatrzymaj” keeps the place of the header card's button: at the right in the computer layout, and in the
  phone layout under the facts, so there it stands below the things and the camp line, not between the loop
  line and the things as on the card. Way rejected: moving the button between the lines on a phone, which
  changes the layout of the header card for one state. Cost if wrong: a change of markup and CSS.
- A second component, `HeaderWaited`, with its own classes and rules, in place of a shared one (see the
  repeat below). Way rejected: exporting `CardWaited` of `team-cards.tsx` and relying on
  `headquarters.css`, both outside *Change*. Cost if wrong: a change of the hint or the roles has to be
  made twice.

## Other places that state what changed

Searched: „Postać jest w pętli”, „czeka na komplet”, `loopLine`, `inLoop`, `waitingPractice`, „czeka w
pętli” over `src/`, `tests/`, the guidelines, and the header comments of the changed files.
- Changed: the header comments of `character-screen.tsx` and `character-gear.tsx`, the prop's comment, the
  styleguide rule „The screen Postać”, the test line in `tests/view/waiting-character.test.mjs` (outside
  *Change*).
- Named only, outside *Change*: `src/browser/view/team-lines.ts:100-108`, `loopLine`. Both its callers
  (`team-cards.tsx:100`, `character-screen.tsx`) now call `waitingLoopLine` first, so its branch for a loop
  with no run, „Pętla: {mapa} · czeka na komplet”, is no longer reached; its comment states it too.
- Named only: `guidelines/coding-browser-module.md` (example „Ekran w Reactcie: Postać”) names `loopLine`
  as a function composing the screen's text; still true, `waiting-lines.ts` is not named there.
- Unchanged by the task: `send-lines.ts:109` (tile of „Wyślij na wyprawę”).
- Code taken over, **repeat named and not merged** (files of the merge are outside *Change*):
  `CardWaited` in `src/browser/view/team-cards.tsx` (about lines 129-151) and `HeaderWaited` in
  `src/browser/view/character-screen.tsx` hold the same list, apart from the class prefix and the empty-list
  return; the rules `.team-member-waited*` in `src/browser/headquarters.css` (about 422-451) and
  `.character-screen-waited*` in `src/browser/character-screen.css` are the same, apart from the margin of
  the list. A merge would be a shared part with its own stylesheet (styleguide rule „A stylesheet of its
  own for each screen and each shared part”).

## Reach beyond the dispatch

- `src/browser/view/team-cards.tsx` (`CardStatus`, `CardWaited`) and the rules of `headquarters.css`: for
  the order and the roles of „the same lines as its card”.
- `src/browser/view/team-lines.ts`, `character-entry.ts`, `character-trees.tsx` (searched for a loop
  sentence), `sim/data/skills.ts`, `sim/data/archetypes.ts` (the notes), `sim/character.ts` (`backpackCap`).
- `tests/view/character-screen.test.mjs`, `character-gear.test.mjs`, `waiting-card.test.mjs`,
  `waiting-character.test.mjs`, `tests/browser/local-game.mjs`, the walk of executor 17: for the test and
  the walk.
- `tests/quality/test_styleguide_length.py`, D-425, `foundations/decisions.md` on screenshots, the skill
  `loop2-play` part on the screenshot repository.

## Working copies

`.runs/executor-18/` in the worktree (edit scripts, walk, logs, screenshots, clone of the screenshots
repository): removed. The browser closed with the tests and each local start ended. The walk script and
its readings are kept in `reports/`.

## Unread material

`guidelines/coding-browser-module.md`: the rows of its table of files from about line 38 to line 79 were cut
from the output and not read; the rest was. Everything else the slice names was read, `coding.md`,
`testing.md`, the styleguide and D-244 whole, the last three of them in part only after the commit; nothing
in them asked for a change.

## Searches not found or unclear

none

## Problems observed

none

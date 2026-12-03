# Report — executor of slice 8, task mapy-maga

## Status

`done with concerns`. Slice 8 is made and committed. Concerns:

1. One case of the slice's check `npm test -- tests/view/map-lines.test.mjs` fails, on the base of the
   slice too; it is not in my *Goal* or *Read*, so I left it (section "Failing tests").
2. The *Verification* of D-327 still puts „the lines „gasi:” of „Odbiera”” among what no test holds,
   while the test the plan asks for now holds their text, order and `warning` mark (section "Problems").

## Files and commits

- Commit `268dd64659f7f82608288c1db4b72507ba12a268` on `task/mapy-maga`, base
  `7f110de17555569552f18c387b775bea47dc1cef`.
- `src/browser/view/map-lines.ts` (+6 −2): `capLines` gives, after the lines of the caps, „gasi: {name}”
  in `warning` for each skill of `map.suppresses`, in the order of the map's data, the name from
  `SKILLS`; the doc comment says what it gives now; the import of `SKILLS`.
- `tests/view/map-lines.test.mjs` (+40 −5): the new case after the case of the caps, with the line
  `decision: D-327 "„Odbiera” holds after the caps …"`; `deadZone` added to the destructured maps; the
  name and comment of the case of the caps reworded, no assertion of it changed.
- `src/browser/view/map-card.tsx` untouched.

## Checks

| Command | Where | Exit | Result |
|---|---|---|---|
| `npm test -- tests/view/map-lines.test.mjs` | new case written, code of the base (run twice, same result) | 1 | 18 cases, 16 pass, 2 fail: the new case (assertion, actual `[]` against the six lines of Martwa strefa) and the case of the list of maps |
| `npm test -- tests/view/map-lines.test.mjs` | after the code | 1 | 18 cases, 17 pass, 1 fail: the case of the list of maps; the new case passes |
| `npm test -- tests/view/map-lines.test.mjs` | working copy of the base `7f110de1`, unchanged | 1 | 17 cases, 16 pass, 1 fail: the case of the list of maps |
| `npm test -- tests/view/maps-screen.test.mjs` | after the code | 0 | 53 of 53, „a map with no cap has no part „Odbiera”” among the file's cases |
| `npm test -- tests/sim/rules.test.mjs` | after the code | 0 | 6 of 6 |
| `python -B .the-way/elements/common/foundation_check.py` | after `git add` | 1 | one error: `tests/sim/suppression-reasons.test.mjs:185: the quotation does not begin a sentence of D-289` |
| `python -B .the-way/elements/common/foundation_check.py` | working copy of the base | 1 | the same one error |
| `npx --no-install prettier --check` on the two changed files | after the code | 0 | |
| `npx --no-install eslint` on the two changed files | after the code | 0 | |
| `npm ci --no-audit --no-fund` | working copy of the base | 0 | |

Not run: the full `npm test` and any other full run of the gate (rule of this session; the cycle's run).
So the Python quality tests, the rule of size among them, did not run.

The second assertion of the new case (a map with caps and suppressed skills) was not seen failing on its
own: on the base the first assertion stops the case before it.

## Failing tests, with their result on the base

| Failing | After my change | On the base `7f110de1` |
|---|---|---|
| `tests/view/map-lines.test.mjs` „the list of maps hides maps until their prerequisites are solved; the editor keeps its full map list” (line 81; line 74 on the base) | fails | fails |
| Foundation check, `tests/sim/suppression-reasons.test.mjs:185` (named by the handoff as a later slice's) | error | the same error |
| The new case „each skill the map suppresses gives a line „gasi:” …” | passes | not on the base; failed with the case added to the base's code (first row of the table above) |

The case of the list of maps: `sendMaps()` gives `wasteland` (after `forestDeep4`) and `deadZone` (last),
which the expected list of its first assertion lacks (read in the assertion's diff). `git log -S` names
`83781fd8` as the commit that added both maps to the data. The later assertions of the case were not
reached. My handoff names no slice that repairs it; please check that the plan gives it to one. I
recommend adding the two maps to its expected lists wherever the data opens them.

## Own-work check

Requirement most likely not met: „the card draws „Odbiera” also on a map with no cap that has such
lines” — no permanent test draws such a card (`maps-screen.test.mjs` holds only the card with neither).
Check: the running game, Martwa strefa. It showed the part with the six lines (walk, cases 1 and 2).

Mutations in head: the identifier in place of the name, `warning: false`, a line above a cap, an early
return for a map with no cap and the order of the skills' data each fail the new case (its second input
lists `renewSpell` before `eating`, the reverse of the order of the skills' data).

## Walk of the running product

The change alters what a user sees: the card of a map on the screen Mapy.

What the user sees: the card of a map that suppresses skills names each in „Odbiera”, in the warning
colour, also where the map has no cap. Shared code: `capLines` has one caller, the card
(`map-card.tsx`), which draws the cards of all maps; hence the cases of a map with a cap alone and of a
map with neither.

Where: Windows 11, `npm run local` of this worktree at `https://127.0.0.1:62271`, Chromium through
Playwright CLI 0.1.22, a made-up account at `example.test`, a state composed with `newGame`,
`createCharacter` and `solvedMaps` = forestEdge, forest, forestDeep, forestPack, forestRavine, accepted
by `loadSavedGame` and sent by the ordinary save request (200).

| Case | By what | Verdict |
|---|---|---|
| 1. Martwa strefa, computer layout: „Odbiera” stands with the six lines in the order of the data, each in `warning` | page area 1280 × 720, read of the page's elements and computed colours | passed: in the right column under „Leży tu”; Płomyk, Otulina, Iskra, Podmuch, Wyczucie, Odnowa; each in the computed colour of `--warning`, `rgb(254, 154, 0)`; no side scroll |
| 2. The same card, phone layout | 360 × 740 with touch, reached by taps; the measurement of `loop2-play`; screenshot | passed: six lines of 18 px within 21–339 px; no side scroll; `contentWiderThanItsBox`, `outsideTheWindow`, `controlsSmallerThan48` empty |
| 3. A map with a cap that suppresses nothing (Pustkowie) shows its cap alone | 1280 × 720, read of the page | passed: „wnosisz najwyżej 10” in `warning`, no „gasi:” line |
| 4. A map with neither (Skraj lasu) has no „Odbiera” | 1280 × 720, read of the page | passed: no such part |
| 5. A map with a cap and a suppressed skill: „gasi:” under the cap | — | not checked in the running product: I saw no map of the game's data with both (a search of `maps.ts` found `suppresses` rows in `deadZone` alone); the unit case holds it |
| 6. Side observation | screenshots, console | the console at 1280 × 720 had no error after the cards were read; in the phone session only the ordinary 401 of the account request and 404 of the favicon; no `uncaught` line. A light outline stands around the screen area in the 1280 screenshot after the address was set by script; my guess is the focus outline, not checked |

What I did not check: Firefox, Edge and a real Android phone; a side by side with the predecessor game's
card of this map; a map run on Martwa strefa (other slices); other screens.

Nothing fell wrong, so nothing was corrected after the walk.

### Screenshots

Looked at (both) and pushed to `mariusznazar/screenshots`, branch `loop2/mapy-maga`, commit
`ff2824fd1c0b184cf991c23c495dd0f716947abe` (D-418, D-419); they show only the made-up character „Agent”.

![The card of Martwa strefa at 1280 x 720 with six lines „gasi:” in „Odbiera”](https://github.com/mariusznazar/screenshots/blob/ff2824fd1c0b184cf991c23c495dd0f716947abe/loop2/mapy-maga/karta-martwa-strefa-1280.png?raw=true)

![The card of Martwa strefa on a phone 360 px wide with „Odbiera” above „Kto idzie”](https://github.com/mariusznazar/screenshots/blob/ff2824fd1c0b184cf991c23c495dd0f716947abe/loop2/mapy-maga/karta-martwa-strefa-360.png?raw=true)

States of the affected components: the lines are plain text lines of the card, not controls; the card
with the part and without it were both seen (cases 1, 3 and 4).

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The view reads `map.suppresses` of the `MapDef` it gets and the names from `SKILLS` | a query of the simulation by map identifier: `capLines` takes the map's data, and the made-up case could not feed it | a few lines to move |
| Renamed the case of the caps („… no cap and no suppressed skill give no line”) and reworded its comment; assertions unchanged | leaving „no cap gives no line”, which stops being true | none beyond a name |
| One new case with two inputs: Martwa strefa from the data, and Las with `carryIn: 0`, `carryOut: 12`, `suppresses: ["renewSpell", "eating"]` | two cases; or spells in the order of the skills' data, which would not catch a wrong order | none beyond readability |
| The clone for the screenshots stood in `.runs/executor-8/screenshots`, not in `.runs/screenshots` as `loop2-play` writes | the skill's path, outside my directory | none |

## Reaches beyond the dispatch

- `src/browser/view/map-lines.ts`, whole: the file I change.
- `tests/view/map-lines.test.mjs:431-437` (comment of the case of the caps) and `:81-120` (the failing case).
- `src/browser/sim/data/maps.ts:480-545` and searches in it; `src/browser/sim/data/skills.ts:40-125`;
  `src/browser/view/map-card.tsx:125-155` and `:200-255`; searches for `capLines`, `suppress`, `SKILLS`:
  the data, the names and the one caller.
- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`: named by the method.
- `.the-way/elements/decisions/template.md`, a search for `decision:` and its "Verification": the form of the line.
- `.claude/skills/loop2-play/SKILL.md`, whole, and `compose-state.mjs`; `foundations/decisions.md:1615-1725`
  (D-417 to D-420): the way to the running product and the place of screenshots.

## Working copies

- `.runs/executor-8/base`: worktree of `7f110de1` with `.the-way` at `45802dc2` and `npm ci`; removed with
  `git worktree remove --force`, then `git worktree prune`.
- `.runs/executor-8/screenshots`: clone of `mariusznazar/screenshots`; removed.
- `.runs/executor-8/` itself, with the logs, the state composer, the saved document and the scripts of the
  walk: removed.
- `.playwright-cli/` (did not exist before my check): snapshots, console logs, scripts and the two
  screenshots; removed. The browser is closed and the local start stopped (`npm run local:stop`, 1 stopped).
- All paths are under `the task's worktree`. No remainder. `dist/` and
  `.runs/local-start/` are the product's own tools' files.

## Unread material

none

## Searches not found or unclear

- D-327, *Verification* (`foundations/decisions.md:10816-10854`), against the plan's failing test: see "Problems".
- A slice that repairs the case of the list of maps: my handoff names none.

## Problems

- D-327's *Verification* lists „the lines „gasi:” of „Odbiera”” in the part „no test holds”, with the pair
  of examples for it, and its `tests:` clause does not name them. The new case holds their text, their
  place after the caps, their order and their `warning` mark under a line `decision:`; what stays unheld is
  the drawn colour and the drawn card. The foundation check does not report it (its only error is the one
  of D-289). I did not edit the entry: it is outside my slice. I recommend that whoever owns foundation
  entries in this cycle moves those held parts into the `tests:` clause through
  `the-way-record-decision` and keeps the pair for the colour.

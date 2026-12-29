# Report: executor of slice 14

- **Status:** done with concerns (the main button stays below 720 px; see "Point 15")
- **Commit:** a5486c9c5 `feat(browser-view): :sparkles: say that a loop starts with waiting and that its judging took the whole set`
- **Files (7 files, +212 / -26 in total):** `src/browser/view/send-card.tsx` (38 lines changed), `waiting-lines.ts` (38), `judging-result.tsx` (16), `judging-lines.ts` (6), `src/browser/maps-screen.css` (17), `guidelines/styleguide-browser-view.md` (+1), `tests/view/send-card-loop-waiting.test.mjs` (new)

## Point 15: the height of „Wejdź jako {imię} →” (for the request)

Measured in headless Chromium through `playwright-cli`, window 1280 × 720, map Las, three characters, scroll 0, a list of 3 unusable rules (list 105 px high), no „Czekaj na komplet”:

| State | Bottom edge of the button |
|---|---|
| As built (look unchanged) | 934 px |
| As built, list hidden | 817 px |
| Trial with the smallest tokens: card padding `--space-xs`, card gap `--space-2xs`, tile gap `--space-2xs`, tile padding `--space-2xs`, no tile min-height | 820 px |
| Same trial, list hidden | 713 px |

The task's own measurement (PR 289) was 878 px with the list and 719 px without. Smaller tiles and gaps cannot bring the button to 720 px while a list stands; only a rebuild of the card would. So the look of tiles and gaps is unchanged. The trial was injected CSS in the browser only. With the komplet not ready „Wejdzie: …” does not stand, so the button is about 33 px higher than the first row (computed, not measured). In the computer layout the card is sticky, so after a scroll the button is in the window.

## Checks

- Test written first: `node --test --test-concurrency=2 tests/view/send-card-loop-waiting.test.mjs` before the code: exit 1, 2 of 3 failed with `expected "Komplet nie jest gotowy: …", got undefined` and `expected "Oceniono z pełnym kompletem, … Dziś brakuje: krzesiwo 1.", got undefined`; the third (no note without the whole set) passed already.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on the six view files of *Checks*: exit 0, 99 of 99. After the later Prettier reformat of two files I reran the new test and `send-card.test.mjs` only: exit 0, 67 of 67.
- `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"` (through `heavy.py`): OK, 2 tests.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` (through `heavy.py`, after the commit): OK, 2 tests.
- `npx prettier --check` on the changed files: 2 files unformatted, fixed with `--write` before the commit. `npx eslint` on the changed files: no output.
- Not run: the full gate and `npm test` (the cycle's).

## Own-work check

The requirement most at risk: „Dziś brakuje” is counted from the chest at each drawing and not kept with the result. The test redraws one standing result with three chests (flint missing; flint and berries missing; nothing missing) and reads three different texts. It passed.

## Walk (Windows 11, headless Chromium, local start at https://127.0.0.1:53603, since stopped)

The state (solved maps, completed maps, program with the switch, chest) was set through `PUT /api/saved-game` of a test account.

| Case | By what | Verdict |
|---|---|---|
| Flint missing, computer layout: „Puść w pętlę” works and beside it stands the sentence (point 4) | screen | passed; in the narrow column it wraps to its own line under the empty-„Wynieś” warning |
| The press judges with the whole komplet; under the result „Oceniono … Dziś brakuje: krzesiwo 1.” (point 12) | screen | passed; all 12 seeds died, so „Puść mimo to” stood and the sentence stayed |
| „Puść mimo to” starts the loop waiting; the tile is muted with „Pętla: Las · czeka na komplet” and takes no pick; the pick passes on (point 11) | screen and DOM | passed |
| „szczelny: 12 z 12” with the flint missing and no stock note (point 12) | screen | passed, with a forged record: I set the 12 results of the stored judging to solved in `localStorage`, since no program here solves 12 seeds |
| Phone layout, 360 px, touch: the tiles, the sentence, the result and its note, both loop starts by tap, no sideways scroll | screen and DOM | passed |
| Program without the switch, or komplet ready | tests | covered by `send-card-loop-waiting.test.mjs`, not walked separately |
| Main button visible at 1280 × 720 (point 15) | measurement | fell: see "Point 15"; left as the task and slice allow |
| Side observation | | nothing |

What I did not check: the sentence's reading by a screen reader (it is not tied to the loop button; only the main button's sentence is required to be), Firefox, Edge and a real phone.

## Choices

- Both new sentences are in `text-secondary`, as the sentence of what is missing (D-40), not `warning`. Rejected: `warning`. Cost if wrong: one CSS rule.
- The note stands last in the result, after „Ocena nic nie kosztuje …”, in one paragraph with „Dziś brakuje”.
- `JUDGED_WHOLE_NOTE` is in `judging-lines.ts`; the words of what is missing and the loop sentence are in `waiting-lines.ts`, which now has one private list builder for both „Brakuje do kompletu” and „Dziś brakuje”.
- „Puść w pętlę” has no `aria-describedby` to the new sentence, as the empty-„Wynieś” warning has none.

## Other places that state what changed

Searched with `rg -U` for „Oceniono z pełnym”, „zacznie od czekania”, „the sentence under it”, „sentence of an empty list”, „sentence that it costs nothing”. Changed in my files: the header comments of `send-card.tsx`, `judging-lines.ts`, `judging-result.tsx`, the comments of `maps-screen.css`, and one new bullet of the styleguide rule „The screen Mapy”. The hits in `foundations/decisions.md` (D-243, D-1022) already state the new behaviour; the other hits speak of other things.

Repeat named, not merged: `propsWith` of the new test resembles `propsWith` of `tests/view/send-card-waiting.test.mjs:12` (same program and chest; mine also marks the map completed). That file is outside my *Change*.

## Reaches beyond the dispatch

- `maps-screen.tsx` (the judging and loop flow), `judging-record.ts`, `judging.ts`, `types.ts` `Judging`: to see where the result and `wholeTake` come from.
- D-439, D-329, D-1022 in `foundations/decisions.md`: the words the sentences and the test's `decision:` lines quote.
- `tests/view/map-page-setup.mjs`, parts of `send-card.test.mjs`, `send-card-waiting.test.mjs`: how to mount the screen.

## Working copies

`.runs/executor-14/` in the worktree (browser scripts and screenshots): removed. No screenshot was saved for the human. The browser was closed and the local start stopped.

## Unread material

- `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`: read whole after the commit and the change checked against them; no change needed.
- `guidelines/styleguide-browser-view.md`: the head of the roles table and the rules „Two layouts” (tail) and „The screen Mapy” (whole); the rest not read.
- `foundations/part_map.md`, the `browser-view` section: read.
- D-243, D-505, D-1015: D-505 and D-1015 whole; D-243 up to the cut of the preview (its statement and scope).
- D-440: whole. `task.md:30` and `51-58`: whole.
- `maps-screen.css:560-760`: read from line 540 to about 900. `sim/trip.ts`, `send-lines.ts`, `loop2-play/SKILL.md:31-141`: read (the last in part, as far as the phone section shown).

## Searches not found or unclear

none

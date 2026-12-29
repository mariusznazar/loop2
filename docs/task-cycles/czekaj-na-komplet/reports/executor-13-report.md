# Report: executor of slice 13 — The card and the phone bar say what is missing

**Status:** done with concerns. The one concern: the *Verification* of D-1022 now says less than holds (see "Other places that state what changed"; it is outside my *Change*).

## Commit and files

Commit `13442fb01` `feat(browser-view): :sparkles: say on the map page what a waiting program's set lacks` (not pushed).

| File | + | - |
| --- | --- | --- |
| `src/browser/view/waiting-lines.ts` (new) | 25 | 0 |
| `src/browser/view/send-card.tsx` | 36 | 8 |
| `src/browser/view/maps-phone-bar.tsx` | 22 | 2 |
| `src/browser/view/controls/react-button.tsx` | 3 | 0 |
| `src/browser/maps-screen.css` | 13 | 4 |
| `guidelines/coding-browser-module.md` | 1 | 0 |
| `guidelines/styleguide-browser-view.md` | 2 | 1 |
| `tests/view/send-card-waiting.test.mjs` (new) | 108 | 0 |
| `tests/view/shared-controls.test.mjs` (outside *Change*) | 19 | 0 |

What Slice 14 and Slice 15 take from here:
- `missingSetSentence(plan, chest, holder, mapId): string | null` in `src/browser/view/waiting-lines.ts` — the whole sentence „Brakuje do kompletu: …”, null where the set is ready or the plan does not wait; `holder` is what `backpackCap` takes (`traits`, `gear`).
- `ReactButton` takes `describedBy` (text buttons only), drawn as `aria-describedby`.

## Checks

- Test written first, before the code: `npm run build` (exit 0), then `node --test --test-concurrency=2 tests/view/send-card-waiting.test.mjs` — 3 of 4 cases failed on their assertions (button not disabled, no sentence, no style rule); the fourth (set ready or switch off, as today) passed, as expected. The exit code was hidden by the pipe to `grep`.
- `npm run build` after the code — exit 0.
- `node --test --test-concurrency=2 tests/view/send-card-waiting.test.mjs tests/view/send-card.test.mjs tests/view/unusable-rules-card.test.mjs tests/view/entry-warnings.test.mjs tests/view/shared-controls.test.mjs` — 280 pass, 0 fail (run last, after the formatting of the test).
- `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"` — OK.
- `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"` — OK.
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` — OK (not in the slice's *Checks*). The quality runs went through `.runs/heavy/heavy.py`.
- `python -B .the-way/elements/common/foundation_check.py` — `0 errors`, after the commit.
- `npx eslint` on the changed `.ts`, `.tsx` and `.mjs` files — exit 0. `npx prettier --check src/browser` and the two test files — all matched, after one `--write` of the new test.
- The case added to `shared-controls.test.mjs` was written after the code and was not seen failing.
- Full gate and `npm test`: not run (the handoff forbids it).

## Own-work check

Requirement judged most likely unmet: the sentence is read with the button by a reader of the screen, in both layouts (an `id` from `useId` in two React places; `jsdom` computes no accessible description). Check: the accessibility tree of headless Chromium (`Accessibility.getFullAXTree`) for every „Wejdź…” button. It showed the sentence as the description of the card's button (computer and phone) and of „Wejdź →” of the bar (phone), and no description where the set is ready or the switch is off. No real screen reader was used.

## Walk

Windows 11, headless Chromium of `playwright-core`, the local start of the built game (`scripts/local-start.mjs` through `tests/browser/local-game.mjs`, its own port); computer 1280 × 720 and phone 360 × 740 with touch; map states put as the account's saved game. A script of my own on `playwright-core`, not Playwright CLI.

| Case | By what | Verdict |
| --- | --- | --- |
| Flint and berries missing, chest empty: card button off, „Brakuje do kompletu: krzesiwo 1, jagoda 6.” 4 px under it in `text-secondary`, no „Wejdzie: …” | page state, both layouts | pass |
| Partly stocked and a mage rule at a craftsman: „jagoda 4”; in the bar „nie wykona 1 z 1 reguły” stays and the sentence has its own line under it | page state and screenshot, both layouts | pass |
| Phone bar: „Wejdź →” off with the same sentence | page state, phone | pass |
| Each button described by the sentence | accessibility tree, both | pass |
| Set ready: no sentence, „Wejdzie: krzesiwo 1, jagoda 6”, a click or tap enters the map run | page, both | pass |
| Switch off with the chest short: as today, „Wejdzie: jagoda 2”, buttons on | page, both | pass |
| Another character's manual map run stands: the sentence stands under the button, before the note on the run | page, both | pass |
| Warnings of the plan stay: „mapa wpuszcza najwyżej 0 sztuk” (Legowisko: the set is empty, so ready, button on, „Wejdzie: nic”); „Na tę mapę nie wniesiesz: włókno.” beside „Brakuje do kompletu: jagoda 6.” | page, both | pass |
| Phone layout: nothing scrolls to the side but the region strips, no text over a frame, no touch area under 48 px | `phone-measure.js`, short and ready states | pass |
| Side observation | — | the bar grows to 119 px of 740 with the note and the sentence; nothing else seen |

**Not checked:** a plan clipped by a limit above zero together with a missing set (the warnings' drawing is not changed; `entry-warnings` and `send-card` tests pass); the things arriving while the page stays open (checked by a new load of the state; the card draws from the state each time, and nothing is queued since no code sends by itself); a real screen reader, a real phone, Firefox, Edge. No requirement of this slice is left to a later slice. The screenshots were inspected and not kept (none is shown to the human here).

No error outside the task's scope was seen.

## Choices and adaptations

- The function returns the finished sentence and computes what is missing itself, rather than each place calling `tripMissing` and `backpackCap`; rejected: words only. Cost if wrong: Slice 14 needs a second export for „Dziś brakuje: …”.
- The sentence stands inside `.send-card-enter`, so it is right under the button with a `--space-xs` gap and lies in the zone the tutorial keeps clear; rejected: a child of the card of its own, with the card's wider gap. Cost if wrong: a move of a few lines.
- The button is switched off in the card and the bar by `|| missing !== null`; rejected: folding it into `enterActive` of `send-lines.ts`, which is outside my *Change*.
- A case for `describedBy` added to `tests/view/shared-controls.test.mjs`, outside *Change*, because `guidelines/coding-browser-module.md` (rule „Wspólna kontrolka w jednej postaci”) asks for it with a new attribute of a shared control.
- The kitchen-sink page is not changed: the attribute has no look.

## Reach beyond the dispatch

- `src/browser/sim/game.ts` (`lacksWholeSet`) and `sim/waiting-loop.ts` — to see how the entry itself refuses, so that the screen asks the same question.
- `.the-way/elements/decisions/template.md`, the line `decision:` — for the test's quotations.
- `foundations/decisions.md` D-425 — the size thresholds.
- `tests/view/map-page-setup.mjs`, `send-card.test.mjs`, `unusable-rules-card.test.mjs`, `shared-controls.test.mjs`, `tests/browser/local-game.mjs`, `known-game.mjs` — test and walk helpers.
- D-1022, as the handoff asked; `styleguide-browser-view.md` rule „The screen Mapy”.

## Working copies

`.runs/executor-13/` (the walk script and two screenshots) — removed. The local starts of the walk ended and removed their own directories.

## Other places that state what changed

Searched with `rg -U` over the git files without `.the-way`, `tests/view` and `assets`: „Wejdzie”, „stands inactive”, „nieaktywn… Wejdź”, „main button is active”.

- Changed: the header comments of `send-card.tsx` and `maps-phone-bar.tsx`, the card's comment in `maps-screen.css`, the rule „The screen Mapy” of the styleguide (with D-1022 added to its *Decision*).
- Named only, outside my *Change*:
  - `src/browser/view/send-lines.ts:133-136`, the comment of `enterActive`: „Whether the main button is active: a character is picked and no manual map run stands” — the button now also stands off while the set is short, which the card and the bar add themselves. Proposed: „Whether a pick and the game's map run leave the main button open…; the card and the bar also hold it off while the whole set is short (D-1022).”
  - `foundations/decisions.md`, D-1022, *Verification*: „No invariant and no test checks any part of this decision.” — `tests/view/send-card-waiting.test.mjs` now holds its first binding sentence by two `decision:` lines. Proposed: „No invariant and no test checks what stands under the result of a judging, nor where the sentence lies in a real window.” (Slice 14 adds tests of the second paragraph, so it may narrow this further.)
- Read and left, still true: D-329 („„Wejdzie: …” … always”, which D-1022 narrows by its own words), `trip-lines.ts:29` (what the line says when it stands).

## Unread material

- `guidelines/styleguide-browser-view.md`: read in parts — lines 1-842, 843-1172 and 1173-1374, so whole.
- `foundations/decisions.md`: D-329, D-1020, D-1022 whole.
- `.claude/skills/loop2-play/SKILL.md`: lines 25-263 (the named sections 31-141 among them).
- `src/browser/maps-screen.css`: whole.
- `task.md`: lines 1-60 (point 3 of *To do* among them).
- Otherwise none.

## Searches not found or unclear

None.

## Problems observed

- In a walk state with a flint counted in the chest but no flint piece, the game after save and load showed the flint as missing; with the piece added it did not. The state was one I made by hand (a count without its piece), so this is a fault of my input, not of the game (guess about the load's handling, not verified in code).

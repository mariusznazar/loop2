# Report — executor of Slice 5

**Status:** done

## Commits (base 0d2f73cde)

- f67b02f19 feat: count places on the screens of the chest and say „miejsc” in the warning of a cut plan
- 5717da153 docs(foundations): say what a test now holds of the places on the screens

## Files (added / removed)

- `src/browser/view/chest-lines.ts` 6/6 — the bar uses `placesTaken`
- `src/browser/view/headquarters.tsx` 2/2 — the counter under „Skrzynka” uses `placesTaken`
- `src/browser/view/away-report.ts` 3/4 — full chest is `chestRoom(chest) === 0`
- `src/browser/view/trip-lines.ts` 5/1 — „{n} miejsce/miejsca/miejsc” by `countedName`
- `src/browser/kitchen-sink/run-control-samples.tsx` 1/1 — sample sentence
- `tests/view/chest-lines.test.mjs` 12/2, `headquarters-screen.test.mjs` 15/3, `away-report.test.mjs` 11/1, `trip.test.mjs` 20/1 — new cases with a thing of 5 places; titles and comments that said the chest counts pieces now say places
- `tests/view/end-window.test.mjs` 3/3, `entry-warnings.test.mjs` 1/1, `order-maker-warning.test.mjs` 1/1, `run-header-phone.test.mjs` 1/1, `run-header.test.mjs` 2/2, `send-card.test.mjs` 2/2 (and `trip.test.mjs`) — old words replaced by one run of a replacement script over `tests/view/`
- `foundations/decisions.md` 5/6 — item 12 of the handoff (named below)

No sentence in `tests/sim/` about this warning held the old words outside `decision:` lines, which already say „miejsc”; nothing there changed.

## Foundation: Verification fields changed

`foundations/decisions.md`:
- D-184: the unchecked part (counter and bar with a thing of more than one place) is now held by `decision:` lines; the field reads `none`, its pair of examples gone.
- D-188: the part "the line with a thing that takes more than one place" removed; the role `warning` stays unchecked, pair narrowed to it.

## Checks (at least 5 GB free before them: 15.1 and 14.5 GB read)

Written first, seen failing on the old code, each `npm test -- <file>`, exit 1:
- `tests/view/chest-lines.test.mjs` (actual 0.05, expected 7/60)
- `tests/view/away-report.test.mjs` (false, expected true)
- `tests/view/trip.test.mjs` („4 sztuk.”, expected „4 miejsca.”)
- `tests/view/headquarters-screen.test.mjs`: the first red run was for a wrong reason (my case passed the state to `mount` without `propsOf`, a TypeError), and the same error showed in the first green run. Fixed the case, then ran it with `headquarters.tsx` and `chest-lines.ts` of HEAD: exit 1, `expected "7 / 60", got "3 / 60"`; restored: exit 0, 71 pass.

After the code, through `heavy.py` (about 90 s for the batch), `npm test -- tests/view/<file>.test.mjs`:
- chest-lines, away-report, entry-warnings, order-maker-warning, run-header, run-header-phone, send-card, end-window, trip: exit 0
- headquarters-screen: exit 1 in the batch (the case above), exit 0 after the fix
- `npx eslint <changed files>` exit 0 (run before the one-line test fix; `npx prettier --write` on that test left it unchanged); `npx prettier --check src/browser tests/view` exit 0
- `git ls-files -z -- src tests | xargs -0 rg -U -n 'wpuszcza\s+najwyżej[^\n]*sztuk'`: no match (exit 123)
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, before and after the commits
- Not run: the full gate (not mine), `tests/view/over-limit-lines.test.mjs` (not in *Checks*, not changed; it calls `chestShare`)

## Own-work check

Requirement most likely missed: the Polish form of „miejsc” for each number (To do, 1). The new `trip.test.mjs` case holds 1 „miejsce” and 4 „miejsca”; the changed tests hold 0, 5, 18 „miejsc” and 2 „miejsca”. All pass.

## Walk

System Windows 11, Chromium of `playwright-cli`, local game `https://127.0.0.1:59127`. State composed with the simulation and sent by the save request: chest of 20 sticks and 3 berries, a trip plan of 12 sticks, Pustkowie open (entry cap 10).

| Case | By what | Verdict |
|---|---|---|
| The counter of the chest reads places over 60 | Siedziba, tab counter | passed: „23 / 60”; „13 / 60” after 10 sticks entered |
| The bar of the chest fills the same share | Siedziba, `--share` and measured widths | passed: 0.3833; 462.3 of 1206 px |
| The warning in the card „Wyślij na wyprawę” | page of Pustkowie | passed: „…najwyżej 10 miejsc.”, „Wejdzie: patyk 10” |
| The warning beside „Restart” | screen of the map run, computer layout and „⋯” menu at 360 px | passed |
| The counter of the backpack | screen of the map run | passed: „Plecak 10/15” |
| Phone layout, 360 px with touch | `phone-measure.js` on Siedziba, page of the map, map run (menu open) | passed: no sideways scroll, no text over its frame, no small touch target |
| Side observation | console | one 401 of `/api/account` before sign-in, expected; nothing else in the computer session |

**What I did not check:** the sentence „Skrzynka jest pełna.” of the report after an absence in the running game (held by the test; needs an earning loop composed); the forms „miejsce” and „miejsca” in the game (the data's entry caps are 0 and 10; tests only); the kitchen-sink page (sample text only); Firefox and Edge; the console of the phone session.

**Left to Slice 18:** how the screens look with a carcass.

## Other places that state what changed

Searched with `rg -U` over `src`, `tests`, `guidelines`, `.claude`, `foundations` for wording of the chest counted in pieces (`pieces of the chest|all items`, `N pieces`, `udział wszystkich sztuk`, `pieceCount`, „sztuk” near „skrzyn”/„pojemno”, `wpuszcza najwyżej … sztuk`).

Changed, in my *Change*: test titles, comments and one assertion message in `tests/view/` (above); doc comments in `chest-lines.ts` and `away-report.ts`.

Named, not changed, outside my *Change*:
- `guidelines/styleguide-browser-view.md:1165` — „Pasek zapełnienia to udział wszystkich sztuk w pojemności”: stale after this slice; it should speak of the places the things take.
- `.claude/skills/loop2-balance/SKILL.md:401-402` — a full chest "holding as many pieces as the game's chest takes": stale in wording since places (Slice 4's instrument).

`pieceCount` is no longer called by any screen; the balance instrument (`balance/campaign.mjs`, `balance/loop.mjs`) and tests still use it to report pieces, so it stays. No code taken over, no repeat added (the full-chest test reuses `chestRoom`).

## Choices

- `reportChestFull` reads `chestRoom(chest) === 0` instead of `placesTaken(...) >= capacity`: one reckoning of the room; same result. Cost if wrong: one line.
- `map.carryIn!` in `trip-lines.ts`: `tripEntryCut` is true only for a set cap.
- The new cases lay 5 places on `wolfHide` through `ITEMS`, as the tests of Slice 4 do.

## Reach beyond the dispatch

- Plan lines 41-100 and a grep for Slice 4: to see what `places.ts` gives and what Slice 4 changed.
- `src/browser/view/counted-name.ts`, `headquarters.tsx`, several `tests/view/` files and `tests/sim/places.test.mjs` uses of `ITEMS`: to write the forms and the cases.
- `.claude/skills/loop2-play/SKILL.md` "Check the phone layout" (lines 116-136) and `phone-measure.js`: the styleguide asks for both layouts.
- `.the-way/elements/decisions/template.md`, section "Verification".

## Working copies

`.runs/executor-5/` (scripts, logs, screenshots) and `.playwright-cli/` in the worktree: removed. The local game was stopped (`npm run local:stop`, 1 stopped) and the browser closed.

## Unread material

- `src/browser/sim/trip.ts`: read lines 30-60 and by search.
- `foundations/decisions.md` D-311: its first paragraphs and binding text to the field *Scope*.
- `docs/task-cycles/tusze-i-mieso/task.md`: the passage copied in the handoff (a longer print was truncated by the tool).

## Searches not found or unclear

none

## Problems observed

none

## After the orchestrator sent me back

- ac2173278 docs(guidelines): say that the bar of the chest shows the share of places — `guidelines/styleguide-browser-view.md` 1/1, section „The screen Siedziba”. **Changed outside my *Change*, because the orchestrator sent me back to it.** The entry under "Named, not changed" for that line is closed by this commit.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0 (run on the edit before the commit).
- The line in `.claude/skills/loop2-balance/SKILL.md` stays named and unchanged.

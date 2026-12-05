# Executor report, slice 16: the reason stands at the disabled „Dodaj regułę z tym”

**Status:** `done with concerns`

- Concern 1: the slice's *Change* list named four files; the change also touched `src/browser/view/controls/react-button.tsx` (see "Reach beyond the dispatch"). This is a mismatch with the plan's list, adapted and named here.
- Concern 2: the walk covered the band in both layouts. The end-of-run window was not walked in the browser (see "Unchecked").

## Commits

- `0ad21310` feat: slice 16 (branch `task/samouczek`, on base `e3dd5099`).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/run-screen.css` | 15 | 1 |
| `src/browser/view/discovery-band.tsx` | 16 | 2 |
| `src/browser/view/end-window.tsx` | 36 | 8 |
| `src/browser/view/controls/react-button.tsx` | 4 | 0 |
| `guidelines/coding-browser-module.md` | 3 | 0 |

Total: 73 added, 12 removed (per `git diff --stat HEAD~1 HEAD`).

## What changed

- `discovery-band.tsx`: while „Dodaj regułę z tym” is disabled (`discoveryRule(state) === null`), a `<p class="discovery-band-reason">` with `ADD_RULE_REASON.band` stands after „Wznów"; the button gets `describedBy` = that element's id (`useId`, called before the early returns, D-267).
- `end-window.tsx`: the discovery block moved into `EndWindowDiscovery` (same markup, same button, no change of what it draws), which adds the reason (`ADD_RULE_REASON.endWindow`) after the button while it is disabled, named by `aria-describedby`. `EndWindowView` is below the 200-line function limit; `test_function_and_file_size.py` passes.
- `run-screen.css`: rule `.discovery-band-reason, .end-window-discovery-reason` with `flex: 0 0 100%` (own line under the buttons), `margin: 0`, `color: var(--text-secondary)` (D-289, D-40). Block comment of the band updated. No px, colour or font literal.
- `react-button.tsx`: optional prop `describedBy` passed to `aria-describedby`; nothing else changed.
- `guidelines/coding-browser-module.md`: rows added, status `copy`, decision `—`: `controls/react-hint.tsx`, `hint-moments.ts`, `hint-tracker.ts`. Table alignment checked (all rows 81 characters).

## Checks

Failing run before the change (test first; the cases were written by Slice 13a):
- `npm test -- tests/view/add-rule-reason.test.mjs`, exit 1, 2 of 4 failing with `got null` for the reason of the band and the window. Output: `tests/` evidence in `.runs/task-cycles/samouczek/reports/executor-16-base-run.txt`.

Focused checks, after the change, each run as `npm test -- <file>`:
- `tests/view/add-rule-reason.test.mjs`: exit 0, 4 of 4 pass.
- `tests/view/discovery-band.test.mjs`: exit 0, 10 of 10 pass.
- `tests/view/end-window.test.mjs`: exit 0, 14 of 14 pass.
- `tests/view/end-window-game.test.mjs`: exit 0, 27 of 27 pass.
- `tests/invariants/test_browser_view_token_values.py`: exit 0, 4 tests OK.
- `tests/invariants/test_content_identifiers.py`: exit 0, 5 tests OK.
- `tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK.

Extra checks on the touched files (not named by the slice):
- `npx prettier --check` on the three TSX files: exit 0.
- `npx eslint` on the three TSX files: exit 0.
- `node scripts/build.mjs --check` (typecheck): exit 0.

Not run: the full gate, `npm test` with no file, and `foundation_check.py` (no decision sentence or invariant was changed by this slice). No invariant test was written or changed, so no deliberate break was run.

## Own-work check (SKILL.md section 3)

- Requirement most likely unmet: the reason must stand while the button is disabled and be absent while enabled, in both places, in the game's data (To do 5, D-313).
- Check: the four jsdom cases of `add-rule-reason.test.mjs`, plus the browser walk below.
- Result: the jsdom cases pass; the browser walk confirms the band case in both layouts.

## Walk (walkthrough.md)

The change alters what a user sees, so the walk applies. Way to the product: `npm run local` (port 57165), the browser through Playwright CLI, account `walk16@example.test` with a made-up password, character „Ala”.

Plan of cases and verdicts:

1. Band, desktop 1280 × 720, no touch: copy with groups, reason absent, button enabled. Verdict: checked, as expected (`discovery-band-reason` is `null`; the button enabled).
2. Band, desktop, after deleting all rule groups of the copy in the pause at minute 84: reason shows with the text of `ADD_RULE_REASON.band`, button disabled, `aria-describedby` set. Verdict: checked, passes. Screenshot shows the reason on its own line under „Dodaj regułę z tym” and „Wznów”, in the secondary colour. Page does not scroll sideways.
3. Band, phone 360 × 740 with touch, after restarting the session and signing in again (the run came back paused at minute 84): reason shown under the buttons, within the band's width (21 to 339 px), no sideways scroll, reason text does not overflow its box. Button is 121 × 48 px. Verdict: checked, passes.
4. Window, end of run in the minute of a discovery, desktop and phone: not walked in the browser. Reason: reaching a death or completion at the minute of a discovery needs a composed state; the composition route was not built within this slice. The window's reason is covered by the jsdom cases `in the end-of-run window, while Dodaj regułę z tym is disabled…` (passing) and the window's own tests (passing). Unchecked.
5. Side observation: the copy's „Program nie ma grupy reguł — …” line also shows in the program column (above „Program:”) in the desktop screenshot, and the band reason repeats the same text. Not in the task's scope; not changed.

Side effects of the walk: the tutorial hints shown during the walk were closed with their „✕”, which is the game's own act and lives only in the local database, which is removed by the next start, not in the repository.

## Screenshots

Shown to the human at `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `6438c804ff1d793d47cdcfa1018a5237c5c779a2`:
- Desktop 1280: `![Band with the reason under the buttons, desktop](https://github.com/mariusznazar/screenshots/blob/6438c804ff1d793d47cdcfa1018a5237c5c779a2/loop2/samouczek/band-desktop-1280.png?raw=true)`
- Phone 360, the band element: `![Band with the reason under the buttons, phone 360 px](https://github.com/mariusznazar/screenshots/blob/6438c804ff1d793d47cdcfa1018a5237c5c779a2/loop2/samouczek/band-phone-360-element.png?raw=true)`

Each screenshot shows only the made-up account of this start, at `example.test`, no password, token or real address.

## Reach beyond the dispatch

- `src/browser/view/controls/react-button.tsx`: the plan's *Change* list does not name this file, but `ReactButton` had no way to set `aria-describedby`, and Choice C15 requires the button to name the reason. The change is one optional prop, `describedBy`, mapped to the attribute, with the same doc style as the other props. The shared-controls test was not run (it is not in the slice's checks and the prop is optional). Cost if wrong: a rule of this file, reachable from every shared button.
- `.playwright-cli/` and `.runs/screenshots/` were the walk's working copies; both removed.

## Other places that state what changed

Search: `ADD_RULE_REASON`, `aria-describedby`, `end-window-discovery`, `discovery-band` across `src/`, `guidelines/`, `tests/`, `foundations/`. Places that state the reason behaviour already match it (the styleguide's window and band paragraphs, D-313's Verification). No other place needed a change. Result: `none` beyond the files in the commit.

## Unread material

- `foundations/invariants.md`: lines 478-487 only (the entry `browser-view-token-values`), as the dispatch names.
- `foundations/part_map.md`: lines 1-35 (the `browser-view` part).
- `src/browser/run-screen.css`: lines 1-40 (named), 340-440 and 575-615 (the band and window rules).
- `src/browser/view/end-window-lines.ts`: only `discoveryLine` (lines 159-163) and the type `DiscoveryLine`.
- `guidelines/styleguide-browser-view.md`: read whole (2417 lines, in pages).
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md`: read whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`: read whole.
- `.runs/task-cycles/samouczek/task.md`: not read beyond the copied passages (not needed).

## Searches not found or unclear

- None that changed the work. The thing I could not do: a browser route to a window at a discovery minute (see Unchecked).

## Unchecked

- End-of-run window, desktop and phone, in the browser (walk case 4). Reason: needs a composed state of a death at a discovery minute. Covered only by the jsdom cases.
- Full gate (not run, per the handoff).

## Working copies

- `.runs/executor-16/` (check logs): removed; the base-run output kept as `.runs/task-cycles/samouczek/reports/executor-16-base-run.txt`.
- `.playwright-cli/` (screenshots and snapshots): removed.
- `.runs/screenshots/` (clone for the push): removed.
- The local game was stopped (`npm run local:stop`), one start stopped.

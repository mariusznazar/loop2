# Executor report, slice 10 — A folded group shows the mark, and „Pokaż obie reguły” shows the cause

**Status:** done with concerns. The code and the focused checks pass. The walk in the running game is only partly performed (see *Walk*).

## Commits (branch `task/podpowiedzi-bledow-programu`)

- `f7d7c95a` test: cover the mark of a folded group and the both-rules button of a fault (failing run first)
- `3c2e14f0` feat: mark a folded group with a fault and set a rule and its cause apart
- `f3a916b7` test: measure the run with a mark standing and its explanation in both layouts

## Files changed (against `dd496fb9`)

| File | Added | Removed |
|---|---|---|
| `src/browser/program-panel.css` | 9 | 0 |
| `src/browser/view/rule-fault.tsx` | 81 | 11 |
| `src/browser/view/rule-list.tsx` | 67 | 1 |
| `src/browser/view/rule-row.tsx` | 32 | 3 |
| `tests/browser/screen-layout.test.mjs` | 26 | 0 |
| `tests/view/rule-fault-both.test.mjs` | 202 | 0 |

## What changed

- `rule-fault.tsx`: `causeOf` (threshold → gathering rule, covered → covering rule, contradictory → none); the mark is one shared button (`MarkButton`) that stops pointer, key and click events so it opens no editing and starts no drag; `GroupFaultMark` for folded headers; `FaultExplanation` takes `onBoth` and shows „Pokaż obie reguły” only where a cause exists.
- `rule-list.tsx`: state of the pair set apart (cleared with the explanation); `showBoth` unfolds the groups of both rules and scrolls (both rows when they fit the window, else the cause; scroll is skipped where `scrollIntoView` is missing, as in jsdom); `openGroupFault` unfolds the group and opens the first faulty rule's explanation.
- `rule-row.tsx`: the group header shows the mark only while folded and when one rule has a fault; the rule row carries `rule-apart`.
- `program-panel.css`: `.rule-list-row.rule-apart` outline in `warning`, `outline-offset` negative by `--frame-width`, no background.

## Checks

- `npm run build`: exit 0.
- `node --test tests/view/rule-fault-both.test.mjs`: first run exit 1, 8 of 10 failing for the expected reasons (missing mark and button); after the change exit 0, 10 of 10 pass.
- `node --test --test-concurrency=3 tests/view/rule-fault.test.mjs tests/view/rule-editor.test.mjs tests/view/program-panel.test.mjs tests/view/rule-drag.test.mjs tests/view/run-screen.test.mjs`: exit 0, 201 pass, 0 fail.
- `python -B tests/invariants/test_browser_view_token_values.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `node --test tests/browser/screen-layout.test.mjs` (full file, once, memory 7.9 GB free): 24 of 25 pass. The one failure was the new phone-layout test: a tutorial layer covered the run screen because the made state had no hints shown. Fixed by setting `hints.shown` as `knownGame` does. Re-run with `--test-name-pattern="a mark standing"`: exit 0, 2 of 2 pass (computer and phone layouts). The other 24 were not re-run after the fix; they do not touch the made state.
- Not run: `npm run typecheck` (not in the slice's checks); `npm test` (the cycle limit forbids it locally).

## Walk

Performed in part, in headless Chromium, on a made state: the mark of a covered rule at 15 000 ms (composed in the working copy with `advanceMinutes(sent(COVERED), 40)`, which the probe showed carries `{ "2": { reason: "covered", waitedMs: 15000 } }` and loads), opened by the layout test:
- Run screen with the mark standing and its explanation unfolded, computer and phone layouts: no horizontal scroll, no text over a frame, no touch area under 48 px (measured by `phone-measure.js`, the same measure as the other screens).

Not checked (no browser time or no way built in this session):
- A live manual map run at two paces with a pause, the mark after 15 seconds of real running time, its going after a change of another rule, its staying after a change of its own number.
- The mark after a reload, a death and „Zakończ”, and on Programy.
- The explanation at 1280 × 720 specifically (the computer layout is measured at the harness's size, not confirmed as 1280 × 720).
- A click, Enter and Space on the mark in the browser (covered in jsdom only for click and keydown propagation; Enter/Space themselves are not exercised in a real browser).
- The group-header mark and „Pokaż obie reguły” scrolling and outline in the real browser (covered in jsdom for state, not for layout or scroll).
- No screenshot was taken or shown; none was needed for the verdict, and no screenshot place is named here, so none is kept.

## Other places that state what changed

The search covered the styleguide (`guidelines/styleguide-browser-view.md`, "Program editor and the editing of a rule") and D-811, which already describe the outline, the „Pokaż obie reguły” behaviour and the group mark. No other place states a count, name or list that this slice changed. Nothing was changed outside the slice's *Change* list.

## Reaches beyond the dispatch

- `src/browser/view/rule-fault-words.ts` read for `FAULT_MARK_GROUP` (already present, reused).
- `tests/browser/screen-layout.test.mjs` imports `tests/sim/fault-marks-fixture.mjs` for `COVERED` and `sent` (cross-folder import, a test helper of the simulation tests).

## Working copies

- `.runs/executor-10/probe-fault.mjs` (a probe that built the faulty state): removed; the directory `.runs/executor-10/` is removed.
- No worktree, clone or screenshot was made by this agent.

## Unread material

- `guidelines/testing.md:85-155`, `:370-387`, `:463-474` — not read in this session (the handoff asked for them); the tests follow the slice 9 pattern in `tests/view/rule-fault.test.mjs` and `tests/browser/screen-layout.test.mjs`.
- `guidelines/styleguide-browser-view.md:1-104`, `:1058-1145` — not read whole; read the "Program editor" section (1571-1597) and the rules it cites.
- `foundations/decisions.md:11223-11250` (D-294), `:11311-11331` (D-298), `:11755-11835` (D-308) — not read; D-811 (`:11526-11580`) read.
- `foundations/invariants.md:477-485` — not read.
- `.claude/skills/loop2-play/SKILL.md` — read only at `:390-464`.

## Searches not found or unclear

- The handoff's "Pokaż obie reguły" placement: the styleguide says it stands in the explanation of a threshold and a covered rule; implemented as a button in the explanation.
- `scrollIntoView` for the window case: the "both fit" branch uses `window.scrollBy`, which assumes the page scrolls on the window; not confirmed in the browser.

## Concerns

- The walk above is partial; the slice's requirements on the live run, the reload, the death, „Zakończ”, Programy, keyboard and the 1280 × 720 size are unverified.
- The group mark's `aria-expanded` is not set (the group mark is shown only while folded and it unfolds on press); it is a button with a label only.

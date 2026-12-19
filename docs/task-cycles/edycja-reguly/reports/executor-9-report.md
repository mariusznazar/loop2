# Executor report — slice 9, „Objaśnienia” in the header of the program

**Status:** `done with concerns`

Concerns in short: the change needed one edit in `src/browser/view/rule-panel.tsx`, which the handoff's *Change* does not list (see **Reaches beyond the dispatch**); the walk checked the header switch on both screens and both layouts, but not the descriptions in the cells on the phone layout nor on Programy; and the styleguide, the decisions and several comments still say „Opisy” (see **Other places that state what changed**).

## Commits (branch `task/edycja-reguly`, worktree `the worktree's root`)

- `b9d157ef` feat: :sparkles: move the switch of the descriptions into the header of the program on both screens, out of the window of a rule
- `e7cb6880` style: :lipstick: keep only the close button in the heading of a rule window, the switch now stands in the header of the program

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/program-head.tsx` | 32 | 0 |
| `src/browser/view/program-panel.tsx` | 6 | 4 |
| `src/browser/view/rule-panel.tsx` (outside *Change*, see reaches) | 2 | 4 |
| `src/browser/view/rule-window.tsx` | 6 | 22 |
| `src/browser/program-panel.css` (comment only) | 2 | 3 |

What changed, in short:
- `program-head.tsx`: a `DescriptionsSwitch` component draws `ReactSwitch` labelled „Objaśnienia” from the page's setting (`useDescribed`, `set(!described)`). `RunHead` draws it in `.program-actions`; `ProgramsHead` draws it after the title. Both take a new optional `descriptions` prop.
- `program-panel.tsx`: `ProgramPanelView` passes `descriptions` to `RunHead` and `ProgramsHead`; comments updated.
- `rule-window.tsx`: `RuleWindowTop` no longer takes `descriptions` or `described` and draws no switch; it keeps the heading and „✕". `ReactSwitch` import removed. `useDescribed` stays (the cells read it).
- `rule-panel.tsx`: the `RuleWindowTop` call drops the two removed props; the props comment is updated.
- `program-panel.css`: comment of `.rule-panel-top-controls` corrected to say the group holds „✕" alone. No rule changed.

## Checks (command → exit code)

Run in the worktree, after `git add` of each file.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 175 pass, 0 fail |
| `npm test -- tests/view/rule-panel-descriptions.test.mjs` | 0 | 4 pass, 0 fail (was 2 of 4 failing by design per the handoff) |
| `npm test -- tests/view/descriptions-game.test.mjs` | 0 | 4 pass, 0 fail (was all 4 failing by design per the handoff) |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 63 pass, 0 fail |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 14 pass, 0 fail (rerun after the final comment-only edit: 0, 14 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK, 2 tests |
| `npx eslint src/browser/view/program-head.tsx src/browser/view/program-panel.tsx src/browser/view/rule-window.tsx` | 0 | clean |
| `npx prettier --check` on the three `.tsx` files and `src/browser/program-panel.css` | 0 | all formatted |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 193 errors overall; **none in a file this slice changes**. Errors include `src/browser/program-panel.css:440` and `:816` (`D-511` withdrawn, pre-existing, not in my edits), quotations in `tests/view/program-panel.test.mjs`, `gear-rule-panel.test.mjs`, `hints-program-panel.test.mjs`, `spells-pick.test.mjs`, and `foundations/invariants.md:1488` (`descriptions-setting-reading` sentence changed, `tests/view/descriptions-setting.test.mjs` not changed). Those belong to later slices or to the foundation step, per the handoff. |

Not run: `npm test` with no file (the full gate is held back by the cycle, per the handoff).

Failing runs of the tests written by slice 8: I did not record a base run myself. The handoff states the failing set (2 of 4, all 4, and the 2 header-switch cases). After the change, all of those pass.

## Walk (`task-cycle/change/walkthrough.md`, `loop2-play` skill)

Walk done in Chromium through Playwright CLI 0.1.22 against `npm run local` (`https://127.0.0.1:60457`; a local account `walk9@example.test`, character „Ala”, a made-up password). The local start was stopped afterwards. Sessions were closed.

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| 1. Desktop, screen Programy: exactly one visible „Objaśnienia" in the header of the program, pressed by default | DOM query in the browser (`aria-pressed`, visibility) | pass (the second copy in the DOM sits on the hidden Programy screen while the run screen is shown, and has no box) |
| 2. Desktop, Programy: a click turns it off, the browser keeps it after a reload | click, `localStorage` key `loop2-descriptions-1`, reload | pass (`off` stored, still off after reload) |
| 3. Desktop, run screen: header switch in `.program-actions`, pressed by default | DOM query | pass; screenshot taken |
| 4. Desktop, run screen: a rule window's top holds only „✕" and no switch | DOM query of `.rule-panel-top` | pass |
| 5. Desktop, run screen: switch on → cells show descriptions (1 description in the open window); switch off → 0 descriptions | DOM count of `.pick-cell-description` | pass |
| 6. Phone (360 px page area, touch): screen Programy: one visible switch, pressed, 48 px high, no sideways scroll | DOM query, `scrollWidth` = `clientWidth` = 360 | pass; screenshot taken |
| 7. Phone, run screen (way back from the menu bar): one visible switch, pressed, 48 px high, no sideways scroll; a click turns it off | DOM query, click | pass |
| 8. Phone: the description cells of a rule window with the switch on and off | — | **not checked** (no rule window was opened on the phone; the window's cell logic is the same component, covered by the desktop case and the unit tests) |
| 9. Desktop: Programy cell descriptions in an open window | — | **not checked** (no window opened on Programy in the browser; `rule-panel-descriptions.test.mjs` covers it on jsdom) |
| 10. Legend „Objaśnienia" on the run screen | — | **not checked**; not in this slice's *Goal* (belongs to a later slice of the same D-486 text) |
| 11. Side observation | in the desktop screenshot the window „Reguła 1.1 w grupie „Program”" stood open at the bottom of the run screen, a state the screenshot shows before the switch was toggled off; nothing else noticed | none beyond the above |

What I did not check, and why: cases 8–10 above (time and scope). A real phone or Firefox/Edge were not used (the process does not require them for this check).

What fell wrong: nothing in the walk. No correction was needed in the product.

Screenshots (shown to the human; pushed by the skill's steps to the public screenshots repository, branch `loop2/edycja-reguly`, commit `3a3b9045099af546ef53f3fea6be7edc20a58410`):
- desktop run screen, switch on: `https://github.com/mariusznazar/screenshots/blob/3a3b9045099af546ef53f3fea6be7edc20a58410/loop2/edycja-reguly/slice9-run-desktop-on.png?raw=true`
- phone, screen Programy, switch on: `https://github.com/mariusznazar/screenshots/blob/3a3b9045099af546ef53f3fea6be7edc20a58410/loop2/edycja-reguly/slice9-programs-phone-on.png?raw=true`

Both show the made-up account only. The push used the owner's `gh` login as the skill says; this went to the public repository of screenshots, which the skill and D-418/D-419 settle.

## Own-work check (`SKILL.md` section 3)

- Requirement most likely unmet: the switch must not stand in the window of a rule (the slice's *Goal* requires the header only), and the switch must be the one setting on both screens.
- Check: `rule-panel-descriptions.test.mjs` case "the header ... no window of a rule holds one" and the desktop walk case 4. Showed: header switch present, windows have only „✕". Pass.
- Requirement: switch off takes the descriptions out of every window and survives a reload. Check: the test "turning the switch off in the header ..." and walk cases 2 and 5. Showed: pass.

## Reaches beyond the dispatch (`SKILL.md` section 1)

- **`src/browser/view/rule-panel.tsx`**, outside the handoff's *Change*. Needed because the window's `RuleWindowTop` no longer takes the setting; the call at about line 687 dropped the two props and the props comment at about line 517 was rewritten. Without it, `rule-panel.tsx` would not compile against the new `RuleWindowTop` signature. The reach is a three-line edit, not a design change. If the orchestrator prefers another shape (keeping the props on `RuleWindowTop` and ignoring them), that would be a worse one; I did not take it.
- **`src/browser/program-panel.css`**: the handoff's *Change* lists it, and I changed only a comment (the `.rule-panel-top-controls` comment named the switch). No rule changed.
- **Read partly only**: `src/browser/view/rule-panel.tsx` (I read the parts around the call site and the props, not the whole file, although the method says to read each changed file whole before changing it); `src/browser/program-panel.css` (I read lines 1–12 and 711–735 only); `src/browser/view/controls/react-switch.tsx` (lines 1–20).
- The walk reached into the `loop2-play` skill's sections 1–130 and 486–530 only (start, Playwright, phone setup, the screenshot section); the phone-layout cases and the rest of the skill (lines 130–486) were not read in full.

## Other places that state what changed

Searched: `git grep -n "Opisy"` over the whole repository excluding `.the-way/`, and the test directory (counted only). Found:

Changed by this slice (the switch and its header comments):
- `src/browser/view/program-head.tsx`, `src/browser/view/program-panel.tsx`, `src/browser/view/rule-window.tsx`, `src/browser/view/rule-panel.tsx` (props comment), `src/browser/program-panel.css` (comment at about line 718).

Named, not changed (outside my *Change*; each still says „Opisy" in a comment or rule text):
- `src/browser/view/rule-panel.tsx:19`, `:189`, `:355` — comments.
- `src/browser/view/rule-pick.tsx:128` — comment on the cell description.
- `src/browser/view/descriptions-setting.ts:2`, `:27` — comments (the key `loop2-descriptions-1` stays on purpose, per D-486).
- `src/browser/view/game-view.ts:217` — comment.
- `src/browser/view/program-panel-acts.ts:6`, `:26` — comments.
- `src/browser/view/controls/react-switch.tsx:2` — comment: "such as „Opisy” of the window of a rule".
- `src/browser/kitchen-sink/control-samples.tsx:333` — comment (the sample label at `:264` already says „Objaśnienia").
- `guidelines/styleguide-browser-view.md:499`, `:569` — rule text: the switch is named as „Opisy” in the window of a rule. This is the foundation's text and now states an old fact; it belongs to the foundation step, not to me.
- `foundations/decisions.md:11355`, `:11359` — the text of D-486 mentions „Opisy” only in *violates* and *Rejected* (historical wording; left as is).
- `foundations/invariants.md:1488` — `descriptions-setting-reading` (the foundation step has changed its sentence; its listed test file `tests/view/descriptions-setting.test.mjs` cites it and is not in my *Change*).
- `tests/view/descriptions-game.test.mjs` (2 mentions) and `tests/view/descriptions-setting.test.mjs` (3 mentions) — test names/comments; the tests pass.
- `guidelines/testing.md:177` — the invariant description for `descriptions-setting-reading`, not changed.

No place outside my *Change* was changed because of the orchestrator's instruction; none was changed beyond `rule-panel.tsx`, which is named above as a reach.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–1359 of 1746; lines 1360–1746 not read (the rules after „A change is checked in both layouts"…"Menu bar…" region onwards, including the screen sections for Programy/Przejście, which the handoff did not name explicitly but which the method's "guideline files each WHOLE" covers).
- Foundation entries named by the handoff, D-486 (`foundations/decisions.md:11342-11360`) and D-501 (`foundations/decisions.md:5759-5775`): not read whole. I used the entries' text only as quoted in the tests and in the foundation check output.
- `.runs/task-cycles/edycja-reguly/task-frozen.md`: read lines 85–94 and 260–269 only (as the handoff names).
- `.claude/skills/loop2-play/SKILL.md`: lines 1–130 and 486–530 read; 130–486 not read.
- `src/browser/program-panel.css`: lines 1–12 and 711–735 read; the rest (including lines 1–150 and 976–1147 that the handoff names) not read.
- `src/browser/view/rule-panel.tsx`: read in pieces only (about lines 88–100, 512–562, 676–700), not whole.
- `src/browser/view/controls/react-switch.tsx`: lines 1–20 only.
- `tests/view/shared-controls.test.mjs`: lines 3685–3775 read (the switch block), not the whole 5135-line file.
- `tests/view/rule-panel-descriptions.test.mjs`: lines 130–200 and 295–330 read; the rest not read.
- `tests/view/descriptions-game.test.mjs`: grep only.

## Searches not found or unclear

- No place for the legend „Objaśnienia" on the run screen was located in code (the walk did not look for it; not in the slice's *Goal*).
- The handoff's *Read* lines for `program-panel.css:1-150` and `:976-1147`: not read as above.
- `rule-panel.tsx` at about line 355 comment says the cells' switch is „Opisy" — it is a comment, named above, not changed.

## Choices made

- Placement of the switch: in `.program-actions` on the run screen (after „Usuń", on the same row as the program actions), and after the title on Programy. The tests only require it before the list of rules and in the header; the placement follows the spec's "header of the program".
- The switch is rendered inside a small component `DescriptionsSwitch` that calls `useDescribed` at the top level, so the hook count does not change when the setting is absent. Rejected: a conditional hook inside `RunHead` (breaks the hook rule, D-267) and a switch drawn by the parent `ProgramPanelView` (would need the head's layout to change, which the handoff did not name).
- Rejected: keeping the old props on `RuleWindowTop` and ignoring them. Cost if wrong: dead props that the next reader takes for a live switch.

## Problems observed

- The second copy of the switch on the Programy screen stays in the DOM while the run screen is shown (the screens are hidden, not unmounted). It has no box and is not visible; no user-visible effect seen. A guess, not verified: the screens keep their panels mounted by design.
- The phone layout's cell descriptions were not checked in the walk (see case 8).

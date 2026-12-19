# Executor report — slice 31, "No outline around a screen that moves the focus to itself"

**Status:** `done with concerns`

No commit was made. No product file was changed. The browser check found no outline standing around a screen container at the places named in the slice's *Change*, so the slice's own rule ("changes only those where the outline stands") gives an empty change. The orchestrator decides whether that closes the slice or whether a deterministic change is wanted (see Concerns).

**Worktree:** `the worktree's root`, branch `task/edycja-reguly`, HEAD `4f93a453` (unchanged). `.the-way` pinned at `33adedc82603015eea7cce7fbf9cb005dfd78bf4`, matching the gitlink.

## Checks (command and exit code)

| Check | Command | Exit |
|---|---|---|
| Accounts screen tests | `npm test -- tests/view/accounts-screen.test.mjs` | 0 |
| Screen address tests | `npm test -- tests/view/screen-address.test.mjs` | 0 |
| Focus-outline invariant test | `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 (3 tests, OK) |
| ESLint on both files | `npx eslint src/browser/view/accounts-screen.tsx src/browser/view/screen-registry.ts` | 0 |
| Prettier on both files | `npx prettier --check src/browser/view/accounts-screen.tsx src/browser/view/screen-registry.ts` | 0 |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 — 12 errors, none in the two changed files. 7 are in `guidelines/styleguide-browser-view.md` and 5 in `tests/sim/condition-marks.test.mjs`. Both files are untouched by me, so these are the base's errors, left to later slices. |

No test was written or changed, so there was no failing-first run. The full suite (`npm test` without a file) was not run, as the handoff asks. Logs are in `.runs/executor-31/`.

## Browser check (the walk of the Goal)

Product: `npm run build` (exit 0), then `npm run local`, game at `https://127.0.0.1:65274` (this start's port). The made-up account `owner@example.test` was created through `POST /api/accounts`, given the owner role by `node dist/server/account-role.js owner owner@example.test` (exit 0), and signed in through the login card in Playwright CLI 0.1.22, in Chromium, at the window's default page area. The database is `.runs/local-start/39372-65274-56c98d9810074478/accounts.sqlite`. No screenshot was taken, since the slice changes no screen.

Measure: `document.activeElement`, `:focus-visible` on it, and `getComputedStyle(...).outlineStyle` of it. A keyboard focus is the control of the sanity check.

| Case | How | Active element | `:focus-visible` | Outline | Verdict |
|---|---|---|---|---|---|
| 1. Accounts screen by address | `location.hash = '#/konta'` from Siedziba | `accounts-screen-host` | false | none | no ring |
| 2. Accounts screen by mouse from the menu | mouse click "Konto", then mouse click "Panel właściciela" | `accounts-screen-host` | false | none | no ring |
| 3. Retry after a failed read, by mouse | route `**/api/owner/accounts` to HTTP 500, reload on `#/konta`, read "Spróbuj ponownie", unroute, mouse click on it | `accounts-screen-host` | false | none | no ring (this is the only `element.focus()` of the accounts screen's own code, `focusHost` in `accounts-screen.tsx`) |
| 4. Sanity: keyboard Tab from the screen | `page.keyboard.press('Tab')` | "Nadaj uprawnienie do poprzedniego zapisu" | true | solid 2px | ring drawn, so the measure does detect a ring |

Where checked: Chromium, this computer, page area of the default window, mouse and keyboard, no touch. Not checked: Firefox and Edge (the walkthrough reserves them for a manual session), the phone layout (the slice changes nothing in it), and the retry reached by keyboard Enter, which is the keyboard-moved case the rule allows to draw a ring.

The Goal's "after a row is deleted from the list of accounts" matches no path in the code: `accounts-screen.tsx` and `accounts-entry.ts` have no deletion (the four operations block, unblock, grant and revoke keep the row, and `grep delete|remove` finds nothing in `accounts-entry.ts`). I checked the nearest real path, the retry, in case 3.

Walk verdict: the walk of `walkthrough.md` reads a change that alters what a user sees. This slice alters nothing, so the walk reports the cases above as the Goal's check, not as a walk of a change. Cases not checked: rows and the confirmation (no container focus), the screens outside the *Change* (see below).

## Places outside the Change (named, not checked in the browser)

Each of these holds a `focus()` method that moves the focus to the screen's own element, by the code of the screen:

- `src/browser/view/character-screen.tsx:327` — `focus(): void { element.focus(); }`
- `src/browser/view/headquarters.tsx:462`
- `src/browser/view/knowledge-screen.tsx:275`
- `src/browser/view/maps-screen.tsx:497`
- `src/browser/view/run-screen.tsx:536`

A grep of `src/browser` for `.focus(` finds no caller of these five methods, so the product reaches a screen's container only through the registry's `focusContainer` in `src/browser/view/screen-registry.ts:126`, which passes `focusVisible` (as the entry by address gives it). Those five screens were not opened in the browser for this report. Their `focus()` methods look unused, which is a grep-based observation to be confirmed by the orchestrator if it matters.

`src/browser/view/end-window.tsx:76` (`root.current?.focus()` in an effect) and the program, menu and card screens (`program-list.tsx`, `menu-bar.tsx`, `account-card.tsx`) move focus to their buttons, not to their container; they are outside this slice's concern.

## Concerns

1. **The Change adds no code.** The slice's rule is to change only where the outline stands; by the measure above it stands nowhere in the two files. The slice's wording "the container takes the focus with `focusVisible` as the entry by address gives it" is not what `focusHost` does: it calls `element.focus()` with no option, so the browser's own rule decides. No ring appears in case 3, so this is a deviation of form, not of result. If the orchestrator wants that form enforced, a change would be: export `focusContainer` from `screen-registry.ts` (or move it into a shared file), and call it from `focusHost` and `focus()` in `accounts-screen.tsx`. That is a judgement for the orchestrator, not made here.
2. **The Goal names a row deletion that the code does not have** (see the walk above). The plan's wording may come from an earlier design of the list.
3. **Firefox and Edge are unchecked**, and the browser may count script focus after a mouse click differently there.

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.
- `.runs/task-cycles/edycja-reguly/task-frozen.md` lines 118–123: read.
- `foundations/decisions.md` lines 5290–5309 (D-47): read. The decisions beside it were not read.
- `foundations/invariants.md` lines 485–497 (`browser-view-focus-outline`): read.
- `.claude/skills/loop2-play/SKILL.md`: read whole.
- `src/browser/view/screen-registry.ts`, `src/browser/view/accounts-screen.tsx`: read whole (both are in the Change; neither was changed).
- `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md` (1746 lines; read in two pages, 1–959 and 960–1746, whole), `guidelines/coding-browser-module.md`: read whole.
- `guidelines/testing.md`: not read, since no test was written or changed.
- `tests/view/accounts-screen.test.mjs`, `tests/view/screen-address.test.mjs`, `tests/invariants/test_browser_view_focus_outline.py`: not read by me (they are run, not changed; the slice's Read does not name them).

## Searches not found or unclear

- "a row is deleted from the list of accounts" — no deletion found in `src/browser/view/accounts-screen.tsx` or `src/browser/view/accounts-entry.ts`.
- Callers of the screen `focus()` methods (the five named above) — none found by grep of `src/browser`; not confirmed at runtime.

## Reaches beyond the dispatch

- `tests/view/screen-focus.test.mjs` lines 1–20 and 110–170 (not named by the slice's Read): read to learn what jsdom asserts for `focusVisible`; the cases it names are `focusVisible: false` by address from the body and `focusVisible: true` after a control with its ring.
- `src/browser/view/accounts-entry.ts` lines 1–30 and a grep for `delete|remove|focus`.
- `src/browser/account-api.ts`, grep of the endpoint paths (for the 500 route in case 3: `/api/owner/accounts`).
- `package.json`, grep of the `local` and `test` scripts.

## Working copies

- Local game started from the worktree (`npm run local`), stopped with `npm run local:stop` ("Local starts stopped: 1"). Its database `.runs/local-start/39372-65274-56c98d9810074478/` stays, as the product tool leaves it.
- Playwright CLI session closed; `.playwright-cli/` removed. No screenshot was saved.
- Logs in `.runs/executor-31/`.
- No git worktree was made, so none to remove.

## Other places that state what changed

None: the slice changed no file, so no place states a changed thing.

## Defects left uncorrected

None within the slice. The foundation check errors listed under Checks are in files I did not touch.

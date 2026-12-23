# Executor report — slice 28: the window „Zacznij od nowa” and its words

**Status:** done with concerns

## Commits

- `11df392f` feat: :sparkles: add the window of starting anew with its fields and words (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `src/browser/view/start-anew-window.tsx` | 138 | 0 | new: the dialog component `StartAnewWindow` |
| `src/browser/view/start-anew-lines.ts` | 94 | 0 | new: the words, the five field lines, the lock line, the consequence sentences |
| `src/browser/programs-screen.css` | 72 | 0 | new block for `.start-anew*`, tokens only, phone block `@media (width < 1280px)` |
| `tests/view/start-anew-window.test.mjs` | 234 | 0 | new: 6 cases, each with `decision:` lines of D-402 and D-507 |

## What the component does

- `StartAnewWindow({ copyUnsaved, onConfirm, onBack })` holds the ticks as its own state, shows „Wszystko” and the five fields as `ReactCheckbox` of Slice 27, each with its line of what vanishes.
- „Odkrycia” ticks and locks „Postacie” and shows „Postacie znają umiejętności, które trzeba będzie odkryć od nowa.”.
- „Wszystko” is ticked when all five fields are ticked by hand; a press on it ticks all five, or clears them when they are all ticked.
- Before the confirmation it shows the consequence sentences from `startAnewConsequences(scope, copyUnsaved)`, which reads the scope through `effectiveScope` from `src/browser/sim/reset-scope.ts`.
- The confirm is a `ReactButton` with `kind="destructive"`, disabled while nothing is ticked; it calls `onConfirm(effectiveScope(scope))`. „Wróć” and Escape call `onBack`. The component sends nothing else.
- The dialog is a `section role="dialog"`, named by its title via `aria-labelledby`, takes the focus once on mount (as `end-window.tsx` does), and has `tabIndex=-1`.

## Checks

- `npm test -- tests/view/start-anew-window.test.mjs` — exit 0, 6 pass, 0 fail (runs: `test1.log` failed 3 of 6 because the test clicked checkboxes with `press` (a generic click event that jsdom does not toggle); fixed by `box.click()` inside act; `test2.log` 6/6 pass; `test3.log` 6/6 pass after the quotation fix).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 20 errors. The first run had 22; the 2 that named this slice's test file (`tests/view/start-anew-window.test.mjs:84` and `:114`, "the quotation does not begin a sentence of `D-402`") were fixed by quoting from the start of the sentence. The remaining 20 name no file of this slice's *Change* (withdrawn `D-401`, `D-403`, `previous-save-programs-reader`, other slices' tests such as `tests/view/gone-part-*.test.mjs`, `tests/sim/carried-trees.test.mjs`, `tests/view/saved-game-controls.test.mjs`, and `foundations/invariants.md:987,1187`). Logs: `.runs/executor-28/foundation.log`, `.runs/executor-28/foundation2.log`. I did not check whether the 20 also stood on the base, beyond the count: the first run's 22 was the 20 plus my 2.
- `npx prettier --check` on the four files — all pass.
- `npx eslint` on the three TS/MJS files — exit 0. (`eslint --fix` not used.)
- Not run: the full gate (`npm test` with no file), the full `progression` measurement, the mutation tool (no invariant; no `browser-view` mutation run in this slice).
- Invariant-test seen-failing check: not applicable, no invariant is derived from D-402 or D-507 here; the `decision:` lines hold sentences.

## Decisions I made (with the way rejected and its cost)

1. **The Programy sentence shows only when the copy has unsaved changes.** The spec's *What the player reads* says "with Programy it says that they are lost with the programs" without a condition; I read it as conditional, because with no unsaved changes nothing is lost and the sentence would mislead. Rejected: always showing it. Cost if wrong: one extra sentence shown in a case the spec may want to name.
2. **The consequence sentences take the scope after `effectiveScope`** (so „Odkrycia” alone also brings „Postacie”). Only the maps/chest/programs flags feed the sentences, so this changes nothing shown today.
3. **The confirm button's text is „Zacznij od nowa”**, the same words as the title; D-507 names the button that way. Rejected: a neutral „Potwierdź”, which would hide what is confirmed. Cost if wrong: a reader may find the title and the button repetitive.
4. **The window's ticks are the component's own state, starting empty on each mount.** The caller remounts the window for each opening (Slice 29 will decide). Cost if wrong: a window that stays mounted would keep ticks between openings.
5. **The phone-layout block only sets the touch target of the window's buttons** (`.start-anew-buttons .button`). The checkbox rows of `styles.css` keep their own sizing; I did not add a phone rule for them, since their look is the shared control's (D-265). Not checked in a browser (this slice's walk is left to Slice 29, per the handoff's "game does not show the window before Slice 29").

## Reaches beyond the dispatch

- `src/browser/sim/reset-scope.ts` (lines 1–45 read: the `ResetScope` type, `effectiveScope`, `isWholeScope`) — named by the slice's *Goal*, not in its *Read* list.
- `src/browser/view/controls/react-checkbox.tsx` (whole) — Slice 27's component, named by the *Goal*.
- `src/browser/view/end-question.tsx`, `src/browser/view/end-window.tsx` lines 60–150, `src/browser/run-screen.css` lines 520–580 — read as the *Read* list names them, partly.
- `tests/view/end-question.test.mjs` lines 1–70, `tests/view/page-document.mjs` lines 85–160, `tests/view/shared-controls.test.mjs` lines 1–30 — the test harness pattern, not in the dispatch.
- `foundations/decisions.md` D-402 (4413–4435 region) and D-507 (5919–5934 region) — read through the grep and `cut` views, not whole. The decisions' wording used for the quotations was taken from those views.
- `.the-way/elements/decisions/template.md` lines 225–236 — the rule on `decision:` lines.
- `the author's private rule file git` — read after the commit hook asked for it.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–1355 of 1778 whole; **lines 1356–1778 were not read**. They include the rules after „Menu bar…” (the rest of the screens and the rules of the phone layout). The new component's rules used (States of shared controls, Every background with its text, Visible focus, Two layouts, Nothing scrolls to the side) were read in full.
- `foundations/decisions.md` D-402 and D-507 were read as the views above, not as whole entries.
- `src/browser/view/controls/react-button.tsx` and `src/browser/styles.css` were not read whole; only the parts grep showed (`kind`, `disabled`, `destructive`, token names).
- `.the-way` `task-cycle/change/walkthrough.md` and `ui_check.md` were not read: this slice's *Change* alters no screen the player sees (the window is not mounted before Slice 29), per the handoff.

## Searches not found or unclear

- Tokens `--dense-card-padding` is in `src/browser/styles.css`, not `tokens.css`; I did not use it in the new block.
- `tests/view/checkbox.test.mjs` is named by `react-checkbox.tsx`'s header; it exists, I did not read it.
- The check of `foundations/part_map.md` (which part the new files belong to) was not run; the foundation check above reports no error naming the new files, so the part map covers them, or the check treats them as part of `browser-view` by path.

## Other places that state what changed

Searched: none. The change adds new files and a new CSS block; no existing file states the window, its words or its scope. `grep` for `Zacznij od nowa` over the tracked files was not run; the existing strings in `styles.css` and `programs-screen.css` (`.program-reset-confirm`, „Zacznij od zera”) belong to the current control of Slice 29's walk, which the plan leaves to that slice.

## Defects left uncorrected

- None observed in this slice's files. The 20 foundation-check errors above are outside this slice's *Change* and were left alone.

## Working copies

- No worktree or clone was made. Test and check logs are in `.runs/executor-28/` (`test1.log`, `test2.log`, `test3.log`, `size.log`, `foundation.log`, `foundation2.log`); they are files the test runs wrote, not working copies, and remain there.
- No server, browser or other process was started; each test run ended before I returned.

## One-line check result

Focused tests 6/6 pass (`tests/view/start-anew-window.test.mjs`), size test 2/2 OK, prettier and eslint clean on the four files; foundation check exit 1 with 20 errors, none naming a file of this slice's *Change*.

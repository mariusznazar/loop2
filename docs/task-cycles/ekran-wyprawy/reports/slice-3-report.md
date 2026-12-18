done with concerns

# Slice 3 report: the button „⋯” with its menu in its React form

Worktree: `the task's worktree`, branch `task/ekran-wyprawy`.
Base: `d42fc2edf0ff83f9f0a590bfc43249a0774094c6`. `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`, as the handoff says.

## Commits and files

- `95f850ad` feat: :sparkles: the button ⋯ with its menu in its React form, each state with its case in the shared-controls test
- `src/browser/view/controls/react-more-menu.tsx`: new file, +146 lines.
- `tests/view/shared-controls.test.mjs`: +269 lines, all of them: one import line and one new section, "the button „⋯” and its menu (D-501, D-285)", with nine cases at the end of the file. No existing line changed. Prettier rewrote only my inserted lines.
- The working tree is clean after the commit. No push.

## Status of the slice

- The shared button „⋯” and its menu are built as the plan's Goal gives them. Each state has its case in `shared-controls.test.mjs`.
- The menu is not mounted in any screen. The plan says the header takes it in Slice 8b and the game shows it in Slice 18, so no user-visible behaviour changes in this slice.

## Test-first evidence

- I added the import and the nine cases first, and a temporary stub for `react-more-menu.tsx` that drew only the closed button. Run 1 (stub): `npm test -- tests/view/shared-controls.test.mjs`, exit 1, 167 tests, 159 pass, 8 fail. The failing cases are the eight that need the open menu: click opens it, click on a line, Escape, click outside, second click on „⋯”, pick of an action with the focus back on „⋯”, pick of an action whose result takes the focus, and the screen closing the menu from outside. Most of them failed on the absent menu block (`Cannot read properties of null`) or on the focus or `aria-expanded` assertion. The closed-state case passed on the stub, because the stub already drew the closed button.
- Then I wrote the real `ReactMoreMenu`. Run 2 and run 3 (final): `npm test -- tests/view/shared-controls.test.mjs`, exit 0, 167 tests, 167 pass.
- The old cases of that file passed on the stub run as well, so they are not affected by the new module. I did not run the file on the base commit separately, because the base file has no such cases.

## Checks (command and exit code)

1. `npm test -- tests/view/shared-controls.test.mjs`, run 1 against the stub: exit 1, 8 failing cases (as above, expected).
2. `npm test -- tests/view/shared-controls.test.mjs`, run 2 after the implementation: exit 0, 167/167 pass.
3. `npm test -- tests/invariants/test_browser_view_framework.py`: exit 0, 9 tests OK.
4. `npx eslint src/browser/view/controls/react-more-menu.tsx tests/view/shared-controls.test.mjs`: exit 0.
5. `npx prettier --check src/browser/view/controls/react-more-menu.tsx tests/view/shared-controls.test.mjs`: exit 1 at first (my long lines in the test file). I ran `npx prettier --write tests/view/shared-controls.test.mjs`, which changed only my inserted lines. Then exit 0, "All matched files use Prettier code style!".
6. `python -B .the-way/elements/common/foundation_check.py`: exit 1 at first with 2 errors: the quotations of D-285 in two of my cases did not begin a sentence of D-285. I changed both to the sentence starting "The menu „Konto” opens on a click…", which the menu-bar tests already quote. Then exit 0, "0 errors".
7. The run of the shared-controls file after the quote fix: exit 0, 167/167 (run 3); eslint exit 0 after the fix.
- Not run: the full gate (`npm test` with no file) and the one command, by the handoff's rule; they belong to the orchestrator or CI.
- Timing: no check ran longer than a few minutes; I did not measure the build time separately.

## Walk (walkthrough.md)

- No walk is performed, and this is the one sentence why: the change adds a shared control that no screen mounts, so no path of the running product changes. The plan's own text says the header takes it in Slice 8b and the game shows it in Slice 18, whose walk covers it.
- The handoff says this slice alters what a user sees and names a walk. That does not match the plan's Goal and section, so I followed the plan and marked it as a question below.
- Screenshots: none taken; no screen changed. Nothing under `reports/`.
- The browser-only behaviour of focus (real clicks in Chromium, Enter and Space on the native button) is not checked; D-285's own verification leaves that to an agent in a real browser, in a later slice.

## Own-work check (WAY-164)

- Requirement most likely unmet: focus after a click outside, and the keyboard open, in a real browser. jsdom simulates focus only where the test sets it: after the close, focus goes to „⋯”, and a click outside keeps the focus where the test put it. Check: the nine cases in `shared-controls.test.mjs`, each run; they pass, and the plan's walk is not performed. Not checked in a browser.
- Mutation in my head: removing the Escape listener fails the Escape case; removing `takesFocus` handling fails the result-takes-focus case; removing the `shut` reset fails the case where the screen closes the menu; dropping the `focus()` on the second click fails the second-click case. Each of these would be caught by one of the nine cases.

## Choices made

1. The reader's name is a fixed constant, „Więcej”, in the component. Rejected: a `label` prop from each screen, which would let screens name the same button differently. Cost: one name for every use; a later decision can change the constant in one place.
2. The menu takes one ordered list of items, each either an action or a line (`items`). Rejected: two props, actions and lines apart, because the order the plan gives (Restart, the warning line, Zakończ) would then be lost. Cost: a screen builds the list itself.
3. `shut` closes the menu at the render that brings it (a state change during render, which React allows for the component's own state). Rejected: an Effect that copies the prop into state, since D-267 keeps Effects for synchronising with systems outside React; and a remount by key, which would also lose the document listeners' order. Cost: while `shut` stands, a click on „⋯” does not open the menu. That fits the end-of-run window, which covers the header anyway.
4. A pick of an action first gives the focus to „⋯” (unless `takesFocus`), then calls the handler. Rejected: calling the handler first, which could leave the focus on a control that is being removed. Cost: when the handler moves focus itself, the component cannot undo it; that is the `takesFocus` flag's purpose.
5. No `aria-controls` and no `id` on the block. Rejected: generated ids for the relation, which the plan does not ask for. Cost: a reader of the screen gets `aria-expanded` only, not the link to the block.
6. The classes `more-menu`, `more-menu-block` and `more-menu-line` have no rules yet. Their look belongs to Slice 6 by the plan.

## Concerns and questions for the orchestrator

1. Walk premise. The handoff says this slice alters what a user sees and names a walk; the plan says the game shows the button only in Slice 18. I followed the plan: no walk here, and the walk belongs to Slice 18. Please confirm.
2. Kitchen-sink page. The styleguide (section "The kitchen-sink page", D-45 and D-269) says a new shared control goes on the kitchen-sink page in the same change, and every shared control stands there in all its states or is marked as not applicable (section "States of shared controls"). The plan's *Change* does not list `src/browser/kitchen-sink/`. I did not add it. Options: (a) add a sample in this slice, changing the plan's *Change*; (b) leave the sample to Slice 6, where the look comes, and record that the guideline asks for it in the same change. My recommendation is (b), because the sample only has meaning with the look, but the choice is yours.
3. States of the menu. The styleguide (section "States of shared controls") has no entry for the menu „⋯” or its block. The button itself is a plain shared button; the block is a new kind, like the account menu. The entry, with its look and states, belongs with Slice 6. I did not add it. Please confirm that Slice 6 carries it.
4. List of shared controls outside my *Change*. `guidelines/coding-browser-module.md`, lines 356–358, lists the shared controls by name (`ReactButton`, `ReactSwitch`, `ReactTabBar`, ...). It does not list `ReactMoreMenu`; it also does not list `ReactJoinedSwitch` or `ReactItemBadge`, which were added earlier. I did not change it. Name and place: that file, those lines. Recommendation: a later slice, or the orchestrator's sending me back, adds the three names in one change.
5. The reader's name „Więcej” is my choice; the plan gives no name. Please confirm or give the name to use.

## Unread material

- Read whole: the handoff; `.the-way/task-cycle/change/SKILL.md`; `.the-way/task-cycle/change/slice.md`; `.the-way/task-cycle/change/walkthrough.md`; `.the-way/task-cycle/change/ui_check.md`; `guidelines/coding.md`; `guidelines/testing.md`; `guidelines/styleguide-browser-view.md` (all 1659 lines, in three reads); `guidelines/coding-browser-module.md`; `src/browser/AGENTS.md`; the foundation entries of the handoff, D-285 (4724–4779), D-501 (5756–5772), D-370 (12781–12811), D-173 (9599–9632), D-267 (4450–4478).
- Read by the ranges the plan gives: `src/browser/view/menu-bar.tsx` 1–340 (the plan's 147–340 and 1–30 are inside it; I read 31–146 too, see reaches); `src/browser/view/controls/react-button.tsx` 180–300; `tests/view/shared-controls.test.mjs` 1–68 and 215–320.
- Not read: `foundations/part_map.md` (not named by the handoff); `src/browser/view/menu-bar.tsx` 341 to the end; `.claude/skills/loop2-play/SKILL.md` (no walk, so not needed); the other parts of `react-button.tsx` beyond what I list below.

## Reaches beyond the dispatch

- `src/browser/view/menu-bar.tsx` 31–146 (the `AccountMenu` component, read as the pattern for focus and document events; the plan names this file's 147–340 and 1–30).
- `src/browser/view/controls/react-button.tsx` 300–520 (the render of `ReactButton`: attributes `aria-expanded`, `aria-label`, class names, and the kind type).
- `src/browser/view/controls/react-button.tsx` 520–end not read. (Not needed.)
- `tests/view/shared-controls.test.mjs` 4530–4600 (the tail of the file, to place the new section); `tests/view/page-document.mjs` 93–160 (the harness helpers `fire`, `press`, `inAct`, `typeInto`, `settle`); `tests/view/menu-bar.test.mjs` 80–112 (the `pressKey` helper and focus patterns, for the same kind of case).
- `git grep` for the shared controls' names in the repo (search below).
- The decision lines in the test file quote D-501 and D-285; the foundation check confirmed them after the fix.
- Why: the handoff's Read names no more than this; the tail and the helpers were needed to write the cases in the same style.

## Working copies

- Directory: `.runs/slice-3/`, which holds the run logs of checks 1–3 and 6. The logs are removed before I return; their results are in the lists above.
- The stub was a temporary file in the worktree, replaced by the real `react-more-menu.tsx` before the commit; the stub is not in the history.

## Other places that state what changed

- Searched: `git grep -n "ReactSwitch\|ReactTabBar"` over the repo except `.the-way`: found the list in `guidelines/coding-browser-module.md` (lines 356–358), named above and not changed; the kitchen-sink sources (`src/browser/kitchen-sink/control-samples.tsx`), not changed, see concern 2.
- Searched: `⋯` in the repo except `.the-way` and the test: found only in `foundations/decisions.md` (D-501, D-370 and the Rationale of D-370) and the new file. Nothing else states the button's list or states.
- Searched: `menu „Konto”` in `guidelines/`: the styleguide and the coding guidelines describe the Konto menu, the model of the new menu; they state no ⋯ rule, so nothing to change.
- Changed outside my *Change*: none.

## Searches not found or unclear

- A reader's name for „⋯” in the repository: no text found that names it; the choice „Więcej” is mine (concern 5).
- Whether the kitchen-sink page must carry the new control in this slice: the styleguide says yes in the same change; the plan's *Change* does not include it (concern 2).
- The styleguide entry for the menu „⋯” states: none found; the rule "Nowa wspólna kontrolka... trafia na stronę w tej samej zmianie" applies (concern 3).
- Whether the handoff's walk is meant for this slice: unclear, see the walk section and concern 1.

## Sent back

Cause: a click on plain text inside the screen focuses the screen's container, which carries `tabindex="-1"`, so the focus stayed on the container and not on „⋯”. The component counted only the body and its own menu as "takes no focus". Fix: a focus on an element with `tabindex="-1"` counts as a place that takes no focus, so the focus goes to „⋯”. A focusable element outside keeps the focus.

- Commit: `5d0e7637` on `task/ekran-wyprawy`, on top of head `8b6959e3`, by path (`react-more-menu.tsx`, `shared-controls.test.mjs`). No history rewritten.
- New case first: "a click outside the menu on a place that takes no focus gives the focus to ⋯, and a focusable element outside keeps it". Run before the fix: `npm test -- tests/view/shared-controls.test.mjs`, exit 1, 172 tests, 171 pass, 1 fail (the new case).
- After the fix and the quote fix:
  - `npm test -- tests/view/shared-controls.test.mjs`: exit 0, 172/172 pass.
  - `npm test -- tests/view/run-header-phone.test.mjs`: exit 0, 9/9 pass.
  - `npm test -- tests/view/run-screen-phone-acts.test.mjs`: exit 0, 8/8 pass.
  - `npx eslint src/browser/view/controls/react-more-menu.tsx tests/view/shared-controls.test.mjs`: exit 0.
  - `npx prettier --check` on the same two files: exit 0.
  - `python -B .the-way/elements/common/foundation_check.py`: exit 1 first (the new case's D-285 quotation did not begin a sentence); after the quote changed to the sentence starting "The menu „Konto” opens…", exit 0, "0 errors".
- Not run: the full gate, by the rule of the handoff.
- Working copies: `.runs/slice-3b/` (run logs) removed before return.

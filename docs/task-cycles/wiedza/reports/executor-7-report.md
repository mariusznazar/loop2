# Executor report, slice 7 (the dot of a tab that holds something new)

## Status and commits
- Status: `done with concerns`. The known failure is the foundation check's 6 D-416 errors, which the coordinator accepts as known until Slices 18 and 21.
- Commits, on `task/wiedza`:
  - `abda10b7` test: the new cases in `tests/view/shared-controls.test.mjs` (+147)
  - `22acccbc` feat: `src/browser/view/controls/react-button.tsx` and `src/browser/view/controls/react-tab-bar.tsx` (together +30 / -7)
  - `13859697` test: the D-499 citation on the first new test (+2 / -2)

## Implementation
- `TabCounter` gets `fresh?: boolean`. `TextParts` draws after the name `<span class="tab-dot" title="Coś nowego">Coś nowego</span>`, before the counter and the description.
- `Tab` in `ReactTabBar` gets `fresh?: boolean`. `counterOf` merges it into the counter passed to `ReactButton`.
- Choice: the dot's words are its visible text, so a reader gets them after the name. Its look comes in Slice 9. Rejected: `title` alone, since a reader does not reliably read it. Rejected: a dot inside the `tab-counter` span, since it would mix two classes.
- Prettier and ESLint pass on the three files.

## Checks
- `npm test -- tests/view/shared-controls.test.mjs`, before the code: exit 1. Three of the new cases failed with "the dot is drawn: expected anything but null". The "no dot" case passed on the base, as intended: it guards against over-drawing.
- Same command after the code: exit 0, 182 pass, 0 fail. Re-run after the citation: exit 0, 182 pass, 0 fail.
- `npm test -- tests/view/tabs-area.test.mjs`: exit 0, 18 pass.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (after the citation): exit 1, 6 errors, all "the quotation stands in no binding sentence of `D-416`" in `tests/view/knowledge-lines.test.mjs:56,98` and `tests/view/knowledge-screen.test.mjs:166,189,190,281`. The D-499 line at `tests/view/shared-controls.test.mjs:5018` is accepted. The check without the flag was run once before the citation: 6 D-416 errors and the citation error.
- Full `npm test` (no file argument): not run, as held back.
- Mutation: reasoned, not run. A dot before the name, a missing title, a bar that drops the field, or a dot on `fresh: false` would each fail an assertion.

## Own-work check
- Requirement: the dot shows only where `fresh` is true, with its title and words read after the name and before the counter; the counter and the description keep their places.
- Check: four new cases (dot drawn; no dot when absent or `false`; dot alone with no counter; bar passes the field to chosen and unchosen tabs).
- Result: all pass after the code and fail before it, except the intended "no dot" guard.

## Walk (`walkthrough.md`)
The change alters no user-visible behaviour: no screen passes `fresh` (grep), and tabs without the field read exactly as before. The walk of item 6 is left to Slice 18, as the section says. `ui_check.md` was not read, since no screen's look changes.

## Unread material
- Foundation rows 6 and 11 of the plan: not in my handoff. I did not open the plan. The coordinator confirmed these rows are not needed.
- `task.md`: only lines 30–34 (items 4–8). Item 6 is line 32.
- `ui_check.md` and `.claude/skills/loop2-play/SKILL.md`: not read (see Walk).
- `D-416` and `D-531`–`D-535`: not read.
- Read whole: the four guideline files named by the handoff, `src/browser/AGENTS.md`, `.the-way/product-guidelines/reading.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md` and `walkthrough.md`, and the styleguide in full (paged).
- Reach beyond the dispatch, named: `tests/view/shared-controls.test.mjs` 1600–1640, 4020–4045, 4076–4110 and 4940–5010 (neighbouring cases and the bar helper); `foundations/decisions.md:5733` (D-499, located by grep); `src/browser/styles.css` 563–598 and `src/browser/kitchen-sink/control-samples.tsx` (grep hits only).

## Searches not found or unclear
- The quoted words "Coś nowego" appear in no foundation file (grep).
- The `discovery` colour of the dot has no class yet; that belongs to Slice 9.
- D-276 does not carry the dot's sentence; D-499 does (`foundations/decisions.md:5733`). The citation was added at the coordinator's request, with the sentence quoted from its start, since the check requires the quote to begin a sentence.

## Other places that state what changed
- Changed: the `TabCounter` doc in `react-button.tsx`, the `Tab` doc in `react-tab-bar.tsx`, and the `TextParts` doc.
- Searched `invites|TabCounter|tab-counter|tab-dot` across the repository. Named, not changed, since the look and the sample belong to later slices: `src/browser/styles.css:563–598` (tab counter look and comment) and `src/browser/kitchen-sink/control-samples.tsx:18,70,114,580` (sample, Slice 10).
- Named, not changed (no field list to update): `guidelines/coding-browser-module.md:365`, the styleguide's tab rules, and the D-276 / D-499 texts.
- Producers `src/browser/view/character-trees.tsx:171–183` and `src/browser/view/map-catalog.tsx:221–233` set no `fresh`.

## Defects left uncorrected
- The 6 D-416 foundation-check errors (listed under Checks). They are in files this slice does not touch; the coordinator accepts them as a known failure.

## Working copies
- `.runs/executor-7/` (test logs and check outputs) was removed before return. No other copies were made.

## Choices
- The dot is a `span` with the class `tab-dot`, placed after the name (see Implementation).
- `fresh` is merged into the counter object rather than given its own prop on `ReactButton`. Cost: none now.

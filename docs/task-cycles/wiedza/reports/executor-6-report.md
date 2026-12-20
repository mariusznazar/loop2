# Executor report — slice 6 (the tile of a thing, a kind of the shared button)

**Status:** done with concerns (the foundation check fails on six lines in files this slice does not touch; see Checks).

## Commits (branch `task/wiedza`, base `68c57eea`)

- `5d2b289f` test: :white_check_mark: draw the tile of a thing with and without the plaque, its card open and shut, and check its name, icon, state and click (written first; red at this commit, as the cycle asks)
- `2e595757` feat: :sparkles: add the tile of a thing as a kind of the shared button, the icon over the name and the plaque where the thing is new

## Files changed

- `src/browser/view/controls/react-button.tsx`: +69 / −4
- `tests/view/shared-controls.test.mjs`: +88 / −0

Nothing else changed. The working tree is clean. The `dist/` build output of `npm test` sits in the worktree and is gitignored product output, not a working copy.

## What was built (choices made)

- Kind name `thing-tile`, class `button thing-tile` (the `class` list comes from the same `kind` mechanism as the other kinds).
- Props: `icon`, `text` (the name), `isNew` (optional), and `expanded`, `controls`, `onClick`, `buttonRef` from the shared props. Rejected: a `label` prop (the accessible name is read from the content, name first, then the plaque's word). Rejected: `disabled`, `waitingText`, `submit`, `selected`, `variant`, `counter` (the plan does not give the tile any of them; the type excludes them).
- Content, in order: `IconMask` (aria-hidden, class `icon-mask`, `--icon` = `url("/icons/<icon>.svg")`), a span of class `thing-name` with the name, then, only where `isNew`, a space text node and a span of class `plaque-new` with the word `nowe`. The word is a constant in the component, `NEW_PLAQUE_WORD`, as the component already hardcodes the sign ` ⓘ` of the explanation button. The space text node follows the pattern of `ValueCellParts`.
- No count, no `title`, no `aria-label` on this kind.
- `aria-expanded` from `expanded`, as for the other kinds.
- No CSS: the look (the rule of `.thing-tile`, `.plaque-new` beside the tile's rule in `styles.css`) belongs to Slice 9, as the plan says. The class name `thing-name` is my choice; the plan does not name it.

## Checks

- Red run, written first: `npm test -- tests/view/shared-controls.test.mjs`, exit 1. The new case fails on its assertion, not on a missing module: `the icon, the name and the plaque: expected 3, got 0`. The test stood at this failure before the implementation.
- Green run: `npm test -- tests/view/shared-controls.test.mjs`, exit 0, `tests 178, pass 178, fail 0`. Run before and after the Prettier write; same result.
- `python -B .the-way/elements/common/foundation_check.py`, exit 1, 6 errors, all of the form `the quotation stands in no binding sentence of 'D-416'`: `tests/view/knowledge-lines.test.mjs:56`, `:98`; `tests/view/knowledge-screen.test.mjs:166`, `:189`, `:190`, `:281`. None is in a file of my diff. I did not measure this on the base commit. Since my diff does not touch `foundations/decisions.md` or those test files, I infer the same result on the base; the inference is not a measurement. Left as a failing check of the foundation, not of this slice.
- Prettier: `npx prettier --check` on both files warned after my first edit; `prettier --write` changed only line breaks in my added lines (checked by diff against the pre-format copy); the check passes now. HEAD versions of both files were Prettier-clean.
- ESLint on both files: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK (react-button.tsx stays under the size rule of D-425).
- Not run: the full gate `npm test` with no file argument (held back by the human's instruction).
- Not run: the walkthrough and a screenshot (see below).

## Own-work check

- Requirement (D-535, quoted in the test as `decision:`): the tile is a kind of the shared button with the icon over its name, the plaque where the thing is new, and `aria-expanded` saying whether its card stands open; the tile carries no count.
- Check: `tests/view/shared-controls.test.mjs`, the case "a tile of a thing draws its icon as a mask over its name, the plaque after the name where the thing is new, and says whether its card stands open". It checks the element, the attributes exactly, the mask, the name, the plaque's word, the textContent order (`Patyk nowe`), a shut tile with no plaque, and one click reaching the handler. It passed after the change; it failed before.
- Mutations I considered: plaque before the name (caught by the textContent check); plaque drawn when not new (caught by the child count); `aria-expanded` dropped or inverted (caught by the exact attribute list); mask replaced by another element (caught by the mask checks); a count element added (caught by the child count of the shut tile and by the three-child count); click not forwarded (caught). Not caught by this slice and out of its scope: the colours, the frame, the position of the plaque, the rules of the classes — the look of Slice 9.

## Walkthrough (`walkthrough.md`)

The change alters no behaviour a user sees: no screen draws the kind yet, and the plan leaves the walk of the tile to Slice 18. No walk performed; no browser opened.

## Screenshot (`ui_check.md`)

No screenshot: no screen changed. The states the styleguide asks of a shared control (default, hover, focus, disabled, error, empty, loading) are not in this slice's React form test beyond the ones the plan names (with and without the plaque, card open and shut, click). The kitchen-sink samples come in Slice 10 by the plan.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`: read because the method names them for a slice and for the own-work check.
- `guidelines/styleguide-browser-view.md`: read whole in two reads (1748 lines, the reading rule of the product's guidelines says whole).
- `foundations/decisions.md`: D-44 found by its heading (`### D-44`, now at line 5230; the handoff gave 5246–5266), read whole; D-535 found by its heading (line 5825), read whole.
- `.runs/task-cycles/wiedza/task.md`: read lines 27–30 (item 3, the item 4 line that follows it) and 84–93 (Q4 and the start of Q5), a little beyond the named ranges.
- `a note in the author's private notes`: read because a hook asked for it before the commit (the first commit call was refused by the hook until I read it).

## Working copies

- `.runs/executor-6/` (test logs of the red, green and size runs, the foundation log, ESLint log, copies of HEAD and of the pre-format files): removed, the directory no longer exists.

## Other places that state what changed

Searched: `item-tile` across the repository outside `.runs/`, `node_modules/`, `dist/` and `.the-way/`, which is where the list of kinds of the shared button lives. Hits and what I did:

- `src/browser/view/controls/react-button.tsx`: changed (in my Change). The kind union, the doc comment of kinds, the props type, the render chain.
- `tests/view/shared-controls.test.mjs`: changed (in my Change).
- `guidelines/coding-browser-module.md`: the sentence of the rule "Wspólna kontrolka w jednej postaci" that lists the kinds ("`item-tile` (kafel przedmiotu … D-44, D-503) i `explain` …") does not list `thing-tile`. Not changed: outside my Change. Named for the orchestrator.
- `guidelines/styleguide-browser-view.md`: the rule "States of shared controls" lists the kinds react-button.tsx carries, with their states; no paragraph for `thing-tile` (D-535 gives the states in its own text). Not changed: outside my Change. Named.
- `src/browser/kitchen-sink/control-samples.tsx` and `src/browser/kitchen-sink/tile-kind-samples.tsx`: the samples of the kinds; no sample for `thing-tile`. Not changed: the plan puts the samples in Slice 10. Named.
- `src/browser/styles.css`, `src/browser/headquarters.css`, `src/browser/character-portrait.css`, `src/browser/tokens.css`: they mention `item-tile`, not `thing-tile`; no rule for `.thing-tile`, `.thing-name` or `.plaque-new` exists yet. Not changed: Slice 9 by the plan. Named.
- `foundations/decisions.md`, D-535: states the kind; unchanged by me (foundation entries are written only through the foundation skills).

## Unread material

- `.the-way/product-guidelines/reading.md`: named by the handoff as the reading rule for the guidelines; not read. I read each named guideline whole without it.
- Everything else the handoff named was read: the three guidelines of the change's *Read* (`styleguide-browser-view.md` whole, `testing.md`, `coding.md`, `coding-browser-module.md` whole), `src/browser/AGENTS.md`, `tests/view/shared-controls.test.mjs` lines 1–74 and 4352–4405, `react-button.tsx` whole, D-44 and D-535 whole, `task.md` lines 29 and 86–92 (read a little wider, 27–30 and 84–93).

## Searches not found or unclear

- The handoff gives "Foundation entries, row 12" and the line ranges of D-44 as 5246–5266; the entry's heading is at 5230 (the entry moved since the base). I found D-44 by its heading; the handoff's range was stale.
- The plan's *Choices* name the plaque's rule in `src/browser/styles.css` "beside the tile's", but no rule for the tile exists, and the slice's *Change* does not include the stylesheet. Not searched further; left to Slice 9 as the plan says.
- `.the-way/product-guidelines/reading.md`, named by the handoff as the reading rule for the guidelines: not read; I read the styleguide whole on the strength of its own rule.

## Answers from the coordinator (received during the slice)

1. Kitchen-sink samples of the new kind: written in Slice 10, as the plan orders. Kept to this slice; no sample added here.
2. The six `D-416` quotation errors of `foundation_check.py` (`tests/view/knowledge-lines.test.mjs`, `tests/view/knowledge-screen.test.mjs`) are expected until Slices 18 and 21 and stand as a known failure of the check. Not caused by this change.

## Defects left uncorrected

- None in my scope. The six foundation-check errors above are named, not corrected.

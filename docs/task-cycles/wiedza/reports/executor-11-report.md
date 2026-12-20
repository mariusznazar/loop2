# Executor report — slice 11 (the shared content of the details of a thing)

**Status:** done with concerns

## Commits (branch `task/wiedza`, worktree `the task's worktree`)

- `6730f3cd` feat: :sparkles: share the content of a card of a thing with its plaque and closing sentence
- `8f41c343` test: :white_check_mark: quote the plaque decision as D-535 words it (comment only)
- `066b8e03` test: :white_check_mark: name the source of the text-secondary role without a quote (comment only)

## Files changed

- `src/browser/view/item-details.tsx`: the new shared part `ThingDetails` (props `item`, `piece`, `inChest: number | null`, `isNew`, `closing`); `ItemDetails` of the chest now wraps it with its count. In the `6730f3cd` commit with the other two files: 166 insertions, 11 deletions in total.
- `src/browser/item-details.css`: rules `.item-details-title` (flex, name and plaque on one line) and `.item-details-closing` (`margin-block: var(--item-details-part-gap)`, `color: var(--text-secondary)`).
- `tests/view/item-details.test.mjs`: the six old cases unchanged; five new cases for `ThingDetails` (no count and no plaque, plaque beside the name, closing sentence last in `text-secondary`, its stylesheet rule, the chest's details equal to the shared part with the same count).

## Order of work and the failing run

- An empty `ThingDetails` stub (returns `null`) was added first, so the new cases reach their assertions.
- The new cases were then run before the implementation: `npm test -- tests/view/item-details.test.mjs`, exit 1. 11 tests, 6 pass, 5 fail, each on an assertion: the name `expected ["Patyk"], got []`; the plaque `expected ["nowe"], got []`; the closing sentence `expected [...], got []`; the stylesheet rule `.item-details-closing` missing; the chest's details against the shared part (`Cannot read properties of null (reading 'outerHTML')`).
- Then the implementation and the stylesheet rules were written.

## Checks (command — exit code)

- `npm test -- tests/view/item-details.test.mjs` — exit 0 (before the comment commits, and again after each of them): 11 of 11 pass.
- `npm test -- tests/view/headquarters-screen.test.mjs` — exit 0: 66 of 66 pass.
- `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 0: 4 tests OK.
- `npx prettier --check` on the three files — exit 1 on the first run (the test file only); I ran `npx prettier --write` on the test file, then exit 0 on all three.
- `npx eslint src/browser/view/item-details.tsx tests/view/item-details.test.mjs` — exit 0. A focused lint run, not a gate check.
- Not run: the full `npm test` (held back by the human). The browser walkthrough was not run (see Own-work check).

Line for the orchestrator: focused checks green (item-details 11/11, headquarters 66/66, token-values 4/4, prettier and eslint clean); full gate not run.

## Own-work check

Requirements of the slice and what the check showed:

1. The shared part draws no count where the card gives none, and no plaque where the thing is not new: the test "the shared content with no count draws no line under the name and no plaque" passes.
2. The plaque „nowe” (class `plaque-new`) stands beside the name in the head: passes. The plaque sits as a sibling of the name inside a flex wrapper, so the name's text stays "Patyk" alone.
3. The closing sentence is last, after the facts, in `text-secondary`: passes.
4. The chest's details draw as before: the existing six cases pass; the new comparison case passes (same output for `ItemDetails` and `ThingDetails` with count 4). Caveat: the chest's DOM gained one wrapper, `.item-details-title`, around the name. Its layout should be identical, but I did not check it in the browser.
5. The task's To do item 5, "a number joined to its unit or noun keeps its no-break space": NOT MET for the piece's numbers. `pieceNumbers` and `damageCount` in `src/browser/view/gear-lines.ts` (around lines 24–69) write `16/22 ciosów, 14 obrażeń` with ordinary spaces. The facts already use the no-break space (`src/browser/view/knowledge-facts.ts`, `NUMBER_SPACE`). Changing the piece numbers belongs to `gear-lines.ts`, which is outside this slice's *Change*, and it would change what the chest test and the gear screen show. Not changed; see Questions.
6. Description and facts break between words: default CSS wrapping, no `word-break` rule added.
7. Mutation thinking: removing `isNew &&` fails the plaque case; a count shown when `inChest` is `null` fails the no-count case; a closing sentence in another role fails the stylesheet case; dropping the count in `ItemDetails` fails the chest cases.

Walkthrough (`walkthrough.md`): not run and not read. Reason: the slice's *Change* is stated as "nothing a player sees changes"; the only DOM change in the running product is the wrapper described in item 4 above. If the orchestrator wants that confirmed, the walk is the chest's details, opened by clicking a tile in the Skrzynka tab, at 1280 × 720 and at 360 px.

## Choices made (with the way rejected)

- `ThingDetails` is a new export, and `ItemDetails` wraps it. Rejected: renaming `ItemDetails` and changing `chest-grid.tsx`, which is outside *Change*.
- The plaque word is a constant `NEW_PLAQUE_WORD = "nowe"` in `item-details.tsx`. `react-button.tsx:187` has the same constant, unexported. Rejected: exporting it from `react-button.tsx`, which is outside *Change*. Named as a repeat below.
- The plaque sits in a flex wrapper `.item-details-title` beside the name. Rejected: putting the plaque inside the name's `div`, which would add "nowe" to the name's text content.
- The count line is omitted when `inChest` is `null`. The closing sentence is rendered only when a non-empty string is given.

## Questions

1. Should `NEW_PLAQUE_WORD` move to one exported constant in `src/browser/view/controls/react-button.tsx` and be imported here? Recommendation: yes, in a separate change that names `react-button.tsx` in its *Change*. Cost if not: two copies of one word, which drift the day one changes.
2. Should the piece numbers (`pieceNumbers`, `damageCount` in `src/browser/view/gear-lines.ts`) take the no-break space between a number and its unit, as To do item 5 asks? Recommendation: yes, in a slice that names `gear-lines.ts` and updates `tests/view/item-details.test.mjs`, `tests/view/chest-pieces.test.mjs` and the gear tests together. Cost if not: the task's item 5 stays unmet, and a piece's numbers may break between "16/22" and "ciosów" on a narrow screen.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md`: not read (see Own-work check).
- `.the-way/task-cycle/change/ui_check.md`: not read. The change alters no screen's content, so I judged it not triggered; the orchestrator may disagree.
- "Foundation entries, row 11": the handoff names it, but its text is not in the handoff and I did not open the plan's *Foundation entries* table. I did not find which entry this row is.
- `foundations/decisions.md`, D-535: read its opening paragraph only (line 5825 onward), to check a quote. The rest of the entry is not read.
- Read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `guidelines/styleguide-browser-view.md` (in three pages), `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, D-503 (`foundations/decisions.md`, lines 11674–11716), `task.md` lines 29–32 and 157–160. Also read: `a note in the author's private notes` (required before the commits; the hook asked once for a re-run).

## Searches not found or unclear

- Searched for a no-break space (`\x{00A0}`, `\u00a0`) in `src/`: found only `knowledge-facts.ts`. Not found in the piece-numbers code. Unclear to me whether To do item 5 means piece numbers as well as facts; I took it to mean both.
- Searched for `plaque-new`: found in `src/browser/styles.css` (lines 996–1012) and in `react-button.tsx` (line 210). Nothing else.
- "Foundation entries, row 11": not found in the material I was given (see Unread material).

## Other places that state what changed

Search: tracked files (`git ls-files`, excluding `.the-way`) matching `item-details|ItemDetails|ThingDetails|NEW_PLAQUE_WORD`.

- `src/browser/index.html:24`: link to `/item-details.css`. Unchanged, still true.
- `src/browser/tokens.css:176–180`: comments naming `item-details`. Values unchanged, still true.
- `src/browser/view/chest-grid.tsx:6, 27, 189`: uses `ItemDetails` with its existing props. Unchanged, still true.
- `src/browser/view/chest-lines.ts:4`: a comment that the shared part `item-details.tsx` is used by the chest's lines. Still true.
- `src/browser/view/controls/react-button.tsx:187, 210`: `NEW_PLAQUE_WORD` and the plaque. A repeat of the constant in `item-details.tsx`; not merged (see Questions, item 1).
- `tests/view/chest-pieces.test.mjs` and `tests/view/headquarters-screen.test.mjs`: name the chest's details. Not edited; the headquarters test passes.
- Foundation entries: I did not edit any. D-503 does not describe the file's structure, so it needs no change.

Code taken over: none. The new `ThingDetails` is new code, and `ItemDetails` now wraps it rather than repeating its markup.

## Reaches beyond the dispatch

- Read `task.md` lines 29–32 and 157–160: named by the handoff, read as given.
- Read `foundations/decisions.md` D-535 opening paragraph: to check a quote in a test comment, which I corrected in `8f41c343`.
- Read `a note in the author's private notes`: required by the user's rules before a commit.

## Working copies

None made. `.runs/executor-11/` was not created, so there is nothing to remove. Scratch outputs of the test runs went to the session scratchpad, not the worktree.

## Defects left uncorrected

- `src/browser/view/gear-lines.ts`, `pieceNumbers` and `damageCount`: piece numbers use ordinary spaces between a number and its unit (see Own-work check, item 5). Out of this slice's *Change*.
- `src/browser/view/controls/react-button.tsx:187`: the duplicate of `NEW_PLAQUE_WORD`. Not a defect in itself; named as a repeat.

## Problems as observed

- The first `git commit` was refused once by a hook that showed the user's git rules; I read the rules and repeated the same command, and it went through. No change to the commit.
- The first `prettier --check` failed on the test file only, because of my own formatting. Fixed with `prettier --write` on that file.

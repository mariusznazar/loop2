PASS 4ea2c9ea33f106138f0c6f88d87baccd7d838b05

# Review of the return step: 8e3ac742e..4ea2c9ea3

## Findings

- Critical: none. Important: none. Minor: none. Out of scope: none.

The range rewrites the field *Verification* of D-329 and adds one test. No binding sentence and no product code changes.

**D-329, Verification.** Each example the step removed from the pair is held by a test I opened, so no part lost its check (WAY-419):

| Removed part | Held by |
|---|---|
| card framed in `accent` | `tests/view/send-card.test.mjs`, "the card is framed in accent…"; `maps-screen.test.mjs`, the frame of each card |
| „Wejdzie: …” in `text-secondary`, „nic” included | `send-card.test.mjs`, "„Wejdzie: …” is what a send takes…" |
| picked tile in `selected`, its dot in `accent` | `send-card.test.mjs`, "the card opens with the first character…"; `shared-controls.test.mjs`, the chosen tile |
| „Oceń na 12 ziarnach” in `accent`, no fill | class `button action` in `send-card.test.mjs`; the look of that class in `shared-controls.test.mjs`, "an action of a section…" |
| „Wejdź jako…” and „Wejdź →” filled with `accent`, text `on-accent` | class `main` in `send-card.test.mjs`, for the card and for the bar; the look of `main` in `shared-controls.test.mjs` |
| one main button, not one at each character | the order of the parts of the card and of a tile, `send-card.test.mjs` and `shared-controls.test.mjs` |

What the pair keeps, where the card and the bar lie in a real window, is held by no test: jsdom lays nothing out, the tests read only the declarations of the stylesheet, and `tests/browser` asserts no place of the card or the bar. The styleguide says the same of the bar and the hold (`guidelines/styleguide-browser-view.md:1218`).

**The new test** fails when the behaviour breaks: with the card, and separately the bar, made to fall back to the first character where none is picked, it alone of the file's six fails. Its expected value comes from the sentence of D-329 it quotes, which stands there word for word, and its precondition shows both parts standing first.

**D-1019, D-1020, D-272.** Not altered by the range. Their *Verification* agrees with the parts table of the author's report as far as I compared it: the titles and `decision:` lines of `unusable-rules.test.mjs` and `tutorial-archetype-window.test.mjs`. Settlement rows 1 to 5 stand at the places the author's report names.

**Trust boundary.** The range touches no code that reads `hints.shown`; nothing to check at it here.

**Walk.** None is due: no behaviour a user sees changes in the range.

## Declined to judge

- none

## Checks

- `git rev-parse HEAD`: the head given; the tree was clean before and after.
- In a copy of the head, after `node scripts/build.mjs`: `node --test tests/view/unusable-rules-card.test.mjs`, exit 0, 6 pass.
- The same with `? undefined` replaced by `? state.team.characters[0]` in `src/browser/view/maps-phone-bar.tsx`: exit 1, 1 fail, the new test.
- The same with `? undefined` replaced by `? characters[0]` in `src/browser/view/send-card.tsx`: exit 1, 1 fail, the new test.
- `node --test --test-concurrency=2` on `send-card`, `maps-screen` and `shared-controls` of `tests/view`: 258 pass, 0 fail.
- `foundation_check.py`: exit 0, 0 errors. `check_instructions.py`: 0 error, 0 warn.
- eslint and prettier on the changed test: clean. `git diff --check` of the range: clean.
- My first build in the copy failed for want of `node_modules`, so its runs count for nothing; the runs above were made after linking it.
- Not run: the full gate (the handoff forbids it) and the game in a browser (no product code changed).
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-504, D-482, D-526, D-528, binding sentences and *Verification*, to compare what the author's report says of them; D-329 at `a763c3742`, for its earlier *Verification*.
- `.the-way/elements/decisions/template.md`, part on *Verification*, and `.the-way/task-cycle/skill/return_step.md`: what the step owes.
- `send-card.tsx`, `maps-phone-bar.tsx`, parts of `maps-screen.css` and `styles.css`, and the tests named above: evidence.

## Working copies

- `.runs\review-return\copy`, an export of the head without `foundations/`, with a junction to `node_modules`: the junction, then the directory, removed.

## Unread material

- none

## Searches not found or unclear

- none

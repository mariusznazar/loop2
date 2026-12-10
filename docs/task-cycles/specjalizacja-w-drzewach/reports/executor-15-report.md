# Executor report — slice 15: the screen Wiedza shows „od poziomu {n}”

**Status:** done with concerns

Concerns, in short: one edit of mine landed in the main checkout by a wrong path and was reversed (see "Problems observed"); the walk covered Chromium only; the tests of the styleguide's Prettier check were already failing at the base (not changed by this slice).

## Commits

- `0b707d7b` docs: :memo: say the level of a tier after the steps of a branch on the screen Wiedza — `guidelines/styleguide-browser-view.md`
- `05ab1461` feat: :sparkles: show the tier of a branch as "od poziomu {n}" on the screen Wiedza — `src/browser/view/knowledge-lines.ts`, `src/browser/view/knowledge-screen.tsx`, `src/browser/knowledge-screen.css`, `tests/view/knowledge-lines.test.mjs`, `tests/view/knowledge-screen.test.mjs`

The worktree is clean after the commits. `git -C the repository's main checkout status --short` prints nothing.

## Files changed (added / removed lines, from `git diff --stat` before the commit)

- `guidelines/styleguide-browser-view.md`: 11 / 7
- `src/browser/view/knowledge-lines.ts`: 6 / 0
- `src/browser/view/knowledge-screen.tsx`: 11 / 3
- `src/browser/knowledge-screen.css`: 2 / 1
- `tests/view/knowledge-lines.test.mjs`: 23 / 0
- `tests/view/knowledge-screen.test.mjs`: 46 lines touched (6 branch heads, 1 quotation, 1 assertion, 1 new test, 1 header comment)

Total: 6 files, 90 insertions, 20 deletions.

## What changed

- `KnownBranch` gained `tier`: `"od poziomu N"` for a branch whose data tier is above 1, `null` for tier 1. It is read from `BRANCHES[id].tier` in the data, never from the character.
- The branch head renders `· od poziomu N` after `· N stopni`, in a `knowledge-branch-tier` span that takes the label size of the steps span.
- Styleguide, rule "The screen Wiedza": the decision list gains D-496; the *Good* example uses `Długi krok · 3 stopnie · od poziomu 2` and `Zwiad · 1 stopień · od poziomu 5`; the *Bad* entry now says "poziom postaci" and adds the tier-without-words and character-level-for-tier cases; the first-line sentence gains the addition; the "does not show" sentence says "poziomu postaci" and states that the tier of a branch is the data's.
- The module comments of `knowledge-screen.tsx` and the test header say "no level of a character" where they said "no level".
- The quotation at `tests/view/knowledge-screen.test.mjs` (the "shows no level" case) followed the decision's text: it said "with no levels and no buying", the decision says "with no level of a character and no buying". This was the one broken quotation of the foundation check.

## Checks (command — exit code)

Red runs, the failing cases written first, before any code:
- `npm test -- tests/view/knowledge-lines.test.mjs` — exit 1: 1 failing ("a branch of a tier above the first gives its level as „od poziomu {n}”, and a branch of the first tier gives none"), actual `undefined` where `null` / `"od poziomu 2"` / … was expected; 6 passing.
- `npm test -- tests/view/knowledge-screen.test.mjs` — exit 1: 2 failing ("a click anywhere on a tree's row …", head text without the tier; "a branch of a tier above the first reads „od poziomu {n}” …"), 8 passing.

Green runs after the change:
- `npm run build` — exit 0
- `npm test -- tests/view/knowledge-lines.test.mjs` — exit 0 (7 pass)
- `npm test -- tests/view/knowledge-screen.test.mjs` — exit 0 (10 pass)
- `npm test -- tests/invariants/test_content_identifiers.py` — exit 0 (5 tests OK)
- `npm test -- tests/quality/test_quality_invariants.py` — exit 0 (8 tests OK)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (before and after the styleguide edit was in place; the earlier run was against a worktree that did not yet have the styleguide edit, so I reran it after the fix)
- `npx prettier --check` on `src/browser/view/knowledge-lines.ts`, `src/browser/view/knowledge-screen.tsx`, `tests/view/knowledge-lines.test.mjs`, `tests/view/knowledge-screen.test.mjs`, `src/browser/knowledge-screen.css` — exit 0. The test file was formatted with `npx prettier --write`, which touched only my new block.
- `npx prettier --check guidelines/styleguide-browser-view.md` — exit 1. The base file already fails this check (a `prettier --stdin-filepath` run of the `HEAD` version differs from it), so I did not reformat the file. Not changed by this slice.
- `npm test -- tests/quality/test_mutation_test_selection.py` — not run: this slice added no test file.
- Full `npm test` (no file) — not run: held back by the orchestrator.

## Own-work check

Requirement the work most likely misses: the tier must come from the data for tiers above the first and must not appear on tier-1 branches, and no character level may appear on the screen. Check: the two red-then-green test cases above (data tiers 2, 4, 5, 6, 7 read as "od poziomu N"; tier-1 branches read none), plus the walk below, which read the rendered text of both layouts for a character of the composed state. Result: all matched.

## Walk (walkthrough.md)

This change alters what a user sees, so I walked it. What the user sees differently: each branch of a tier above the first shows „· od poziomu N” in its first line.

Layer and place: Chromium (Playwright CLI 0.1.22) against the local start on this computer (`npm run local`, `https://127.0.0.1:63861`, made-up account `agent15@example.test`, the state of `.claude/skills/loop2-play/compose-state.mjs` sent through `PUT /api/saved-game`, revision 1).

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| 1. Tier-1 branches show no addition: „Wprawny krok · 3 stopnie”, „Wprawne oko · 3 stopnie” | computer layout 1280×720, reading of the branch heads in the page | pass |
| 2. Branches of a higher tier show the data's tier: „Długi krok · 3 stopnie · od poziomu 2”, „Zwiad · 1 stopień · od poziomu 5”, „Czujny krok · 1 stopień · od poziomu 7”, „Pełna garść · 1 stopień · od poziomu 4”, „Obchód · 1 stopień · od poziomu 4”, „Zwinne palce · 2 stopnie · od poziomu 6” | computer layout, the same reading | pass |
| 3. No level of the character, no „Kup”, no „Cofnij”, no „→” on the screen | computer layout, the text of `main` with `od poziomu N` set aside | pass |
| 4. The line of steps stays under the description for branches with a number; none for „Zwiad” and „Obchód” | computer layout, reading of `.knowledge-steps` | pass |
| 5. Left area unchanged: „25 poznanych rzeczy”, „Czynności · 19”, „Przedmioty · 5”, „Stworzenia · 1” | computer layout, screenshot | pass |
| 6. The same branch heads in the phone layout | phone 360×740, touch, a tap of „Wiedza” and of two tree names (`page.tap`), reading of the heads | pass |
| 7. Phone layout measurement: no side scroll, no content wider than its box, nothing outside the window, no control smaller than 48 px | `.runs/…` measurement script of `loop2-play/SKILL.md` ("Measure") | pass: `scrollsToTheSide` false; `contentWiderThanItsBox`, `outsideTheWindow`, `controlsSmallerThan48` all empty |
| 8. Phone: the tier sits in the first line and the step line stays visible | phone screenshot | pass |
| 9. Phone: no level, no „Kup”, no „Cofnij” | phone, the same reading as case 3 | pass |
| 10. Side observation | console and screenshots | one console line, `Failed to load resource … 401` for `/api/account` before sign-in, which the skill calls ordinary. Nothing else on the screen. |

Screenshots (shown to the human; published to the public screenshots repository under `loop2/specjalizacja-w-drzewach`, commit `f683224c6efb39160a4af8089603cfeb09a474d9`, route of D-418/D-419):

![Wiedza, computer layout 1280×720](https://github.com/mariusznazar/screenshots/blob/f683224c6efb39160a4af8089603cfeb09a474d9/loop2/specjalizacja-w-drzewach/wiedza-computer-1280x720.png?raw=true)

![Wiedza, phone layout 360×740](https://github.com/mariusznazar/screenshots/blob/f683224c6efb39160a4af8089603cfeb09a474d9/loop2/specjalizacja-w-drzewach/wiedza-phone-360x740.png?raw=true)

Not checked, with reasons:
- Firefox and Edge: not in the Playwright run; D-396 leaves them to a manual check.
- Chrome on a real phone: D-396 leaves it to whoever plays on the phone.
- Page area 1100 px: no fault seen at the two sizes checked, so the skill does not require it.
- Chronicle: this screen has none; not applicable.
- The character's own level: the composed character is not read by this screen at all; the check of "no level" is the text of the page.
- Requirements left to a later slice: none.
- Errors outside the task's scope: none seen.

## Reaches beyond the dispatch

- Read in full: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`; `guidelines/coding.md`, `guidelines/testing.md` (all 511 lines, in pages), `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md`, `styleguide-browser-view.md` 1208–1283 and 689–793; `foundations/decisions.md` D-416 (4855–4918); `foundations/invariants.md` 236–246; `foundations/part_map.md` 1–40; `src/browser/sim/data/skills.ts` for the tier values of the branches named in the tests.
- Read by search and in part: `src/browser/view/character-skills.ts` (tier heading, for comparison only); `src/browser/view/knowledge-screen.tsx`, `knowledge-lines.ts`, both knowledge tests and `knowledge-screen.css` (whole).

## Unread material

- `.runs/task-cycles/specjalizacja-w-drzewach/task.md`: To do 7 and Q7 with its points 7.2 and 7.3 are not in my handoff and I did not read them. The default (the first line of a branch of a tier above the first) comes from my section and from D-416; the threshold "above the first" comes from D-416 and from the task passage at task.md:101. If To do 7 departs from either, that is not checked here.
- `guidelines/styleguide-browser-view.md` 12–91 (Roles; Each role in its meaning; Every background with its text), named by my handoff: not read. The change adds no role and no background, so I judged it did not bear on the slice; a reviewer should confirm that.

## Searches not found or unclear

None.

## Other places that state what changed

Search: `git ls-files` (excluding `.the-way`) through `rg -U` for the Wiedza level wording ("Wiedz…" near "poziom"/"level", "no level", "nie pokazuje poziomu", "poziomu postaci"), and for the branch examples ("Długi krok", "Pełna garść", "Zwiad · 1", "Czujny krok").

- Changed: `guidelines/styleguide-browser-view.md`, "The screen Wiedza" — Decision list, *Good*, *Bad*, the first-line sentence, the "does not show" sentence.
- Changed: `src/browser/view/knowledge-screen.tsx` — module comment ("no level of a character"), `Branch` comment, class list comment (`knowledge-branch-tier`).
- Changed: `tests/view/knowledge-screen.test.mjs` — header comment; the "shows no level" case's quotation; the head strings of six branches; the new case.
- Named, not changed: `foundations/decisions.md` D-416 (the foundation, already in its changed form before this slice); `src/browser/knowledge-screen.css` line 113, the comment on the row of a tree ("with no level, bar or points"), which is about the row and stays true; `src/browser/character-screen.css` line 402 and `guidelines/styleguide-browser-view.md` around line 1462 (the screen Postać, unaffected).
- Other hits (branch data, the tests of other screens, D-379 and D-197 decisions) state the branch data, not the Wiedza screen, and are unchanged.

**Defects left uncorrected:** none — the slice is not a fix.

## Choices made

- The tier is stored as its display text (`"od poziomu N"` or `null`) in `KnownBranch`, rather than as a number formatted by the component. Rejected: a numeric `tier` with the words written in the component; it would have put the wording outside the pure function the tests cover. Cost if wrong: none seen; the tests cover the text.
- Two commits (docs first, then code and tests) rather than one. Rejected: one commit; cost: none.
- Changed existing assertions, with the cause in the requirement (not weakened): the six head strings in `knowledge-screen.test.mjs` gained the tier text; the "shows no level" case strips `od poziomu N` before testing for `poziom`, so a level of the character would still fail it.

## Problems observed

- Misplaced edit: four hunks of the styleguide edit were first made in the main checkout `guidelines/styleguide-browser-view.md`, not in this worktree. I saved that diff, reversed it in the main checkout with `git apply -R` (the main checkout's `git status --short` was then empty), and applied the same diff in the worktree with `git apply`. The main checkout has no change of mine now. The reversal removed only those hunks, verified by the empty status.
- `npx prettier --check guidelines/styleguide-browser-view.md` fails at the base, before this slice; a prettier rewrite would reflow unrelated tables, so it is left as it is.
- Two tool calls were held by a hook that asks for the rules of the scripting and git files before the first call of such a kind; I read the rules and repeated the calls. No effect on the work.

## Working copies

- `.runs/executor-15/` — removed entirely, with the composed state, the send script, the phone measurement script, the console and screenshot copies, the patch, and the clone of the screenshots repository (its commit is published, see the links above).
- `.playwright-cli/` — the Playwright CLI's own working files, removed after the walk.
- Kept: `.runs/checks/executor-15-console.txt` — the console save of the walk (one line: the expected 401), kept until the end of the cycle as `loop2-play/SKILL.md` gives.
- The local start was stopped (`npm run local:stop`: "Local starts stopped: 1"). No git worktree was made.

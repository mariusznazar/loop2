**Status: `done with concerns`.** Slice 10 is committed as `f8806e66` on `task/przedmioty-jako-egzemplarze`. The worktree is clean.

**Report path:** `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-10-report.md`. I did not write that file, because my instructions forbid writing report `.md` files. The full report follows so that the orchestrator can place it there.

**One-line check result:** all five view suites pass (hand-piece-words 6, gear-lines 12, world-area 20, body-row 27, end-window-lines 12), typecheck and foundation check are clean, and both test-selection checks pass.

---

# Report: executor of slice 10, `przedmioty-jako-egzemplarze`

**Status:** done with concerns

**Commits:** `f8806e66` (feat: the line of the gear on a map run gives the blows left and damage of the piece in the main hand). Files: `src/browser/view/gear-lines.ts`, `tests/view/gear-lines.test.mjs`, `tests/view/world-area.test.mjs`, new `tests/view/hand-piece-words.test.mjs`. Total +252 / −53.

## Checks (command, exit code)

- Base run, first failure: `npm test -- tests/view/gear-lines.test.mjs` exit 1. Expected „Tłuk — 14 z 20 ciosów” got „Tłuk — 20 z 20 ciosów”.
- Base run: `npm test -- tests/view/world-area.test.mjs` exit 1, same cause.
- Test first: `npm test -- tests/view/hand-piece-words.test.mjs` run against the base `gear-lines.ts` plus a temporary stub `pieceWords`. Exit 1, with 4 assertion failures (club words, club noun, club from pieces, missing throw). The stick and backpack cases passed there, as guards.
- After the change: `hand-piece-words` exit 0 (6 pass); `gear-lines` exit 0 (12 pass); `world-area` exit 0 (20 pass); `body-row` exit 0 (27 pass); `end-window-lines` exit 0 (12 pass).
- `npm run typecheck` exit 0.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors. The first two runs failed on my `decision:` quotes, which were not exact sentences of the log. I corrected them and reran.
- `npm test -- tests/quality/test_mutation_test_selection.py` exit 0.
- `npm test -- tests/quality/test_node_test_selection.py` exit 0. This ran before the last comment-only edits; the file list did not change.

Not run: the full `npm test`, which is the orchestrator's.

## Choices

- **Damage words:** `pieceWords` gives „Tłuk — 16 z 22 ciosów, 14 obrażeń”. The noun is declined with `countedName` (1 obrażenie, 2–4 and 22 obrażenia, otherwise obrażeń). The number is the piece's own `numbers.damage`. Bought ranks added at a strike (slice 5) are not included. The alternative was to add them, which would make the line disagree with the piece's own number. Cost if wrong: one function changes.
- **`gearLine` input:** it now also takes `gearPieces`. A club or other kept kind in the main hand with no piece throws „view: the main hand holds no piece of …”, consistent with `blowsLostIn`. No fallback to counts.
- **`wearWords`:** unchanged in code; its doc now says it is for weapons counted in pieces. Its only caller, `character-gear.tsx`, still shows count-based words for a club, as before, until slice 11 switches it to `pieceWords`.
- **Test expectations changed (cause named):**
  - `gear-lines.test.mjs`: the club cases now use a piece and include the damage (D-311).
  - The case "limit follows bought ranks" is rewritten. A club's limit is its own piece's blows, not the character's ranks (D-471, D-473). The stick is unchanged.
  - The `wearWords('club', …)` assertion is removed, since that input is no longer a counted weapon.
  - `world-area.test.mjs`: the club case gives the run a piece and expects the damage.

## Deviations I need you to judge

- **Test-first order was broken.** I wrote the implementation before the new test. I compensated with the genuine failing run described above (base code plus stub, then restored). The commit has the final code only.
- **Walkthrough not performed.** The change alters the text the user sees on the map-run screen, so `walkthrough.md` applies. I did not run the game in a browser. The handoff defers the screen check to slice 13 and names only the Checks. Plan of cases: all unchecked, reason "handoff defers the screen check to slice 13". `ui_check.md`: states are checked in code only; the screenshot and the 360 px fit are slice 13's. Please decide whether this is acceptable.

## Own-work check

- Requirement: the line gives the piece's blows left, its limit and its damage as one number; the stick reads as today; the backpack counts by kind.
- Checks: the six tests in `hand-piece-words`, plus the updated `gear-lines` and `world-area` cases. A count-based read or a wrong noun or a missing damage would each fail one of them.
- Not checked by this slice: the fit at 360 px (slice 13).

## Reach beyond the handoff

- Files I read that the handoff did not name, and why:
  - `pieces.ts`, `wear.ts`, the club row of `items.ts`: to confirm the piece's shape and the club's data numbers (20 blows, 12 damage).
  - `counted-name.ts`: the existing plural helper.
  - `body-row.ts`'s `backpackText`: to confirm the backpack line already counts by kind.
  - D-455 and D-471 in `foundations/decisions.md`: for the quotes in the tests.
  - `body-row.test.mjs`: the character helper.
  - `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: the own-work check of `SKILL.md` section 3 names them.
  - `.ai/rules/scripts.md` and `.ai/rules/git.md`: a hook required them before a script and before the commit.

## Unread material

- `plan.md` (not named; the section was given).
- D-473 (only referred to in the code).
- The rest of `guidelines/coding-saved-game.md` (not part of this slice).

## Searches not found or unclear

- No decision fixes the wording of damage in the line of the map-run screen. The styleguide's gear-line rule (body row, Postać) mentions the wear words only. I chose the format above; this is the open point for the orchestrator.

## Working copies

- None in `.runs/`. The temporary base-plus-stub edit of `gear-lines.ts` was restored, and the commit has the final file.
- A copy of my implementation saved in the session scratchpad was deleted.
- The check logs remain in `the orchestrating session's scratch directory outside the repository` (outputs, not working copies).

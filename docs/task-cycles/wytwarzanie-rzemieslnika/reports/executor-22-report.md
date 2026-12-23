# Executor report — slice 22: no screen writes „0 min szybciej”

**Status:** done

**Commit:** `9ce1322c` on `task/wytwarzanie-rzemieslnika` (slice base `dba8ff75`), one commit, no rewrite.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/gear-lines.ts` | 10 | 5 |
| `src/browser/view/knowledge-facts.ts` | 10 | 8 |
| `tests/view/gear-words.test.mjs` | 17 | 0 |
| `tests/view/knowledge-facts.test.mjs` | 16 | 0 |

Total: 53 added, 13 removed.

## What the slice does

- `pieceNumbers` in `src/browser/view/gear-lines.ts`: a tool whose `numbers.shortening` is above 0 keeps `{left} użyć, {m} min szybciej`; a tool at 0 gives `{left} użyć` only. A hatchet (4 minutes) reads as before.
- `gearParts` in `src/browser/view/knowledge-facts.ts`: the served phrase and the „o {m} min szybciej” phrase are written only when `row.tool.shortening > 0`; „wytrzymuje {n} użyć” is always written. The served action name stays inside the shortening phrase, so it goes with it.
- Tests: a piece of a tool with shortening 0 (`stoneHatchet` kind, shortening 0, 30 uses, worn 6) in `gear-words.test.mjs`; a row of `stoneHatchet` with `tool.shortening` set to 0 in the test body (restored in `finally`) in `knowledge-facts.test.mjs`. The `decision:` lines quote D-467 (flint sentence) and D-416 (the whole card sentence).

The flint itself does not exist in the data before slice 23. Today no item has a tool at shortening 0, so no screen shows a changed line yet; the change only takes effect when slice 23 adds the flint.

## Red and green runs

Red before the source change (the new cases fail on their assertion, not on a missing module):

- `npm test -- tests/view/gear-words.test.mjs`: exit 1. Assertion: actual `'24/30 użyć, 0 min szybciej'`, expected `'24/30 użyć'`. 9 pass, 1 fail.
- `npm test -- tests/view/knowledge-facts.test.mjs`: exit 1. Assertion: actual `'Bazowo, bez wprawy i umiejętności: Zbierz — Patyk o 0 min szybciej · wytrzymuje 30 użyć · wytwarzanie 15 min'`, expected `'Bazowo, bez wprawy i umiejętności: wytrzymuje 30 użyć · wytwarzanie 15 min'`. 4 pass, 1 fail.

Green after the change (final runs):

- `npm test -- tests/view/gear-words.test.mjs`: exit 0, 10 pass.
- `npm test -- tests/view/knowledge-facts.test.mjs`: exit 0, 5 pass.
- `npm test -- tests/view/chest-pieces.test.mjs`: exit 0, 4 pass.
- `npm test -- tests/view/gear-lines.test.mjs`: exit 0, 4 pass (not in the handoff list; it tests `pieceNumbers` directly).
- `npm test -- tests/view/over-limit-lines.test.mjs`: exit 0, 7 pass (not in the handoff list; it reads `pieceNumbers`).
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0, 6 pass (required because `src/browser/` TypeScript changed).
- `npm test -- tests/sim/rules.test.mjs`: exit 0, 6 pass (same reason).
- `npx prettier --check` on the four files: exit 0.
- `npx eslint` on the four files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, "0 errors".

Each test file ran alone, one at a time, with no browser. The `npm test` builds ran as part of each file's run. Nothing ran longer than a few minutes.

## Mistake made and corrected

My first two `Edit` calls on the source files used the main checkout path `src/browser/view/...` instead of the worktree path. Those two edits landed in the main checkout (`the main checkout of the repository`), and the first background run of the focused checks therefore tested stale code and was discarded.

Correction: I checked the main checkout's diff, which contained only those two edits, and restored those two paths there with `git restore -- src/browser/view/gear-lines.ts src/browser/view/knowledge-facts.ts`. The main checkout's `git status` is empty afterwards. I then applied the same edits in the worktree, reran every focused check from scratch, and only the worktree's files are in the commit. I did not touch any other file in the main checkout. The other agent's `tests/sim/reference-programs.mjs` change, which showed in the session's start status, was not in the main checkout's status when I looked, and I neither staged nor restored anything of it.

## Own-work check (section 3)

- Requirement most likely unmet: a tool that shortens nothing still writes minutes somewhere, or a zero-shortening tool loses its uses count. Check: the two new cases assert exact strings for both (`24/30 użyć`, and the base values with `wytrzymuje 30 użyć · wytwarzanie 15 min`). Both pass; a mutant that writes `> 0` as `>= 0` would print `0 min szybciej` and fail the case.
- Requirement: the hatchet reads as before. The existing `pieceNumbers`, `pieceWords`, chest, over-limit and character-gear tests all pass.
- Mutation in my head: removing the `shortening > 0` guard in either place fails the new case; dropping the `wytrzymuje` part for shortening 0 fails the knowledge case; keeping the served phrase when shortening is 0 fails it too.

## Reaches beyond the dispatch

- Read the test helpers and the gear-words/knowledge-facts test files in full; read `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` (9 lines), and the handoff's styleguide ranges (Siedziba, Wiedza, opening rules at 30-104 partly; Postać searched by grep for the words line only), and D-416, D-475, D-503, D-467 at the handoff's ranges (D-467 read whole, as it is the flint's wording).
- Read `.the-way/task-cycle/change/SKILL.md` in full.
- Read the user's rules file `.ai/rules/scripts.md` and `.ai/rules/git.md` because the rules hook required it.
- Not read: `ui_check.md` and `walkthrough.md` (under `.the-way/task-cycle/change/`). Reason: the change alters what a screen shows only for a tool that shortens nothing, and no data item is such a tool today, so no user-visible behaviour changes in this slice. The walk for slice 23, which adds the flint, is where those two files apply.
- The foundation entry D-467 already contains the flint rule and the clothing/shield words (checked at `foundations/decisions.md:14764-14777`), so "Foundation entries, row 17" needed no new entry from this slice.

## Other places that state what changed

- Search: `git ls-files` over the repository for `min szybciej` and `szybciej`, read in `src/` and `tests/view/`. Hits: the hatchet tests in `tests/view/character-gear-pieces.test.mjs`, `chest-pieces.test.mjs`, `gear-lines.test.mjs`, `over-limit-lines.test.mjs` (all with 4-minute or 0-of-30 hatchet values, all still correct); `src/browser/sim/data/skills.ts:624` (a skill's preview unit, not a piece); `src/browser/view/item-details.tsx:85` (uses `pieceNumbers`, so it follows the change). No other place states the old rule. Decisions D-467 and D-416 already state the new rule; the styleguide's Postać line (`guidelines/styleguide-browser-view.md`, the Postać section, line about „Toporek — 24/30 użyć, 4 min szybciej”) states the hatchet's form, which is unchanged.
- Nothing changed outside my *Change*.

## Working copies

No working copy was made. `.runs/executor-22/` holds the test logs and the focused-run summaries (`focused.txt`, `foundation.txt`, `*.log`); these are outputs, not copies, and stay for the cycle to read. No removal was needed.

## Unread material

- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md` (see above).
- `guidelines/styleguide-browser-view.md` lines 30-104 were read only partly (the roles table and its first rules); none of it states a piece's or tool's words.

## Searches not found or unclear

- None beyond the above.

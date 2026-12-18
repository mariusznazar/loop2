done

# Slice 15b report — the line of the backpack taken away

Status: done
Commit: fc43258d on task/ekran-wyprawy (base 5951d875), message "refactor: :fire: the line of the backpack taken away, its cases covered by the badges of the backpack in item-badges". No push. Tree clean after the commit.
Check result: all focused checks pass (item-badges 20/20, body-row 25/25, hand-piece-words 2/2, eslint 0, prettier --check 0, foundation_check 0 errors). The full gate was not run (orchestrator or CI, per handoff).

## Files changed (commit fc43258d; total +8 / -74)

- `src/browser/view/body-row.ts`: `backpackText` removed with its doc comment (-12). `backpackBadges`, `backpackHeading` and `heldItems` stay; they are still used.
- `tests/view/body-row.test.mjs`: the four `backpackText` cases removed; the helper `character()` removed (used only by them); the `newGear` import removed; `backpackText` import removed; header comment rewritten to drop the backpack line and point to item-badges.test.mjs.
- `tests/view/hand-piece-words.test.mjs`: the case "two clubs in the backpack read „tłuk 2” in the backpack line" removed with the helper `character()`; the `newGear` and `backpackText` imports removed; header comment rewritten the same way. `prettier --write` applied once to this file, which removed a trailing blank line left by the removal.
- `tests/view/item-badges.test.mjs`: not edited (no requirement needed moving; see the check below).

## Own-work check (WAY-164)

Requirement that the removed cases protect (To do 9, and D-64 verification "in 'Plecak 7/15' under the scene" with the cap counting pieces of all items): the backpack's heading, its count, its cap, the order of the kinds and the "2 × tłuk" count must stay as the player reads them.

Case-by-case, each removed case against item-badges.test.mjs:
1. body-row "an empty backpack reads „Plecak 0/15”" → item-badges "an empty backpack has the heading „Plecak 0/15” and no badge".
2. body-row "a backpack holding items reads its count, its cap and each held item in the data's order" (both examples: 7/15 with patyk 5, jagoda 2; 4/15 with jagoda 3, włókno 1) → item-badges "a backpack of two kinds gives one badge for each ..., in the order of the data" (headings „Plecak 7/15” and „Plecak 4/15”, with the order of the badges).
3. body-row "the cap is the character's carrying capacity" (moss 2, cap 20) → item-badges "the cap in the heading is the character's carrying capacity" (D-64).
4. hand-piece-words "two clubs in the backpack read „tłuk 2”" → item-badges "two clubs of the backpack are one badge „2 × tłuk”".

Nothing a requirement needs is lost: the removed text format ("Plecak n/m: name count, ...") is replaced by the badge form that item-badges tests; the heading and count are covered there.

Mutation check: in body-row.ts I changed the badge text to `{name} {count}` (the order of the words swapped). item-badges.test.mjs then failed 4 of 20 (16 pass), so the behaviour is protected. The file was restored from a saved copy and verified byte-identical (cmp) before the commit; the diff of the commit shows only the removed function.

## Checks run (command, exit code)

- `npm test -- tests/view/item-badges.test.mjs` → 0 (20 pass, 0 fail). Run before the removal too? Not separately; run once after the edits.
- `npm test -- tests/view/body-row.test.mjs` → 0 (25 pass, 0 fail)
- `npm test -- tests/view/hand-piece-words.test.mjs` → 0 (2 pass, 0 fail)
- `npx eslint src/browser/view/body-row.ts tests/view/body-row.test.mjs tests/view/hand-piece-words.test.mjs tests/view/item-badges.test.mjs` → 0
- `npx prettier --check src/browser/view/body-row.ts tests/view/body-row.test.mjs tests/view/hand-piece-words.test.mjs tests/view/item-badges.test.mjs` → 1 on the first run (hand-piece-words.test.mjs needed the trailing blank line removed); `prettier --write` on that file; second `--check` → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors")
- Mutation run of item-badges (see above) → 1, 4 failures, expected; file restored.

No check was skipped. Every test in the three files was run on the modified tree; no failing test was found, so no base comparison was needed.

## Walk

None. The Goal says "No change a player sees: no walk", and the Goal governs over the handoff's general paragraph. The line is no longer drawn since Slice 13, so the player sees nothing change.

## Other places that state what changed

Search: `backpackText` across the repository (excluding `.runs/`), and the phrases "wiersz plecaka", "backpack line", "line of the backpack", "Plecak n/m:".
- `backpackText`: found only in the three files above; all sites removed; no other file imports it. Nothing else to change.
- `foundations/decisions.md:12298` (D-349 rationale: "where the weapon stood in the line of the backpack"): a record of a decision, left unchanged as the handoff's rule for records says.
- `tests/view/item-badges.test.mjs:87` (comment "as the line of the backpack drops nothing but a mockup would"): this comment in a file of my Change still speaks of the line; it is not false (it describes what the mockup would do), and I did not edit it. Named, not changed.
- `tests/view/world-goods.test.mjs:246` (test name "... which no longer holds a line of the backpack"): accurate, untouched.
- `src/browser/view/body-row.ts`: no header comment that states the line; nothing else to change.

Code that this change took over from elsewhere: none (the change removes code; it does not add a copy).

## Working copies

- `.runs/slice-15b/body-row.ts.good` (saved copy for the mutation): removed after the restore; the directory `.runs/slice-15b/` was removed too. Nothing left.
- Check logs `.runs/slice-15b-*.log` and `.runs/slice-15b/mutation.log`: removed.

## Reach beyond the dispatch

- The `git commit` call was blocked once by the PreToolUse hook (rules-on-demand); the hook asked for the git rules. I read `the user's rule file git.md` and repeated the commit unchanged (English message, explicit paths, no `-A`). The commit went through on the second try.
- The foundation entry D-64 (`foundations/decisions.md:7070-7098`) read as the handoff names it.

## Unread material

- `.runs/task-cycles/ekran-wyprawy/frozen-task.md:66-72`: not opened; the handoff copied the passage (To do point 9) and I used that copy.
- `.the-way/task-cycle/change/walkthrough.md`: not read; no walk.
- `.the-way/task-cycle/change/ui_check.md`: not read; the change alters no screen.
- `src/browser/view/gear-lines.ts`: not read; the tests of this slice import `pieceWords` and `gearBadges` from it and nothing in it changed.
- `.claude/skills/loop2-play/SKILL.md`: not read; no walk.
- Everything else named in the handoff's *Read* was read whole: `guidelines/styleguide-browser-view.md` (in two reads, lines 1-995 and 996-1659), `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`; the handoff's files `src/browser/view/body-row.ts`, `tests/view/body-row.test.mjs`, `tests/view/hand-piece-words.test.mjs`, `tests/view/item-badges.test.mjs` read whole before editing; the method files `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole.

## Searches not found or unclear

- None missing. The grep for `backpackText` and the wording searches above returned what is listed under "Other places". No unclear result.

## Questions

None. No question for the orchestrator; the change follows the Goal and the handoff.

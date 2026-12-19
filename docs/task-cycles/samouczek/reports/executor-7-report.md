# Executor 7 report: slice 7, the editing of a rule without its hint

**Status:** done
**Commit:** `73f0a762` on `task/samouczek`, on base `d11d4491` (slices 1 to 6). Not pushed.

## Files changed

| File | Change |
|---|---|
| `src/browser/view/rule-editing.tsx` | 101 lines changed, almost all removed. Removed the type `EditingHintTracker`, the type `EditingHint`, `endHeld`, `endRunEditingHints`, the constant `IDS` and the Hook `useEditingHint`, with their imports (`HINTS`, `HintDef`, `HintId`, `mapRunEnded`, `GameState`, `ReactHints`, `useStandingHints`, `HintTracker`, `HintWindow`, `useEffect`, `useState`). Header comment rewritten without the hint and D-482, as the slice's note asks. |
| `src/browser/view/rule-panel.tsx` | 10 lines changed. Removed the type import `EditingHint`, the prop `hint`, the frame `{hint?.frame}` and the call `hint?.picked(value)` in `choose`. Header comment rewritten without the hint sentences. |
| `src/browser/program-panel.css` | 5 lines removed: the rule `.rule-panel > .hint-place` and its comment, lines 727 to 730 of the old file. |

Total: 6 insertions, 110 deletions, in one commit.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Slice check 1 | `npm test -- tests/view/rule-editing.test.mjs` | 0 | pass 19, fail 0 |
| Slice check 2 | `npm test -- tests/view/rule-editor.test.mjs` | 0 | pass 51, fail 0 |
| Slice check 3 | `npm test -- tests/view/rule-editing-place.test.mjs` | 0 | pass 11, fail 0 |
| Tests of the code touched (section 3), run because they import `rule-panel.js`, `rule-editing.js` or `program-panel.js` | `npm test -- tests/view/<name>.test.mjs` for `run-screen-phone`, `rule-plaques`, `shared-controls`, `program-panel`, `program-list`, `run-screen`, `rule-signs`, `rule-pick-view`, `rule-panel-descriptions`, `rule-legend`, `item-verb-panel`, `gear-rule-panel`, `condition-window`, `condition-lines`, `condition-frames` | 0 each | all pass, none failing (pass counts 11, 8, 176, 62, 27, 25, 8, 17, 4, 6, 7, 4, 23, 9, 7) |
| Formatter | `npx prettier --check` on the three files | 0 | all matched files use Prettier style |
| Lint | `npx eslint` on the two `.tsx` files | 0 | clean |

The build inside `npm test` ran on each run and passed. Each check took under 15 seconds, so none is a long check.

Not run: the full gate (`npm test` without a file), as the handoff forbids; `foundation_check.py`, which the slice's Checks do not name. No test failed, so no base measure was needed.

## Own-work check

- Requirement (slice Goal): `rule-editing.tsx` and `rule-panel.tsx` hold no hint of the old tutorial, and nothing a player sees changes.
- Check: `grep` on the two files for `hint`, `Hint`, `useState`, `useEffect`, `GameState`, `HINTS` and `picked`. Only `MoveHint` matches, which is the move hint of a drag, a different concept, and stays. The repository has no other importer of `useEditingHint`, `EditingHint`, `EditingHintTracker` or `endRunEditingHints` (searched across the tracked files), so removing them breaks no caller.
- Result: the check is clean, and the focused and related tests pass. The behaviour change is nil: `choose` still commits the same program and the frame was already not passed by the program panel since slice 6.

## Walkthrough and screen check

Not read and not needed: the change alters no screen, no answer and no behaviour a user sees (the slice says nothing a player sees changes). `walkthrough.md` and `ui_check.md` therefore did not apply.

## Other places that state what changed

Searched: `useEditingHint`, `EditingHint`, `EditingHintTracker`, `endRunEditingHints`, `hint-place`, the call `picked(`, and prose that pairs editing or rule editing with hint or podpowiedź, across all tracked files outside `.the-way`. Changed inside my *Change*: the two header comments (above). Found outside my *Change*, named and not changed:

1. `guidelines/styleguide-browser-view.md:1652`, section "The screen Programy", file list: "podpowiedź `src/browser/view/controls/react-hint.tsx`" next to the rule editing. Now stale for the editing; the file list of the screen should be settled by the cycle.
2. `guidelines/styleguide-browser-view.md:1674`, section "The screen of a map run", file list: the same "podpowiedź" next to `rule-editing.tsx`. Stale in the same way.
3. `src/browser/sim/data/hints.ts:16`, the comment on `HintSecondPlace`: "the editing of a program rule at a pick of one of these actions". Stale for the editing, since the editing draws no hint now. The data kind `ruleWindow` itself stays.
4. `tests/view/hint-frame.test.mjs:105-106`, the comment on `editingHolding`: "The editing of a rule as the screen holds the stack of its hint". It describes a synthetic `.rule-panel` in the test, which still exercises the control's layering. Stale wording in a test comment.
5. `foundations/decisions.md:4844`, a Verification line that mentions the editing of a rule drawing a change of the hint tracker. It is a record of an earlier verification, so it may stay (the handoff's record rule); named for the orchestrator's decision.
6. `src/browser/view/controls/react-hint.tsx:59`, a comment that names "a bar of the editing of a rule". Probably still true (the rule-panel bar stays); named for review.

Items 1 to 4 are, in my reading, stale wording the cycle must send back to a slice; I did not change them.

## Reach beyond the handoff

- Read the whole of `guidelines/styleguide-browser-view.md` (1748 lines, in two reads) as the handoff names it, and the whole of `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md`. Those are the handoff's named guidelines, not a reach.
- Read `src/browser/view/rule-editing.tsx` and `src/browser/view/rule-panel.tsx` whole. Read `src/browser/program-panel.css` lines 700 to 759 only, which hold the named rule at 725 to 733.
- Read `.the-way/task-cycle/change/SKILL.md` whole and `.the-way/task-cycle/change/slice.md` whole. Did not read `walkthrough.md`, `ui_check.md` or `fix.md`: the slice alters no user-visible behaviour (see above).
- The `guidelines/git` rule from the user's private notes (`.ai/rules/git.md`) was surfaced by a hook before my first commit, and I read it then; the commit follows it (English message, explicit paths, `git add` by path).

## Defects left uncorrected

None in my *Change*. The stale wording listed above (items 1 to 6) is named under "Other places that state what changed".

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md`: lines 40 to 43 read from the worktree path, after a first read attempt at the main-checkout path, which does not exist. Other lines not read; the handoff names only line 42.
- `src/browser/program-panel.css`: lines 700 to 759 only; the rest not read, since the change is one rule.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `fix.md`: not read (not needed, see above).

## Searches not found or unclear

none

## Working copies

None made by me. My scratch test logs in `.runs/` of the worktree were removed.

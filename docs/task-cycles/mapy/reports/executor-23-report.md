# Executor report — slice 23 — the other tests of the page that send or read through Mapy

**Status:** done

**Commits (branch `task/mapy`, after `032544f2`):** `760c4ea7` — test: the three files below, one commit.

**Files changed** (the worktree `the worktree of the task`):

| File | Added | Removed |
|---|---|---|
| `tests/view/uncaught-failure.test.mjs` | 3 | 2 |
| `tests/view/chronicle-game.test.mjs` | 3 | 1 |
| `tests/view/judging-cache-page.test.mjs` | 6 | 3 |

What changed, and the entry that forces each change (named in a comment at each place):
- `uncaught-failure.test.mjs`: the precondition and the press that read the main button go through `buttonNamed(root, "Wejdź jako Ala →")` in place of `"Wejdź"` (D-274, D-329). The case's checks stay: no save waits, the storage stands, no earning loop starts, the address stays `#/mapy/forest`.
- `chronicle-game.test.mjs`: the enter button is found by its text `"Wejdź jako Ala →"` on a `button` element, in place of the aria-label `"Wejdź: Ala, mapa Las"` (the card's main button has no aria-label; D-274, D-329). The case's checks stay.
- `judging-cache-page.test.mjs`: `markOf` reads `.send-card-program .maps-who-mark` in place of `.maps-who-program .maps-who-mark` (the list and the mark of the card; D-329, D-440). The header comment and the `markOf` doc comment name the card. `judgeFirst` still presses „Oceń na 12 ziarnach”, which the card keeps.

No product file changed.

## Checks run

Red run on the base `032544f2` (before any edit), merged into `.runs/task-cycles/mapy/reports/executor-23-red-run.txt`:
- `npm test -- tests/view/uncaught-failure.test.mjs` — exit 1; 18 of 19 pass; failing: "after an error nothing handled, the buttons of the screen Mapy change no state, start no save and open no map run" (the precondition at the button `Wejdź`).
- `npm test -- tests/view/chronicle-game.test.mjs` — exit 1; 3 of 4 pass; failing: "„Zakończ” clears the chronicle and a new send starts with Kronika and Wszystko picked" (the aria-label `Wejdź: Ala, mapa Las` not found).
- `npm test -- tests/view/judging-cache-page.test.mjs` — exit 1; 3 of 6 pass; failing: "a judging made on the screen Mapy is remembered under the account and the moment of its game and shows again at a reload of the page, with no judging made", "a game built after a save the server refused for another browser's shows no mark its browser had cached for it, and the value is removed", "a browser that refuses its storage, any call of it or a write shows the judging for the open page alone, with no sentence of a failure" (all three read the old `markOf` selector).

Green run after the edits (same three commands):
- `npm test -- tests/view/uncaught-failure.test.mjs` — exit 0; 19 of 19 pass.
- `npm test -- tests/view/chronicle-game.test.mjs` — exit 0; 4 of 4 pass.
- `npm test -- tests/view/judging-cache-page.test.mjs` — exit 0; 6 of 6 pass.
- `node node_modules/prettier/bin/prettier.cjs --check` on the three files — exit 0 („All matched files use Prettier code style!").

Not run, by the handoff's limits: the full `npm test`, the CI run and `task-cycle/gate_times.py`. The foundation check was not run: the Checks of the slice do not name it, and no decision line was added or changed in these files.

Failing tests on the base that this slice does not own: none. All failing tests of the red run are the three files' own, which the slice's Goal names.

## Own-work check

- Requirement: each case keeps what it checks, and the changed selector and label reach the same control the old ones reached (the button that sends the character, the list and mark beside it).
- Check: the three files pass, and their assertions on the outcome are unchanged (no save sent, storage unchanged, no earning loop, address unchanged for uncaught-failure; the new map run's screen shows and the Kronika tab is picked for chronicle-game; the mark is equal across reloads, absent for another account, and removed after a refused save for judging-cache-page).
- Mutation thought: if the card's main button were wrong (e.g. a bar button with another name), `chronicle-game` would not open the new map run and its assertion "the new map run's screen shows" would fail; `uncaught-failure` would fail at its address assertion if the button opened a run. For `judging-cache-page`, a mark outside the card would give `null`, and its precondition and equality assertions would fail. I did not run a mutation of the product to confirm this.

## Choices

- Chronicle test: matched the button by its text, not by an aria-label, since the card's main button carries none; rejected: adding a `label` prop in the product (out of this slice's *Change*).
- Judging test: `.send-card-program .maps-who-mark` (the whole card's list block) rather than the narrower `.send-card-program-pick .maps-who-mark`; cost if wrong: none seen, since the card holds one mark.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-329 (lines 11578–11602) read whole, because the comments name it.
- `foundations/decisions.md` D-274 (entry from line 5544) read only lines 5544–5565; the entry runs on past them, and its remaining lines are not needed for these changes.
- `src/browser/view/send-card.tsx` read whole (the part Slice 18 made).
- `tests/view/account-screen.test.mjs` commit `032544f2` read in part (the diff of its pattern), as the model of the change.
- `tests/view/uncaught-failure.test.mjs` read at 440–525; `tests/view/chronicle-game.test.mjs` at 225–270; `tests/view/judging-cache-page.test.mjs` at 60–95 and 199–203, plus grep results.
- Not read: `ui_check.md` and `walkthrough.md`. The slice changes no screen (its text says „No walk: the screen does not change”), so neither applies; I did not read them whole.

## Working copies

- `.runs/executor-23` — held one commit-message file; removed before return (confirmed absent).
- Red and green run outputs were written under `reports/` of the cycle. The three red runs are merged into `executor-23-red-run.txt`; the separate red and green files were removed.
- No worktree or clone was made.

## Other places that state what changed

Search: `maps-who-program`, `Wejdź: `, `"Wejdź"` over the worktree, excluding `.the-way`, `.runs`, `node_modules` and `dist`, by the Grep tool (the worktree is clean, so tracked and untracked match alike).

- Changed: the three test files above (their comments name the entries).
- Named, not changed (outside this slice's *Change*):
  - `.claude/skills/loop2-play/SKILL.md:95` and `.agents/skills/loop2-play/SKILL.md:95` — state the old aria-label „Wejdź: <name>, mapa Skraj lasu”.
  - `README.md:92` — describes the flow with the old button „Wejdź” (“Enter”).
- Not a place of the change: `tests/view/hints-maps-screen.test.mjs:291` (test title, prose „before any Wejdź”); `src/browser/kitchen-sink/control-samples.tsx:647`, `tests/view/shared-controls.test.mjs` and `tests/view/headquarters-screen.test.mjs:2744` use „Wejdź” as generic sample labels, not the card's button.

## Searches not found or unclear

- The search above used the Grep tool, not the `git ls-files | xargs rg -U` route of `make-change` section 1; the worktree is clean, so the results cover the same tracked files.
- Unclear: whether `README.md:92` and the two `loop2-play` skill lines belong to a later slice of this task; I did not change them. Question for the orchestrator: do they go to a later slice or to the return step?

## Unread material

- `.runs/task-cycles/mapy/task.md:46` (the To do line): not opened; the slice's copied Goal was used.
- Foundation row 38 (D-274): only lines 5544–5565 of the entry read (see above).
- Foundation row 44 (D-440): not read; the comment names it from the slice's own words.
- `ui_check.md` and `walkthrough.md`: not read (see above).
- Plan `.runs/task-cycles/mapy/plan.md`: read at its Foundation-entries table and lines 1–200 and at slice 23 (1056–1077); the rest not read.
- `guidelines/coding.md` and `guidelines/testing.md`: read whole (testing.md across several reads).

## Questions

1. Should `README.md:92` and the two `loop2-play/SKILL.md:95` lines be changed by a later slice or by the return step? I left them unchanged.

PASS af4fae7de90cd234f0012ad1c15834aea92c2185

Review of the reconciliation with the target branch: merge commit af4fae7de, parents b4e85b812 (task) and 52232642d (`main`), common base c194ad0fa.

The two sides hold together. The merge is the automatic one: `git show --remerge-diff HEAD` shows no edit made by hand, and `git diff HEAD^2 HEAD` has the same files and line counts as the task's own diff. The only product files both sides changed are the two copies of the skill `loop2-play` and `foundations/decisions.md`. Both copies of the skill are equal byte for byte.

Both changed steps of the skill were run on the merged game and work.

## Critical

None.

## Important

None.

## Minor

1. **`.scene` names two elements on the screen of a journey while another character is in a map run.**
   - Place: `.claude/skills/loop2-play/SKILL.md:163` and the same line of `.agents/skills/loop2-play/SKILL.md`, "take a screenshot of `.scene`".
   - What happens: the screen of a map run stays in the page while it is hidden (`lives: "always"` in `src/browser/view/run-entry.ts`), so its hidden `.scene` stands beside that of the journey. `page.locator(".scene").screenshot()` then ends with "strict mode violation: locator('.scene') resolved to 2 elements". The script stops before `page.clock.resume()`, the clock stays held and the next command of the CLI gives no answer until the session is closed.
   - Why it matters little: it occurs only with a map run of another character standing, the error names its cause, and no state of the game is harmed. With a journey alone the page holds one `.scene`.
   - Origin: not made by the merge. Both the words "screenshot of `.scene`" and `lives: "always"` stand at c194ad0fa. `main` makes the case likelier to be met, since the skill now speaks of a journey going on beside a map run.
   - Mend: `.journey-screen .scene` in that step. With it the probe below ran to its end.
   - Evidence: `reports/review-merge-border.js` (already with the narrower locator; put `.scene` back to see the error) on the state of `reports/review-merge-compose.mjs`.

## Declined to judge

- The code and the decisions of the task podroz-w-tle by themselves: reviewed in their own cycle; here judged only where they meet this change.
- The mend of Minor 1 in the game, by taking the hidden scene out of the page: outside the task, which changes no such behaviour.

## What was judged, and why it holds

- **The border of two lands.** `main` makes a journey pass on every screen of the open game, so the risk was a journey already going when `pauseAt` moves the clock a minute ahead, which would pass the border unseen. It does not happen: opening the address after `about:blank` is a load, a loaded journey stands in „(pauza)” (`main`, step 2 of the same section), and it stood at the same minute before and after `pauseAt`.
- **Hold the clock.** The same risk with a journey going on beside the map run: the script's navigation to the empty page loads the game anew, so both stood paused until „Wznów” of the map run. The journey stayed in „(pauza)” under the held clock.
- **The reason the skill gives (D-242).** `main` changed in D-242 the order in which one reading settles the loops, the map run and the journey. The sentence the skill rests on, that the loop clock goes by the browser's date and a reading before it sets it back, is unchanged, and `clock.ts` still passes `passLoops(store.get(), loopClock, Date.now())` every 200 ms. The journey goes by elapsed `performance.now()`, as the map run does, so the skill's explanation needs no addition.
- **Numbering and references of the skill.** The step is now 4 and the end of a journey 5; no text refers to either by its old number. The reference to the section "Hold the clock" resolves.
- **Decisions.** D-376, D-1027 and D-1352 stand in the merged file as the task wrote them; `main` touched none of them. D-1550, D-1551 and D-1193 speak of the time of a journey and of tutorial steps and touch neither the return of health, the range of „Działanie potrawy” nor the instrument. D-554 still holds: no switch was added to the game.
- **Code.** `main` changed no file the task changed in `src/` or `balance/`, and the merged tree passes the type check.
- The save version: neither side's diff changes it.

## Checks run

All in a worktree of af4fae7de, with its own `npm ci` and `.the-way` at the pinned commit.

- `npm run typecheck`: exit 0. `npm run build`: exit 0.
- `node --test --test-concurrency=2` on `tests/view/clock.test.mjs`, `journey-clock`, `journey-saving`, `journey-scene-host`, `journey-links` and `broth-and-pemmican` (all `tests/view/*.test.mjs`): 84 passed, 0 failed.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- In the browser, headless, Playwright CLI 0.1.22, scene drawn by the graphics card (the canvas named an NVIDIA GeForce RTX 3070 Ti through Direct3D11). State: one character on a journey one minute before a border, another in a manual map run.
  - Border step, in the order of the skill, with the locator of Minor 1: „Minuta 99 (pauza)”, Las, after the load and still after `pauseAt`; after „Wznów” and 60 times `runFor(50)` the header passed to minute 100, Pustkowie, at 1000 ms. The pictures looked at (950, 1200, 1500, 1800, 2200 and 2500 ms) show the forest, four stages of the passage and the wasteland alone, which agrees with the 1.5 s of D-1490.
  - "Hold the clock", the script taken word for word from the merged skill, run twice, each time with the map run and the journey both going before it: the two times equal (88203 and 88203; 113480 and 113480), the two files equal by `cmp` both times.
  - The second run had the camp's fire burning. The chest kept its 30 sticks and the fire read 48 minutes after having been set to 50, so no catch-up of years took place. The console held no message.

Not run: the whole test set, which is CI's on the request; the other test files of the range, which the author runs on the merged tree. Playwright MCP was not tried. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-554, D-1023 in `foundations/decisions.md`: D-554 because the skill cites it for holding the clock, D-1023 because D-376 rests on it.
- `src/browser/view/clock.ts`, whole, and the diffs of the store, entry and scene files of the journey: to see how a reading passes a journey after a clock that jumps.
- `tests/sim/journey-fixture.mjs`, `tests/view/journey-scene-host.test.mjs`: to compose the state at a border.
- `lives:` in `src/browser/view/` at c194ad0fa: to date Minor 1.

## Working copies

- `.runs/review-merge/` of the task's worktree, with the worktree `tree` of af4fae7de, its screenshots and its local start: the browser closed, the start stopped, the worktree removed with `git worktree remove --force` and `git worktree prune`, the directory deleted. No remainder.
- Kept beside this report: `review-merge-compose.mjs` (the state; run with the root of a built tree as its argument) and `review-merge-border.js` (the border step, for `playwright-cli run-code --filename`).

## Unread material

- D-1023 read in part: its rule whole, its rationale not to its end.
- The rationale and *Rejected* of D-242, D-376 and D-1352: read in the diffs of the two sides, not again in the merged file.
- The diff of `guidelines/styleguide-browser-view.md` was read in part; the change of this task touches no rule of it that `main` altered.

## Searches not found or unclear

none

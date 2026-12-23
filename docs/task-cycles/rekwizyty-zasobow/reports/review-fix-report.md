PASS 6f1d4f39fde52abc6134f8931f671972e21b29a5

# Review of the fix — rekwizyty-zasobow

Range: `0b1891f1..6f1d4f39`, one commit, three files, +8 −3. The head of the worktree is `6f1d4f39`. The diff holds comments alone: no code and no expected value changed.

## The findings of the file

1. **Fixed** — `tests/view/scene-props.test.mjs:19-23`. The comment names no document outside the foundation and gives the reasons. Each is true: D-372 gives 16 pixels at the deepest, D-18 gives a new map as a change of data alone, and in `SCENE_PROPS` the bush is the farthest prop, on line 122, with the others on 126 to 132, before the mage's 136.
2. **Fixed** — `src/browser/sim/data/scene.ts:323`. "hides neither whole" is true: at most 10 % of the mushroom and 13 % of the herb are hidden, by the measurement of the review before.
3. **Fixed** — `tests/view/icons.test.mjs:712-713`. The line is wrapped as its neighbours are, its words unchanged.

None was contested.

## New findings in the fix

- **Critical:** none
- **Important:** none
- **Minor:** none

I repeated the author's search for other places that state what the fix altered: "covers neither", "limits of the task" and "task that gave". The two hits, in `tests/view/tutorial-first-run-steps.test.mjs:6` and `tests/view/tutorial-map-page.test.mjs:6`, speak of the frame of a tutorial step and not of the props.

## Declined to judge

- The 2 errors of the foundation check, `application-build-drawings` and `drawings-server-access`: they come from the branch of the drawings page. They still stop `npm test` until that branch corrects them.

## Checks I ran, in the reviewed worktree

| Check | Exit code | Result |
|---|---|---|
| `node --test --test-concurrency=3 tests/view/scene-props.test.mjs tests/view/icons.test.mjs` | 0 | 57 pass, 0 fail, on the build that stood in `dist/`; I did not build again, since the fix changes comments alone |
| Prettier `--check` on the three files | 0 | |
| ESLint on the three files | 0 | run after the last change of wording, which the author's run was not |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | the 2 known errors, no other |
| `python -B .the-way/instruction-files/check_instructions.py` | not read | 0 errors, 0 warnings |

Not run: `npm test` and a browser, as the handoff gives. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

None made.

## Unread material

none

## Searches not found or unclear

none

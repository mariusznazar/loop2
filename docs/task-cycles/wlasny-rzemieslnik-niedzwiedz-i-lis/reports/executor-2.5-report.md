# Report: executor-2.5, slice 2.5 (the scene's data fit the new figures)

## Status

done with concerns. One concern, seen in the walk and outside this slice: the mushroom prop is drawn
over the muzzle and head of fox 1 while it fights the craftsman at the clearing.

## Files and commit

Commit `eb559dbf` "fix: :lipstick: fit the craftsman's glow boxes and the scene's comments to the new
figures" (author the author's address), not pushed.

- `src/browser/sim/data/scene.ts` (+19 -22): the craftsman's two glow boxes (standing 8/6/12/50/55,
  lying -3/0/12/67/36); the comments of the archetypes' sheets, the creatures' sheets and
  `SCENE_FIGHT`.
- `tests/view/scene-timeline-moments.test.mjs` (+9 -7): the expected boxes and one comment giving the
  new drawing as the reason.
- `tests/view/scene-picture.test.mjs`: not changed. No comment in it names the pack's pixels for the
  bear, the fox or the wolf any more; the two mentions of a pack left there are of the fire and of the
  camp pictures, which stay true.

## Checks

The view tests import `dist/`, so `npm run build` (exit 0) has to run before them; the slice's
*Checks* do not say so.

| Command | Result |
|---|---|
| test first: `node --test --test-concurrency=3 tests/view/scene-timeline-moments.test.mjs`, old data built | exit 1, 25 pass, 1 fail: the craftsman glow test, actual 51x56 at x 282, expected 50x55 at x 283 |
| the same run after the edit, before a rebuild | exit 1, the same failure (stale `dist/`) |
| the same after `npm run build` | exit 0, 26 pass |
| same, `tests/view/scene-picture.test.mjs` | exit 0, 82 pass |
| same, `tests/view/scene-timeline-effects.test.mjs` | exit 0, 33 pass |
| same, `tests/view/scene-archetype.test.mjs` | exit 0, 8 pass |
| `sheet-frames.mjs measure` of `craftsman-idle.png#64` and `craftsman-death.png#64` | idle x 26-40, y 35-64 (ends exclusive); last death frame x 15-45, y 50-64 |
| `npx eslint` on the three files of the slice | exit 0 |
| `npx prettier --check` on the three files | exit 0 |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, exit 0 |

After the last checks one comment paragraph of `scene.ts` was re-wrapped; the build, tests, eslint,
prettier, typecheck and foundation check in the table ran after that re-wrap. The product's gate was
not run. No check ran longer than 15 minutes.

## Own-work check

Requirement judged most likely unmet: "reaching beyond the new figure as far as the old boxes reached
beyond the old one". Check: measured the old sheets from `origin/main` and compared margin by margin
with the new ones. Standing: 18 each side, 14 above, 12 under, old and new, both facings. Lying: 18
and 19 at the sides (swapped by facing, as before), 10 above, 12 under. Holds.

## Walk

The slice itself changes nothing a player sees (only a mage casts Otulina). The walk below is the one
the handoff asks for: bear 2 and fox 1 beside the resource props.

Where: Windows 11, Playwright CLI 0.1.22 headless Chromium, renderer NVIDIA RTX 3070 Ti through
D3D11, `npm run local` at `https://127.0.0.1:60148`, page 1280 x 720. Maps: Las — matecznik (bear;
dry grass, moss, sticks, berry bush), Las — jar (fox; those with mushroom and herb). The craftsman
stood at the clearing. Composed states, sent by the ordinary save request; hints closed before
„Wznów”. Shots of the scene about every 250 ms for 10 s (about 7 s in the two death cases, where the
screenshot then timed out on the scene element, at about the time the end-of-run state would appear;
the cause of the timeout was not looked at).

| Case | By what | Verdict |
|---|---|---|
| bear runs in and bites beside the berry bush, feet on the ground line, nothing cut | screen | passed; the bear stands in front of the bush and hides little of it |
| bear runs off to the right edge (not seen before this walk) | screen | passed: faces right, passes in front of the berry bush, leaves through the right edge; no step cut or floating in the shots taken |
| bear beaten | screen | passed: one shot of the sinking bear, then gone, the bush and craftsman unchanged |
| bear and fox stand idle beside the dead craftsman | screen | passed; the dead craftsman is drawn grey and dark, which `stage-things.ts` does on purpose (D-316, D-322) |
| fox bites beside the mushroom and the herb | screen | fell wrong in look: see below |
| fox runs off, fox beaten | screen | passed for the end of the fight: gone, mushroom and herb whole again |
| side observation | screen, console | console: 0 errors, 0 warnings; nothing else |

**Fell wrong, not corrected (outside this slice; the handoff says change no drawing).** While fox 1
stands or bites at the craftsman's right at the clearing, on Las — jar, the mushroom prop is drawn
over the fox: its cap covers the muzzle or head (in the bite frames and standing beside the body),
and the fox's head can hardly be read there. The herb is drawn behind the fox. Picture:
`reports/executor-2.5-fox-mushroom.png` (left a bite of the run-off fight, right one of the defeated
fight). The mushroom's place in the data is x 192 and the fox's frame starts at x 191. Whether the
drawing order is intended was not looked at.

What I did not check: a mage beside the bear and the fox; the page 360 px wide; a creature on the
character's left at the right edge; the mushroom against the bear or the wolf; reduced motion; night
(no night map is on this branch). The fox's run-off and both falls were looked at in a few shots
only, not frame by frame. The chronicle and console files were not saved. The bear's run-off needed a
composed state no new player would have: bought „Ucisk” (tree of tending), three pockets and the
backpack holding „okład z ziół”, hide shield, rules „Zdrowie poniżej 60 → Ucisk” and „Odskocz”.

Screenshots: none pushed to the screenshots repository.

Script kept for the bear's run-off: `reports/executor-2.5-bear-out.mjs`. It reads
`.runs/executor-2.5/bear-departed.json`, which `reports/executor-2.3-compose.mjs` makes (with its
output directory changed from `executor-2.3` to `executor-2.5`), after `npm run build`.

## Other places that state what changed

Searched the tracked files without `.the-way` and `foundations/decisions.md`, across line breaks, for
"frames of their/its/the pack", "upside down", "walk rows/frames", "base character", "picture of
a/the pack", "pack's pixels/bear/fox" and "bear/fox/wolf/craftsman … pack". Found the three stale
comments of `scene.ts`, all changed. The other hits stay true (the scene-art skills' "no picture of a
pack", tests quoting D-314 and D-389). The old box numbers stand only in the data and the test, both
changed.

No code was taken over.

## Choices

- Comment of `SCENE_FIGHT`: "seven or eight columns" became "standing ... seven", since bear 2 and
  fox 1 were measured and fox 1's bite frames start 3 to 9 columns in. Rejected: a range over all
  frames. Cost if wrong: one line of prose.
- Comment of the creatures' sheets: "the wolf's [bite] starting on the frame its idle sheet is" now
  says it of all three; the first 64 columns of each bite sheet were compared byte by byte with the
  idle sheet (0 differences for bear, fox and wolf).
- Comment of the craftsman's bend sheet: "six frames" starting on a full bend; its frame order is not
  spelled out.

## Working copies

- `.runs/executor-2.5/` under the task's worktree (edit and walk scripts, composed states, shots, the
  old craftsman sheets from `origin/main`): removed.
- `.playwright-cli/` in the worktree's root: removed.
- The local start stopped with `npm run local:stop`, the browser closed.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md`, `reports/executor-2.3-compose.mjs`, `executor-2.3-report.md`,
  lines of `executor-2.4-report.md`, `choice.md`: for the walk.
- `scripts/craftsman-sprites.mjs`: what the comment may say of it.
- Parts of `src/browser/sim/` (combat, program, game, saved-game, data of maps, creatures, skills,
  items, archetypes): to compose a fight the character outlives.
- `src/browser/view/stage-things.ts` (lines 55-194): why the dead craftsman is dark.
- D-271 and D-640 in `foundations/decisions.md`, whole.

## Unread material

`guidelines/testing.md` not read (only its size and headings); the change to the test is new expected
numbers and a comment in an existing test. `src/browser/AGENTS.md`, `coding.md` and
`coding-content-data.md` read whole. `foundations/part_map.md` lines 3-54 not read. The passages of
`task.md` (To do 10, 14) read. D-540 read whole by its heading; the plan's range
`decisions.md:14164-14178` holds D-551 and D-552 in this worktree.

## Searches not found or unclear

- The slice's *Checks* run view tests without naming the build they need.
- The handoff gives the same path twice as "else" for the method file.

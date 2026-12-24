# Executor report: slice 13, the streak gives warmth and a completion gives gold

## Status: done with concerns

One test that no slice announces fails after this slice: `tests/view/drawings-page.test.mjs`, outside *Change*.

- Case "the map reaches every row but the backgrounds, and the streak reaches all of them": "the streak starts at 0: expected 0, got undefined" (line 326). It passes on the base f4e07c69 (12 of 12) and fails after the slice (11 of 12).
- Cause, verified by reading: line 94 reads `shown.strengths.tint`, which is `warmth` now. The same cause as the announced failure of `drawings-unit.test.mjs`.
- Likely fix (not made, not tried): `shown.strengths.warmth` at line 94. It fits Slice 25 if that slice changes this file; if it does not, the orchestrator has to assign it.
- Visible effect on the drawings page (`npm run drawings`): its switch "wymagana" passes `SCENE_TINT.requiredShare` (0.8) as the share; that is now the warmth, so the finish reckons 0.64 where it reckoned 0.8 before, until the page passes 1. `drawings-page.tsx` is not in *Change*. The game itself looks the same.

## Commit

099ffe7c `feat: :sparkles: give the streak warmth and a completion gold in what the scene shows`

Files (diff against the base, `git show --stat 099ffe7c`): `src/browser/view/scene-picture.ts`, `scene-memory.ts`, `scene-timeline.ts`, `stage-finish.ts`, `tests/view/scene-picture.test.mjs`, `scene-memory.test.mjs`, `scene-timeline-moments.test.mjs`; 7 files, about +212 / -174 (counted before the commit).

## Checks

Test first (the three test files rewritten, with an empty `warmthShown` so they reach their assertions):

- `npm test -- tests/view/scene-picture.test.mjs`: exit 1 (76 pass, 6 fail)
- `npm test -- tests/view/scene-memory.test.mjs`: exit 1 (11 pass, 2 fail)
- `npm test -- tests/view/scene-timeline-moments.test.mjs`: exit 1 (19 pass, 7 fail)

After the code:

- scene-picture: exit 0 (82/82); scene-memory: exit 0 (13/13); scene-timeline-moments: exit 0 (26/26); scene-timeline: exit 0 (33/33); scene-timeline-effects: exit 0 (33/33)
- `npm test -- tests/view/drawings-unit.test.mjs`: exit 1 (21 pass, 2 fail), announced for Slice 25. Both failures read `strengths.tint` (lines 282 and 530).
- `npm test -- tests/view/scene-host.test.mjs`: exit 1 (53 pass, 2 fail), announced for Slice 14. Both are the one lost-streak case in its two variants (line 757, `strengths.tint`).
- `npm test -- tests/view/drawings-page.test.mjs`: exit 1 (11/1); on the base exit 0 (12/0). See Status.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one line: `tests/view/scene-host.test.mjs:752: the quotation stands in no binding sentence of D-316`. No line about the slice's files. The line is Slice 14's.
- Not run: the full `npm test` (the cycle's / CI's). Browser: none, the slice has nothing to walk.

A first try of the base run stopped in the build (exit 1, no `node_modules` in the base worktree); it was rerun with a junction to the worktree's `node_modules`.

## Own-work check

Requirement most likely unmet: "the game looks the same", which no test covers (the finish needs WebGL). A one-off script compared the old tint with `0.8 * warmth` for streak 0 to 600 on `forest` and `forestDeep`: largest difference 0.00008 (four-decimal rounding). At a completion the finish takes 1, as before; a return runs on the warmth and the finish scales it, so it is the old way at the same share.

The same script removed `MAPS.forest.solving.streak` in memory: warmth 0, gold 0. No permanent test holds "0 on a map whose condition asks for no streak", since no map has such a condition today (the tint had none either).

The wiring in `stage-finish.ts` (`gold === 1 ? 1 : SCENE_TINT.requiredShare * warmth`) is held by no test.

## Walk

None: the slice alters nothing a player sees (its *Goal*). The drawings page is the exception named under Status; not walked.

## Choices

- `gold` is read from the drawing and not kept in the memory. It only rises at a completion, where it stands at once, and falls only with a new map run. Rejected: a second kept strength like the warmth, more state with no case that needs it. Cost if wrong: a future fall of gold would jump in one frame.
- Warmth at a completion follows the streak like anywhere else (not forced to 1); the finish takes the whole at gold. Rejected: forcing 1, which the *Goal* does not say.
- Four fifths is read from `SCENE_TINT.requiredShare`, not written as a literal. Slice 15 removes the constant; whoever removes it has this reader in `stage-finish.ts` to take out first (Slice 14 replaces the line).
- Renamed with the meaning: `tintShown` to `warmthShown`, `TintShown` to `WarmthShown`, `tintReturned` to `warmthReturned`, `TINT_RETURN_MS` to `WARMTH_RETURN_MS`, memory field `tint` to `warmth`.
- Tests of the tint quote D-620 where they quoted the sentences D-316 lost; expected values are the new scale (1 where 0.8 stood).

## Other places that state what changed

Searched: `tint|TINT` (case-insensitive) in `src`, `tests`, `scripts`, `README.md`, `.claude/skills`; `strengths`, `tintShown`, `tintReturned`, `TintShown` also in `guidelines`. Changed: the comments and tests in the files of *Change*. Named only, outside *Change*:

- `guidelines/styleguide-browser-view.md`, "The screen of a map run": the rule on „Odcień” (strength of the tint, the return). Still true of the finish until Slice 14.
- `src/browser/sim/data/scene.ts` around line 256, comment of `SCENE_TINT` (Slices 14/15).
- `src/browser/drawings/drawings-page.tsx:46-49,142-170` and `drawing-unit.ts:48-49,102,118,128-140,372`: the share is still named `tint`.
- `tests/view/drawings-page.test.mjs:75,94,326,374`, `tests/view/drawings-unit.test.mjs:282,530`, `tests/view/scene-host.test.mjs:750-762`: see Checks.
- `tests/view/scene-look.test.mjs`, `src/browser/view/scene-look.ts`, `src/browser/tokens.css:208-212` (colours of the tint, Slice 14); comments in `tests/view/scene-frost-contrast.test.mjs` and `src/browser/view/stage-overlay.ts:2`, `.claude/skills/loop2-scene-art/SKILL.md` (the tint as a step of the finish).

No repeated code was taken over.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-620 and D-316 whole, to quote and to check the lost paragraph.
- `src/browser/sim/data/scene.ts` around `SCENE_TINT`, for the constant.
- A grep of `task.md` and `plan.md` for `D-620|D-316` printed some lines of both, the sections of Slices 13 and 14 among them; nothing else was read from the plan.

## Working copies

`.runs/executor-13/` (under the worktree): test logs, `own-check.mjs`, and `base/`, a worktree of f4e07c69 with a junction `node_modules`. The junction was removed first (target intact), then the worktree (`git worktree remove --force`, `git worktree prune`), then the directory.

## Unread material

`tests/view/scene-picture.test.mjs` was read by lines 1-110 and 915-1154, `scene-timeline-moments.test.mjs` by lines 1-110, 230-260 and 380-470, not whole; they were changed by exact-match replacements. The rest named by the dispatch was read.

## Searches not found or unclear

none

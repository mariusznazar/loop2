# Slice 17: the pickaxe in the hand, the movements of „Odłup", „Rozłup" and of its sharpening

**Status:** done with concerns

## Concerns

1. **The drawing is not literally "the hatchet with a second blade".** It keeps the hatchet's handle, but
   its blade is replaced by a narrow curved head of two points, in both frames. Two full blades made a head
   14 px wide that covered the face in ready frames and went under the ground in fight movements, whose
   weapon pose all weapons share. `README.md` says what is in the file. It is a stand-in until the human
   chooses; if the head should be bigger, the cost is new poses in the fight movements, which have no
   per-weapon pose today.
2. **D-720 and the requirement do not agree in wording.** D-720 says the prop is held in the hand and does
   not tell which item is its target, and that only at „Opatrz" does it differ with the item. „Naostrz —
   Kilof" now differs with the item too. I wrote no foundation entry. Recommended: D-720 names „Opatrz" and
   „Naostrz". Left as it is, the next reader takes the sharpening row for a fault.
3. **D-711's wording** ("the held things other than the weapons" load only while a described movement
   plays): the pickaxe is no weapon, yet its picture now loads with the layers, as it must to show while the
   character stands (D-540). The same kind of rewording would settle it.
4. Changes outside *Change* (listed below), the main one `src/browser/sim/data/ready-hands.ts`: four ready
   frames need a pose of their own for the pickaxe.

## Files and commits

Base `458c0c3f28dad35f86b1e52d23eeafd0257588e5`, commit `811d82d9660e7c980e60794244d7f625920adcd5` on
`task/wydobycie-rzemieslnika`, not pushed. 15 files, +136 −23 (exact per-file counts: `git show --numstat 811d82d9`).

- In *Change*: `assets/sprites/held-pickaxe.png` (new, two frames of 20 x 20), `README.md`,
  `src/browser/sim/data/held-things.ts`, `movements-doings.ts`, `movements.ts` (comment),
  `tests/view/weapon-hand.test.mjs`, `held-things.test.mjs`, `doing-movements.test.mjs`.
- Named in *Change* and not touched, nothing was needed: `things-doings.ts`, `gathering-movements.test.mjs`.
- Outside *Change*:
  - `ready-hands.ts`: own pickaxe pose in mage column 11 and craftsman columns 13, 15, 16. Without them the
    fit tests fail (face covered, or under the ground).
  - `tests/ready-hands.test.mjs`: the pickaxe joins the things whose ready fit is checked.
  - `tests/view/icons.test.mjs`: the new picture in `PACK_OF_SPRITE` (the scene-art skill asks it).
  - `tests/view/drawings-list.test.mjs`, `drawings-page.test.mjs`, `scene-pictures.test.mjs`,
    `standing-figure.test.mjs`: their expected lists gain the pickaxe's picture, „kilof" under „Broń" and the
    rows „Naostrz · kilof" and „Odłup, Rozłup".
- Changed requirement in an existing test: the „Opatrz" test listed `['tend']` as the plays with targets,
  now `['tend','sharpen']`.

## Checks

| Command | Exit / result |
|---|---|
| Tests written first: `node --test` on weapon-hand, held-things, doing-movements, action-coverage | failed: 12 pass, 9 fail, for the missing pickaxe row and movements (action-coverage failing since slice 8) |
| `npm test -- tests/view/weapon-hand.test.mjs` | 0 (7 pass) |
| `npm test -- tests/view/held-things.test.mjs` | 0 (4 pass) |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 (6 tests) |
| `npm test -- tests/view/doing-movements.test.mjs` | 0 (9 pass) |
| `npm test -- tests/view/gathering-movements.test.mjs` | 0 (4 pass) |
| `npm run drawings` | run once as written, then stopped: it serves and does not end. `-- --build-only` 0; page looked at through a local server |
| `npx eslint` on the changed `.ts`/`.mjs`; `npx prettier --check` on them and `README.md` | 0; 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `heavy.py --free 10 -- node --test --test-concurrency=6` on `tests/view/*.test.mjs`, ready-hands, mage-sprites, craftsman-sprites, drawing-variants, drawings-server | 1: 4237 tests, 4217 pass, 20 fail, all 20 failing on the base too |

- The 6-process run (the orchestrator's new limit): 114 s, lowest free memory 14.7 GB, no failure for time or
  memory, so no fall back to 3. An earlier run of the same set in 2 processes, before the lists of the four
  view tests were updated and the slanted frame redrawn, gave 29 failures: these 20 and 9 of mine, all fixed.
- The 20 base failures: 13 in `icons.test.mjs` (the section of icon credits), 4 in `program-editor.test.mjs`,
  2 in `rule-pick-view.test.mjs`, 1 in `rule-picks.test.mjs`. Measured on a working copy of the base, by name.
  There `drawings-list` and `drawings-page` did not compile (my copy was built without `node_modules`), so
  they have no base result; all their tests pass after the change.
- Not run: the full gate and `tests/quality` (forbidden locally), `tests/sim` and `tests/browser` (no
  simulation rule changed; presentation data only).

## Own-work check

- Requirement judged most likely unmet: that the drawing reads as a pickaxe in the hand in both characters'
  hands, not only that it passes the fit tests. Check: drawings page with „Broń: kilof", the rows enlarged.
  First look showed two different tools: the slanted frame still had the large first head and was gripped
  next to it, so the head lay over the face in „Odłup". Redrawn to match the straight frame, grip moved to
  (5,5). After it: one curved head in all rows, face clear.
- In „Naostrz" the handle crosses the mouth, as today's hatchet does in the same movement.

## Walk

The change alters behaviour a user sees. Windows 11, headless Chromium through playwright-cli 0.1.22, local
start (`npm run local`, `https://127.0.0.1:63079`), a composed game: craftsman with a worn pickaxe in the main
hand on „Skraj lasu", stones in the backpack, rules „Naostrz — Kilof" then „Eksploruj".

| Case | By what | Verdict |
|---|---|---|
| Standing, the pickaxe is in the hand | scene, 1280 x 720 and 360 x 740 touch | passed in both |
| „Naostrz — Kilof": the sharpening with the pickaxe and the whetstone | scene, both layouts, frames over minutes 1 and 2 | passed in both |
| Walking, the pickaxe stays in the hand | scene, both layouts, frames at the start of „Eksploruj" | passed in both |
| „Odłup", „Rozłup": the swing with the pickaxe | drawings page only | passed there; the scene and walk are left to slices 18 and 20 |
| Both characters hold it, standing, running, dying | drawings page, „Broń: kilof" | passed |
| side observation | console and phone measure | no console errors; the phone measure lists three controls under the open tutorial window, which covers them; nothing scrolls sideways |

What I did not check: the mage with a pickaxe on a map scene (the drawings page only); death of a character on
the scene; sharpening by a whetstone rather than a stone (the same play, held by the test); reduced motion.
Left to later slices: „Odłup"/„Rozłup" at the prop and their walk (18, 20). No error outside the task's scope.

Pictures (kept): `a screenshot or drawing kept out of the record, in the task's ignored working directory`, `-sharpen-desk.png`, `-walk-phone.png`,
`-sharpen-phone.png`, `-drawings-page.png`. I found no screenshot place settled for these; they stay in the
record directory.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| Narrow curved head | full hatchet plus mirrored blade (fails the fit tests) | redraw of one PNG, grips and four poses; slice 23's variant is separate |
| Own ready poses for four frames | shrinking the drawing until no pose is needed | four data rows |
| „Odłup"/„Rozłup" as `PICKS = { ...HAMMERS, holds: { near: "pickaxe" } }`, far hand empty | a movement of their own (the plan asks no new timing); keeping the wood block (the rock is the prop) | one data row |

## Other places that state what changed

- `src/browser/view/worn-layers.ts`, comment of `dressOf`: "only a weapon shows in the hand" is now too narrow.
  Not in *Change*, left.
- `src/browser/drawings/clip-rows.ts`, `weaponRows`: keeps only items with `weapon`, so the pickaxe has no row in
  the drawings page's group of held things (it is under „Broń"). Slice 23 wants its second drawing beside it in
  that group, and its *Change* does not name this file.
- `.claude/skills/loop2-scene-art/SKILL.md:295` and its copy in `.agents/`: "with the weapon in the hand"; true,
  and now also for the pickaxe.
- Foundation: D-720, D-711 (concerns 2 and 3).

## Working copies

All in `.runs/executor-17/` under the worktree: draw and search scripts, grids, screenshots, logs, the composed
state, and `base/`, a git worktree of the base with no `node_modules` (removed with `git worktree remove`). The
directory is removed. Left, both ignored by git: files of the browser tool in `.playwright-cli/` (that
directory held files from before my session, so I removed nothing there) and the local start's data in
`.runs/local-start/`. The servers and browser sessions I started are stopped.

## Unread material

`.claude/skills/loop2-play/SKILL.md` only in the sections on starting, operating, the phone layout and composing
a state.

**Searches not found or unclear**

- none

## Fix after the review of slice 17 (`reports/review-slice-17-report.md`)

| Finding | Verdict | What changed | Check |
|---|---|---|---|
| I1: D-720 forbids what „Naostrz — Kilof" does | fixed | D-720 now reads "only at „Opatrz” and „Naostrz” does it differ with the item"; its *Rejected* gains that what was weighed for this is unknown; the `decision:` line in `tests/view/doing-movements.test.mjs` quotes the new sentence | `foundation_check.py`, which compares the quotation with the entry, 0 errors; the test passes |
| I2: D-711 keeps the pickaxe's picture out of the set loaded with the layers | fixed | D-711's third paragraph names the pickaxe with the weapons, on both sides; both `decision:` lines, the test's name and the header comment of `tests/view/scene-pictures.test.mjs` follow | the same |
| M2: comments in `scene-pictures.ts` too narrow | fixed | the comment of `WEAPON_PICTURES` and that of `picturesOfScene` name the pickaxe | `prettier --check`, `eslint` 0 |
| M1: the stand-in drawing departs from "the hatchet with a second blade" | not fixed here, as dispatched | none | the request should show the stand-in and say so |

Both entries were written by `.claude/skills/the-way-record-decision/SKILL.md`. The search of the foundation found no
other sentence stating either rule. Nothing else in the log changed. Concerns 2 and 3 above are resolved by this;
both changed sentences are for the human to accept at the merge.

Commit: `39a9d0da39f17ce2e0bfb764dc38fba2f429d3c6` (message: "docs: :memo: name the pickaxe among the pictures loaded with the layers and the sharpening
among the props that differ"); not pushed.

| Command | Exit / result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npx prettier --check` and `npx eslint` on the three changed code files | 0; 0 |
| `heavy.py --free 10 --` build, then `node --test --test-concurrency=6` on `scene-pictures` and `doing-movements` (15.3 GB free) | 0, 23 pass |

The wide view run was not repeated: the fix changes two log sentences, comments, quotations and one test name.
Working copy `.runs/executor-17/` (the edit script and logs) was made again for the fix and removed.

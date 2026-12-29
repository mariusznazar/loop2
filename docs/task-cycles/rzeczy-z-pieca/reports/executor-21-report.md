# Slice 21 — the cook wears the breastplate and holds the iron pickaxe

**Status:** done. Commit `97110008c` (not pushed). The short check reads as before the merge; nothing was tuned.

## Files

| File | + | - |
|---|---|---|
| assets/sprite-sources/cook/breastplate.png (new) | binary | |
| assets/sprite-sources/cook/parts.json | 2 | 1 |
| assets/sprites/cook-breastplate.png, cook-breastplate-parts.png (new, written by `node scripts/cook-sprites.mjs`) | binary | |
| README.md (cook's paragraph and file list) | 2 | 2 |
| tests/view/icons.test.mjs (`PACK_OF_SPRITE`) | 2 | 0 |

`ready-hands.ts` is unchanged: the iron pickaxe takes the pickaxe's poses (`posedAs`), and on the cook they cover no face in any ready frame (`tests/ready-hands.test.mjs`, `tests/view/weapon-hand.test.mjs`), so no `own` pose was needed.

## The drawing

Variant 1 (smooth light plate with a belt) in the craftsman's palette. The torso is drawn to the outline of the cook's leather tunic (upright, leaning, stooped); the eight arm cells are the craftsman's shoulder plates unchanged, since both characters' arms sit in the same columns. The script that drew it: `executor-21-probes/cook-breastplate.mjs`.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/view/worn-coverage.test.mjs` | 0 (9 pass) |
| `npm test -- tests/mage-sprites.test.mjs` | 0 (61 pass) |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 (88 pass) |
| `npm test -- tests/ready-hands.test.mjs` | 0 (7 pass) |
| `npm test -- tests/cook-sprites.test.mjs` | 0 (7 pass) |
| `npm test -- tests/view/{weapon-hand,doing-movements,scene-figure,standing-figure,scene-pictures,drawings-list,drawings-page}.test.mjs`, one at a time | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 0 |
| `npx prettier --check tests/view/icons.test.mjs` | 0 |
| short check, two commands below | 0, 0 |

Not run: the full gate (CI runs it). The tests the slice names as failing for want of the drawing were not run before the change.

## Short check

On the merged tree with this slice's commit, through `heavy.py`, `--jobs 2`, `--saved .runs/pomiary/saved of the main checkout`:

1. `npm run --silent balance -- progression --maps slopeGully,slopeGully2 --tuning-seeds 1-100 ...`: exit 0, **24 min 7 s**.
2. The same with `--maps slopeLong,slopeForge,slopeFurnace`: exit 0, **18 min 41 s**.

Both ran longer than 15 minutes; the command takes `--jobs` (2 used, as the dispatch caps it). Together 42 min 48 s, over 30 minutes, so the request's description gives the time (balance skill). Everything was counted anew (game fingerprint `a584639e...`, instrument `ffb14c41...`, the instrument's the same as in slice 20).

Both output files are identical, whole, to slice 20's `executor-20-probes/first.md` and `second.md`: all five maps `Can be solved: yes`; shares slopeForge 57 %, slopeFurnace 35 %, slopeLong 23 %, slopeGully 40 %, slopeGully2 39 %; `slopeForge` still `Harder than the opener: no`. Copies: `executor-21-probes/`.

## Walk

The change alters what a user sees: the cook's figure. Windows, headless Chromium with the graphics card (`ANGLE ... RTX 3070 Ti`), local start `https://127.0.0.1:51703`; drawings page `npm run drawings` on 127.0.0.1. The state was composed (`executor-21-probes/compose-cook.mjs`).

| Case | By what | Verdict |
|---|---|---|
| Cook in breastplate with iron pickaxe stands in the map run | screen of the run, Skraj lasu | right |
| The same while the run goes („Eksploruj”) | run screen and frames | right |
| Every ready frame (standing, running, dying), bare and in full dress | composite of the game's layers, `executor-21-probes/a screenshot of the cook's ready hands (kept out of the record)` | plate fits; pickaxe over no face |
| Movements of the cook with breastplate and „żelazny kilof” | drawings page, the movement rows looked through up to „Kopnij” | plate drawn in all seen; see the observation on „Naostrz” |
| The team card at „Siedziba” | screen | right |
| Side observation | console | 0 errors, 0 warnings |

Not checked: the drawings page's rows after „Kopnij” by eye (the tests above cover weapon and worn coverage there); the phone layout (no layout change); dying in the running game.

Observation, not changed: in „Naostrz” with a pickaxe the still image (image 0) lays the pickaxe's head over part of the face; the other image frees it. Pixels of face covered per image (`executor-21-probes/face-probe.mjs`): cook stone 5/0, cook iron 13/1, craftsman stone 13/2, iron 18/2, mage stone 17/1, iron 22/1. It is the shared movement, the cook covers less than the other two, and D-832 as the scene-art skill words it asks for a face free in part of the movement.

Screenshot (looked at before the push; no address or account data on it), pushed to the screenshots repository (no copy is kept in the worktree):

![The cook in the breastplate with the iron pickaxe on the screen of a map run](https://github.com/mariusznazar/screenshots/blob/5b20f80b9db53311d0183bdb0a03462b3ca5d4cc/loop2/rzeczy-z-pieca/cook-breastplate-iron-pickaxe.png?raw=true)

The console and chronicle of the start stay in `.runs/checks/cook-console.txt` and `cook-chronicle.txt`.

## Own-work check

Requirement most at risk: the pickaxe held correctly in every movement on the cook's wider figure. Checked by the weapon-hand and ready-hands tests, the composite of the ready frames and the drawings page; result above.

## Choices

- Torso shape from the leather tunic's outline, over widening the craftsman's plate by hand. Cost if wrong: redraw one material.
- Stooped torso keeps the tunic's diagonal belt, recoloured, as the craftsman's plate does.
- Arm plates copied from the craftsman, over drawing larger ones. Cost if wrong: eight cells.

## Working copies

`.runs/executor-21/` (scripts, previews, logs): removed, what the report needs copied to `executor-21-probes/`. `.playwright-cli/` and `.runs/screenshots/` (clone): removed. Browser closed, local start and drawings server stopped. No command of mine queued or running. The short check wrote into the shared `.runs/pomiary/saved/` of the main checkout.

## Other places that state what changed

Searched for the cook near „breastplate”/„napierśnik” and for the lists of the cook's files: README.md (both places changed), `tests/view/icons.test.mjs` (changed). The hand-written lists of `scene-pictures`, `standing-figure`, `drawings-list`, `drawings-page` tests already held the breastplate. The scene-art skill already names all three characters. No foundation entry found that states the cook lacks the drawing.

## Reaches beyond the dispatch

- `reports/executor-19-report.md`, `executor-20-report.md` and `executor-20-probes/first.md`, `second.md` and logs: to get the readings „as before the merge”, which the plan section points to. The handoff's line on the record directory says other files are not mine to read; I read them all the same.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`; `saved-game.ts`, `character.ts` by search, to compose the state.

## Unread material

- `.claude/skills/loop2-balance/SKILL.md`: only „The short check of a new or changed map” and the headings.
- `guidelines/styleguide-browser-view.md`: only „The style of the mage and of the wolf”, read after the commit.
- `guidelines/coding-content-data.md`: read after the commit; no data file changed.
- `.claude/skills/loop2-scene-art/SKILL.md`, `loop2-play/SKILL.md`, `guidelines/coding.md`, `testing.md`: read whole.

## Searches not found or unclear

The handoff bars the other files of the record directory while the plan section names „reports of slices 19 and 20” as the reference.

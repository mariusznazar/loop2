# Executor-22 report — Slice 22, the cook stands at the campfire and stirs

**Status:** done with concerns

## Files changed and commits

- Commit `c6a24035d` — `feat: :sparkles: walk the cook to the campfire for both cookings, and keep them out of gathering effects`
- `src/browser/view/scene-actions.ts` +2: `cookDish` and `cookPot` join the campfire group of `goalOf`, so the cook goes to `SCENE_FIRE.mageAt`, facing `SCENE_FIRE.mageFaces`.
- `src/browser/view/scene-gathering.ts` +5 −1: `cookDish` and `cookPot` join `USES_BACKPACK`; the doc comment of that set names them.
- `tests/view/cooking-scene.test.mjs` new, 72 lines, 3 tests.
- Not changed: `tests/view/drawings-list.test.mjs`, which the plan's *Change* names. No assertion there needed a change: the `stir` movement is already listed since Slice 8 (`tests/view/drawings-list.test.mjs:429`).
- No new commit in the second pass: no fault was repaired (see the finding below).

## Checks run (command, exit code)

- Written first, failing: `node --test tests/view/cooking-scene.test.mjs` — exit 1. Two tests failed for the expected reasons: the goal test got `{ kind: 'stays' }`; the gathering-effect test got a `dust` effect where `null` was expected. The movement test passed already (Slice 8 gave both plays `stir`, held `ladle` and `cookingPot`).
- `npm run build` (shared queue): exit 0, before and after the change.
- Focused tests of the handoff, all eight files: baseline exit 0, 118 pass; after the change exit 0, 121 pass, 0 fail; rerun after the prettier rewrite, exit 0, 121 pass (`.runs/executor-22/final-tests.log`).
- `npx prettier --check` on the three files: exit 0 after one `--write` of the new test (cosmetic).
- `npx eslint` on the three files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` after the commit: exit 0, "0 errors".
- `node .claude/skills/loop2-scene-art/...` checks (below): run as the skill gives them; contrast and preview exit 0, measure exit 0.
- Not run: `npm test` (forbidden on this computer). `check_instructions.py` not run: the slice touches no instruction file.

## Own-work check (section 3)

- Requirement most likely missed: the cook stays at the campfire for the whole cooking, and the backpack change at the end is not read as a gathering miss.
- Check: the three tests, and the walk below.
- Showed: both fixed by the tests; the walk shows the portion and the pieces at the end, and no flight.

## The walk (second pass, against the coordinator's list)

Method: `npm run local` on `https://127.0.0.1:52011` (later runs on a new port), headless Playwright CLI, one browser at a time. Documents composed by `.runs/executor-22/walk/compose-mode.mjs` with the mode named in each case, checked with `loadSavedGame`, sent by the skill's PUT, opened at `#/postac/1/przejscie`. Frames are in `.runs/executor-22/walk/frames/`. Position of each frame in time is by the minute line the page shows; the pause at load and the resume are noted where they matter.

| Case | Evidence | Verdict |
|---|---|---|
| Stirring in motion, computer layout | `frames/page-2026-12-29T09-53-43-640Z.png` (paused at minute 1, cook bent over the pot at the fire); `frames/base-motion-1..3.png` (running) | Checked: the cook bends over the pot at the fire and straightens. Three running frames, short gaps, show the figure at the fire; I cannot grade the beat from stills. |
| Stirring under reduced motion | `frames/reduced-motion-1..3.png` (emulated `reduce`, reloaded, at minutes 1 and 7) | Checked, partly: the cook stands upright at the fire with the pot beside it; the ladle is not clearly readable at this size. No frame of the still pose at zoom. |
| Phone layout, 360 wide | `frames/phone360-motion-2.png` (minute 5, cook at the fire, the scene drawn at 336 px); `phone360-motion-1.png` (minute 0, paused before the cook reaches the fire) | Checked: the scene and the cook at the fire show in the narrow layout. |
| A cooking a fight breaks off | Not checked. | Not checked: the wolf attack needs a map with wolves. The maps that have wolves (`forestPack`, `forestDeep` and others) have no entrance, so a run cannot start on them with my composer. A document with an injected attack failed `loadSavedGame` (reason `shape`), also with four minutes stepped by the real simulation. The code path (a cooking stops when `current` is null during combat, `goalOf` returns `stays`) is read in `scene-actions.ts`, not seen in the game. |
| A cooking that ends after the fire went out | `frames/fireout-b-after-fire.png` (minute 12: fire out since minute 4, the cooking runs on, "zostało 4 z 15 min"); `frames/fireout-c-end.png` (minute 30: "Wykonano 1×", Plecak "1 × zupa jagodowa", "bez ognia 57 min") | Checked: the cooking goes on without a fire and ends with its portion. |
| The walk to the campfire from another tile | `frames/walk-a.png` (minute 1, "Idź — ognisko", the cook walking); `frames/walk-c.png` (minute 11, "Idź — ognisko · już przy ognisku", then cooking) | Checked, partly: the cook walks to the fire tile and then cooks. The scene's walk itself is not seen in the stills; `goalOf` sends `walkToCampfire` to the right edge (existing design, D-720), so on the screen the cook walks toward the right edge, not the fire. |
| Cook in the iron breastplate | `frames/breast-a.png` (minute 2, "Załóż — Napierśnik · Wykonano 1× · już założone: napierśnik", cooking starts); `frames/breast-b.png` (minute 8, cooking at the fire) | Checked as to the gear: the equip rule ends and the cooking follows. The breastplate's look at the fire is not verified at a size I can judge. |
| Eating a dish | `frames/eat-a.png` (minute 1, "Zjedz — Zupa jagodowa", the cook at the fire, the eating pose); the body line after it reads "zupa 174 min" | Checked: the eating plays and the dish works after it. |
| Scene-art check 1, the scale | `mage.png` from `mage-sprites.mjs --standing`; `measure-pot.log`, `measure-ladle.log` | Checked. Mage figure 22×34 px. Pot 15×13 px (0.68 times the mage's width, 0.38 its height). Ladle 22×15 px (1.00 times the width, 0.44 times the height). |
| Scene-art check 2, the colour | `frames/check-running.png` (a full-size running frame, 1280×720, scene at 33,137); `contrast-ladle.log` | Checked as numbers. The ladle's colours against the ground sample `#928a7f` have a lowest 1.34:1 (`#c99a5e`); against the fire sample `#370f09` a lowest 1.17:1. The skill sets no threshold. The contrast is low; the ladle reads by its shape more than its colour. Recorded as a finding for the art of Slice 7, not repaired here. |
| Scene-art check 3, cover | `frames/layers-check3.png` (`preview.mjs`, mage, pot and ladle laid over the still forest, the scene's still picture) | Checked, partly: in the preview the pot and the ladle are not covered by the mage. The preview has no light and no fire layer, as the skill notes; the game's own frame shows the pot in front of the fire. |
| Pieces flying | `frames/fireout-c-end.png`, `breast-b.png`, `eat-b.png` | Checked: no flight icon appears when the cooking takes its pieces or gives its portion. The only flights in the scene are those of gathering (`scene-gathering.ts`). Crafting and the other backpack actions show no flight either, so the cooking joins the existing effect: it adds no false gathering miss. |
| The rule line during a running cooking after the fire went out | `frames/fireout-b-after-fire.png` (minute 12) | Finding, see below. |

**What I did not check, as one statement:** the cooking a fight breaks off (no run could be composed on a map with wolves), the stirring frames at a readable beat under reduced motion (only still frames), and the breastplate's look at the fire at a readable size.

### Finding: a running cooking shows the no-fire reason

- **Where:** `src/browser/sim/program.ts:906` gives every rule its reason through `actionRefusal`, and the cooking's refusal `cookingRefusal` (`src/browser/sim/cooking.ts:66`) answers "tu nie płonie ognisko" once the fire is out. The rule of the running cooking therefore shows the reason in orange ("tu nie płonie ognisko") next to "teraz — ta czynność trwa".
- **What the player sees:** in `frames/fireout-b-after-fire.png` the rule line reads, at once, "teraz — ta czynność trwa" and "tu nie płonie ognisko". Task item 1 says a going-out fire does not stop the cooking, so this reads as if the cooking cannot go on.
- **Not repaired:** the fix is a choice of what a running rule shows, which applies to every action (a blocked reason on the rule of the current activity), and it changes `src/browser/sim/program.ts`, which is outside this slice's *Change*. The orchestrator or the human decides the rule for running rules; I did not make it silently.
- **Cost if left:** the player may read the cooking as stopped and not wait for it. A fix in the simulation needs a test that the running rule's reason is empty while its own activity holds.

## Working copies and cleanup

- The walk's documents, scripts, logs and frames are in `.runs/executor-22/walk/` (ignored, under `.runs/`). Frames are in `.runs/executor-22/walk/frames/`.
- The Playwright tool's files in `.playwright-cli/` were moved into the walk folder; the folder itself stays (ignored by git).
- The local game was stopped with `npm run local:stop` (exit 0). The browser was closed. No git worktree was made. `git status` is clean.

## Other places that state what changed

- Searched: `Ugotuj`, `cookDish`, `cookPot` in `rule-fault-words.ts`, the camp and cooking tests. No other place states the campfire group or the backpack set.
- Changed: the doc comment of `USES_BACKPACK` in `scene-gathering.ts`.

## Choices made

- "The pieces fly as those of the other backpack actions": the cookings join `USES_BACKPACK`, the guard against a false gathering miss. No flight is drawn, since no backpack action draws one. The walk confirms no flight appears.
- `goalOf`: the cookings join the campfire group, so their place is the campfire, as for lighting and feeding.

## Unread material

- `.claude/skills/loop2-scene-art/SKILL.md:110-193` was read; `.claude/skills/loop2-play/SKILL.md:481-645` (the look-check section) was not read in full. The walk used the steps of the composition and operation sections (lines 31-115, 391-465).
- `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md`: not read whole; no style element was added.
- `.runs/task-cycles/potrawy-kucharza/task.md` lines 27-31 and 56: read through the handoff and the plan, not in the task file itself.

## Searches not found or unclear

- A map with wolves that a run can start on: none found with an entrance; recorded above as the reason the fight case is not checked.
- The stirring beat under reduced motion: not visible at the stills' size.

## Problems observed

- The rule line of a running cooking shows the no-fire reason (finding above). The cause is verified in `program.ts:906` and `cooking.ts:66` by reading and by the frame.
- The contrast of the ladle is low against the ground and the fire (numbers above). An art question for Slice 7's drawing, not a code fault.

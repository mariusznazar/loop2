# Drawing variants — report

Status: done. No product file changed, nothing committed, nothing published.

## Output

All under `.runs/project-refinement/rzeczy-z-pieca/rysunki/ of the main checkout`:

- `napiersnik.png` — both characters standing, running with the sword, striking, stooped, beside the starting clothes and the fiber, leather and fur tunics; a last row at the size of the game (2x).
- `kilof.png` — both characters standing, running and in the three images of „Odłup”, beside today's pickaxe and the sword; the bare drawings; a last row at the size of the game (2x). The sword in the „Odłup” rows is there for comparison alone; the game never shows it there.
- `napiersnik-1/`, `-2/`, `-3/` — `mage/breastplate.png`, `craftsman/breastplate.png`, `README.txt`.
- `kilof-1/`, `-2/`, `-3/` — `held-iron-pickaxe.png`, `README.txt`.

## Variants

Breastplate: 1 a smooth bright plate with a leather belt and two tassets; 2 dark iron bands with gold trim; 3 a plate with wolf fur at the neck, the sleeves and the hem.
Iron pickaxe: 1 a straight spike and a hammer block; 2 a straight bar with two points and a gold collar; 3 a curved spike and a wide adze blade.

## Recommendation

- Breastplate: **1**. It reads as metal at once at the size of the game on both characters and is the least like any present clothing. 2 is the runner-up, but its stripes can read as a striped tunic on a phone. 3 shows the wolf hides of the recipe, but on the mage, whose beard covers the chest, much of what is seen is fur.
- Iron pickaxe: **1**. The dark hammer block sets its outline apart from today's thin pale crescent in every pose, and it goes with the icon Mariusz chose (`delapouite_war-pick.svg`, by its name; the file was not opened). 3 comes closest to today's pickaxe in the swing; 2 can read as a blade when slanted.

## Checks

Run on a copy of `src`, `tests`, `scripts` and `assets`, the TypeScript read by Node directly, with no build:

- Unchanged copy: `weapon-hand`, `ready-hands`, `mage-sprites`, `worn-coverage`, `held-things`, `scene-figure` tests, 110 pass, 0 fail.
- Each breastplate in the place of `leather-tunic.png` on both characters, its pictures made by the game's scripts: 110 pass, 0 fail each.
- Each pickaxe in the place of `held-pickaxe.png`, with today's poses and grips: `weapon-hand` passes for all three. `ready-hands` fails for all three, on 1 to 3 pixels of the face in a few ready frames. For each such frame a search found a pose with no fault in every outfit of the tests; those poses are in each `README.txt`. The whole test file was not run again with them written into the data.
- Not checked: the real game in a browser, the light of the scene by night, the phone size, the rest of `npm test`.

## For the later author

- The iron pickaxe is a new identifier, so it needs its own `own` rows wherever `pickaxe` has one; otherwise it falls to the shared weapon pose, which was not tried.
- „Odłup” holds the literal thing `pickaxe` (`PICKS` in `movements-doings.ts`), so the held thing must come from the pickaxe in the hand.

## Unread material

- `foundations/decisions.md`: of D-271, D-415, D-456, D-540 and D-601 the first lines only, their verification examples cut off.
- `.claude/skills/loop2-scene-art/SKILL.md`: read whole.

## Searches not found or unclear

none

## Working copies

`.runs/variants/` of the worktree (two partial copies of the repository, `repo/` and `check/`, and the drawing scripts): removed.

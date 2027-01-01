PASS 0c2e13ad5dcacdc9b427f159454187da6ba97a40

# Review of the merge of main, range 70e42b454..0c2e13ad5

Blocking 0, Minor 0, out of scope 0. The two sides hold together.

## Findings

None.

## What I compared

- **The commit.** Its parents are 70e42b454 and 5e4e7628a, which is still the head of `origin/main`. Every file but the four below is byte for byte the one of the side that changed it. Both sides changed only `foundations/decisions.md`, `guidelines/styleguide-browser-view.md` and the two copies of `loop2-play`: no source file and no test.
- **The conflict, two lines of the styleguide.** Taken apart into their members, the merged lines hold all that each side added (D-1476, D-1595 and the files of the drawings; D-1490, D-1491, `scene-passage.ts` and `scene-going.ts`), lose nothing and add nothing. No conflict mark is left. The file has 165 254 characters, under the limit of 170 000 (D-931).
- **The decisions.** Line by line the merged file is the base with the changes of both sides and nothing else; the one act by hand moved D-1595 behind D-1491, its text unchanged. 741 entries, no number twice.
- **`loop2-play`.** The same comparison shows nothing lost; the two copies are identical. The new step of main about the border stands in the list before the paragraph on the two drawings, and neither says anything against the other.

## Do the two sides agree

- **D-1490 and D-1491 against D-1476, D-1595, D-1100, D-41.** Main speaks of the picture of the scene, the task of the drawing of the map. At a border the scene passes over in 1.5 s and the drawing changes at once (styleguide, "Rysunki podróży zmieniają się po kroku od razu"); both take the land and the place from the same character's tile, so they name the same land. Main's D-622 mentions the colour of Las on the drawing of a journey, which the task leaves as it was.
- **D-532.** Main widened its list of what the scene draws from and the "memories of the page". The task's frame keeps whether it follows and where it stands in the state of its own component, which the list already holds as "the state of that screen's own component (D-407)". No conflict.
- **Code.** Main took `landOfMap` out of the view and says in its comment that only the tests read it; on the merged tree that is true, and no file of the task uses it. `sceneMapOf` and `LANDS[land].shownAs` are read by the scene alone; the legend of the task reads the names of `LANDS`, which main left as they were.

## The report of the merge

Its claims on the conflict, the order of the entries and the untouched sources hold. Its walk through the merged game covers the one place where the two sides meet on the screen, the step over a border, on both layouts, and says what it did not see (the middle of the passage, main's own picture). I did not repeat the walk.

**Declined to judge:** the content of PR 337 itself, its picture of the passage included, which the dispatch sets aside.

## Checks run, on 0c2e13ad5, clean worktree

- `npm run build`, `npm run typecheck`: no error.
- `node --test --test-concurrency=2` on `journey-map`, `journey-pan`, `journey-terrain`, `journey-scene`, `journey-scene-host`, `scene-passage`, `journey-strip`, `map-window` and `tests/sim/land-bounds`: 77 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- The two comparisons above, by scripts given inline: no line or member lost.
- `.the-way` stands at the pinned 05c7b2724b8d246d007518ad38d3e955c977fef8.

**Not run:** the whole suite and the browser tests. CI has not run on this commit and no pull request is open yet; its run there is the one due before the merge.

**Long commands:** none.

**Reaches beyond the dispatch:** `guidelines/coding-browser-module.md`, the table of files main added two rows to, to see whether it must list the task's new modules: it leaves out about a hundred modules on main too, so it must not.

**Working copies:** none made.

**Unread material:** none of what the dispatch names; D-1490 and D-1491 read whole, the other entries main changed through their diff.

**Searches not found or unclear:** none

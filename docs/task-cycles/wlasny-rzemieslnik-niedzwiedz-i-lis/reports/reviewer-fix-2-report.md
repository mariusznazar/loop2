PASS 71d89cc777922ef739cb56d0e0e6e99028c9047e

# Review of the fix, phase 2 (range eb559dbf..71d89cc7)

Critical: none. Important: none. Minor: 1 new. Out of scope: 0.

## Findings of the file

1. **Fixed, for the place it names** (the fight at the clearing). `SCENE_PROPS` holds the swap as proposed;
   both constants of `scene-picture.test.mjs` and the order in the comment follow. In a picture composed from
   the head's own data the muzzle stands against the green herb and the mushroom lies under the tail.
   The same clash now shows at another place: new finding 1.
2. **Fixed.** The history clause is gone; what is left of the comment is true.
3. **Fixed.** One "and" removed; the list now closes once.
4. **Fixed.** "z rysunków maga i wilka"; the old words are nowhere else in the styleguide.
5. **Fixed.** I measured what the fix agent took on trust, on the first standing frame: 74 % of the bear's
   edge pixels are near-black (luma under 32) against 1 % of the wolf's; mean luma 41 against 73. The
   sentence is true.
6. **Fixed.** The directory and the script exist and do what the sentence says.
7. Left on purpose by the handoff; not judged.

## Minor, new in the fix

1. **The fox's muzzle now meets the mushroom when the fight starts at the herb, and touches it at the
   mushroom.** Place: `src/browser/sim/data/scene.ts:388-399`.
   - *What.* In combat the character stays where it stood (`goalOf` in `src/browser/view/scene-actions.ts`),
     so a fox that attacks a character gathering the herb stands at x 234, and one at the mushroom at x 238.
     The mushroom now stands at x 233. At the herb the muzzle and the open mouth lie over the cap in nearly
     the same orange, as they did at the clearing before the fix; the fox hides 14 to 31 % of the mushroom.
     At the mushroom it hides 2 to 7 % and the muzzle only touches the cap. Before the fix the green herb
     stood there, so these two places were clear.
   - *Evidence.* `reports/reviewer-fix-2-fox-at-herb.png`, composed on a flat ground without the scene's
     light, and `reviewer-whole-2-overlap.mjs` on the head.
   - *Why Minor.* As for the old finding: ears, body and tail keep the fox recognisable and no choice of the
     player rests on the muzzle. It reaches only Las — jar and its two rungs, and one action there, where the
     clearing serves every wait. I judge the swap still a gain, but did not measure how often each occurs.
   - *What to do.* I advise leaving it and naming it in the request. The review that proposed the swap did
     not look at this place, and the fix agent's walk covers gathering and fox fights apart, not a fight
     begun while gathering. A full cure needs a new place for the mushroom or another colour of its cap, a
     change of its own.

The wolf's numbers changed with the swap: at the clearing it hides 73-97 % of the mushroom and 48-71 % of
the herb. Slivers of red show at its hind leg; its head reads clearly in `reviewer-whole-2-wolf-swapped.png`.
No finding.

## Other places that state what changed

Searched again for the old numbers (187, 191, 192, 233) and for mushroom and herb over `src/browser`,
`tests`, `scripts`, `guidelines`, `foundations` and `.claude`: no place states the old order or positions.
D-720 names no places.

## Declined to judge

- The look of the props and of the three drawings: the human's choice, and main's.

## Checks

In a worktree of 71d89cc7 after `node scripts/build.mjs` (exit 0), one file at a time, each exit 0 with 0
failed, in `tests/view/`: `scene-props` 6, `scene-picture` 82, `scene-pictures` 8, `scene-timeline` 31,
`scene-timeline-effects` 33, `scene-timeline-moments` 26, `scene-archetype` 8, `icons` 51, `camp-picture` 7.

- `npx prettier --check` on the five files: passed. `npx eslint` on the three code files: exit 0.
- `git diff --check eb559dbf 71d89cc7`: exit 0.
- `foundation_check.py`: exit 0. `check_instructions.py`: 0 errors, 0 warnings. Both in the reviewed worktree.
- `reviewer-whole-2-overlap.mjs` and `reviewer-whole-2-compose.mjs` on the head: the numbers and pictures above.
- A scratch script for the edge of the bear, the wolf and the fox: the numbers of finding 5.

Not run: `npm test`, by the handoff; my own look in a browser, since I rely on the fix agent's walk for the
clearing, and the fight at the herb is seen by nobody in the running game. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scene-actions.ts`, `scene-fight.ts`, `scene-memory.ts` and the row of Las — jar in `maps.ts`, in passages:
  where a fight stands.
- D-720, whole: whether it states the places.

## Working copies

`.runs/reviewer-fix-2/` held the worktrees `wt` (71d89cc7) and `base` (eb559dbf), their links to
`node_modules`, a script, logs and pictures. Links, worktrees and directory are removed. One picture is kept:
`reports/reviewer-fix-2-fox-at-herb.png`.

## Unread material

- `task.md`: its first 18,000 of 48,000 bytes.
- The guidelines: only the section of the styleguide the fix changes. The handoff names no guideline.

## Searches not found or unclear

- none

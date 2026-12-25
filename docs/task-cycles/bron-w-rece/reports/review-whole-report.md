FAIL 366b6b90c8c47826b50d5014dfbab955045ea27b

Review of the whole change of the task bron-w-rece, range `f8dab978..366b6b90` (one commit, one author, no spec and no plan).

One blocking finding, in the text of a foundation entry. I found no fault in the behaviour of the game.

## Critical

none

## Important

### 1. D-930 requires a damage in the badge of a pocket, which the game never shows

- **Place:** `foundations/decisions.md:13738`, third sentence of the binding part: "The badge of a piece kept piece by piece in the main hand or in a pocket gives its damage beside its wear (D-467)." Quoted in `tests/view/hand-piece-words.test.mjs:19`.
- **What is wrong:** no piece in a pocket has a damage to give. The code says so: `pocketEntries` in `src/browser/view/gear-lines.ts` writes a pocket's piece with `usesWords`, "„toporek pod ręką (Toporek — 24/30 użyć)”", and its comment says "Of the kinds kept piece by piece the data fit tools alone into a pocket". D-467, which the sentence cites, says the same: a hatchet of a pocket stands "as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”". The author's own picture `wyposazenie-phone.png` shows „toporek pod ręką (Toporek — 30/30 użyć)”.
- **Why it matters:** D-930 is a new entry, and it asks of the code what the code does not do and D-467 excludes. A later agent who holds a change to D-930 would call the right badge wrong. The base sentence in D-311, "The badge of a piece kept piece by piece gives its damage beside its wear", was already loose. The change rewrote it and names the pocket, so the false part is now explicit. The task did not ask for these words.
- **Unchecked part:** no test holds "in a pocket gives its damage", and *Verification* does not name it as unchecked. It lists only "a club in the main hand". The test at `item-badges.test.mjs` for the hatchet holds the opposite.
- **Grade:** Important by section 3 of the review method: the change's files fail to do what an entry it writes requires.
- **A fix that would do:** let the sentence speak of the weapon of the main hand alone, and of a tool in a pocket by the uses it has left (D-467); change the `decision:` line of the test with it.
- **Slice:** none; the change has no slices.

## Minor

1. **Three of the five spells of a fight have no test that keeps the weapon in the hand.** Place: `tests/view/scene-fight-clothes.test.mjs`, test "the weapon stays in the hand in every turn whose movement leaves the hand free", which goes through `kick`, `spark` and `gust`. D-832 says "A hand that casts a spell in a fight … counts as free, so the weapon stays in it", and its *Verification* names "the weapon in the hand at a spell of a fight" as tested. Evidence: I set `weaponHand` to `"busy"` and removed `weapon` from every image of `WHIRLS`, `HURLS_FIRE` and `FREEZES` („Zawierucha”, „Żar”, „Szron”) in the built data; 1008 tests of the scene, the fight, the movements, the coverage and the drawings page passed, `weapon-hand.test.mjs` among them. The shipped data are right. One loop over the actions of a fight that cast would hold all five.
2. **The styleguide and the scene skill state a rule wider than the game keeps.** Places: `guidelines/styleguide-browser-view.md:1911`, "na obrazie pod ograniczeniem ruchu widać co najmniej połowę jej rysunku", said of every movement with the hand free; `.claude/skills/loop2-scene-art/SKILL.md` and its copy in `.agents/`, section "The weapon hand of a movement", which gives the same rule and then the ready frames. The task excepts the last two frames of the craftsman's dying, and `tests/ready-hands.test.mjs` leaves them out. Neither text names the exception, so a reader may take the craftsman's death for a fault.
3. **A sentence of D-832 lost its punctuation.** Place: `foundations/decisions.md:14962`, *Rejected*: "for the pieces of a broken weapon for how long the hand stays empty and for the face: unknown". A comma is missing after "weapon".
4. **The new test file is in no recipe of the testing guidelines.** Place: `guidelines/testing.md`, *Files* of "integration test" and "Where in code". They list the other tests beside it that read the materials of the figures (`tests/mage-sprites.test.mjs`, `tests/craftsman-sprites.test.mjs`) and not `tests/ready-hands.test.mjs`. The gate runs it all the same.
5. **The names of the directions of a held thing now stand in a fourth file.** Place: `src/browser/sim/data/ready-hands.ts:20-25`, which repeats `HANGS`, `AHEAD`, `BACK`, `DOWN_AHEAD`, `UP_BEHIND` and `DOWN_BEHIND` from `movements-branches.ts`, `movements-doings.ts` and `movements-fight.ts`; the change also adds `AHEAD` and `DOWN_BEHIND` to the last and `UP_AHEAD` and `DOWN_BEHIND` to the first. The three files already import `AT_SIDE` from the new one, so one place could hold them all. Likewise `handPoint` in `tests/view/weapon-hand.test.mjs` writes again the table of quarter turns that `turned` in `tests/view/figure-pixels.mjs` holds. Structure below the threshold of size.

## Out of scope

none

## Declined to judge

- The cut badge „Eksploruj” at the right edge of the scene: the task puts it out of scope.
- The bend sheets, which nothing of the task removes: a line of its own on the list of tasks.
- Whether the drawings please: the task leaves that to Mariusz, in the game.

## Parts neither checked nor named

- D-930, "[a piece] in a pocket gives its damage beside its wear": no invariant, no test, no mention (finding 1).

Every other binding part that the range alters has a test, an invariant or a mention:

- **D-540:** `weapon-hand.test.mjs`, `ready-hands.test.mjs`, `scene-figure.test.mjs`, `worn-layers.test.mjs`, `scene-fight-clothes.test.mjs`.
- **D-720:** „Idź” in `doing-movements.test.mjs`; that a free hand holds no thing of the movement in `weapon-hand.test.mjs`.
- **D-445:** `character-screen.test.mjs`, `standing-figure.test.mjs`.
- **D-711:** `scene-pictures.test.mjs`.
- **D-832:** break, throw and spell in `scene-fight-clothes.test.mjs` and `scene-fight-frame.test.mjs`, the spell in part (Minor 1).
- **D-311 and the rest of D-930:** `item-badges.test.mjs`, `world-goods.test.mjs`; the width is named as unchecked.
- **scene-picture-coverage**, the one changed invariant: every weapon of `ITEMS` has a row of its own drawings, in `held-things.test.mjs` and `fight-coverage.test.mjs`.

## Against the task

- **Point 1:** met. Every place of a character's picture goes through `StandingFigure` with the whole gear; the mage of the tutorial and the met archetype get none.
- **Point 2:** met. I compared the value of `weaponHand` in every movement with the table; all agree.
- **Point 3:** met, by the code of `wornAt`, `changedBy` and `broken`, by four tests and by the picture of the thrown spear.
- **Point 4:** met. No file of `assets/` and no body pose changed. The thrown weapon in the first image of „Rzuć” points another way than before; the task leaves the setting of the weapon to the maker, and the report names it.
- **Point 5:** met, in words and in order.
- **Point 6:** met. My count of visible pixels agrees with the two stills changed: „Kopnij” of the craftsman 6 to 56 pixels of the shield, „Załóż” of the mage 2 to 27. In „Załataj” no image shows more than 3 pixels of the leggings. In „Kopnij w łapę” and „Szron” the other images show no kick at a paw and no hand on the ground, so leaving them is right.
- **Point 7:** met.
- **Point 8:** met; both copies of the skill are the same byte for byte.
- **Point 9:** met, save finding 1. The four settlements stand where the task sends them.
- **The figure without a weapon** is the same as before, save the two stills. The box of 32 × 34 px holds every weapon in standing.
- **„Uderz”**, which the task lets fall short of the half, shows more than half of every weapon in its still image, in every outfit.
- **Reserved choices:** none taken. Trust boundary and irreversible operation: none touched.
- **The author's own-work check and walk:** they follow the requirements of the task, and each case left unchecked has its reason. No screenshot stands among the commits.

## Structure

- `change_file_sizes.py`: 49 files, 37936 lines before and 39149 after. The largest growth in code: `ready-hands.ts` new with 141, `movements-fight.ts` 429 to 490, `scene-figure.ts` 272 to 331, `worn-layers.ts` 84 to 124, `standing-strip.ts` 114 to 149.
- The run of the rule of size on the head names 0 functions and files over a threshold in 984 files, so I made none on the base. No code moved because of a threshold.

## Checks

- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py f8dab978 366b6b90` — exit 0.
- `node scripts/build.mjs` in worktrees of the head and of the base — exit 0 each.
- `node tests/quality/eslint-size-rules.mjs` on the head — exit 0. This is the run the size test reads; I did not run its Python wrapper.
- Through the shared queue, `node --test --test-concurrency=2` on 16 files: `tests/ready-hands.test.mjs` and, in `tests/view/`, weapon-hand, worn-layers, standing-figure, scene-fight-clothes, scene-fight-frame, scene-figure, item-badges, world-goods, scene-pictures, scene-turn-looks, fight-coverage, held-things, fight-movements, drawings-page and drawings-list — exit 0, 223 of 223 pass.
- The broken data of Minor 1: these lines appended to `dist/browser/sim/data/movements-fight.js` of the head's worktree, then `node --test` on `tests/view/*fight*`, `weapon-hand`, `scene*`, `drawings*`, `*coverage*`, `*movements*` and `h*` — 1008 pass, 0 fail, where a failure was due. A first try at this broke the file's syntax and says nothing.

```js
for (const m of [WHIRLS, HURLS_FIRE, FREEZES]) { m.weaponHand = "busy"; for (const i of m.images) delete i.weapon; }
```

- A script of my own compared the layers of both characters without a weapon, in the starting clothes and three full outfits, both ways, between the base and the head: 2848 the same. The one difference is the thrown weapon in image 0 of „Rzuć”. Of the numbers of the still image only `putOn` 2 to 1 and `kick` 1 to 0 changed.
- A script of my own drew the still image of every movement with the hand free (spear and club, full outfit), every ready frame (spear, club, fang knife), every image of four of the five movements of point 6 („Szron” by its still and a count) and „Rzuć” with every weapon. I looked at them: no weapon lies on a face or a beard, under the ground or off the hand.
- Four of the author's pictures, looked at: the card at 360 px, Siedziba on a computer, Siedziba and Postać at 360 px, the thrown spear. They agree with the report. I downloaded a fifth, Postać on a computer, and did not look at it.

**Not run:**

- The game in a browser. I judged from the author's pictures, the code and my own drawings, so the 360 px card and the change of the picture at „Zdejmij” rest on the author's walk and the tests.
- The full gate: the handoff forbids it, and the CI run is the gate.
- Mutation testing of `simulation`: only data without logic changed there, which `guidelines/testing.md` lets skip.

**Long checks:** none ran longer than 15 minutes.

## Reaches beyond the dispatch

- `the user's rules before a script` and `git.md`: the user's rules before a script and a worktree.
- The repository `mariusznazar/screenshots` at the commit the author's report names: five pictures.

## Working copies

All stood in `.runs/review-whole/`: the worktrees `head` and `base`, each with a link to `node_modules`, the two scripts, their pictures, the downloaded screenshots, the diffs and the index of decisions. All removed, the links first; the reviewed worktree's `node_modules` is whole.

## Unread material

- Decisions of the index of my selection read whole: 8 — D-467, D-540, D-550, D-600, D-711, D-720, D-832, D-930. The longest lines of D-467, D-600 and D-720 were cut at 2200 to 2600 characters in my reading.
- Read in their binding part and *Verification*, without *Rationale* and *Rejected*: D-190, D-272, D-389, D-415, D-445, D-446, D-554, D-710, D-774, D-830, D-831. Of D-311 and D-457 I read the changed passages in the diff.
- The index of the selection (70 decisions in full, 457 by heading) I did not read through. I searched its headings by the words hand, weapon, figure and gear, and read the decisions the task names. Another decision that bears on the change could have escaped this.
- `guidelines/styleguide-browser-view.md`: not read whole. I read "The drawings page", the changed lines and the list of its headings.
- `.claude/skills/loop2-scene-art/SKILL.md`: the changed passages alone.
- `foundations/invariants.md`, `part_map.md` and `glossary.md`: the entry scene-picture-coverage and the changed line of the map; no entry of the glossary.
- Read whole: `coding.md`, `coding-browser-module.md`, `testing.md`; `coding-content-data.md` without the rows of its table of files.

## Searches not found or unclear

none

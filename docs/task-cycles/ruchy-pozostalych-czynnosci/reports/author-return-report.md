# Report of the return step — ruchy-pozostalych-czynnosci

- **Status:** done
- **Commit:** efd4d5cc on top of 5ddc963d; three files of comments and instructions, no behaviour. Tree clean.

## Compared with the code at 5ddc963d

No foundation entry changed: each of these matches.

| Entry | What I compared |
|---|---|
| D-720 (written here) | movements and things of the 21 actions, `faces` of the places, walking in place, the one exception „Opatrz”; its *Verification* names the tests that exist; its pair of examples stays, since a hammer in another colour has a file of its own and no test catches it |
| `scene-picture-coverage` (written here) | the two tests of `doing-movements.test.mjs`; since 5ddc963d the held thing is compared by its picture file, as "names a held thing" asks |
| D-373, D-318 (changed here) | the smaller flame and the places, which the change leaves as they were; the movement in place at „Wytwórz” and „Opatrz” |
| D-317, D-319, D-710, D-711 | the image under reduced motion, the walk of 640 ms, the rhythm, whole pixels and quarter turns, „Załóż” played once |
| D-18, D-271, D-316, D-322, D-349, D-364, D-415, D-600 | new movements by data alone, own drawings from files, the facing before a creature, the drawings page |
| D-445 | its *Rejected* speaks of a mage walking in place as unchecked; it is the reasoning of that day and stays |
| Part map: `browser-view`, `simulation` | the new files are claimed; the foundation check reports none |

No new fact from outside the product, no new word that needs a glossary entry, and no choice that binds after the merge without a place.

**One thing to know about D-720.** It says "The prop is held in the hand". After the two looks, „Załóż” ends with the belt round the waist, and at „Wytwórz — ognisko” the laid stones lie at the hand on the ground. In the code both are the thing of a hand, and the sentence, an accepted settlement, is set against things that stand beside the character, so I read it as holding and did not reword it.

## What no longer matched, corrected

The second drawing of a held thing, `slanted`, was described only as the thing pointing half way between down and forward. Since the looks it also shows another state: the belt worn, the branch not lit, the block being struck, the ring with more stones. Corrected in:

- `src/browser/sim/data/figures.ts`, the comments of `HeldThing`;
- `src/browser/sim/data/things-doings.ts`, the comment of the file;
- `.claude/skills/loop2-scene-art/SKILL.md`, "A thing in a hand".

**Searches:** `slanted`, `movements-doings`, `things-doings`, `movement-legs`, `DOING_`, "held thing", „rzecz w ręce”, "no movement", "no motion", „bez ruchu”, "right edge", "facing", "walk in place", over the foundation, guidelines, skills and code. Nothing else said the old thing.

## Entries, one sentence each

- **D-720**, projected, with rows 1, 2 and 3. EN: outside a fight each action has a movement and a held thing of its own, faces its campfire or the edge, and walks on in place at the edge. PL: poza walką każda czynność ma własny ruch i własną rzecz w ręce, postać stoi przodem do ogniska albo do brzegu, a przy brzegu idzie dalej w miejscu. The pair of examples was added by me, so the entry is also `the cycle's`:
  - complies: a new action at a furnace, at which the character stands bent and works a bellows with both hands
  - violates: a new action whose held thing is the hammer of „Wytwórz” in another colour
- **`scene-picture-coverage`**, projected. EN: every such action names a movement and a held thing that no other names. PL: każda taka czynność ma ruch i rzecz, których nie ma żadna inna.
- **D-373**, projected; **D-318**, projected, *Rationale* and *Rejected* only.

## Checks on efd4d5cc

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test` on doing-movements, scene-figure, scene-pictures, icons | 0 |
| eslint, prettier on `src/browser/sim/data` | 0 |
| `foundation_check.py`, `check_instructions.py` | 0 errors each |

Not run: the full gate (CI); the rest was not repeated, since only comments and a skill's text changed.

No working copies were made. The two earlier reports now hold the two sections asked for.

## Unread material

Of the decisions named above, other than D-720, D-317, D-318, D-364, D-373, D-445, D-710 and D-711, I read the binding sentences and at most the start of the *Verification*, not the *Rationale* and *Rejected*. Of `guidelines/styleguide-browser-view.md` and the skill I read the passages the searches found. Otherwise none.

## Searches not found or unclear

none

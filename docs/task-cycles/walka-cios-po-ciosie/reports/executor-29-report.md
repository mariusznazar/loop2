# Report - executor of slice 29

**Status:** done

## Files and commits

Commit `fb37e297` "docs: :memo: say in the styleguide and the scene-art skill how the new fight shows and how to add to it" (185 lines added, 34 removed).

- `guidelines/styleguide-browser-view.md` (25 lines changed, additions and removals together): the times of the scene and their files, the new ones among them; the section "The screen of a map run": D-830 to D-835 in Decision, fight and camera files in "Plik", the layers with spells, signs, held things and broken halves, new rules on the fight, the camera, the badge that waits (with the flying icon and plaques) and no shaking; the met archetype no longer compared with a departing creature.
- `.claude/skills/loop2-scene-art/SKILL.md` and `.agents/skills/loop2-scene-art/SKILL.md` (97 lines changed each, equal to a byte): `movements-fight.ts`, the state `readiness`, `targetInHand`, new sections on a movement of a fight, an animal (movement, pose, new creature), a weapon, a spell and a sign; the passage on `CREATURE_FIGURES` removed; the drawings page names its rows of creatures, spells, signs and weapons.
- `README.md`: unchanged. The handoff says its part is done, and the search below finds no scuffle there; line 32 names the new pictures.

## Checks

- `python -B .the-way/instruction-files/check_instructions.py` - exit 0 (0 error, 0 warn, 131 info).
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'CREATURE_FIGURES|szamotanin|trial\s+movement|scuffle'` - one match, `foundations/decisions.md:14497`, in *Rejected* of a decision ("the scuffle under a cloud of dust, as before"): it speaks of a rejected way, not of the scene as it is.
- `python -B .the-way/elements/common/foundation_check.py` - exit 0, "0 errors".
- `git diff --no-index .claude/skills/loop2-scene-art .agents/skills/loop2-scene-art` - prints nothing, exit 0.
- `npx prettier --check` on the three changed files - exit 0.
- Not run: tests, typecheck and build (no code changed, and the slice's Checks name none); the full gate (CI on the request).

## Own-work check

Requirement most likely unmet: "the texts describe the present state, with the values that stand in the code". Check: a script over the added lines, resolving every backticked repository path and identifier against the files of `src` and `tests` - exit 0, none missing. The values (1.28, 400 ms, 3 flashes a second, sheet cell sizes) were read from `scene-closer-view.ts`, `scene-fight-plan.ts` and `fight-effects.ts`. The check does not test the sense of the sentences.

## Walk

The change alters no behaviour a user sees in the running product: it changes guidelines and skill text only.

## Choices

- The reason of the rule "Obraz sceny nie trzęsie się przy ciosach": the task and spec give none, and every rule of that list carries one. Written "cios czyta się z ruchu obu stron (D-833)", taken from D-833. Way rejected: a rule with no reason. If wrong: one clause to change.
- The fight rule of the styleguide points to D-830 to D-833 for what a turn holds instead of restating them. If wrong: a few sentences to add.
- The reason of the badge rule comes from the spec's rejected ways (spec, choice 8).

## Other places that state what changed

Searched: `plays\s+no\s+movement`, `reads\s+no\s+state`, `scene-timeline\.ts`, `stworzenie,\s+które\s+odchodzi`, `movements-gathering\.ts`, and the pattern of the Checks, over `git ls-files` without `.the-way` (the last search also without `foundations`). Found: the places changed above; the other hits state things that still hold (`src/browser/view/scene-host.ts:5`, the tables of exemplars in `guidelines/coding-content-data.md:51` and `guidelines/coding-browser-module.md:107`, the gathering rule of the styleguide). Nothing outside the slice's Change needs a change. No code taken over.

## Reaches beyond the dispatch

- `foundations/part_map.md`, the head of the file: the files of `browser-view`.
- The code under `src/browser/view/`, `src/browser/sim/data/`, `src/browser/drawings/` (in part) and the tests of `tests/view/` on fight, creatures and held things: the texts have to state what the code does, and the section names no code to read.
- The spec, a search for `shak|trzęs` (lines 25 and 253): the reason of the no-shaking rule.
- `.claude/skills/loop2-scene-art/grid.mjs`, its head: whether a whole sheet can be drawn as a grid.
- D-830, D-831, D-832, D-316: parts of them, for the rules of the fight.

## Working copies

`.runs/executor-29/` held three short scripts (the edit of the skill, a rewrap, the check of names); removed.

## Unread material

none

## Searches not found or unclear

- No reason for "the picture does not shake" in the task or spec (see Choices).

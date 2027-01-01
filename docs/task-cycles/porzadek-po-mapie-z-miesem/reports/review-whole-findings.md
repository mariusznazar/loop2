# Findings of the review of the whole change (13f3d5f404190ff2b7703785e08b33d9dfe9cbdb), in the reviewer's words

## Findings

### Critical

None.

### Important

1. **D-443 says the opposite of what the code now does, and nothing corrects it.** In scope, blocking; from commit `58beeb8ac`.
   - Place: `foundations/decisions.md`, D-443, against `src/browser/sim/action-targets.ts:36-58` and `src/browser/sim/data/actions.ts` (the row `feed`, `itemTargets: { property: "food", fedLists: true }`).
   - What is wrong: two binding sentences of D-443 stop being true. They are "the targets a verb takes follow from the properties of the items in the game's data" and "„Nakarm” takes its targets from the properties of the items". Before the change raw meat was a target because its item row held the property `animalFood`. Now the row of `meat` holds no such property, and it is a target only because `FED_GROUPS.lynxes.eats` lists it. The data of those fed are not items, as the same paragraph of D-443 says.
   - Why it matters: an agent that adds the next food of those fed and follows D-443 will put a mark back on the item row, which is the double record this task removes. A reviewer comparing a later change with D-443 would have to call the present code a violation. `tests/sim/saved-game-fed.test.mjs:304` still cites the false sentence on its `decision:` line, and the header of `tests/sim/action-targets.test.mjs` names the same rule as the source of its expectations.
   - Evidence: the sentences and the code quoted above. Both new tests of „Nakarm” in `tests/sim/action-targets.test.mjs` cite D-1091 alone, and the second proves that a thing with no food property becomes a target. The task asks for this behaviour (*To do*, point 2) and says under *Decisions in play* "Żadna się nie zmienia", without listing D-443, so the defect is one the task mandates. The author's report does not name it.
   - Way out: correct D-443 through the cycle's foundation step so that it says „Nakarm” takes the items that hold the property of a food and the things the lists of those fed name, and make the quotation in `saved-game-fed.test.mjs:304` follow. The code need not change.

### Minor

2. **The part of the feeding rule that lets other food feed them has no test, and a test's comment claims it has.** In scope.
   - Place: `tests/sim/fed.test.mjs`, the last test; `src/browser/sim/fed.ts:152`.
   - The comment says the test catches a rule "that warns where other food feeds them". Its cases return earlier, at `"asTheCharacter"` and at a map with no one fed. No case has a list that holds a carcass thing and another thing.
   - Evidence: in the mutation run `every` turned into `some`, and the whole line turned into `if (false)`, both survive; `return true` of that line has no coverage. It is the condition "eat only things that come from a carcass" of D-1331. No game data reach it today, so the game is right. A case that lays `berry` on the list of the lynxes, as the neighbouring test lays `stick`, would close it.
3. **Two comments were left unwrapped after the edit.** In scope.
   - Place: `src/browser/sim/action-targets.ts:50` (one line of about 160 characters in a block wrapped at 100) and `src/browser/sim/data/items.ts`, the comment over `TargetProperty` ("carcass, gives the dressing its targets. `food`, `fuel`" breaks in mid-line).
   - Prettier does not touch comments, so no check reports it.
4. **The comment over `itemTargets` in the type `ActionDef` still says the targets are only the items whose row holds the property.** In scope.
   - Place: `src/browser/sim/data/actions.ts:80-84`, "so the targets are the items whose row holds it".
   - The comment of the field `fedLists` just under it says otherwise, so a reader is corrected at once.


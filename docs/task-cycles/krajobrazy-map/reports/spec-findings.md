# Findings of the review of the spec (reviewer's words)

## Findings

### 1. The room is for six props; the rule is now seven places, with an exception the spec does not have

Kind: contradiction with the requester's rule, as the orchestrator corrected it during this review (same source, 2026-12-23): each of the seven resources gets a place of its own, not overlapping the others, none farther than line 122; at most six things stand on a map at once; the props are not added; where seven places do not fit a landscape, the landscape is not rebuilt for it and the description of the request says so.

Where: *Goals and non-goals* ("room for up to six resource props"), decision 4 rule 1 ("the fire and six props side by side (206 of 304 columns)"), the entry D-622 ("the room for up to six props"), and the list of texts for the styleguide ("the room for props").

Why it matters: D-622 and the styleguide would record the wrong number, and the later task would read it as binding. The exception is missing too: decision 4 makes the room a test every layout must pass, so a builder whose landscape fails it would redraw the landscape, which the correction says not to do.

The room itself need not change. Seven props of the widest size and the fire take 32 + 7 × 29 = 235 of its 304 columns. With today's fire and three props left where they are, the free stretches of the room are 24, 28, 22, 96 and 39 columns wide, which hold exactly four more places of 29 columns, so seven in all. There is no spare place at that width: a layout that gives up part of columns 156–252 or 281–320 loses one.

To settle in the spec: the number seven in the four places above, and what the test does where a layout cannot keep the room — which rule yields, and that the request names that landscape. Rules 2 and 3 (nothing in front of props, nothing over the specks) come from the task and do not yield.

### 2. The spec treats the drawings page as possibly absent, but part of it stands in the base and reads the data the spec reshapes

Kind: a place where the builder would have to guess.

Where: *Constraints* ("`task/strona-przegladu-rysunkow` may merge first"), decision 13 ("If it is not: the place of variants is made as that task describes"), *Dependent parts* ("the page needs task 2"), and the table of units, which has no unit of the page.

What is there: the handoff says that branch merges first. The base already holds D-600, D-601, the invariant `application-build-drawings`, `src/browser/drawings/drawings-list.ts` and `tests/view/drawings-list.test.mjs`. That file reads each entry of `SCENE_LANDSCAPES` as one drawable landscape with `name`, `treePictures`, `trees` and `snow` (`landscapeGroup`, `landscapeCell`, `variantLandscapeCell`). Decision 2 splits such an entry into a kind and separate layouts. So the first part of the work, the data with the forest and one ravine, already breaks the compiling of that file or its test, before any part that "needs task 2".

The question: does the part that reshapes the data also adapt `drawings-list.ts` and its test, and is the branch "if it is not merged" still a way to build? The answer changes the first slice. A builder who follows the second branch would also make `assets/sprite-variants/` with a README of its own, while the other branch already holds one at commit 2a75db40 or later.

Suggested: state that the other task merges first, name the page's list as a unit that changes with the data, and drop the second branch or keep it as one sentence for the case that the order changes.

### 3. The rule of the scene's layers in the styleguide is not among the texts to change

Kind: a requirement dropped (To do 20: the styleguide speaks of the landscapes, the light and the weather of the map).

Where: "Texts that go with them" names the bullets on the tint, the frost and the still picture. It leaves out the bullet "Warstwy sceny od dołu" in `guidelines/styleguide-browser-view.md`, section *The screen of a map run*. That bullet fixes the order: sky, snow and trees, then props and figures, then fog, glow and blur, then the tint, the cold layer, the frost and the specks.

Why it matters: decisions 2 and 8 change that order. Far strips lie under the ground, marks on it, bands of mist between the landscape and the props, and grains over the characters. Check 3 of the skill `loop2-scene-art` sends its reader to this very bullet for the order of the layers, so a stale one gives later work a wrong stack. The bullet on the glow of Otulina ("w świetle i odcieniu sceny") and the section's Good and Bad examples also name the tint that goes.

Suggested: add the layers bullet, with the place of each new layer, and these mentions of the tint.

Answers of the orchestrator to the reviewer's unclear items: today's three props keep their places (this task moves and adds no prop). The other task's request merges into main first (requester's instruction at start), so the spec builds on it; one sentence for the other order is enough.

Reviewer's note, no finding (the builder may settle it): the reach of shadows needs a floor where a kind has no standing things or walls (`fitShadows` in `src/browser/view/stage-light.ts`).

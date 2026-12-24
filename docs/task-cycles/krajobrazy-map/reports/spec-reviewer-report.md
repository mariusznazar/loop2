PASS

# Review of the revision of the spec

Compared: `spec.md` with `spec-reviewed.md`, for the three findings in `reports/spec-findings.md`. The first line of this file is the verdict on the revision. The first review, whose verdict was FAIL, follows below unchanged.

## The earlier findings

1. **Seven places and the exception: resolved.** The number stands in the goals, decision 4 rule 1, D-622 and the texts for the styleguide. The counts of the free stretches are right with today's three props kept. The exception says which rule yields (rule 1 alone), how the check passes such a layout and that the request names it. The rules on what stands in front of the props and on the specks do not yield. That only a wall can need the exception follows from rules 2 and 3.
2. **The drawings page: resolved.** The spec states that the other task merges first and what of it the base holds. `drawings-list.ts` and its test are a unit, and they change in the same step as the data. One sentence is left for another order of merges, and it forbids a second place of variants.
3. **The layers in the styleguide: resolved.** The new order agrees with the order of the things in `sceneAt`, with the frost under the specks in `stage-overlay.ts` and with decisions 2 and 8. The bullets that name the tint, the examples and the two other places of the styleguide are listed.

## What the revision broke

Nothing that would make the build go wrong. The revised rule 2 still fits rule 1: where a creature runs in through columns 320–335, a wall there now has to stand behind its line.

## Notes, no finding

- **The floor of the shadows.** Decision 6 took "never less than to line 122" from my note, and that line is a little too near. The sun throws shadows away from the viewer, so the shadow of the bush, which stands on line 122, reaches about line 118 (reckoned from `SUN` in `stage-light.ts` and the 27 rows of the bush, not measured). A box that ends at line 122 would cut its tip on a layout with neither standing things nor walls. The builder should set the floor past the shadow of the farthest prop.
- **Variants "in motion".** Decision 13 says that Mariusz sees the variants "in motion as far as their light and weather move", and also that a background stands with its weather as under reduced motion. So a cell of the forest does not move. Nothing is lost today, since „Las” has the weather pogodnie, in which nothing moves.

## This review's reading

Read whole: `reports/spec-findings.md` and the difference between the two versions of the spec; the unchanged text was read in the first review. No new file of the product was opened. **Unread material:** none of what this dispatch names; that of the first review stands as listed below. **Searches not found or unclear:** none. No test, build or browser was run and no working copy was made.

---

# The first review (verdict: FAIL)

# Review of the spec — krajobrazy-map

Reviewed: `.runs/task-cycles/krajobrazy-map/spec.md` against `task.md`, base and head 62c32fa55eb12be04087dfd74cec1854e74ebec9. Three findings. None touches the shape of the data, the light or the weather; each is mended in the text of the spec. The rest of the spec holds against the task and the entries I read.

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

## Note, no finding

Decision 2 lets the standing things and the walls be empty, and decision 6 counts the reach of shadows from them. A ridge may well have neither. Today's code takes the least of the trees' lines (`fitShadows` in `src/browser/view/stage-light.ts`), which for an empty list is Infinity. The props still throw shadows there, so the reach needs a floor, for example the farthest prop's line. The builder can settle this alone.

## What I checked and found to hold

- The forest of today against decision 4: 22 trees, the nearest on line 119, none outside the frame and none over the area of the specks, at both scales (boxes, by the probe).
- The numbers of decision 9: the outline keeps 3:1 from luminance 0.266 up, the fill up to 0.284, so together they cover every ground.
- `maps.ts` holds 658 lines of code, as the spec says.
- The four passages quoted from commits 15e2c765, f5d7ef32, 810400e5 and 359f0454 stand in them.
- Scene time runs only while the map run goes on and is counted from the clock, and a map run that goes on already asks for frames (`createReadings` in `scene-host.ts`, `moves` in `scene-timeline.ts`), as decision 8 says.
- The maps with falling snow in the task's first table are at 7 °C or less in the data.

## Probe

`node reports/spec-reviewer-check.mjs`, with its path written in full, run from the root of the worktree. It reads the source files and writes nothing. It gives the free stretches of the room, the forest against the boxes, the contrast limits and the count of lines. No test, build or browser was run.

## Reaches

- `src/browser/view/`: `scene-depth.ts`, `stage.ts`, `stage-landscape.ts`, `stage-light.ts`, `stage-camera.ts`, `stage-finish.ts`, `stage-overlay.ts`, `stage-things.ts`, `scene-look.ts`, `scene-pictures.ts`, `scene-host.ts`, `scene-timeline.ts`, whole; matching lines of `scene-moments.ts`, `scene-picture.ts`, `scene-view.tsx`, `run-screen.tsx`, `run-entry.ts`, `app.ts` and `src/browser/main.ts` — to test the spec's claims on the code.
- `src/browser/sim/data/`: `scene.ts` and `scene-landscape.ts` whole, `maps.ts` lines 1–330 and the identifiers, names and temperatures of its rows — places of props, composing of rungs, the 7 °C rule.
- `src/browser/drawings/drawings-list.ts` whole — finding 2.
- `scripts/forest-scene.mjs`, `tests/view/scene-landscape.test.mjs`, `tests/view/scene-frost-contrast.test.mjs` whole; the head of `tests/sim/content-identifiers.test.mjs`; the `--scene-*` tokens of `src/browser/tokens.css`.
- `.claude/skills/loop2-scene-art/SKILL.md` — the order of layers its third check relies on.
- `foundations/decisions.md`, a search for other entries that name the tint, the forest or the still picture: D-272, D-365 and D-389 name them, and only D-365, which the spec lists, needs a change. Those lines alone were read, not the entries whole.
- The worktree `strona-przegladu-rysunkow`, read only: its log, the names of its files in `src/browser/drawings/` and `assets/sprite-variants/README.md` — finding 2.
- `cycle.md` of the record directory, which the handoff keeps from the reviewer: I read it whole before the handoff existed. My first read of the handoff found no file, and I looked in the record for the reason; the handoff was written at 14:43:37. It showed me the orchestrator's table of events and questions, with the note that the designer read two guidelines in part. I did not open the designer's handoff or report.

**Unread material:**

- `guidelines/testing.md`: read *When to read*, the start of *Levels*, *Rules* up to *Trust boundaries*, and *Test files in the gate*; the table of *Trust boundaries* in part and with long rows cut; of the recipes only the lines that name pictures or the forest. Not read: *AI in tests*, *Mutation testing*, *Flaky tests*, *Register of flaky tests*, *Tests on a document imitation*, *Not tested on purpose*, *Examples*.
- `guidelines/styleguide-browser-view.md`: read *No value in place of a design token*, *Every value with its source*, *A change is checked in both layouts*, *The screen of a map run*, and the start of *Contrast of every pair*; the rest was only searched for words of the scene.
- `guidelines/coding-browser-module.md`: the rules and examples, with very long lines cut; the table of files only at its start.
- `guidelines/coding.md`: from *Kinds of code* to the end; the opening only in part.
- Everything else the handoff names was read whole.

**Searches not found or unclear:**

- The handoff was not at its path when I was started; it appeared about a minute later.
- The correction to seven places does not say whether today's three props keep their places. Finding 1 counts with them kept, as the spec has them.
- Whether `task/strona-przegladu-rysunkow` is certain to merge first: the handoff says it does, the task leaves both orders open.

**Working copies:** `.runs/spec-reviewer/` held extracts of the foundation and the probe. The probe was moved to `reports/spec-reviewer-check.mjs` and the directory was removed. No worktree, clone or screenshot was made.

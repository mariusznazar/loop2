# Report — designer of the spec

Status: done
Spec: `.runs/task-cycles/ubrania-na-postaci/spec.md`

The spec was revised once after the review, for the three findings of `spec-findings.md`; the reviewed text stands in `spec-reviewed.md`.

## Changes after the review

1. **In a fight the dress follows the turn shown** (orchestrator's answer to finding 1). New decision 5a; decision 4's table, a goal, a constraint, tests 7 and 9, the entry of D-540 and *Left to the maker* follow it. The simulation gives the gear after each side's action beside the turns in the answer of `encounterTurns`; nothing enters the saved game, a turn's record or an event, and no rule changes. A table settles a change of the program, a turn passed over, a change of the pace, reduced motion, a load, no turns and the outcome.
2. **The dead character stays grey.** Decision 5 names the second change of the stage: a layer's card takes the grey of its figure. Test 10 holds it at the cards.
3. **D-446 and D-322** are among the changed entries, with one meaning each. I searched the foundation again for sentences about idle, running and dying sheets: D-540, D-550, D-389, D-445 (already listed) and D-710 (kept, with the reason) are the others. D-481, D-141, D-830, D-831 and D-532 are named as kept, since decision 5a stands on them.

Readings of mine in decision 5a the orchestrator may overturn, each one line to change: a broken shield goes at the end of the blow, as a broken weapon does today; a still picture under reduced motion shows what its step leaves; a turn passed over changes the clothes at its end; after a change of the program that goes back, the figure wears the earlier clothes again.

## Questions

None sent. Four readings I settled myself, each small and reversible; the orchestrator may overturn any:

1. *To do* 7, "strona przeglądu pokazuje każdą z siedmiu rzeczy … w każdym ich ruchu": a choice of outfit at the top of the page, not a cell for each outfit in every row (decision 9). A wrong reading costs added cells, from the same list of outfits.
2. The shield lies behind the far arm and behind what its hand holds (decisions 3 and 7). A wrong reading costs moving one entry of one list.
3. The figure's height does not follow the clothes: in 15 of the mage's 162 described images its feet stand one pixel higher in a kaftan (decision 3).
4. The finished sheets of standing, running, dying and parts leave `assets/sprites/`; the bend sheets stay (decision 1).

## Ways weighed

- **Files.** Chosen: for each layer one grid of frames × six depths and one row of parts, 44 files. Lost: a file for each sheet (88 files, each a risk to the whole scene under D-552); one row of all depths (6912 px wide for the craftsman); one atlas for each character (against settlement 1); only filled depths (the place of a depth would differ by layer).
- **Order.** Chosen: the data alone; the script writes each layer by itself and needs none. Lost: a copy in `parts.json`.
- **Clothes in a fight.** Chosen: the gear of each turn told by the simulation beside the turns. Lost: following the state (against *To do* 4); the gear or a mark of the break in a turn's record or event (the record is in the saved game, and D-481 excludes it); the view working it out (a blow that took no health may or may not have worn the shield, so the record cannot tell the break).
- **Outside the scene.** Chosen: one canvas strip composed once for each dress after all pictures of the archetype have loaded, moved by today's CSS. Lost: a stack of `img` or CSS backgrounds (half dressed while loading, seams at the portraits' fractional scales); an animation for each layer (drift); the scene's stage (a context for each picture, D-550).
- **Shield and carrier.** Chosen: a drawing for each character. Lost: one shared picture on a new point (a second way of laying a worn thing; the backs differ).
- **Reserved choices.** Checked `.the-way/project-level/technology/reserved_choices.md`: none arises; the canvas is the browser's own and adds no library.

## Measured

- Ranks of the parts over all ready frames (idle, run, death) of both figures, read through `readFigure`: far arm 0, far leg 1, near leg 2, torso 3, head 4 and near arm 5, save the craftsman, whose head and near arm take both 4 and 5. The table of depths rests on it.
- Described images: 162 for each character; the torso is the lowest part in 15 of the mage's, by 1 px, and in none of the craftsman's.
- 55 rows of described movements on the drawings page, 58 with the three ready motions.
- I did not repeat the task's check that layers divided by depth give zero differing pixels; I took it from the task.

## The four checks

1. Placeholders: none.
2. Contradictions: repeated after the revision, none found. Decision 5a against D-481 (no event and no record of a break): the gear is an answer the scene asks for, and stands in neither. Decision 6 against D-389 and D-445 ("CSS alone", "no loop of drawing"): the canvas is drawn at a change of the dress only and the frames move by CSS.
3. Scope: one change. The corrected comment in `movements-gathering.ts` is the human's addition to this cycle.
4. Two readings: those listed above, each settled in the spec.

## Reaches beyond the dispatch

- `src/browser/view/`: `stage-things.ts`, part of `stage-light.ts`, `scene-sheet.tsx`, `scene-sprite.ts`, `camp.tsx`, `tutorial-picture.tsx`, parts of `scene-archetype.ts`, `scene-fight-shown.ts`, `scene-host.ts`, `stage-landscape.ts` — how layers, frames and textures are drawn and who places a character.
- `src/browser/sim/`: `data/figure-parts.ts`, `data/gear.ts`, parts of `data/items.ts`, `data/scene.ts`, `data/held-things.ts`, `data/movements.ts`, `gear.ts` (what a death does to the gear).
- `src/browser/character-portrait.css`, parts of `run-screen.css`, `styles.css`, `character-screen.css`, `tokens.css` — scales and the animation.
- `tests/mage-sprites.test.mjs` whole; parts of `tests/view/scene-figure.test.mjs`, `scene-picture.test.mjs`, `tutorial-picture.test.mjs`; a search for the names of the finished sheets — what the change of files touches.
- `README.md`, the points on graphics and on the mage of parts.
- Request #241 on GitHub, for the reason of the present shape of the code, and D-425, for the limit of a file.

- For the revision: `src/browser/sim/combat.ts` and `worn.ts` whole, the resolving of a fight in `run.ts`, `game.ts` and `run-readouts.ts`, `scene-turn-looks.ts`, `scene-fight-plan.ts`, `scene-fight-frame.ts` and `scene-fight-shown.ts` whole, parts of `scene-memory.ts`, `stage-things.ts`, `saved-game.ts` and `tests/sim/encounter-turns.test.mjs`; D-141, D-147, D-322, D-446, D-481, D-532, D-540, D-550, D-711, D-830, D-831.

## Unread material

- `guidelines/testing.md`: read from *Where the expected value comes from* to *Behaviour, not implementation*, and *Tests on a document imitation*; the rest only by its headings.
- `guidelines/styleguide-browser-view.md`: read *The drawings page* and *The style of the mage and of the wolf*; of *No value in place of a design token*, *The screen of a map run* only the opening; *A picture of a character and the dot…*, *The screen Siedziba* and *The screen Postać* only single lines; the rest by its headings.
- `guidelines/coding.md`: read from *Linter* to *Recording a failure*, *Hiding a failure*, and from *Splitting a file along its parts* to the end; the rules between not read. Of its table of kinds, the rows of the first kinds only.
- `guidelines/coding-browser-module.md`: all but the rows of its table of files with the status `copy`.
- `src/browser/view/scene-timeline.ts` and the other code files named by the handoff were read whole; of `src/browser/drawings/`, `clip-rows.ts`, `drawings.tsx`, `drawings-foot.tsx`, `drawings.css` and `index.html` were not read, and `motion.ts` in part.

The maker has to read the guidelines whole before changing code.

## Searches not found or unclear

- The reason for the present shape of the portraits' and the band's code stands in no commit description I found beyond what D-389, D-445 and D-446 say; the spec leaves their outward form.
- No source says on which side of the arm the shield lies; settled above.

## Working copies

`.runs/designer/` held probe scripts, extracts of the foundation and one preview picture, and for the revision two scripts that edited the spec and this report; removed before each return.

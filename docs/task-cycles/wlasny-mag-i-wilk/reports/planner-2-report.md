# Report of the planner, phase 2

- **Status:** done with concerns
- **Plan:** `docs/task-cycles/wlasny-mag-i-wilk/plan-2.md`
- **Size report:** `docs/task-cycles/wlasny-mag-i-wilk/plan-2-size.md`
- **Base:** 8bc47261

## The plan in short

Five slices. 1: the style of the mage and the wolf in the style guide and the skill. 2: the foundation. 3: the mage in the game. 4: the wolf in the game. 5: the glow for each character, the credits, the comments. Slices 1 and 2 share no file and can be made side by side; 3, 4 and 5 follow in order.

The addition on the parallel cycle of the craftsman, the bear and the fox is met so: the commit of Slice 1 gives the styles and depends on nothing; the commit of Slice 3 gives the place and form of the mage's files, that of Slice 4 the wolf's. The plan states those places and forms already, so that cycle need not wait for the commits to know them.

## Checks

- `python -B .the-way/task-cycle/slice_size.py` on the plan: exit code 0, every slice fits; Slices 2, 3 and 5 fit by ranges of one file each. Slice 5 stands at 148 556 of 150 000 tokens, so nothing can be added to its reading.
- `.the-way` stands at the pinned commit; `origin/main` held nothing this branch lacks at the time of the fetch.
- The chosen figures were measured: all frames within the bounds of the spec; frame counts equal today's; no motion was added since the choice.
- Unchecked: no test, build, foundation check or browser was run. The commands in *Checks* of the slices were not tried.

## Concerns

1. Slices 3 and 4 change picture files and tests of `browser-view`, and Slice 3 a comment in `styles.css`, without the style guide in *Read*. The style guide and the testing guidelines together are over the reading limit. `AGENTS.md` asks for the style guide before a file of that part changes, and `product-guidelines/reading.md` for whole files. Proposed answer: accept, since these slices choose nothing of the look; the way out is to split each into a test slice and a file slice. This is for the orchestrator to settle in its review of the plan.
2. Named test files fail between commits: the glow test from Slice 3 to 5, the sheet measuring test from 3 to 4, the credits test from 4 to 5.
3. The task orders the change of the glow only by naming it in *To do* 6. The lying mage's box is about 10 px off with today's shared numbers; the new numbers follow the rule the view's comment states. The standing box differs by 1 to 3 px.
4. `task/ruch-osobno-od-rysunku` cuts new files from the pack's mage. If it merges first, one more slice is needed; the plan says which. The same holds for the night check after `task/krajobrazy-map`.
5. Slice 2 changes one sentence of the *Rationale* of D-315 that neither task nor spec names: its example of the mage's violet robe is no longer true. It can be dropped from the plan without other effect.
6. The task's words rest on answers of the day's advisor. Slice 2 tells its executor not to record them as the human's approval.

## Guidelines

- Missing: a description of the style of the scene's figures; Slice 1 writes it. Nothing found uncertain in the parts read.
- Order against the style guide's example (libraries, values, one screen, its states): the example is "not a rule"; there is no new library or token, so the plan goes texts, files, then the view's numbers and the states of the glow.

## Reaches beyond the dispatch

- Foundation: D-425, D-82, D-314, D-366 and D-373 (size, tests, other mentions of packs); `function-and-file-size`, `loop2-container-sprites`; `pixel-crawler-terms`, `lpc-wolf-licence`, `lpc-bears-deer-lions-licence`; the table of external partners.
- Code and tests: `src/browser/AGENTS.md`, `scene.ts`, `scene-timeline.ts`, `scene-picture.ts`, `credits.ts`, part of `styles.css`, both scripts of the mage, and the tests that hold them, because the numbers had to be compared.
- `README.md`, `loop2-play/SKILL.md` (headings and first lines), the skills of the foundation elements, `plan.md` and `plan-size.md` of phase 1, and the differences of the two parallel branches.

## Working copies

All stood in `.runs/planner-2/`: `dec.py`, `gen.py`, `p.py`, `d1.txt`, `d2.txt`, `d3.txt`, `m.png`, `b.png`, `sg.md`, `testing.md`. The directory was removed. `git fetch origin` moved remote references only.

**Unread material:**

- `guidelines/styleguide-browser-view.md`: read are about the first 59 of 220 thousand characters, the sections "Every value with its source", "A picture of a character and the dot before its line name no one", "The screen of a map run" and the examples; the rest was only searched for the mage, the wolf and the pictures. A rule in the unread part that bears on the credits section or on small pictures could be missed; Slices 1 and 5 read the file whole.
- `guidelines/testing.md`: read to the section on tests on a document imitation, then "Test files in the gate" and the recipe of the integration test; the other recipes, the examples and the list of places were not read whole.
- The glossary was only searched; no entry on drawings, variants or the mage was found there.

**Searches not found or unclear:** no glossary entry for a drawing or a variant; no place in the data that needs another number for the wolf.

**Open questions:** none that stops the work; concern 1 is for the orchestrator's review.

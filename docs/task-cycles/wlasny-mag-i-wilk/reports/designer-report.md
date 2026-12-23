# Report — spec designer

Status: done
Spec: `docs/task-cycles/wlasny-mag-i-wilk/spec.md`

## For the orchestrator

- **One agreement is still open, on purpose.** Decision 3 of the spec marks the form of the files of the mage's parts as provisional. No such file may be committed until the cycle of "ruch osobno od rysunku" has given the commit of its split into parts and the form has been compared with it. The wolves and drafts of the mages' look do not wait.
- **What to pass to that cycle:** decision 2 (six parts, pivots, hand points, neck, shoulder and hip points, three layers divided by gear place) and the proposed form in decision 3. The three layers go further than the addition to the handoff asked, so that session should see them before it fixes its split.
- **Order inside phase 1** is decision 8. The look at the page needs task 2's page on this branch, which is not there at fe5dce56.

## Questions sent and their answers

None sent. The task, the foundation and the addition to the handoff settle what the design needs. The one thing they leave open, the form of the parts' files, was handed over as an agreement to be made later, not as a question.

## Required, and what I assumed

Required by the task: three styles, the mage of parts, the wolf in ready frames, today's size within a few pixels, the fibre kaftan, the page's file form.

Assumed, each written into the spec as a decision with its cost:

- Frame sizes and frame counts stay today's (decision 6). The task allows others.
- A worn item hides the starting clothes of its gear place, besides being drawn over the body (decision 2). The task says it "covers" them; a cap cannot cover a wide hat otherwise.
- At least 5 rows of each leg stay visible in the standing frame. The number is mine, chosen so that leggings can be seen.
- The room left for a cap (4 pixels) and a carrier (8 pixels) is my number too.
- The chosen files keep today's file names (decision 4).

## Ways weighed

| Choice | Taken | Rejected, and why |
|---|---|---|
| How parts become what is seen | a script joins them before the commit | the game composes: four places to compose in, D-550, and the page needs frames anyway; frames first, parts cut out later: nothing drawn under an arm |
| Starting clothes | a layer of their own, by gear place | one layer with the body: a starting hat or robe would stick out from under an item |
| Source of a drawing | PNG layers, edited as text through `grid.mjs` | committed text grids: rejected in D-539; committed drawing code: pixels unreadable without running it |
| Place of the materials | `assets/sprite-sources/` | the variants' directory: an extra file stops the page; `assets/sprites/`: the build copies its pictures to players |
| Frame sizes and counts | today's | own for each variant: shared numbers of the scene change, and shorter loops stand still on the page |
| Crop of the small pictures | none needed, given bounds on the standing figure | a crop of its own: new numbers for the mage alone, with no gain |
| The script | a new command | widening the craftsman's: little is shared |

## The four checks

1. Placeholders or empty sections: none. The provisional form in decision 3 is a marked agreement with a condition for ending it, and the proposed form is written out.
2. Contradictions: none found between sections or with the entries I read. Two things worth the reviewer's eye: D-540's coming words say a worn item "covers" the starting clothes, which decision 2 meets by hiding them; and D-539 today speaks of an outfit's layers only, so it is widened in phase 2, while the materials already lie there on the unmerged branch.
3. Several independent changes: no. It is one change with a stop in the middle. Phase 2 needs a plan of its own after the human's answer.
4. Requirements readable two ways, settled: "a few pixels" of difference in size became ranges (decision 6); "the same thing in all variants" became the same garment drawn in each style's manner (decision 7); "a letter or a number" became numbers (decision 4).

## What was checked, and what was not

- Measured with `sheet-frames.mjs measure`: all sheets of today's mage and wolf, and the standing craftsman, bear and fox. I looked at the standing mage and the running wolf.
- The crop of the small pictures (about columns 11–52, rows 22–63) is my arithmetic from the values in `src/browser/tokens.css`; I did not see it in a browser.
- No test, no gate and no browser was run. That the bounds of decision 6 leave room for three clearly different styles is a judgement; nothing has been drawn.

## Reaches beyond the dispatch

- The document of "ruch osobno od rysunku", whole: allowed by the addition to the handoff.
- **`cycle.md` of this record: I read it, although the handoff says it is not mine to read.** I opened it in the same call as the handoff, before I had read that rule. Nothing in the spec rests on it.
- `src/browser/sim/data/scene.ts` (most of it), `gear.ts` and `items.ts` (the gear places and the kaftan), `src/browser/tokens.css` (the portrait values), `src/browser/view/scene-timeline.ts` (the badge and the glow): the numbers a variant must fit.
- `src/browser/drawings/drawings-list.ts` and `motion.ts`, whole: how the page places and times a variant.
- `scripts/craftsman-sprites.mjs`, `scripts/png-check.mjs`, `tests/craftsman-sprites.test.mjs`, and the messages of commits 40e63e19, e5036b73 and ead113e3: the existing join and the reason for its shape.
- `stage-puppet.ts` and `stage-poses.ts` in `a trial directory outside the repository`, read only: what a described movement asked of a mage of parts.
- `README.md` (the notes on the graphics, cut short), `Dockerfile`, `.dockerignore`, `.gitattributes`, the head of `grid.mjs` and of `png.mjs`: where files go and what the skill can already do.
- `.the-way/project-level/technology/reserved_choices.md`, the first 40 lines: the design adds no language, library, store, login or place to run.

**Unread material:**

- `guidelines/styleguide-browser-view.md`: read in part. I read its headings, part of the table of roles with long lines cut, and the sections "The screen of a map run", "The list of accounts" and "Examples". The other sections were not read; phase 1 changes no screen, and phase 2 changes this file.
- `guidelines/testing.md`: read in part. I read the rules up to the table of trust boundaries, then the sections from "Mutation testing" to the end, with long lines cut. The table "Levels", most of the table of trust boundaries and the section "AI in tests" were not read.
- `foundations/glossary.md`: searched for "variant", "sprite", "puppet" and "part" only, not read.
- `foundations/part_map.md`: read down to the table of external partners; the lists after it were not read.

**Searches not found or unclear:**

- The handoff file was missing at my first read and was there a moment later; the agent was dispatched before the file was written.
- `assets/sprite-variants/README.md` contradicts the reader on `variant.json` and on what a bad file stops, as the handoff warned; the spec follows the reader.
- `foundations/glossary.md` gave no term for a variant of a drawing, a part of a figure or a layer of clothing; the spec uses plain words and proposes no term.

## Working copies

`.runs/designer/` held only an extract of the foundation entries and eight preview pictures. It was removed: `.runs/designer`. No worktree or clone was made. The measurements can be repeated with `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprites/mage-idle.png#64` and the same command for the other sheets.

FAIL

# Review of the spec — Własny mag i wilk

Reviewed: `docs/task-cycles/wlasny-mag-i-wilk/spec.md`, against the frozen task, at fe5dce56. Three findings. The choice itself (a script joins the parts into finished sheets before the commit; today's frame and counts kept; no other crop) holds, and none of the findings asks for another design.

## Findings

### 1. The permanent test of phase 1 rests on requirements the foundation does not hold

- **Where:** decision 8, "Permanent test, `tests/mage-sprites.test.mjs`, written from decisions 2, 5 and 6"; *Foundation entries*, where phase 1 changes only the part map and every decision waits for phase 2.
- **Against:** D-82: the expectation of a test comes from the foundation, from a relation the code under test does not compute, or from a crash; "a requirement that only a document held has to be entered into the foundation before a test may expect it". `guidelines/testing.md`, "Where the expected value comes from", says the same.
- **What is affected:** two of the four groups of cases. That a worn item hides the *start* pieces of its gear place, and only those, is a rule only this spec holds. So are the size bounds of the mage (29–34 rows, 21–29 columns, the middle within one column of column 32). The order of parts, the placing of a pivot, the quarter turn and the comparison of committed files with the joined ones can be written out by hand as relations and need no entry. The line of feet and the place in the frame have a partial basis in D-271 and D-540.
- **Why it matters:** the builder must either write tests a reviewer has to refuse, or enter decisions the spec says to hold back until the human chooses.
- **What would settle it:** say which of the two holds. Either the cases with no source leave the permanent test in phase 1 (the bounds measured once with `sheet-frames.mjs measure`, as the spec already does for the wolves; the hiding rule tested from the phase 2 decision on), or the decision they need is entered in phase 1 and removed if the human keeps today's mage. The first is smaller.

### 2. The numbering of corrected versions breaks the shared number of a style

- **Where:** decision 4: "the wolf of a style carries the mage's number. A further version takes the next unused number, a corrected one included. A number is never used twice while the choice is open."
- **Against:** the task, *To do* 4: "Mag i wilk jednego stylu mają w podpisie ten sam numer albo tę samą literę"; *To do* 7 and Q15: a correction is one new version of one figure, set beside the old one.
- **Case:** the human asks for a correction of mage 1 alone. By the spec it becomes mage 4, while its wolf stays wolf 1, so one style has two numbers and there is no wolf 4. A later correction of wolf 1 becomes 4 or 5, and 4 would then suggest a pair with the corrected mage only by accident. The label is permanent, so a wrong guess cannot be repaired later.
- **Also open:** whether "a corrected one included" covers corrections made before the human has seen anything — after the look on the page, the night check or the independent review. The task has the agent improve a weak variant "zanim zobaczy go Mariusz", with no new version. Read literally, the spec gives each such correction a new number and keeps the weak drawing beside it.
- **What would settle it:** a form of label that keeps the style's number for a correction (for example `1b` and `1b-kaftan`; the reader takes letters, digits and hyphens), a new number only for a new style, and one sentence that a new label is due only once the variants have been shown to the human.

### 3. How a part is placed in a frame is not determined, and the recorded points may go unused

- **Where:** decision 2, *Points*, against decision 3, `frames.json`: it gives for each part "where its pivot stands in the 64 × 64 frame".
- **What is missing:** decision 2 records a pivot only for arms and legs. The torso has the points of the neck, shoulders and hips and the head has the pixel on the neck, but neither has a pivot, so the recipe has nothing to place them by.
- **What contradicts:** an arm's place can come from two sources, the pivot's place in the recipe and the torso's shoulder point, and the spec does not say which rules. If the recipe rules, as decision 3 reads, joining never uses the neck, shoulder and hip points. A wrong one then shows in no sheet, and the only refusal, "a missing or misplaced point", does not say what misplaced means.
- **Why it matters:** these points are what the task "ruch osobno od rysunku" will move this mage by. They would be handed over unchecked, and the error would show only there, on the drawing the human has already chosen.
- **What would settle it:** name the point each of the six parts is placed by, and say either that arms, legs and head are placed on the torso's points, with an optional whole-pixel shift in the recipe, or that the recipe places every part and the script compares it with the torso's points. Say what makes a point misplaced. This binds the meaning only; the form of the files stays open for the agreement with the other cycle.

## Checked and found in order

- The numbers of *Constraints* and decision 6 against the files: I measured today's mage and wolf sheets with `sheet-frames.mjs measure`. Sizes, frame counts, the line of feet and the full bend in the first frame of `bend` agree.
- The crops: `CHARACTER_FIGURE`, `CAMP.cell` and the `--portrait-*` and `--character-tile-*` tokens. A figure in columns 16–47 and rows 30–63 is whole in each of them, so "no other crop" holds.
- The places and labels against `scripts/drawing-variants.mjs`; the behaviour of a row against `src/browser/drawings/motion.ts`.
- The added requirement on parts: head, torso, two arms, two legs, hand point, pivots, no arm painted on the torso, the form agreed before it is written. The spec carries all of it, apart from finding 3.
- D-550, D-539, D-601, D-349, D-317 and the invariants named in the handoff; the joined sheets break none of them. The delay of the change of D-539 to phase 2 is sound, since nothing merges before the choice.
- `guidelines/styleguide-browser-view.md` and `guidelines/testing.md`, which the designer read in part: the styleguide holds nothing against the spec; testing gives finding 1.
- `grid.mjs` can carry a whole layer as text while the layer has at most 62 colours; it cannot put a cut cell back into a sheet.

## Reaches beyond the handoff

- D-82 in `foundations/decisions.md`: the source of a test's expectation, for finding 1.
- `scripts/drawing-variants.mjs`, `scripts/craftsman-sprites.mjs`, `tests/craftsman-sprites.test.mjs`, `scripts/png-check.mjs` (its beginning), `assets/sprite-variants/README.md`: what the variants and the new script must fit.
- `src/browser/drawings/drawings-list.ts`, `src/browser/drawings/motion.ts`, passages of `src/browser/sim/data/scene.ts`, `src/browser/sim/data/gear.ts` and `src/browser/tokens.css`: the numbers and gear places the spec names.
- `grid.mjs` and `image.mjs` of the skill `loop2-scene-art`; `tests/invariants/test_sprite_file_content.py`; lines of `README.md` that name scripts and sprites.

No test gate and no browser was run. My directory `.runs/spec-reviewer/` held one extraction script and its output, and was removed. No worktree or clone was made.

**Unread material:** `foundations/glossary.md`, named in the handoff, was only searched for the words of pictures, drawings, figures and gear, with the entries found read in part. Everything else the handoff names was read whole; of `foundations/decisions.md` and `foundations/invariants.md`, the named entries.

**Searches not found or unclear:** none

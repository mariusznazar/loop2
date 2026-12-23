# Findings of the review of the spec (the reviewer's words)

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


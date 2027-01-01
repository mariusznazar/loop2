# Report — return step

**Status:** done. Nothing to correct: no file changed, no commit. Head stays `74cc2f4ac5af656ca39db3b39aaa09ee6185580a`, worktree clean.

## Entries compared with the code

- Changed by the change: D-310, D-128, D-21, D-164 — they match. The test of the new sentence of D-310 carries its `decision:` line, and the unchecked part and pair the foundation step added to D-310's *Verification* are already gone.
- Named by the task: D-289, D-118, D-130, D-1471, D-1040 — they match. D-289's „nie znasz jeszcze celu” is narrowed for a journey by D-310 (`narrows D-289`).
- Found by search: D-830, D-835, D-1473, D-1472, the glossary entries Understanding and repertoire, the invariant journey-tiles — they match (for D-830 and D-835 see below).
- Part map: no file added, moved or removed; browser-view and simulation stay as described.

## D-830 and D-835 ("a return to the screen of the map run")

Left as they are. Both sentences stay true of a map run and neither says that a journey differs; their other sentences speak of "the scene" and "a fight" without naming the outing, and D-21 already applies D-830 to the clock of a journey. Naming the screen of a journey would widen two approved decisions that the task does not carry. Rejected way: add "or of the journey" to both sentences, and to the `decision:` lines that quote them (`tests/view/scene-fight-plan.test.mjs`, `scene-closer-view.test.mjs`, `scene-memory-fight.test.mjs`). Cost if wrong: a reader takes the behaviour after a return for one of a map run alone.

## Settlements written

- *Settlements to record*, row 1: a sentence of D-310 (written by the foundation step; the step of this report adds nothing).
- Missed row or projected entry: none found.
- Environment facts: none (the change rests on no outside source). Glossary: no new word ("journey lessons" and `OUTING_FIELDS` are names in code). Invariants: none written or taken away.
- Choices that bind after the merge: none gets a new entry. The one list of what the journeys teach stands in D-128; one place for land and distance, the list of lands in the data and the typed list of outing fields are held by the code, and the task says it needs no new decision, so they stay rows of the questions table.

## Parts and their checks:

D-310, the sentence added:
- an action other than „Wyczuj” that needs a known resource reads „nie ma go w odkrytym świecie” where none lies revealed — test `tests/view/journey-picks.test.mjs`, "in a journey a cell with no resource to take on a revealed tile says whether the player knows one" („Idź”, „Zbierz”, „Obchód”, „Przywołaj”; the extraction actions are not among its cases);
- a condition does the same — the same test („Tu leży”);
- one who knows none reads „nie znasz jeszcze celu” — the same test;
- „Wyczuj” is left out — test "in a journey „Wyczuj” stays open for a thing not yet seen", same file.

D-128, the sentence altered (as the review of the second fix found them, `reports/review-whole-second-fix-report.md`):
- has no revealing event in the data — `tests/sim/data.test.mjs` (`walkToCamp`);
- stands on the list of what the journeys teach — `tests/sim/journey-opening.test.mjs`;
- the Understanding of a new game does not hold it — `journey-opening.test.mjs`, "what a list of the journeys names and no event reveals waits for the journeys", and `tests/sim/camp-walk.test.mjs`.

D-21 and D-164: no binding sentence altered (a relation and *Rejected* only).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- No test run, no build: nothing changed.
- `git -C .the-way rev-parse HEAD` and `git ls-files --stage -- .the-way` — both `05c7b2724b8d246d007518ad38d3e955c977fef8`.

## Other places that state what changed

Searched the tracked files outside `.the-way` for: "no (revealing) event reveals/brings", "from the start of a new game", `notRevealedYet`, „od początku nowej gry”; "map run" in the scene and fight modules of the view; "screen of the map run", "return to the screen", "fight of a map run"; scene together with journey or „podróż”; `hexDistance(CAMP`, `journeyTile(...character.at`; the names the change adds or moves in the foundation, guidelines and skills. Found nothing that says the old thing; changed nothing. Named only: D-830 and D-835, above. No repeated code looked for beyond this: no code changed.

## Walk

The return step changes nothing a user sees.

## Reach beyond the dispatch

- The diff `62b15e56e..HEAD` of `foundations/`, `src/browser/sim` and `tests` (and the start of the view's): what the change's code adds.
- `foundations/decisions.md`: D-21, D-118, D-128, D-164, D-289, D-310, D-830, D-835, D-1473 read whole; `foundations/glossary.md` Understanding; `foundations/invariants.md` journey-tiles.

## Choices

- No edit of D-830 and D-835 (above).
- D-128's *Rejected* and *Rationale* not touched, as the handoff says; the Minor on it goes to the request's list.

## Working copies

None made.

## Unread material

- `.the-way/elements/decisions/` (no entry written) and the slices' guidelines: not read.
- `AGENTS.md` of `.the-way` and the diff of `src/browser/view` were seen in part; the view's files were searched rather than read whole.
- The foundation entries named above were read whole.

## Searches not found or unclear

none

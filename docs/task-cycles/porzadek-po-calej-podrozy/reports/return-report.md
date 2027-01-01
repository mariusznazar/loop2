# Return step: porzadek-po-calej-podrozy

**Status:** done. Nothing to correct: no file changed, no commit, head stays 0f7e23166, worktree clean.

## What was compared, and the result

- **Entries the change writes** (`foundations/decisions.md`): D-1476 agrees with `src/browser/journey-map.css` and with the styleguide bullet on the arrow. The *Rejected* of D-128 and the *Verification* of D-1530 agree with task items 14 and 13.
- **Entries the task names:** D-320, D-118, D-128, D-142, D-200, D-532, D-1476, D-41, D-1530, D-1531, D-1532. Each still matches the code.
- **Entries found by search:** D-19, D-1100, D-1420, D-443, D-375, D-376, D-1575 to D-1579 stay true. D-443 lists the rule, the chronicle and „Teraz” as places that write the direction of „Wędruj”; the badge now writes it too, which D-320 covers and D-443 does not deny. The *Verification* of D-1578 and D-1579 is `none`, so the new fight test removes nothing there.
- **Search by the names and words the code adds** (`journeyGoesOn`, `journeyAdditions`, `campDistance`, `farthestWithHere`, `startsRun`, `longestTileLine`, `AWAY_TARGET`, `data-longest`, the room of the longest line, the badge, the journeys' lessons) over the foundation, guidelines, skills, instruction files, source comments and tests: no place states an old state.
- **Tests with the older `tests:` clause:** D-385, D-68 and D-72 have it and hold tests in `tests/view/tile-list.test.mjs`; the change only adds other tests to that file and touches none of theirs, so the clauses stay. D-75 was judged by the handoff.
- **Part map:** the entries `browser-view` and `simulation` stay true; the new `run-started.ts` falls under `src/browser/view/**`.
- **Environment facts, glossary:** no new outside source and no new word.

## Settlements and choices

- Row 1 (outline of the camp arrow): went to D-1476, written by slice C. I wrote no entry.
- The room of the longest tile line (item 8, question 4): stands as a look rule in `guidelines/styleguide-browser-view.md`, section "The screen of a map run". I wrote no decision. This is a judgment: the choice binds after the merge and has a cost with rejected ways, which under question 2 of the decisions template could make it a decision; against that, the task says „Nowej decyzji zadanie nie potrzebuje”, the rule stands with its reason, and `tests/browser/map-card-room.test.mjs` stops a change of it.

## Parts and their checks:

- D-1476, new sentence, "the outline of the arrow to the camp takes the colour of the role `tile-hidden`": unchecked, named in *Verification*.
- D-1476, same sentence, "for contrast, and there that colour does not mean a place not yet known": unchecked, covered by the same statement.
- D-1530, no binding sentence altered; the part taken out of the unchecked list ("any step onto the tile of the camp ending it"): held by `tests/sim/journey-run.test.mjs`, "a step of „Wędruj” onto the camp tile ends the journey, and the chest takes of „Wynieś” what it has room for". It runs a step of „Wędruj”; no other moving action besides „Idź” is tried by name.
- D-128: only *Rejected* changed, no binding part.
- Parts whose invariant the change took away: none.

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `git status --porcelain` | empty |
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | same commit, 05c7b2724 |

Not run: tests and `check_instructions.py`, since I changed nothing.

## Working copies

None made.

## Unread material

- D-118, D-200, D-320: binding sentences, fields and *Verification* read; the end of *Rationale* and *Rejected* cut off in my reading. The other named entries read whole.
- `guidelines/styleguide-browser-view.md`: the changed bullet, its neighbours in the diff and the role table lines found by search only.
- The test diff and the diff of the play skill: read in part (output cut); the added tests that bear on decision lines read by their own diffs.
- `guidelines/coding-browser-module.md`, `coding-simulation-module.md`: parts of the file tables only.

## Searches not found or unclear

- Whether the task's „Nowej decyzji zadanie nie potrzebuje” is an explicit exclusion of an entry in the sense of the foundation step is not clear; see "Settlements and choices".

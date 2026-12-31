# Report 4 — the return step

**Status:** done. No commit: I found nothing in the foundation or beside it that no longer matches the code.
Change compared: `fb26985828655d36cbdae013e6d2fc764928cc7a..e7e1809ac`.

## What was compared

- **Entries the change writes or changes:** D-466, D-794 (*Rationale* alone), D-1340. They match the code: the
  order and the openers of the five maps, the skills each map suppresses, and the enchanted weapons and
  clothing the programs name.
- **Entries the task names:** I read the current text of D-24, D-187, D-427, D-438, D-448, D-449, D-468, D-477
  (only where others cite it), D-488, D-621, D-622, D-956, D-982 and D-1001, long ones cut at the end of
  *Rationale*. None says something the change made untrue. D-58, D-120, D-136, D-142, D-144, D-146, D-582,
  D-791 and D-792 I did not read again in this step; the change alters no code of the rules they give.
- **Entries found by search:** D-64, D-425, D-485, D-1029, D-1161, D-1163 and D-1164. They still hold. The five
  temperatures stand within D-1029: the Las maps at -6 and -7, Zbocze — zamieć at -14, and Pustkowie — głusza at
  -22, beside the -21 and -22 of its region.
- **The search:** the names of the five maps, `suppress`, `map-rows`, `carryIn`, `wolfHide`, Las — wataha III and
  "last map" over `foundations/`; the old counts of maps and programs, "opens nothing", "no map …" and "only
  map" over the code, `balance/`, the skills and the guidelines. The lists were cut at a fixed length, and
  the one over the code and skills was cut at 90 lines, which reached the `loop2-deploy` skill.
- **Part map:** the new file `map-rows-mage.ts` belongs to `simulation`; `foundation_check.py` reports 0 errors.
- **Glossary:** the change brings no word that needs an entry; "land" and "journey" are used as their entries say.
- **Environment facts:** the change rests on no new source outside the product.
- **Other places that state what holds today** (comments, names of test cases, guidelines, skills): none found
  left on the old state. The old places I met in *Rationale* and *Rejected* stay, as the step gives.

## Settlements

- *Settlements to record*: none in the task. Projected entries: none. Choices that bind after the merge and were
  missed: none found.
- No entry was written or changed in this step.

## Parts and their checks:

| Decision | Part of the binding text | Held by |
| --- | --- | --- |
| D-466 | the order of the maps of Las, with naganka, trzy niedźwiedzie and łowisko at its end | `tests/sim/data.test.mjs`, "the maps stand in the order D-466 gives…" |
| D-466 | the five maps at the end of the data, in the order given | the same test |
| D-466 | Las — wataha III opens naganka and łowisko, and each is followed by the maps it opens | the same test for the order; for the openers the next test of the file, which begins "Las — głębiej opens the wolf pack…" |
| D-466 | the place of a map or a rung a later change adds | unchecked, named in *Verification* |
| D-1340 | a map suppresses every skill its land suppresses | `tests/sim/land-bounds.test.mjs`, both tests that quote D-1340 |
| D-1340 | a map may suppress others of its own | the same file, "control: a map may suppress more skills than its land, and none fewer", and głusza in the test of every map |
| D-1340 | its land does not take them over | the same file, "each map of a land keeps within the bounds of its land": a land that took them over fails for the other maps of the land (`review-land-suppresses-mutation.txt`, as the review reports it) |
| D-1340 | a journey does not take them over | unchecked, named in *Verification* with a pair of examples |

D-794 changed in *Rationale* alone, so it has no part to check here. The pair of D-1340 covers only the part no
test holds, so nothing is removed from it.

## Checks

`foundation_check.py`: 0 errors, run in this step. No test was run in this step, since no file changed; the
results in `author-fix-report.md` are for this same head. The full gate has not run here. `origin/main` holds no
commit the branch lacks.

## Unread material

- The result of the full measurement on `fa0839a37`: not read.
- `reports/probes/review-land-suppresses-mutation.txt`: not opened; I cite what the review says of it.

## Defects left uncorrected

none

## Working copies

None were made in this step; `.runs/author/` does not exist.

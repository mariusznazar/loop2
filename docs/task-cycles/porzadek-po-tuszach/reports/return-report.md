# Return step — porzadek-po-tuszach

Status: done. No commit: no entry to write and nothing to correct. HEAD stays
`29637ccba212ed775e97cfe4e48b43b9f813c66f`, range `152fb7732df93d658ff86a6d746de1bdba01a69f..HEAD`.

## Settlements and entries

None. The task lists no settlement and no decision change; no projected entry; no source outside the
product; no new word that needs a glossary entry; no invariant (D-121 already states the rule the new
discovery test holds, D-1040 is unchanged); the part map takes the new files by its patterns.

## Parts and their checks:

none — the change writes and alters no binding sentence and takes no invariant away.

## Compared and left as they are

- D-1314 and D-340 against `lossReason`, which now asks for a lost thing of more than one place:
  true, because D-64 gives 5 places to a carcass and 1 to any other item. A later change that gives
  another loot thing several places changes D-64 and has to word D-1314 by places too.
- D-64, D-1311, D-830, D-1006, D-1040, D-480, D-1026: the code moved or read from another file says
  what they say.
- D-121, *Verification*, "a bear beaten in a map run": stays unchecked by the new test, which hands a
  resolved fight to `discover` and beats no bear in a map run.
- `guidelines/coding-browser-module.md` (`dispose()` z `clock.ts`) and `src/browser/run-screen.css`
  (`TICK_MS` in `clock.ts`): both still stand in `clock.ts`.
- `guidelines/styleguide-browser-view.md`, the „Plik:” line of the screen of a map run: it named no
  `clock.ts` before and states nothing the move made untrue.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `.the-way` stands on the pinned commit `05c7b2724b8d246d007518ad38d3e955c977fef8`.
- Not run here: tests (no file changed).

## Working copies

None made in this step.

## Unread material

- `.the-way/elements/decisions/template.md`: only the first 2 KB of its output were shown in this
  step; no entry was to be written.
- Decisions that the search of `foundations/decisions.md` by words listed by title and that were not
  opened in this step, among them D-40, D-289, D-306, D-311, D-376, D-439, D-479, D-487, D-495,
  D-515, D-992, D-1004, D-1092, D-1312 and D-1315, and most of the 89 titles under the word
  "places". Of D-380, D-128 and D-1017 only the matching lines were read.
- The output of the repository search by the added names (`madeBy`, `followFight` and the rest) was
  cut after its first 2 KB; the hits past that point were not read.

## Searches not found or unclear

- A search of the rows of items under `src/browser/sim/item-rows*.ts` failed, because no file has
  that path; the places of an item were taken from D-64 instead.
- A search of `.the-way/elements/decisions/template.md` for a heading `## Questions` printed nothing.

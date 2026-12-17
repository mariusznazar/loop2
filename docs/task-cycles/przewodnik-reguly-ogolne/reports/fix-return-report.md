# Report of the fix of the findings of the review of the return step

**Status:** done

**Commits:** `c3a7488a` on top of `c3b3c23c`. 15 files, 23 lines added, 23 removed; comments and decision references only (no code, no stylesheet rule, no user-visible string).

## Findings

- **I-1 fixed.** Each place re-pointed to the decision where the sentence now stands (checked in `foundations/decisions.md`):
  - `src/browser/view/controls/react-button.tsx:67` fill-role assignment: `(D-39, D-40)` -> `(D-509)`.
  - `src/browser/view/send-lines.ts:64` dot: D-39 -> D-447.
  - `src/browser/view/character-screen.tsx:6` `(D-447, D-39)` -> `(D-447)`; `:101` D-39 -> D-447.
  - `src/browser/view/status-row.ts:52` D-40 -> D-133.
  - `src/browser/run-screen.css:1298` `(D-40, D-43)` -> `(D-365, D-43)`.
  - `src/browser/styles.css:1632` `(D-40, D-43)` -> `(D-512, D-43)`.
  - `src/browser/view/account-card.tsx:254` waitingText: D-44 -> D-514.
  - `tests/view/run-header.test.mjs:598, :621`, `tests/view/held-items-bar.test.mjs:228, :248`: now `D-133` alone; `tests/view/status-row.test.mjs:355`: `D-133`; `tests/view/end-question.test.mjs:256`: `D-44` -> `D-507`.
  - `kitchen-sink/account-samples.tsx:25` left, as the finding says it is not a defect.
- **M-1 fixed.** `src/browser/character-screen.css:449` `(D-133)` -> `(D-133, D-513)`.
- **M-2 fixed.** `src/browser/styles.css:443` `(D-44, D-39)` -> `(D-44, D-246)`; `styles.css:922` and `react-button.tsx:17` `(D-44)` -> `(D-44, D-502)`; `guidelines/coding-browser-module.md:346` `D-44` -> `D-44, D-246` and `:348` -> `D-44, D-502`, each paid for by dropping the place word the decision now names ("Siedziby", "na Siedzibie"), so the file is not longer.
- **M-3 fixed.** `guidelines/styleguide-browser-view.md` head of "loading": `(D-44)` -> `(D-44, D-514)`, and the later `(D-514, D-401)` -> `(D-401)`, so the line count of citations is unchanged. `tests/view/body-row.test.mjs:111` `(D-337, D-39)` -> `(D-337)`.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py`: "0 error, 0 warn, 136 info".
- `node --check` on the five changed test files: exit 0 each.
- `npm test -- tests/view/<file>.test.mjs` for body-row, end-question, held-items-bar, run-header, status-row: exit 0 each (one file per run; the script accepts one file).
- Measure of the five guideline files: **the token measure was not run**; I found no script for it in the repository or `.the-way`. Instead I compared bytes and words with `HEAD`: `coding-browser-module.md` 30170 -> 30162 bytes, 3577 -> 3576 words; `styleguide-browser-view.md` 154109 -> 154109 bytes, 21062 -> 21062 words. Neither file grew; the budget of 120 000 tokens is not confirmed by a token count.
- Not run: the full gate (held back).

## Own-work check

Requirement most likely unmet: no comment I touched may still cite a decision that no longer holds its sentence. Check: re-read each target decision (D-509, D-447, D-133, D-365, D-512, D-514, D-507, D-246, D-502, D-513) at the sentence cited; the foundation check passes, so no `decision:` line broke.

## Other places that state what changed

Searched `git grep -nE 'D-(39|40|44)\b' -- src/browser tests guidelines`, reading each hit near the words of the moved sentences (bar fills, dot, flying icon and icon masks, waiting texts, „Odbierz”, „+ nowa postać”, header bar, tree bar). Changed: all places listed above. Left, as true for the roles or the kind they cite:
- `tests/view/body-row-cells.test.mjs:1` and `src/browser/view/body-row-cells.tsx:2` list D-39, D-40, D-44 beside D-337 (the file's cited decisions, which the return step already reworked in the tsx, D-509 stands there); not a claim that a moved sentence stands in them.
- `src/browser/headquarters.css:369` `(D-246, D-39, D-40)` for the roles of the report lines: roles stay in D-39 and D-40.
- `src/browser/kitchen-sink/control-samples.tsx` `(D-44, D-450)`, `(D-44, D-461)`: the kind of the button, which stays in D-44.
- `tests/view/discovery-band.test.mjs`, `program-list.test.mjs`, `shared-controls.test.mjs` citations of D-44 and D-39: the kind and the roles, which stay.

## Defects left uncorrected

none

## Unread material

`guidelines/coding.md` and `guidelines/styleguide-browser-view.md` were not read whole: the change is comments and references only, and the one guideline passage touched was read in context. `reports/review-return-report.md`, `reports/return-step-report.md` and `.the-way/task-cycle/skill/return_step.md` were not read: the findings file carried the evidence. The frozen task and the plan were not read (the handoff named no passage).

## Searches not found or unclear

- A script that measures the five guideline files in tokens: not found; byte and word counts stand in its place (see Checks).

## Reaches beyond the dispatch

Decision entries D-133, D-365, D-447, D-509, D-512, D-513, D-514, D-246, D-502 were read by `awk` extracts of their first lines in `foundations/decisions.md`, to check where each cited sentence stands (D-133, D-447, D-246, D-502, D-509 read in part: the first paragraphs only).

## Working copies

None made. A temporary script `.runs/fix_edits.py` stood in the worktree's ignored `.runs/` and was removed.

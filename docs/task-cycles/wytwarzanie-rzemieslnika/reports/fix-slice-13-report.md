# Fix report — slice 13, finding 1 (content-identifiers)

**Status:** done
**Commit:** 99e71043 `fix: :bug: read the mage and the maker of the notice's sentence from the data, not by their names` (on top of 8ac0ef0a)
**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika

## Finding addressed

Finding 1 of reports/slice-13-findings.md: the slice named archetypes outside `sim/data` (invariant `content-identifiers`, D-18). Places: `carried-programs.ts` (`ARCHETYPES.elementalMage`, `"elementalMage"`), and the view sentence in `carried-notice.ts` ("Mag", "rzemieślnik").

## What changed

- `src/browser/sim/carried-programs.ts`: no archetype id or word is written in code any more. The mage is `CREATED_ARCHETYPE` (the archetype a character is created with, as the data defines it); the other archetypes are the rest of `ARCHETYPES`. A new export `passedOverWords()` returns `{ mageWord, makerWord }` read from the archetype data: the maker is the other archetype that teaches a skill the mage does not. The rule test (`mageSkipsRule`) is unchanged in meaning.
- `src/browser/sim/carried-save.ts`: the report gains `passedOverWords`, filled from `passedOverWords()` in every carried game. `programsPassedOver` stays gated on version below 27.
- `src/browser/view/carried-notice.ts`: the sentence is built from the two words; the mage's word has its first letter capitalised in the view. The sentence text is unchanged: "Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}."
- `tests/view/carried-notice.test.mjs`, `tests/sim/carried-save.test.mjs`: the hand-written reports carry `passedOverWords: { mageWord: "mag", makerWord: "rzemieślnik" }`.

No file outside the slice's Change was needed. The `sim/data` files were not touched.

## Checks (each `npm test -- <file>`, one run at a time)

| Check | Result |
|---|---|
| `tests/sim/content-identifiers.test.mjs` | exit 0, 6 of 6 pass (`.runs/fix-slice-13/content-identifiers.log`) |
| `tests/sim/rules.test.mjs` | exit 0, 6 of 6 pass, including S2 (`.runs/fix-slice-13/rules.log`) |
| `tests/sim/carried-save.test.mjs` | exit 0, 45 of 45 |
| `tests/sim/carried-versions.test.mjs` | exit 0, 10 of 10 |
| `tests/view/carried-notice.test.mjs` | exit 0, 10 of 10 |
| `tests/view/page-carried-save.test.mjs` | exit 0, 6 of 6 |
| `npx prettier --check` on the five changed files | pass (after `prettier --write` on the same five files; the diff is on the changed lines) |
| `npx eslint` on the five changed files | exit 0 |

The two scans failed before this fix (review logs, per the findings file); I did not re-run the failing state against this head, so the red run is taken from the review, not from my own run.

## Unchecked

- The full gate `npm test` was not run (forbidden by the human's words; CI is the final gate).
- `foundation_check.py` was not re-run after this fix; the last run (before the fix) exited 0 with `--skip-test-citations`.
- No browser, no mutation tool run.

## Choices

- Mage identity: `CREATED_ARCHETYPE` was chosen over a word match because it is the data's own definition of the default archetype and it names no id in code. The cost: if the default archetype ever changes, the "mage" in this sentence changes with it. This is accepted; the sentence is about the mage.
- Maker identity: "the other archetype that teaches a skill the mage does not". With two archetypes it is unambiguous; with a third, the first match in data order wins. The cost is a wrong word if a third archetype is added without thought; the sentence would then need a rule of its own.
- Repair counts regardless of data (unchanged from the slice report).

## Other places that state what changed

- Search for the sentence's words and the report field: unchanged from the slice report; `foundations/decisions.md` D-96 still lacks the sentence (concern 1 of the slice report, not in this fix's scope).
- Nothing else in the repo names the mage or the maker in the notice.

## Defects left uncorrected

None found in the search beyond the slice report's concern 1.

## Unread material

None beyond the slice report's list.

## Working copies

None made. `.runs/fix-slice-13/` holds only the run logs listed above.

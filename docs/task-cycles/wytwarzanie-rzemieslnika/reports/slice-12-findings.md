# Findings of the review of slice 12 (blocking, in the reviewer's words)

## Important (blocking)

### I1. The version 26 field check passes while the reader loses a field of version 26

- **Place:** `tests/sim/carried-fields.test.mjs:338-355`, the condition at line 349: `!changes && !current.get(name)?.changes`.
- **What is wrong:** a field of the version 26 document counts as carried when taking it out changes a *current* document, even if it changes nothing in the version 26 carrying. The current-version test beside it already demands that every unlisted field change a current document. So for every field name both versions hold, the "neither carried nor listed as skipped" half of the new test cannot fail.
- **Why it matters:** the slice's Goal asks this slice to add the field check of version 26, and `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem") asks each version from 24 to have its fields checked one by one. A reader that drops a value only for an older version is exactly what such a check is for, and it gets through: the player of a version 26 game would lose it without a word.
- **Evidence:** in a copy of the head, with the built `carried-save.js` changed so that `pace` is not carried when `version === 26` (`version !== 26 && BALANCE.paces.includes(...)`), `node --test` of `carried-save` (44/44), `carried-versions` (10/10) and `carried-fields` (3/3) all exit 0. The version 26 document holds `pace: 8`. `review-slice-12-probe.mjs` also counts 84 field paths of the version 26 carrying that change nothing and are excused only by a current document (`lastUsedPrograms`, `lastEnteredProgram`, `nextCharacterId`, `traits.carryingCapacity`, `knowledgeSeen.items`, gear slots and their pieces, among others; the probe's path naming is its own, not the test's `fieldOf`).
- **The executor's "seen failing" does not show otherwise:** replacing `pace` for all versions fails the current-version test too.
- **A direction for the fix:** excuse, for version 26, only an explicit list of field names whose value in that document equals what the new game holds (each with its reason), or give the document non-default values, in place of the blanket fallback to the current documents.
- **Contradiction:** no


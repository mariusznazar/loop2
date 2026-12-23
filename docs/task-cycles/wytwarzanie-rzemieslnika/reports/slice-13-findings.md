# Findings of the review of slice 13 (blocking, in the reviewer's words)

## Important (blocking)

### 1. The new code writes archetype identifiers and words outside `sim/data`; two source-scanning tests fail

- Places:
  - `src/browser/sim/carried-programs.ts:43` (`ARCHETYPES.elementalMage`) and `:47` (`"elementalMage"`).
  - `src/browser/view/carried-notice.ts`, the `PASSED_OVER` template ("Mag", "rzemieślnik").
- What is wrong: invariant `content-identifiers` (`foundations/invariants.md:236-245`, D-18) says no TypeScript file under `src/browser/` outside `sim/data/` names an archetype by its identifier or by its word, also capitalised. The slice does both.
- Why it matters: `npm test` fails on this head, so the gate and CI are red. The executor ran neither test and reported the slice's checks as green.
- Evidence:
  - `npm test -- tests/sim/content-identifiers.test.mjs`, exit 1, three entries: `carried-programs.ts` names `elementalMage`; `carried-notice.ts` names "Mag"; `carried-notice.ts` names "rzemieślnik" (`reports/review-slice-13-content-identifiers.log`).
  - `npm test -- tests/sim/rules.test.mjs`, exit 1, test S2: `carried-programs.ts` holds the literal "elementalMage" and names the content id (`reports/review-slice-13-rules.log`).
- Note for the fix: the sentence the player reads is fixed by D-563 and stays. The words and the archetype ids have to come from `sim/data`. `ARCHETYPES.craftsman` in a file outside the data is flagged as well, since the scan matches the identifier as a token.

Contradiction: yes — invariant `content-identifiers` (D-18)


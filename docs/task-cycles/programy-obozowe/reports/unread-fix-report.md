# Fix report: the findings on the decisions read late (`programy-obozowe`)

**Status:** `done`. Fix range `818de4c0..4c95b8d3`, one commit, not pushed. No behaviour of the product changed; in `src/` only a comment.

- `foundations/decisions.md` +5/-3
- `guidelines/coding-saved-game.md` +10/-3
- `src/browser/sim/program-check.ts` +2/-1
- `tests/sim/camp-programs.test.mjs` +28/-0

## Findings

1. **The change goes against D-213 and does not say so: fixed** by remedy (a). D-992 takes `narrows D-213` and a sentence that the load refuses, whole, a document with a camp program holding an action or a condition outside the camp's lists. Its *Rationale* states the accepted cost: taking something off a list later has the load refuse every save whose camp program holds it, and the reader then ends the map run and the loops (D-546). `guidelines/coding-saved-game.md` names the exception and the cost in „Odmowa zamiast wyjątku” and beside „Niczego innego z danymi gry nie porównuje (D-213)”; the comment of `checkStoredProgram` names it too. A new test in `tests/sim/camp-programs.test.mjs` holds the refusal: „Eksploruj” and „Zdrowie poniżej 40” each get `shape` in a camp program, and the same rule loads in a map program.
2. **D-547 and an element the data do hold (Minor): fixed.** D-992 takes `narrows D-547` and one sentence. The existing test of the rescued camp program holds it and got its `decision:` line.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test` on `camp-programs`, `carried-programs`, `saved-game-admitted` of `tests/sim` | 0 | 58 pass |
| probe: the refusal taken out of `checkStoredProgram` in the built file, `camp-programs` run | 1 | the new test and the test of the rescued program fail; 21 pass with the line back |
| `npx eslint`, `npx prettier --check` on the two code files | 0 | clean |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

Not run: the full gate (forbidden by the handoff) and the other suites, since no product behaviour changed.

**Own-work check:** most likely unmet was that a test holds the new sentence on the load; the probe above is that check.

**Choices:** remedy (a) over (b), as the smaller one, which leaves the code as it is. The first sentence of D-213 („the one exception”) stays unchanged, as the relation `narrows` stands in the narrower decision.

## Foundation entries

- **D-992**, `the cycle's`. EN: a saved game with a camp program holding something outside the camp's lists is refused by the load, and the reader keeps that part in its place, under its name, as one that does not work. PL: zapis z programem obozowym, który trzyma coś spoza list obozu, wczytanie odrzuca, a czytnik zostawia tę część na miejscu, pod jej nazwą, jako niedziałającą. *Verification* unchanged, no pair of examples added; *Rejected* says that what was weighed for this is unknown.

**Reaches beyond the dispatch:** none. **Other places that state what changed:** the guideline and the comment named above, both corrected. **Defects left uncorrected:** none. **Unread material:** none. **Searches not found or unclear:** none.

For the task that merges second („piec rzemieślnika”): keeping a furnace thing out of „Wytwórz” in `fitsCamp` falls under this exception and its cost.

**Working copies:** `.runs/author/` (one copy of a built file), removed.

# The second, narrow fix

- **Status:** `done`
- **Commit:** `42e950517`, on `9a905815f`. Not pushed.
- **Files:** `foundations/decisions.md`, `tests/view/tutorial-step.test.mjs`, and one comment in `src/browser/view/controls/react-tutorial-step.tsx`.

## FI-1: fixed

- "or leaves" is out of D-1551: its question, its sentence and its *Rejected*; also out of the quotation in the test and out of the head comment of the step, which state the decision.
- The test of D-1551 has a case for a step of a later moment: the row takes its frame out of the window, and the page scrolls by 81 px. A broken version in which such a step never scrolls again fails that test, exit 1 (expected a scroll to 281, got none). The case passed at once on the code as it stood, which already did this.
- The code is unchanged, as the finding allows: `signMoved` would still scroll if the row left and took the frame out. No decision says so any more, and no test holds it.

## Foundation entry

D-1551, still `the cycle's`. EN: when the row of a waiting journey comes and takes the frame of a standing tutorial step, until then whole in the window, partly or wholly out of it, the page scrolls once more; otherwise it does not. PL: gdy pojawia się wiersz czekającej podróży i przez to ramka stojącego kroku samouczka, dotąd cała w oknie, z niego wychodzi, strona przewija się jeszcze raz; w innych wypadkach nie.

## Checks

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `tests/view/tutorial-step*.test.mjs` | exit 0, 78 pass |
| `foundation_check.py` | 0 errors |
| Prettier on the two code files, ESLint on the test file | exit 0 |

Nothing else was run. After these checks one comma in a comment of the code was put back as it was.

## Defects left uncorrected, other places, searches, unread material

None. `tutorial-reach.ts` and the Rationale of D-1472 still say "comes or leaves" of the row itself, which is true of it. `.runs/author/` removed; `.runs/trial-merge/` not touched.

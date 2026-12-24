# Fix of the blocking finding of the review of the return step

**Status:** done

**Commit:** `bfff68db` on `task/skutki-w-walce-i-czary` (from 0487d48f); nothing pushed.

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 3 | 3 |

## Finding 1 (Important): the pair of D-548 calls the required behaviour a breach

**Fixed.** The finding holds: D-548 says carrying adds the archetype of every carried character, and `understood` in `src/browser/sim/carried-save.ts` does so. The *Verification* pair now reads:

- complies: a carried game that holds neither an archetype that the data add with an event of its own nor a character of it getting no such archetype
- violates: such an archetype given to a carried game that holds neither it nor a character of it

No binding sentence, code or test changed. Entry mark for the request: `the cycle's` (the pair of D-548).

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npm run build` | 0 |
| `npm test -- tests/sim/carried-save.test.mjs` (holds „the archetype of a character ... enter the Understanding”) | 0 |
| `npm test -- tests/sim/completed-understanding.test.mjs` | 0 |
| `git diff --check` | no output |

Not run: the full gate and `progression`; `check_instructions.py` (no instruction file changed).

**Own-work check.** Requirement: the pair must not contradict the second sentence of the first paragraph of D-548. Check: the case of a craftsman put into a carried game (`carried-save.test.mjs`) falls outside both lines of the pair and passes.

## Other places that state what changed

The exception is stated in the binding text of D-548 already. The comment at line 24 of `src/browser/sim/completed-understanding.ts` („no archetype the data add with an event of its own is given”) speaks of that module alone, which adds no archetype; the archetype of a carried character is added by `carried-save.ts`. Left as it is.

## Defects left uncorrected

none

## Reaches, unread, working copies, searches

- Reaches beyond the dispatch: `carried-save.ts` (`understood`) and its test, to verify the finding.
- Unread material: none of what the dispatch names.
- Working copies: none made.
- Searches not found or unclear: none.

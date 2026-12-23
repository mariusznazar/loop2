# Fix report: drobne-usterki-ekranow, review of the whole change

## Status

`done`. All five findings are fixed; none is contested.

## Commit (not pushed)

`8182c301` fix: :memo: mend the findings of the review of the whole change

Files (added / removed): `foundations/decisions.md` 1/1, `guidelines/testing.md` 2/2, `src/browser/sim/loop.ts` 1/1, `tests/http.test.mjs` 4/4, `tests/sim/data.test.mjs` 0/4, `tests/view/gear-words.test.mjs` 5/0.

## Findings

- **I-1, fixed.** The doc comment of `endLoopRun` now says the merge comes before the loot of a completion. Check: `npm test -- tests/sim/gear-transfer.test.mjs`, which holds that order, exit 0, 19 pass.
- **I-2, fixed.** Both bullets of "Not tested on purpose" in `guidelines/testing.md` (player journeys, D-75; real events, focus and SVG, D-88) now end with: „powrót nie wcześniej niż po końcu projektu rzemieślnika (wytwarzanie, zaklinanie i nowe mapy), także gdy warunek jest już spełniony”. The row near line 66 only says to weigh the return condition of D-75, so it stands. Check: Prettier and the foundation check pass.
- **M-1, fixed.** D-102 now reads „Every refusal by a limit, or by the busy check of passwords, reads „Za dużo prób. …”, but for a registration that the account limit of its client address refuses, which reads …”. The four quotations in `tests/http.test.mjs` follow. Check: foundation check exit 0; `npm test -- tests/http.test.mjs` exit 0, 97 pass.
- **M-2, fixed.** `tests/view/gear-words.test.mjs` asserts „Futro niedźwiedzia pękło” at the bear fur, since no weapon is neuter. With `neuter: "pękł"` and a rebuild, `npm test -- tests/view/gear-words.test.mjs` had 1 fail (`actual 'Futro niedźwiedzia pękł'`); with the code restored, 9 pass, exit 0.
- **M-3, fixed.** The old doc comment over `withoutPinnedWords` is deleted. Check: `npm test -- tests/sim/data.test.mjs` exit 0, 67 pass.

## Checks

On the content of `8182c301`:

- `npm test -- tests/http.test.mjs`, `tests/sim/data.test.mjs`, `tests/view/gear-words.test.mjs`, `tests/sim/gear-transfer.test.mjs`: each exit 0
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings

Not run: the whole Node run (the fix changes one comment in product code, and the changed test files ran), the full `npm test`, `progression`. No check ran longer than 15 minutes.

**Other places that state what changed:** searched `guidelines`, `foundations/invariants.md`, `README.md`, the skills and the two `AGENTS.md` for „powrót”, „warunek powrotu”, "Automation is reconsidered", "return condition", and the `.md` files for „stałych testów” and "permanent tests". Found and changed: the two bullets of I-2. Named only, each still right: `guidelines/testing.md:66` (says to weigh the condition of D-75), both `loop2-play/SKILL.md:155` (the measure runs until permanent tests exist). For D-102, the four quotations in `tests/http.test.mjs` are changed.

**Defects left uncorrected:** none met.

**Unread material:** none of what this dispatch names; `.the-way/task-cycle/change/fix.md` and the findings file were read whole.

**Searches not found or unclear:** none.

## Working copies

One output file, `.runs/fix.txt` in the worktree, removed. The temporary change of `combat-line.ts` for the check of M-2 was restored from Git before the commit.

## Choices

- M-2 reads the neuter form at a non-weapon through the chronicle entry, over adding a neuter weapon to the data. Cost if wrong: none to the product.

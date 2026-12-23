# Executor report — slice 34: one source for the words of a gone part

**Status:** done

## Commits

- `c0680cf0` refactor: :recycle: write the words of a gone part once, in the simulation (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed

- `src/browser/sim/gone-parts.ts`: +9 / -1 (new exported `goneWords(name)`, holding the text „nie działa w tej wersji: {name}”; `goneRuleReason` now returns `goneWords(name)`)
- `src/browser/view/rule-sentence.ts`: +4 / -8 (its own copy of `goneWords` removed; imports `goneWords` from `../sim/gone-parts.js` and re-exports it, see choice 1)

Total: 2 files, 13 insertions, 10 deletions.

## Checks

- `npx prettier --check` on both files: exit 0
- `npx eslint` on both files: exit 0
- `npm run typecheck` (`node scripts/build.mjs --check`): exit 0
- `npm test -- tests/view/gone-part-lines.test.mjs`: exit 0, 13 of 13 pass
- `npm test -- tests/sim/gone-parts.test.mjs`: exit 0, 12 of 12 pass

Not run: the whole gate (`npm test` with no file) and any full `progression` measurement, both excluded by the handoff. No new test was written: the change is a move with no behaviour change, and the two focused files already compare the text against its literal (`tests/sim/gone-parts.test.mjs:49`, `tests/view/gone-part-lines.test.mjs:40`), so a changed text fails them. Test-first did not apply (no new behaviour); no invariant test was added or changed.

## Own-work check (section 3)

- Requirement: the text is written once, and `rule-sentence.ts` takes it from `gone-parts.ts` with no change of behaviour.
- Check: grep for `goneWords` and `nie działa w tej wersji` in the worktree. Product code now holds the literal only in `gone-parts.ts`, line 53 (`goneWords`); the second copy in `rule-sentence.ts` is gone. The two focused tests above run green.
- Result: met.

## Choices

1. **`rule-sentence.ts` re-exports `goneWords`** (`export { goneWords };`), so that the four consumers that import it from `./rule-sentence.js` keep working unchanged: `condition-field.tsx:61`, `rule-pick.tsx:36`, `trip-editor.ts:10`, `trip-plan.tsx:24`. The handoff's *Change* lists only the two files, so those four were not edited. Rejected: pointing the four consumers at `../sim/gone-parts.js` directly, which would be the cleaner end state but changes files outside the slice's *Change*. Cost if wrong: a view file carries one re-export line; a later slice can move the four imports and drop the re-export.
2. **`goneWords` placed in `gone-parts.ts`, next to `goneRuleReason`**, so that the reason of a rule and the view's words come from one function. Rejected: keeping the function in the view and having the simulation import it (wrong direction; the simulation must not import the view).

## Other places that state what changed

Searched: `goneWords`, `nie działa w tej wersji` across the worktree (`git`-listed files, `rg`-style via Grep).

- Product code: `src/browser/sim/gone-parts.ts:52` and `src/browser/view/rule-sentence.ts` (both changed, above). `src/browser/sim/understanding.ts:470` is a comment that quotes the phrase, not a copy of it; left as is.
- Tests that hold the literal as expected value: `tests/sim/gone-parts.test.mjs:49`, `tests/view/gone-part-lines.test.mjs:40`, `tests/view/gone-part-editing.test.mjs:25-26`, `tests/view/gone-part-trip.test.mjs:14`, `tests/sim/gone-part-check.test.mjs:57` (quote), `tests/sim/gone-parts.test.mjs:141` (quote). Left as they are: an expected literal in a test is the point of the test.
- Decisions quoting the phrase (`foundations/decisions.md` D-310, D-547 and their verification lines): left as they are, per the method's rule that decisions and quotations stay.
- Repeats of code: none; the only copy of the text in product code was the one merged.

Defects left uncorrected: none noticed.

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md` whole, as the handoff and the slice's *Read* name.
- Grep over the four consumers' import lines (read by search only, not opened whole). No foundation entry was read.

## Unread material

- `walkthrough.md` and `ui_check.md`: not read; the change alters no behaviour a user sees, so the method's walk does not apply (one sentence: the drawn words are byte-identical, as both focused test files pass).
- Otherwise none.

## Working copies

None made. The worktree is the task's own worktree, and no screenshot, clone or script was produced.

## Searches not found or unclear

- none

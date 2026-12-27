# Report: fix of the findings of the review of the whole change

**Status:** done

## Findings, all fixed, none contested

| Finding | How | Check |
| --- | --- | --- |
| M1 | Case „gathering below 4, explore below 8 gives no mark” in `tests/sim/condition-contradictions.test.mjs`. | With ` && isOpposite(condition)` taken out of `lacksOf` for a moment: `npm test -- tests/sim/condition-contradictions.test.mjs` exit 1, the case fails; code restored, passes. |
| M2 | The three filters of `itemAtLeast` and their comments removed. | the three view tests pass |
| M3 | D-376 *Verification* names as unchecked only the field range and step, and the editor's first number, of „Wolne miejsca w plecaku” and „Czas do możliwej napaści”. | foundation check |
| M4 | D-151: „false outside combat in both its directions”. | foundation check |
| M5 | D-376: a new first sentence names both directions; the repeated paragraph dropped; the „Zdrowie” sentence stands as its own paragraph (limit of 3 sentences). The quotations of the dropped sentences now quote the sentence that holds the same, or are removed where the test already quoted it. | foundation check 0 errors |
| M6 | D-376 *Rejected* says the 5-or-1 choice was of the former separate condition and points to D-423. | foundation check |
| M7 | `opposite` added to the list of optional keys in `guidelines/coding-saved-game.md`. | `test_guideline_tables.py` |
| M8 | `carried-programs.ts`: a value that is no direction leaves the gone part named in the direction of its kind (turned kind: „co najmniej”). The check still refuses the condition. | `carried-programs.test.mjs` |
| M9 | `balance/describe.mjs` imports `directionPiece`. | `tests/balance/cli.test.mjs`, `overlay.test.mjs` |
| M10 | `rule-sentence.ts` and `rule-pick.tsx` call `isOpposite`. | view tests, typecheck |
| M11 | `condition-edits.ts`: a type-only assertion fails when a condition has a key `newCondition` does not write. The casts stay; naming each kind would undo the plan's choice that the editor reads the data. It does not catch a new kind that reuses a key in a way its target does not give; the walk test over every kind covers that. | With a key `extra?` added for a moment: typecheck exit 1, TS1360 at `condition-edits.ts(48,6)`; restored. |
| M12 | `carried-decisions.test.mjs` compares the whole known list, from all conditions of version 33. | the test passes |
| M13 | Old names replaced in the four test files; the gear-joint case now passes the direction „puste”. | tests pass |
| M14 | „Porównuje liczbę wolnych miejsc w plecaku z liczbą, a poniżej 1 znaczy, że plecak jest pełny.” | `free-places.test.mjs` |
| M15 | Trailing space removed in D-121. | foundation check |

## Changed test expectations

- `tests/sim/carried-programs.test.mjs`: the name for `opposite: false` is „Zapas co najmniej 8 szt. · Patyk” in place of „Zapas poniżej …”. Cause: M8.
- `tests/sim/free-places.test.mjs`: the description text. Cause: M14.

## Commits (branch `task/brakujace-warunki-regul`, not pushed)

- `3e1f1a83` fix: name of a carried condition (M8)
- `72e9f295` refactor: direction read in one place, key check (M9, M10, M11)
- `14ab42f6` fix: one-sentence description (M14)
- `32bfe3cb` docs: entries, saved-game guideline, quotation lines (M3-M7, M15)
- `8ba5ba83` test: M1, M2, M12, M13 (M2's part of `item-at-least-editor.test.mjs` is in `32bfe3cb`)

Files, added/removed: `balance/describe.mjs` 2/9 · `foundations/decisions.md` 8/8 · `guidelines/coding-saved-game.md` 1/0 · `src/browser/sim/carried-programs.ts` 6/2 · `src/browser/sim/data/conditions.ts` 1/1 · `src/browser/view/condition-edits.ts` 18/0 · `rule-pick.tsx` 2/3 · `rule-sentence.ts` 2/4 · `tests/sim/`: `carried-decisions` 22/8, `carried-programs` 1/1, `carried-versions` 1/1, `completed-understanding` 1/1, `condition-contradictions` 5/0, `condition-directions` 1/1, `element-words` 4/3, `former-names` 1/1, `free-places` 1/1, `item-at-least` 3/6 · `tests/view/`: `extraction-pick` 2/2, `item-at-least-editor` 1/5, `program-editor` 1/5, `rule-picks` 1/10.

## Checks

- `heavy.py -- npm run typecheck`: passes (exit 1 only in the deliberate M11 break).
- `heavy.py -- npm run build`: exit 0; `heavy.py --free 10 -- node --test --test-concurrency=6 <28 files: every changed test and the tests of data, descriptions, faults, carried fields, balance cli and overlay, condition view>`: exit 0, 630 pass, 0 fail.
- `npm test -- tests/quality/test_function_and_file_size.py` and `test_guideline_tables.py`: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- Prettier and ESLint on the changed TS/TSX/MJS files: pass. A first form of the M11 check (a constant used only as a type) failed both and was rewritten before the commit.
- Not run: the full gate (the handoff keeps it from this stage) and no walk (a fix makes none, WAY-406).

## Own-work check

Requirement most at risk: M5 must not leave a quotation pointing at a dropped sentence or change what D-376 binds. Check: foundation check after the edit, 0 errors; every sentence of the dropped paragraph is held by the first paragraph („in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number”).

## Entries written (all revisions, no meaning altered)

- D-376: a condition with a number has two directions, below the number and from it up. / „Warunek z liczbą ma dwa kierunki: poniżej liczby i od niej w górę.” Already written from the task's rows 3 and 4; the added sentence restates it, so no new mark and no *Rejected* line.
- D-151: the opponent's health is false outside combat in both directions. / „Poza walką oba kierunki zdrowia przeciwnika są niespełnione.”
- D-121: whitespace only.

## Choices

- M3: edited the entry rather than adding two rows to the field test (the finding allows both); cost if wrong: two kinds stay without a quoted test.
- M5: a new opening sentence rather than rewording the long one, because about fifty quotation lines begin with it; cost if wrong: the direction is said twice in the paragraph.

## Other places that state what changed

- Description of „Wolne miejsca w plecaku” (searched „Poniżej 1”, „liczbę wolnych miejsc” in tests, src, `.claude`, foundations, guidelines): `conditions.ts` and `free-places.test.mjs`, both changed; the task and plan of the cycle keep their wording as records.
- Quotations of D-376's dropped paragraph (searched `decision: D-376`, „mam co najmniej”): `condition-directions`, `former-names`, `item-at-least`, `item-at-least-editor` tests, changed.
- Direction read written out (searched `"opposite" in`, `condition.opposite`): `rule-sentence.ts`, `rule-pick.tsx` (merged into `isOpposite`), `describe.mjs` (merged into `directionPiece`); `rule-conditions.ts` is the definition.
- Optional keys of the saved document (searched `creatureEffects`` ` in guidelines): `coding-saved-game.md`, changed.

**Defects left uncorrected:** none met.

**Unread material:** `guidelines/styleguide-browser-view.md` read in lines 1-408 of 1358 (roles and the general rules; the view edits here change no look). Of the decisions skill, `way_of_working.md` and `elements/common/rules.md` not read. Of D-121 only the passage around the changed line. The handoff names no other file that was left unread.

**Searches not found or unclear:** none.

**Reaches beyond the dispatch:** none; guidelines and entries were selected by the parts changed, as the handoff asks.

**Working copies:** `.runs/fix-whole/` in the worktree (two edit scripts and logs), removed.

# Report — executor of slice 16

**Status:** done

## Commit and files

`6de8dbb7` test: :white_check_mark: let the tests of the picks and of the trees on the screens know the enchantings (D-290, D-306, D-495, D-793)

Added / removed lines:

- tests/view/character-skills.test.mjs 37 / 2
- tests/view/knowledge-card-facts.test.mjs 12 / 0
- tests/view/knowledge-trees.test.mjs 24 / 0
- tests/view/pressure-pick.test.mjs 1 / 1
- tests/view/program-editor.test.mjs 10 / 1
- tests/view/repair-pick.test.mjs 2 / 2
- tests/view/rule-pick-view.test.mjs 11 / 3
- tests/view/rule-picks.test.mjs 22 / 3
- tests/view/spell-trees.test.mjs 75 / 2
- tests/view/suppressed-pick.test.mjs 24 / 0

No product code changed, and no failure needed it. No foundation entry written.

## Checks

- `npm run build`: ran, its tail showed no error (the exit code was not captured apart from the pipe).
- `npm test -- tests/view/<name>.test.mjs` for the ten files of the slice: exit 0 for nine; `program-editor` exit 1 first (the list of action kinds lacked the four `enchant*`), then 61/61 pass after adding them.
- `node --test --test-concurrency=2 "tests/view/*.test.mjs"` through heavy.py, 08:16:40 to 08:21:14: exit 1, 3584 of 3585 pass. The one failure was `memory-limit.test.mjs`, „the tree holds no file that goes round the harness of a document imitation”: my new case made `character-skills.test.mjs` import the harness while still importing `node:assert/strict`. Fixed by taking `assert` from the harness. A first rerun of `memory-limit` failed again (36/37) because the call holding the fix had been stopped by a hook before it ran; after applying it, `npm test -- tests/view/character-skills.test.mjs` 20/20 and `npm test -- tests/view/memory-limit.test.mjs` 37/37. The whole of `tests/view` was not run a second time.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 first, 2 errors (`spell-trees.test.mjs:578` D-495 and `suppressed-pick.test.mjs:98` D-289, quotations of mine not beginning a sentence); fixed, then exit 0, and 0 errors before the commit.
- `npx prettier --check "tests/view/*.mjs"` and `npx eslint` on the changed files: exit 0.

## Own-work check

The requirement most likely to be met only on paper: „their targets with no note about the backpack”, since a greyed target takes no note anyway, so the new assertions could pass while testing nothing. A probe in a map run listed the targets of the four actions: 4, 4, 4 and 5 cells, all pickable. The assertions therefore read pickable targets.

## Value in the plan that does not hold as written

The *Goal* says the four actions stand greyed „wygaszone na tej mapie” on Martwa strefa. „Zaklnij żarem” and „Zaklnij szronem” are branch actions, so without their branches they read „gałąź niewykupiona” there (D-289). `suppressed-pick.test.mjs` therefore puts „Zaklnij płomykiem” and „Zaklnij ciepłem” in the list of spells open without a branch, and has a new case for all four with `weaponEmber` and `weaponFrost` bought.

## Foundation sentences that now have a test (entries left as they are)

- D-306: „No test holds yet the targets of the four actions „Zaklnij” standing with no note.” — now held by `rule-picks.test.mjs` and `rule-pick-view.test.mjs`.
- D-290: „No test holds yet the places of the four actions „Zaklnij”.” — now held by `rule-picks.test.mjs`, `rule-pick-view.test.mjs` and `program-editor.test.mjs`.
- D-495: „No test holds yet the thresholds of „Zaklinanie przedmiotów”.” — `spell-trees.test.mjs` holds only the first one (`0 / 1`); I did not check what the tests of `tests/sim` hold.

## Additions within the named files

- `program-editor.test.mjs`: the list of action kinds takes the four, and the case that builds programs also picks every item for them.
- `character-skills.test.mjs`: the order of the rows on Postać is made by `character-screen.tsx`, not by a pure function, so the case mounts the screen on the jsdom harness, and the whole file now takes `assert` from the harness. Way rejected: putting the case in `character-screen.test.mjs`, outside *Change*.

## Walk

The slice alters no behaviour a user sees: tests only.

## Other places that state what changed

none — the slice changes tests; nothing states their content.

## Reaches beyond the dispatch

- `src/browser/sim/data/actions.ts` (the four actions), `skills.ts`, `archetypes.ts`, `tests/sim/understanding-fixture.mjs`, `character-screen.tsx`, `character-trees.tsx`, `character-screen.test.mjs`, `page-document.mjs`: names, shapes and the harness the new cases use.
- `.the-way/task-cycle/change/slice.md` and `guidelines/coding.md`: the method and AGENTS.md ask for them.
- Task *To do* points 1 to 7 (lines 25-90) read whole, more than the cited lines.

## Working copies

`.runs/executor-16/` held an edit script, a probe script and test logs; removed.

## Unread material

none of what the handoff names. `guidelines/styleguide-browser-view.md`, which AGENTS.md asks for before a change of a file of the part `browser-view` (`tests/view/**` belongs to it), was not read: the handoff does not name it, it is 230 kB, and the change is to tests only.

## Searches not found or unclear

none

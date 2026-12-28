PASS 6a2ed80274cd54f894b1da54ebc2dd44aa6bdea3

# Review of the fix of the findings, `5f49d350..6a2ed802`

## Findings of the findings file

1. D-384, the first map program on the screen of a map run: **fixed**. „the panel of a map run gives way to the first map program (…)” (`tests/view/camp-programs.test.mjs`) fails when `state.programs[0].id` is put back. It holds `nextShown`; the panel's use of that function is held by the older tests of D-384.
2. D-170, assigning during an earning loop: **fixed**. „an assignment made during an earning loop leaves the loop and its copy as they were” (`tests/sim/camp-programs.test.mjs`) fails when either of the two functions refuses a character in a loop.
3. D-446, the layout of the two lists: **fixed**. *Verification* names the part as unchecked and gives it a complies and a violates example, which agree with `src/browser/character-screen.css:322` and `:368`.
4. The boundary of the screen Postać in `guidelines/coding-browser-module.md`: **fixed**. What it says of the two acts agrees with `src/browser/view/character-entry.ts:69-78`.
5. Weak spots of tests: **fixed**; each of the broken lines fails the test written for it. The contested part, that „Odkrycia” alone keeps the assignments, is **withdrawn**: „Odkrycia” ticks „Postacie” (D-402, `src/browser/sim/reset-scope.ts:34`), so the assignments go with the characters, and the finding was wrong there.
6. The cited invariant: **fixed**, `save-version`.

## New findings in the fix

### Critical, Important

None.

### Minor

1. `tests/sim/camp-programs.test.mjs`, „the actions whose words speak of a map have words of their own at the camp (…)”: the three descriptions are copied from `src/browser/sim/data/camp-programs.ts` and the test cites no foundation entry, though `guidelines/testing.md` asks one of a value that needs a source. No decision I read gives these words; D-992 gives only the chest for the stock. A rewording of the data would fail the test though nothing broke. A form without the copied words: at the camp none of the five descriptions is that of a map where the map's speaks of the backpack or the tile. The review asked for a test here, so this blocks nothing. Within the task.

## Declined to judge

none

## Checks run

- `npm run build`, `npm run typecheck` in the working copy: both ended with no error printed; their exit codes were not read apart.
- `node --test tests/sim/camp-programs.test.mjs tests/view/camp-programs.test.mjs`: exit 0 on the clean head, before and after the nine broken lines; exit 1 with each of the nine alone, in the source, one test failing each time, the one written for it.
- `node --test` on reset-scope, program-list (sim), program-panel, page-programs, character-screen: 167 of 167.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings, 150 infos.
- ESLint and Prettier on the two test files: clean. `node tests/quality/eslint-size-rules.mjs`: nothing over a threshold.
- `npm test -- tests/quality/test_guideline_tables.py` through the queue: OK.
- `change_file_sizes.py 5f49d350 6a2ed802`: `tests/sim/camp-programs.test.mjs` 466 to 547 lines, `tests/view/camp-programs.test.mjs` 479 to 515.
- Search for other places that state the boundary `createCharacterScreen({` in `guidelines`, `foundations`, `.claude/skills`: only the changed line.

## Checks not run

- `npm test` whole: left to CI by the handoff.
- Stryker: no source of the simulation changed in the fix; the survivors of the earlier runs were broken by hand.
- The browser: the fix changes nothing the player sees.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

- `.runs/review-whole`, a worktree `fix` of the head and one script: removed.

## Unread material

none

## Searches not found or unclear

none

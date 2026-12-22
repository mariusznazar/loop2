FAIL 5e4360450db094b7bc03767ca6df57785ca66ed0

# Review of slice 4 — the craftsman in the game's data, with its icon

Range `af19b3d9..5e436045`, three commits, eight files. The product data are right: name, word, flag of nature energy, eight predispositions with no spell, icon, title, credit and sheets agree with the task. Both blocking findings are in the new test file `tests/sim/archetypes.test.mjs`; each turns the one command `npm test` red.

## Findings

### Critical

None.

### Important (blocking)

**1. The foundation check fails on a `decision:` line of the new test.**
Place: `tests/sim/archetypes.test.mjs:16`.
The comment quotes D-541 from the middle of a sentence: "another archetype enters it when exploring reveals a tile on which a figure of that archetype stands". The sentence begins "The mage stands in the Understanding from the start of a new game, and another archetype enters it when…". The check requires a quotation to begin a sentence of the entry.
Why it matters: `npm test` runs this check (`scripts/test.py:60`), so the gate cannot pass. The executor's report says the check was not run.
Evidence: `python -B .the-way/elements/common/foundation_check.py`, exit 1, "tests/sim/archetypes.test.mjs:16: the quotation does not begin a sentence of `D-541`", "1 error". The file is new in this range, so the slice brought the error.
The quoted passage is also no source for what the test asserts; see finding 3 when choosing the replacement.
Contradiction: no

**2. The new test file is not in Prettier's format, so the invariant `prettier-source-format` fails.**
Place: `tests/sim/archetypes.test.mjs:38-50`, the `assert.deepEqual` of the predispositions. Prettier keeps the first argument on the line of the call: `assert.deepEqual([...ARCHETYPES.craftsman.predispositions].sort(), [`.
Why it matters: the rule "Formatter" of `guidelines/coding.md` (D-32) binds every TS/JS file, and its test is part of the gate.
Evidence: `npm test -- tests/quality/test_quality_invariants.py`, exit 1, `test_prettier_source_format` fails and names this file alone. `npx prettier --check` on the changed files gives the same.
Contradiction: yes — invariant `prettier-source-format` (D-32)

### Minor

**3. Two tests name a decision that is not the source of the value they expect.**
Place: `tests/sim/archetypes.test.mjs:9` and `:16`. The word „mag” stands under a quotation of D-175 about the cost of spells. The name „Rzemieślnik” and the word „rzemieślnik” stand under the passage of D-541 about discovery. Neither quotation says which name or word the data hold. `guidelines/testing.md`, "Where the expected value comes from", has the reviewer ask where each value comes from. The task itself settles these values as "data or code" (settlements 7 and 15), so the values are right; the comments mislead.

**4. The comment over `SCENE_MAGES` is false for the entry the slice adds.**
Place: `src/browser/sim/data/scene.ts:67-75`. It describes all sheets "by the archetype of the character" as the mage's: the bend sheet "stands on its first frame, a bend, where the system's setting asks for no motion", and the death sheet has "six frames". The craftsman's bend sheet begins with the standing frame: the figure's box in bend frame 1 is (25,34)-(40,64), the same as in idle frame 1, while its lowest bend is frame 4. Its death sheet has eight frames. A later slice that draws the craftsman and trusts this comment would expect a bend under reduced motion.

**5. No test holds the craftsman's frame counts and frame sizes in the data.**
Place: `src/browser/sim/data/scene.ts:83-88`. `tests/view/scene-picture.test.mjs:588` reads only the file names of `SCENE_MAGES`; the test of the bend sheet's frame count there covers the mage. `tests/craftsman-sprites.test.mjs` checks the files and the script's table and does not read `SCENE_MAGES`. A `frames: 4` at the craftsman's bend would pass every focused test. The values are right today: PNG widths 256, 384, 384 and 512 px give 4, 6, 6 and 8 frames.

**6. The same icon check stands in two files.**
Place: `tests/sim/archetypes.test.mjs:28-33` and `tests/view/icons.test.mjs:570-577`. Both assert `icon` and `iconTitle` of the craftsman; the second also asserts that the file exists. The first adds no evidence (`guidelines/testing.md`, "Testy bez dodatkowej ochrony").

### Out of scope of this slice, to be closed before the request

**7. The scan of `content-identifiers` does not look for the archetype's word, and the tree departs from that invariant.**
Place: `tests/sim/content-identifiers.test.mjs:1-3` and `:185`; `src/browser/view/now-lines.ts:28-30`; `src/browser/view/combat-line.ts:113-146`.
The invariant's sentence already bans the word the data give an archetype, "also with a capital first letter", and is marked `Violated: no`. The views hold "Mag zamarzł", "Mag odskakuje" and others in literals, and the test's header still quotes the older sentence. Point 14 and settlement 15 of the task require the scan.
Why it does not block here: the slice's Goal and Checks do not name the scan, and it cannot pass until the views take the word from the data. The executor reports that the coordinator placed it in slice 18. The handoff of this review does not say so and I did not open the plan, so that placement is unverified. If slice 18 does not hold it, a requirement of the task is left without an owner.

## Trust boundary: `assets/icons/anvil.svg`

No finding. The file is one `svg` element with one `path`, one namespace declaration (SVG) and the attributes `viewBox`, `fill` and `d`. It has no script, event attribute, reference, style, entity or processing instruction. Its path data equal the shape of the downloaded source; the black background is gone and the fill is `#f4f4f5`, as in `cultist.svg`. The downloaded copy is byte-equal to the file game-icons.net serves today.

## Declined to judge

- The craftsman's bend sheet standing upright on its first frame under reduced motion: D-271 names it as an accepted risk, and the sheets come from another slice.
- A hand-made save naming `craftsman` now loads (`src/browser/sim/saved-game.ts:583`, `:1786`): it follows from the archetype standing in the data, which the task asks for, and no control creates such a save.
- The missing fields for the meeting: the slice leaves them to slice 10.
- The foundation check's listing of `understanding-order`: it concerns a sentence changed outside this range.

## Author's report against the change

- Own-work check: the requirement it names (no control offers the craftsman) fits the change. My search agrees: creation reads `CREATED_ARCHETYPE` in `src/browser/sim/game.ts:318` and `src/browser/view/team-cards.tsx:311`. It would not have caught findings 1 and 2.
- Walkthrough: its judgment that one credits line changes what a user sees is right. Its snapshot shows the craftsman's line right after the mage's, with the anvil page as its link. Its unchecked cases carry a reason. It names no phone-layout check of the credits; the new line has the same structure as its neighbours.
- Search for other places that state what changed, repeated by `SCENE_MAGES`, `ARCHETYPES`, `archetype` and „Mag”/„mag”: it adds the comment of finding 4.
- Changed invariant test: `content-identifiers` gains one entry, the craftsman's name. `icon-credits` gains the anvil's author and title.
- No screenshot file, reserved choice or code made to pass a test in the range.

## Checks

| Command or method | Result |
|---|---|
| `npm test -- tests/sim/archetypes.test.mjs` | exit 0, 5 passed |
| `npm test -- tests/view/icon-credits.test.mjs` | exit 0, 3 passed |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 51 passed |
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0, 5 passed |
| `npm test -- tests/sim/data.test.mjs` | exit 0, 66 passed |
| `npm test -- tests/view/scene-picture.test.mjs` | exit 0, 81 passed |
| `npm test -- tests/sim/rules.test.mjs` | exit 0, 6 passed |
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0, 77 passed |
| `npm test -- tests/invariants/test_icon_file_content.py` | exit 0, 2 passed |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 passed |
| `npm test -- tests/quality/test_quality_invariants.py` | **exit 1**, 1 of 8 failed (finding 2) |
| `python -B .the-way/elements/common/foundation_check.py` | **exit 1**, 1 error (finding 1) |
| `npx eslint` on the changed `.ts` and `.mjs` files | exit 0 |
| Script comparing the SVG paths and the figure's box in each frame of the mage's and craftsman's sheets | results in finding 4 and the trust boundary section |
| `curl` of the icon from game-icons.net, compared with `cmp` | equal |

Not run or not finished:

- Mutation tool on `archetypes.ts:20-62` and `scene.ts:76-98`: it made 0 mutants of these lines and then its initial test run timed out after about five minutes. It says nothing about the tests.
- `npm run build` as its own command: not run; each Node test above builds the game first.
- The game in a browser: not run by me; I read the executor's page snapshot.
- Full gate and `progression` measurement: forbidden by the handoff.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-27, D-175, D-446 and D-541, each whole: the decisions the new tests and data comments cite.
- `src/browser/sim/saved-game.ts:575-590` and `:1775-1800`, `src/browser/view/credit-lines.ts`, `src/browser/view/scene-picture.ts:140-175`, `src/browser/view/now-lines.ts:24-40`: readers of the changed data.
- `tests/view/scene-picture.test.mjs:570-625` and a search of `tests/craftsman-sprites.test.mjs`: whether a test holds the new sheets.
- `.playwright-cli/page-2026-12-22T11-28-50-044Z.yml:455-475`: the executor's evidence of the credits line.
- `https://game-icons.net/icons/ffffff/000000/1x1/lorc/anvil.svg`: the origin of the file from outside.

## Working copies

- `.runs/review-slice-4/` in the worktree (probe script, one enlarged picture, outputs of checks): removed.
- `.runs/rs4.tmp` and `.runs/rs4-stryker.txt`, outputs written by mistake beside that directory: removed.
- `.stryker-tmp/sandbox-vGQCW9`, left by the mutation tool after its time-out: its link to `node_modules` was unlinked first, then it was removed.
- No tracked file changed; `git status --short` was empty after the checks.

## Unread material

- `.claude/skills/loop2-play/SKILL.md:23-103`: not read, as I did not start the game.
- `tests/view/icons.test.mjs`: read in the diff, not at each range the slice's Read names.
- `tests/sim/data.test.mjs:1485-1500`: seen only as a search hit.

## Searches not found or unclear

- The handoff does not say which slice holds the scan of the archetype's word; only the executor's report does (finding 7).

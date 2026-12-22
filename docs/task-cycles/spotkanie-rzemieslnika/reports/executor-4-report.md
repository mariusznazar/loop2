# Report: executor of slice 4 (the craftsman in the game's data, with its icon)

**Status:** `done with concerns`

Three commits on `task/spotkanie-rzemieslnika`, base `af19b3d9`. The coordinator answered the one question (section "Questions"): the scan of the archetype's word belongs to slice 18, so the extension is undone and the test passes again. Concerns are listed under "Concerns".

## Commits

- `4389315e` feat: :sparkles: add the craftsman to the archetype data with its anvil icon, its credit and its four sheets
- `e08b42f3` test: :white_check_mark: make the content-identifiers scan look for the archetype's word, also capitalised (superseded by the next commit)
- `5e436045` test: :white_check_mark: take the archetype word out of the content-identifiers scan, keeping the craftsman's name (net effect on that file: the craftsman's name line added)

## Files changed (added / removed lines)

- `assets/icons/anvil.svg`: 1 / 0 (new)
- `src/browser/sim/data/archetypes.ts`: 23 / 0
- `src/browser/sim/data/scene.ts`: 6 / 0
- `src/browser/view/credits.ts`: 5 / 0
- `tests/sim/archetypes.test.mjs`: 57 / 0 (new)
- `tests/sim/content-identifiers.test.mjs`: 1 / 0 (net, against the base; the craftsman's name line)
- `tests/view/icon-credits.test.mjs`: 2 / 0
- `tests/view/icons.test.mjs`: 24 / 3

## Choices made (with the way rejected)

- **Field names in `ArchetypeDef`:** `word` (the word of the sentences, `"mag"` / `"rzemieślnik"`) and `hasNatureEnergy` (`true` for the mage, `false` for the craftsman). The plan names neither. Rejected: deriving "has nature energy" from the spell list in the predispositions, because D-175 wants the flag in the archetype's data. Cost if wrong: a rename in four files.
- **Anvil file:** the 3b copy (`.runs/executor-3b/pictures/anvil.svg`) holds a black background rectangle (`M0 0h512v512H0z`) and a white shape. I removed the rectangle and set the shape's fill to `#f4f4f5`, the colour `cultist.svg` uses. The result is one path, as the mage's file is. I did not use `anvil-page.html` or `compare.html` from the 3b folder.
- **Craftsman sheets, frame counts:** taken from the PNG widths at 64 px per frame: idle 256 px = 4 frames, run 384 px = 6, bend 384 px = 6, death 512 px = 8. The bend sheet has 6 frames where the mage's has 4. If the bend sheet should be read differently, change `SCENE_MAGES.craftsman.bend` only.
- **Observation, not changed:** `src/browser/sim/saved-game.ts:1786` accepts any key of `ARCHETYPES` as an archetype of a saved character. A hand-made save naming `craftsman` now loads where it was refused before. No control creates such a save.

## Checks (command, exit code)

- `npm test -- tests/sim/archetypes.test.mjs`: exit 1 before the data change (four failures on the assertions: "the craftsman is in the data", the mage's word and flag among them); exit 0 after.
- `npm test -- tests/view/icon-credits.test.mjs`: exit 1 with the anvil file present and no title written out ("anvil.svg: no title is written out in the check, as no title fact names it"); exit 0 after the table entries.
- `npm test -- tests/view/icons.test.mjs`: exit 0 (not seen failing; the section test and the craftsman data test were written after the data change).
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 1 after the word extension (commit `e08b42f3`): the scan flagged `src/browser/view/combat-line.ts` and `src/browser/view/now-lines.ts`, whose sentences stand "Mag …" literally. Undone by `5e436045`; rerun after the undo: **exit 0**.
- Rerun after the undo, all exit 0: `npm test -- tests/sim/archetypes.test.mjs`, `npm test -- tests/view/icon-credits.test.mjs`, `npm test -- tests/view/icons.test.mjs`, `npm test -- tests/sim/data.test.mjs`, `npm test -- tests/invariants/test_icon_file_content.py`, and `npm run build`.
- `npm test -- tests/sim/data.test.mjs`: exit 0.
- `npm test -- tests/invariants/test_icon_file_content.py`: exit 0.
- `npm run build`: exit 0.
- Further focused tests that read the archetype data or the scene data, all exit 0: `tests/sim/repertoire.test.mjs`, `tests/sim/rules.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/spells-data.test.mjs`, `tests/sim/tending.test.mjs`, `tests/view/character-screen.test.mjs`, `tests/view/headquarters-screen.test.mjs`, `tests/view/scene-picture.test.mjs`, `tests/view/character-parts.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/team.test.mjs`.
- Not run: the full gate (`npm test` without a file; the handoff forbids it), the foundation check (not in this slice's *Checks*), the mutation tool (no simulation logic changed beyond data).

## Own-work check (section 3 of the method)

- Requirement the slice most likely misses: that the craftsman is in no control, and that the mage stays the only archetype a character can be created with. Check: the code paths that create a character read `CREATED_ARCHETYPE` (`src/browser/sim/game.ts:318`, `src/browser/view/team-cards.tsx:311`), and the Understanding reads `CREATED_ARCHETYPE` for a new game (`src/browser/sim/understanding.ts:319`). The focused simulation tests pass. Not exercised in the browser, see the walkthrough.

## Walkthrough (`.the-way/task-cycle/change/walkthrough.md`)

The change alters what a user sees: one line in the credits section.

- **Cases checked:**
  1. The credits section on the login card, opened by "Autorzy grafiki", in Chromium through `playwright-cli` at `https://127.0.0.1:63781` (the local game of this worktree). Verdict: as required. The craftsman's line reads "Rzemieślnik: „Anvil icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)", right after the mage's line and before "szukanie mapy albo zasobu". Its link points to `https://game-icons.net/1x1/lorc/anvil.html`. Source: the page snapshot `.playwright-cli/page-2026-12-22T11-28-50-044Z.yml`, lines 465 to 467.
  2. `GET /icons/anvil.svg` on the same address: 200, `image/svg+xml`, bytes equal to `assets/icons/anvil.svg` (checked with `curl -sk` and `cmp`).
- **Not checked:** signing in, creating a character, and the screens Siedziba and Postać with a craftsman. The reason: the change adds no control, and the craftsman cannot be picked in the game yet (decision D-541 and the slice's limits). The absence of any visible change there is supported by the focused tests above, which is a reading and not a walk, so these cases stay unchecked.
- **Side observation:** none in the snapshot beyond the expected mail line in the local start.
- The local start was stopped with `npm run local:stop` (exit 0), and the `playwright-cli` session closed. The `.playwright-cli/` folder and `dist/` are the tools' and the build's files, ignored by git.

## Reaches beyond the dispatch

- Read the whole of `guidelines/styleguide-browser-view.md` (1763 lines, in two reads), `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md` and `src/browser/AGENTS.md`, as the handoff names.
- Read `foundations/decisions.md` D-175 and D-541 whole (by range found with grep), and `foundations/environment_facts.md` `game-icons-anvil-title`.
- Read `.claude/skills/loop2-play/SKILL.md` lines 20 to 110 (start and operation sections).
- Read `a rule file of the author's private notes` and `git.md` when the hook asked for them. A heredoc for a test append was blocked by the hook once and redone with the edit tool.

## Working copies

- Made by me: none as a copy of the repository or a worktree. The `.playwright-cli/` files are the `playwright-cli` tool's own session output, ignored by git, and stay outside the working-copy rule.
- The anvil input `.runs/executor-3b/pictures/anvil.svg` is the 3b slice's file, read as input and not removed.

## Other places that state what changed

- Searched: every tracked file (except `.the-way`) for prose that says the mage is the only archetype (`only archetype`, `one archetype`, `jedyn… archetyp`, `mage alone`). Found only foundation decisions (`foundations/decisions.md` lines 6760, 6763, 8639, 9158, 14035), which describe earlier states and are not changed by this slice. No product or test prose states a count of archetypes.
- Changed by me: `tests/view/icons.test.mjs` (`ARCHETYPE_ICONS`, `TITLES`, the credits-section test, a new craftsman data test) and `tests/view/icon-credits.test.mjs` (`AUTHORS`, `TITLES`), which are the tables of the icon credits.
- Named, not changed: `src/browser/view/combat-line.ts` and `src/browser/view/now-lines.ts`, which stand the mage's word in literal sentences; the scan of that word belongs to slice 18 (see Questions).

## Searches not found or unclear

- None beyond the sentence search above.

## Unread material

- `.runs/task-cycles/spotkanie-rzemieslnika/task.md` and the plan's *Foundation entries* table: not read (the handoff forbids `task.md`, `plan.md` and `cycle.md`). The row numbers 11 to 14 in the handoff were matched to the decisions D-175 and D-541 and the environment fact by their content.
- `foundations/invariants.md` ranges: read for `content-identifiers`, `icon-file-content`, `icon-credits` and `loop2-container-icons`, as the handoff gives them.

## Questions (answered)

1. **Content-identifiers word scan.** Answered by the coordinator: do not change the two view files; the scan of the archetype's word, also capitalised, is slice 18's. Done: the extension is undone in `5e436045`, and the test keeps only the craftsman's name among the names it looks for.
2. **Field names `word` and `hasNatureEnergy`:** confirmed by the coordinator, kept.
3. **Bend sheet of 6 frames:** confirmed by the coordinator, kept.

## Concerns

- `src/browser/sim/saved-game.ts:1786` accepts any key of `ARCHETYPES` as a character's archetype, so a hand-made save naming `craftsman` now loads where it was refused before. No control creates such a save.
- The content-identifiers scan does not yet cover the archetype's word; `combat-line.ts` and `now-lines.ts` keep their "Mag …" literals until slices 16 and 17, and the scan extension waits for slice 18, as the coordinator set.
- The walkthrough is partial (see below).

## Fix of the review's findings (`reports/slice-4-findings.md`)

Commit `78693a28` (test: quote D-541 from the start of its sentence and format the archetype test). Status of the fix: findings 1 and 2 fixed; no finding contested.

1. **Foundation check, `tests/sim/archetypes.test.mjs:16`, the D-541 quotation begins mid-sentence.** Fixed: the quotation is now `D-541 "The mage stands in the Understanding from the start of a new game"`, which begins the entry's first sentence. Check: `python -B .the-way/elements/common/foundation_check.py`, exit 0, "0 errors". One warning remains, not in this slice's files: `foundations/invariants.md:1187`, `understanding-order` reads `test` and its sentence is changed by this change, while no file citing it changed (`tests/sim/understanding-order.test.mjs`); the warning asks the request to name it, which is the orchestrator's to carry.
2. **Prettier, `tests/sim/archetypes.test.mjs:38-50`.** Fixed: `npx prettier --write tests/sim/archetypes.test.mjs`; the diff is the layout of the `assert.deepEqual` call only, with no change of content. Check: `npm test -- tests/quality/test_quality_invariants.py`, exit 0; `npx prettier --check` on the changed TypeScript and test files reports all clean.

Affected checks rerun after the fix: `npm test -- tests/sim/archetypes.test.mjs`, exit 0.

Finding 3: the findings file cites "finding 3" in finding 1 ("see finding 3 when choosing the replacement"), but the file holds only findings 1 and 2. I did not find a third finding in it, so I could not fix one; I chose the replacement quotation from the entry's first sentence alone. The coordinator should confirm whether a finding 3 was lost.

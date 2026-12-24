# Report — merge of `main` into `task/zaklinanie`

**Status:** done with concerns

## Commits (not pushed, on top of `4193e145`)

- `bd0f32aa` Merge remote-tracking branch 'origin/main' into task/zaklinanie
- `2f684886` feat: :sparkles: show the four enchantings in the movement and with the thing of „Otul”
- `7676d007` docs: :card_file_box: name in D-71 the wear and the slowing of worn clothing and the loot before completion
- `12991df4` test: :white_check_mark: name the four enchantings in the row of „Otul” on the drawings page

## Concerns

1. **`origin/main` had moved past the handoff.** It stood at `7f8cd661`, with pull request 258 (the landscapes of the maps) on top of `5e6e31a2`. I merged `origin/main` as it stood, so 258 is in the branch too. I noticed this only from the log and did not stop to ask.
2. **Two textual conflicts, not one.** The second came with pull request 258.
3. **The picture does not tell the four „Zaklnij” from one another or from „Otul”.** The human should be able to see that in the request.
4. The full run of view and sim tests had one failure, mended in `12991df4`; after it only the three changed test files were run again, not the whole batch.

## Conflicts and resolution

- `foundations/decisions.md`, D-147, *Rejected*: kept the two ways `main` added and appended the branch's clause „for the sentence of a weapon's power, what was weighed is unknown.”
- `src/browser/sim/body.ts`, imports: `MapDef` from `./data/map-defs.js` (moved by 258), and the branch's `clothingWarmthLeft` from `./enchanting.js` kept.

## What must hold

1. **Movement of the four.** Each `Zaklnij` plays `wrap` (the movement of „Otul”) with its held thing, the ribbon of light (`movements-doings.ts`); no new drawing. Changed: D-720 (one added sentence, *Origin*, *Rationale*, *Rejected*), invariant `scene-picture-coverage`, `tests/view/doing-movements.test.mjs` (the four excepted from the two "of its own" checks; a new test that they show what „Otul” shows), styleguide, both copies of `loop2-scene-art`, and the expected row label in `tests/view/drawings-list.test.mjs` (two doings with one movement and thing share a row). The source is named in D-720's *Origin* (comment 8026743059, point 8, which I read); the invariant points at D-720 and does not repeat the address.
   - Rejected: `renew` („Odnów”), which holds two things, one of them a weapon handle that would be wrong at „Zaklnij ciepłem”. Cost if wrong: four rows of data, one test, one sentence.
2. **Row „Teraz” after a fight.** Checked on screen at both sizes: in the minute of resolution it reads „Zaklnij płomykiem — Kamienny nóż”, one line on the computer, two lines with an ellipsis on the phone (`scrollHeight` 84, `clientHeight` 42). `phone-measure.js`: no sideways scroll, no text over its frame. The words „Walczy z …” before that minute were not looked at.
3. **`USES_BACKPACK`** holds the four (`scene-gathering.ts`); the tests of the effects pass.
4. **Saved game version:** 30 on the branch, 29 on `origin/main`.
5. **Decision numbers:** no heading stands twice in the merged log.
6. **Row 10 of the plan** (the orchestrator's later point; this task now merges before task 11). D-71 has one new sentence in its first paragraph (cooling slowed and wear borne in the body's step) and one in its second (loot in the backpack before the check of completion); D-480 and D-481 derive from D-71; *Verification* and *Rejected* say so. `decision:` lines added at two tests of `clothing.test.mjs` and at the loot test slice 4 wrote. No invariant added. No test written for task 11's behaviours.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 (also on the final head) |
| `npm run typecheck` | exit 0 (also on the final head) |
| `node --test tests/view/doing-movements.test.mjs`, after the merge and before the change | exit 1, 4 fail: the four have no movement and no thing (the invariant seen failing) |
| the same, after the change | exit 0, 8 pass |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` | exit 1: 6256 tests, 6255 pass, 1 fail |
| `node --test --test-concurrency=1 drawings-list, clothing, loot` | exit 0, 56 pass |
| `heavy.py -- python -B .the-way/gate/run_tests.py tests/quality` | exit 0, 113 tests OK |
| `foundation_check.py` | 0 errors (final head) |
| `check_instructions.py` | 0 errors, 0 warnings, 134 info |
| `prettier --check`, `eslint` on the changed TS and test files | exit 0 (`drawings-list.test.mjs`: prettier only) |

- **The one failure:** `drawings-list.test.mjs`, „the names of the present data label the groups and their motions”. The sharing of the movement causes it, so it is this branch's; `origin/main` has no such actions. I did not run it on `origin/main`.
- **Long command:** the view and sim run took about 16 minutes (`duration_ms` 958584) at `--test-concurrency=2`, the limit of this computer.
- **Not run:** `npm test` whole, `tests/browser`, the tests directly under `tests/`, `tests/balance`, `tests/invariants`, `tests/agent_workflow`, Stryker, the full `progression` measurement.

## Walk

Windows 11, headless Chromium of the pinned `playwright-core` (software drawing, so the walk shows which movement plays and what is held, not the look), the built game through `local-start`, 1280×720 and 360×740 with touch. States composed and sent by the ordinary save request.

| Case | Verdict |
|---|---|
| Enchanting a stone knife on Skraj lasu: the mage holds the ribbon of light in both hands, the frames differ, both sizes | pass |
| Row „Teraz” while enchanting, both sizes | pass |
| Row „Teraz” in the minute a fight with a wolf resolves (Las — głębiej, state held repeatable by the script), both sizes | pass |

Script, kept: `reports/merge-walk.test.mjs` (copy into a directory directly under `.runs/`, `npm run build`, `node --test <copy>`).

Screenshots, `github.com/mariusznazar/screenshots`, branch `loop2/zaklinanie`, commit `5765fce1`:

![enchanting, computer](https://github.com/mariusznazar/screenshots/blob/5765fce15cde0e840311d11edd6fe9ac7d826234/loop2/zaklinanie/merge-enchanting-computer.png?raw=true)
![the movement of enchanting, phone](https://github.com/mariusznazar/screenshots/blob/5765fce15cde0e840311d11edd6fe9ac7d826234/loop2/zaklinanie/merge-movement-phone.png?raw=true)
![row „Teraz” after a fight, phone](https://github.com/mariusznazar/screenshots/blob/5765fce15cde0e840311d11edd6fe9ac7d826234/loop2/zaklinanie/merge-now-row-after-fight-phone.png?raw=true)

## Own-work check

Requirement judged most likely unmet: some text still says each action has a movement of its own. Check: `rg -U` over the tracked files for the phrases in both languages. It showed D-720, the invariant, the styleguide, both skill copies and the test, all changed; the other hits speak of resources or of other things.

## Other places that state what changed

As above. Left as they are: D-720's *Rationale* sentence that each new action costs a drawing and a movement (rationale), and the sentences on resources (task 253's).

**Unread material:**
- `plan.md`: only a preview of the section *Foundation entries* and row 10 with the lines naming it.
- Of the decision skill: `SKILL.md` and `template.md` read; `read.md`, `decide_entry.md` and `way_of_working.md` not read. The invariant was edited without reading `the-way-record-invariant`.
- `loop2-scene-art`: the part on adding movements and things. `styleguide-browser-view.md`: the lines on the scene's movements. `testing.md`: the rules from „Choosing the level” to „Behaviour, not implementation”. `coding.md`, `coding-content-data.md`, `testing.md` and `src/browser/AGENTS.md` were read after the commits, not before.

**Searches not found or unclear:**
- The handoff named `origin/main` at `5e6e31a2` and one conflict; the ref stood at `7f8cd661` with two.

**Reaches beyond the dispatch:** `scripts/test.py`, `tests/browser/local-game.mjs` and `known-game.mjs`, `executor-4`, `executor-7` (probe), `executor-10` and `executor-20` files, for the tests of row 10 and for composing the walk.

**Working copies:** `.runs/merge/` (logs, edit scripts, walk script, screenshots, a clone of the screenshots repository) removed. One file holding the GitHub comment stood in the session's scratch directory, against the rule on working copies; removed.

## Fix of the review's blocking finding

The header of `src/browser/sim/data/movements-doings.ts` now names the exception of the four „Zaklnij” (D-720). Searched the tracked files again, without `.the-way`, for other wordings of the claim in both languages (each action with a movement or a thing of its own, differing from every other): no other place states it without the exception; the other hits speak of resources or of other things. The Minor finding (the wording of D-720's *Origin*) is left for the request.

Checks: `npm run build` exit 0, `node --test tests/view/doing-movements.test.mjs` exit 0 (8 pass), `prettier --check` and `eslint` on the file exit 0, `foundation_check.py` 0 errors. Not run: the other tests (a comment alone changed).

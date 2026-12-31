# executor-4 — Slice 4: three branches are gone from the trees

**Status:** done with concerns

## Files and commit

Commit `9bb553ebc` (base `281707fc6`), 21 lines added, 286 removed:

| File | + | - |
| --- | --- | --- |
| `balance/players/edge-daily-best.json` | 0 | 1 |
| `balance/players/edge-daily-decent.json` | 0 | 1 |
| `balance/players/edge-daily-decent-stock.json` | 0 | 1 |
| `src/browser/sim/data/branches-without-number.ts` | 0 | 9 |
| `src/browser/sim/data/skills.ts` | 3 | 22 |
| `src/browser/sim/data/former-names.ts` | 6 | 1 |
| `tests/sim/former-names.test.mjs` | 12 | 1 |
| `tests/sim/paw-kick.test.mjs` (deleted) | 0 | 250 |

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| seen failing first: build, then `node --test --test-concurrency=2 tests/sim/former-names.test.mjs` with the ids gone from the data and no rows yet | 1 | 19 pass, 2 fail: "the register, the data and the former names agree" (names `parry`, `agileDodge`, `pawKick`) and "the three removed branches answer with the names the player read" |
| `heavy.py -- npm run build` | 0 | |
| `heavy.py -- node --test --test-concurrency=2 tests/sim/former-names.test.mjs tests/sim/carried-trees.test.mjs tests/sim/content-identifiers.test.mjs tests/balance/campaign.test.mjs tests/balance/cli.test.mjs` | 0 | 97 tests, 97 pass, 0 skipped |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 131 errors, all "quotation stands in no binding sentence" in files under `tests/sim/` and `tests/view/`; none in a file I changed. Not measured on the base; my change edits no foundation file and adds no quotation |
| `npx prettier --check` and `npx eslint` on the changed files (eslint without the JSON files) | 0 / 0 | |

No other test file was run, the ones the Goal announces as failing included.

## Own-work check

Requirement most likely missed: "the points of all levels stay below the cost of the whole tree" (D-493) with the three branches gone. Check: in the running game, at the last level of each of the three trees, bought every rank that could be bought. It showed that no tree can be bought whole:
- „Walka bronią jednoręczną” (6 points): 4 ranks of „Mocniejszy cios”, 2 points left, „Rzut bronią” costs 3.
- „Kopanie” (4 points): „Cięższy kop” twice and one rank of „Podcięcie”, its second not affordable.
- „Unik przed ciosem” (6 points): „Kontra” twice, 2 points left, „Czujność” costs 3.

## Walk

System: Windows 11, `npm run local` at `https://127.0.0.1:65138`, Chromium headless through Playwright CLI (session `executor4`), account `walk@example.test`. State put through `PUT /api/saved-game`: `knownTeam()` of `tests/browser/known-game.mjs` with the three trees at their last level and no rank bought. Character: Mag żywiołów.

| Case | By what | Verdict |
| --- | --- | --- |
| „Walka bronią jednoręczną” lists „Mocniejszy cios” and „Rzut bronią” only, no „Parowanie”; level 7, 6 points | Postać, 1280×720; phone config 360×740 with touch | passed in both layouts (level and points read in the computer layout) |
| „Kopanie” lists „Cięższy kop” and „Podcięcie”, no „Kop w łapę”; level 5, 4 points | the same | passed in both layouts (level and points read in the computer layout) |
| „Unik przed ciosem” lists „Kontra” and „Czujność”, no „Zwinny odskok”; level 7, 6 points | the same | passed in both layouts (level and points read in the computer layout) |
| The points do not buy a whole tree | „Kup” until none is enabled, computer layout | passed |
| Phone layout with the three trees opened one after another: nothing scrolls sideways, no text over its frame, no touch area under 48 px | `phone-measure.js` after the three trees were closed again, plus the sideways-scroll read with each open | passed; note the full measure ran with the trees closed |
| Side observation | | In the phone layout the text of a skill's row held no level and no points (computer layout does). My change touches no view code; I did not check whether this is designed |

**What I did not check:**
- A carried game that held one of the removed branches coming back empty on the screen: a carried save needs the version raise of a later slice; the rule itself is held by `tests/sim/carried-trees.test.mjs` and the names by the new test.
- „Kopnij w łapę” in the program editor and in a fight: by reading `src/browser/sim/skills.ts` (`openingsBought` answers true where no branch opens an action), the action is now open to every character, with no purchase, until Slice 5 removes it. Expected from the Goal; not walked.
- Full `phone-measure.js` with a tree open.

Left to later slices by the Goal: „Kontra” from level 1 and its new effect, „Podcięcie” with one rank for 3 and its new effect (the walk still shows the old ones).

No error outside the task's scope. The only console errors were the two 401 of `/api/account` before signing in.

## Concerns

- The Goal's list of tests left failing may be incomplete. These also use a removed branch in their state and are not on the list: `tests/sim/combat-spells.test.mjs` (`agileDodge`, line 27) and `tests/sim/rule-conditions.test.mjs` (`pawKick`, line 70). I did not run them (not named by the Checks), so whether they fail is unknown.

## Choices

- Added one test to `tests/sim/former-names.test.mjs` for the three names (the register test alone accepts any name). Rejected: rows with no test of the names; cost if wrong, a mistyped name in the notice passes.
- Kept the effect kinds „reduction” and „weakening” of `strike`, which lose their only branch here; their code is in the fight, which later slices rebuild. Cost if wrong: dead code stays.

## Other places that state what changed

Searched the repository (without `.the-way`) for `parry|pawKick|agileDodge|Parowanie|Kop w łapę|Zwinny odskok`, for `kickPaw`, for the dropped thresholds and for `paw-kick`.

Changed: the places in the files of my *Change*.

Named only, outside my *Change*:
- `src/browser/sim/combat.ts:269`: comment names „Parowanie” as a branch that weakens a blow. No later slice of those I read is stated to own this comment.
- `src/browser/sim/data/actions.ts:585`: comment says the branch „Kop w łapę” opens „Kopnij w łapę” (Slice 5 removes the action).
- `src/browser/sim/data/movements-branches.ts`, `action-nouns.ts`, `types.ts`, `program.ts`, `program-check.ts`, `action-price.ts`, `action-kinds.ts`: the action `kickPaw` itself (Slice 5).
- Tests that still use the removed ids or old thresholds: `breastplate`, `counter`, `data`, `deeper-branches`, `eating-time`, `shield`, `skills` (line 130), `throw` (line 285), `tiers`, `weakening`, `weapon-powers`, `saved-game*`, `completed-understanding`, the `carried-document-*` fixtures, `carried-versions`, `combat-spells`, `rule-conditions` under `tests/sim/`; `character-skills`, `knowledge-trees`, `spell-trees`, `combat-line` under `tests/view/`.
- `foundations/decisions.md`: the remaining mentions of the three names are the new decisions and records of the change; not edited.

Repeats of code: none taken over.

## Reach beyond the dispatch

- `src/browser/sim/skills.ts` (`openingsBought`, `branchActionAvailable`) and `src/browser/sim/branch-actions.ts`: what an action with no branch does.
- `foundations/decisions.md` D-493, D-495 (from line 8881): the thresholds to compare with.
- `tests/browser/known-game.mjs`, `tests/browser/local-game.mjs`, the rest of the phone section of `.claude/skills/loop2-play/SKILL.md`, `ui_check.md`: the walk.
- `a private note` and `git.md`: served by a hook of the session.

## Working copies

`.runs/executor-4/` of the worktree (edit and walk scripts, logs, six element screenshots): removed. The local start was stopped (`npm run local:stop`) and the browser session closed. Playwright CLI's own files stay under `.playwright-cli/`, ignored by git.

**Unread material:** none of what the Read names. Of the plan and the task I read only the passages of the handoff, and ran searches on `plan.md` for the lines of its slices and foundation rows.

**Searches not found or unclear:** none.

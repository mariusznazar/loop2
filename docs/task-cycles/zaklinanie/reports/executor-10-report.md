# Executor of slice 10 — Martwa strefa puts out enchanting and silences the enchanted things

**Status:** done with concerns

The concerns are one test file outside the *Change* that had to follow (`tests/view/map-page.test.mjs`), five tests of `tests/sim/data.test.mjs` that already fail on the base, and the side observation of the walk.

## Commits and files

`fe1b25cc feat: :sparkles: silence enchanted things on Martwa strefa and say so on its page and badge` (base `de38df5b`), not pushed.

| Added | Removed | File |
|---|---|---|
| 1 | 1 | `src/browser/sim/combat.ts` |
| 5 | 4 | `src/browser/sim/data/maps.ts` |
| 27 | 10 | `src/browser/sim/enchanting.ts` |
| 35 | 19 | `src/browser/view/gear-lines.ts` |
| 8 | 1 | `src/browser/view/map-lines.ts` |
| 1 | 1 | `src/browser/view/world-area.tsx` |
| 76 | 0 | `tests/sim/suppression-effects.test.mjs` |
| 18 | 5 | `tests/sim/suppression.test.mjs` |
| 30 | 0 | `tests/view/item-badges.test.mjs` |
| 19 | 0 | `tests/view/map-lines.test.mjs` |
| 3 | 1 | `tests/view/map-page.test.mjs` |

## Choices

- `silencesPowers(suppressed)` in `enchanting.ts` is the one test of „does this map silence”; `powerOf(piece, mapId)` uses it through `suppressedOn`, and `capLines` calls it with the map's list. The badge asks `powerOf` with the map. Rejected: the literal `"enchanting"` in the view (two places to keep in step). Cost if wrong: small.
- `powerAtBlow` takes the map as a third parameter. Rejected: putting the map into `Fight` (a wider change of the combat state).
- `enchantRefusal` now reads `gearPieces[slot]?.enchantment` itself, not `powerOf`: „już zaklęte” asks what the piece holds, not what acts.
- `gearBadges(character, mapId)` requires the map; its one caller passes `run.mapId`.
- `enchanting.ts` now imports `understanding.ts` (`suppressedOn`); no cycle, `understanding.ts` does not import `enchanting.ts`.

## Plan and code

- `tests/view/map-page.test.mjs` is in the *Checks* but not in the *Change*. It lists the lines of „Odbiera” of Martwa strefa, so it failed after the change; I added the two lines and changed the count from 8 to 10.
- The *Goal* says `tests/view/suppressed-pick.test.mjs` is left red. It passes (5 of 5): it does not list the suppressed skills as a whole. Slice 16 may have nothing to repair there for this slice.
- `tests/sim/suppression.test.mjs`: the four „Zaklnij” actions joined `SPELL_ACTIONS`. „Żar” and „Szron” are opened by branches, so the case now buys those two branches (`ENCHANTER`) and, as for „Zawierucha”, does not expect branch actions outside a map run.

## Tests seen failing first

Before the code, `npm run build` then each file, all exit 1 on assertions:

- `npm test -- tests/sim/suppression-effects.test.mjs`: 17 pass, 2 fail (the two new cases)
- `npm test -- tests/sim/suppression.test.mjs`: 9 pass, 2 fail
- `npm test -- tests/view/map-lines.test.mjs`: 17 pass, 2 fail
- `npm test -- tests/view/item-badges.test.mjs`: 20 pass, 1 fail
- `npm test -- tests/view/map-page.test.mjs`: 12 pass, 1 fail

One expected value of my own new test was wrong: the wolf goes first in these fights, so on Las the flame takes off the second blow (`[7, 3]`, not `[3, 7]`). Corrected from the order of the turns that the failing run on Martwa strefa showed (`[7, 3]` with the power still acting there).

## Checks after the change

All exit 0 unless said.

- `npm run build`, `npm run typecheck`
- `npm test -- <file>`: `suppression-effects` 19/19, `suppression` 11/11, `suppression-reasons` 10/10, `saved-game-suppression` 5/5, `weapon-powers` 19/19, `warm-clothing` 9/9, `map-lines` 19/19, `map-page` 13/13, `item-badges` 21/21
- Also: `suppressed-pick` 5/5, `hand-piece-words` 3/3, `dead-zone-program` 2/2, `content-identifiers` 6/6, `saved-game-admitted` 13/13, `former-names` 17/17, `map-run-tiles` 6/6, `map-catalog` 14/14, `catalog-lines` 17/17, `end-window-lines` 12/12, `strip-lines` 9/9, `body-row-explanation` 6/6
- `npx prettier --check` and `npx eslint` on the changed files
- `npm test -- tests/sim/data.test.mjs`: exit 1, 67 pass, 5 fail. **The same 5 fail on the base** (working copy of `de38df5b`): „each action names its group…”, „the items are the seven resources…” (`enchantable`), „the character skills grow the listed pairs…”, „the elemental mage holds the shared trees…” (`enchanting`), „every action and condition stands in exactly one row…” (`enchantFlame`). They are not of this slice; I did not change them. Unless a later slice of the plan repairs them, the full gate fails on them.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 27 errors. The base gives the same list (compared line by line with line numbers removed).
- Not run: `npm test` whole, `tests/balance/agreement.test.mjs`, `tests/quality`, the browser tests (the full gate runs in CI). I changed no curve, price, healing or reference program, so no `progression` measurement is due.

## Own-work check

Requirement most likely missed: „a craftsman too, in a weapon and in clothing, and the piece keeps its enchantment”. Checks: the two new cases of `suppression-effects` (a craftsman's flame club in a fight and a warm tunic in a minute of the body, on Martwa strefa and on Las) — both failed before the code and pass now.

## Walk

Where: Windows 11, headless Chromium of Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:63720`, a made-up account at `example.test`; phone layout 360 × 740 and computer layout 1280 × 720. States were composed with the simulation's functions and sent by the ordinary save request (`executor-10-compose.mjs` beside this report: `node <it> <map> <characterId>`, run from the worktree's root after `npm run build`). Its program rule was „Zaklnij szronem” for the first walk and „Zaklnij płomykiem” for the reason of the rule.

| Case | By what | Verdict |
|---|---|---|
| Page of Martwa strefa: „gasi: Zaklinanie przedmiotów” last among „gasi:”, then „zaklęte rzeczy działają tu jak zwykłe”, both in `warning` | DOM text and colour, screenshot, both layouts | pass (all 10 lines `rgb(254, 154, 0)`) |
| Page of a map that suppresses nothing (Las) has no „Odbiera” | DOM | pass |
| Badge of the frost club on Martwa strefa: „…, szron tu nie działa”, no comma, for a craftsman and a mage | DOM of the run screen | pass |
| The badge at 360 px wraps inside its frame, no side scroll | box of the badge (21–339 inside 8–352), `phone-measure.js` on the run screen with the tab „Plecak” | pass |
| The same club on Las: „…, szron” with no such words | DOM, computer layout | pass |
| Postać writes no „tu nie działa” | text of `#/postac/1` | pass |
| Rule „Zaklnij płomykiem” of a mage on Martwa strefa reads „wygaszone na tej mapie” | DOM, screenshot | pass |
| Side observation | console and screen | no console errors; see below |

Noticed on the way:

- „Zaklnij szronem” of a mage without the branch reads „gałąź niewykupiona”, and of a craftsman „robi to mag”, on Martwa strefa too. This is the existing order of the reasons, as `suppression-reasons` holds for „Zawierucha”.
- Outside the task's scope, cause not verified: at minute 0, paused, the run screen read „POTEM żadna reguła nie pasuje — postać stanie” while rule 1.2 „Eksploruj” was marked as winning and counted „Wykonano 1×”. It was a composed state (sent and paused at minute 0), and may come from that.

What I did not check: a fight or the warmth on Martwa strefa in the running game (the tests cover both); `phone-measure.js` on the page of the map (read only that `scrollWidth` equals `clientWidth`, 360); a chest tile of an enchanted piece (the chest was empty, and its words do not take a map); touch taps (the change adds no control).

Screenshots, pushed to the screenshots repository (commit `a439b9d`):

![badge of the club on Martwa strefa, phone](https://github.com/mariusznazar/screenshots/blob/a439b9d619ccb14d866c793d8d6582aeca2c4cd8/loop2/zaklinanie/slice10-badge-phone.png?raw=true)

![„Odbiera” of Martwa strefa, phone](https://github.com/mariusznazar/screenshots/blob/a439b9d619ccb14d866c793d8d6582aeca2c4cd8/loop2/zaklinanie/slice10-map-page-phone.png?raw=true)

## Foundation entries

The *Verification* of D-120 („For the power of an enchanted piece on such a map, which no test holds yet…”), of D-327 („No test holds yet the line of the enchanted things”) and of D-467 („No test holds yet the words of an enchantment”) now have tests that carry `decision:` lines with their sentences. I left the entries as they are, as the handoff says.

## Reaches beyond the dispatch

- `tests/view/map-page.test.mjs`, `tests/sim/data.test.mjs` (run only), `.claude/skills/loop2-balance/SKILL.md` lines 350–362 (a hit of the search), `.claude/skills/loop2-play/compose-state.mjs` and `tests/sim/warm-clothing.test.mjs`, `tests/sim/weapon-powers.test.mjs` (how to build the test states).

## Working copies

All stood in `.runs/executor-10/`: the edit scripts, the compose script and states, logs, browser scripts, screenshots, the clone of the screenshots repository, and twice a worktree of `de38df5b` at `.runs/executor-10/base` (removed with `git worktree remove --force` and pruned). The directory is removed, and so is `.playwright-cli/`. The local game is stopped and the browser closed. Only `executor-10-compose.mjs` is kept, beside this report.

## Other places that state what changed

Searched the files git lists (without `.the-way`) for „every spell tree”, „eight spell trees”, „suppresses every”, „suppressed spells”, „wszystkie drzewa czarów”, and for „Martwa strefa” together with czar, spell, wygas, gasi, suppress, drzew, magi.

- Changed: the comment over `deadZone` and over its rungs in `src/browser/sim/data/maps.ts`; the header comment and the precondition's title in `tests/sim/suppression.test.mjs`; the doc comments of the changed functions.
- Named only, all outside the *Change* and still true though they name the spells alone: `tests/balance/agreement.test.mjs:580`, `tests/sim/saved-game-admitted.test.mjs:5`, `tests/sim/saved-game-suppression.test.mjs:3` and `:50`, `tests/sim/suppression-effects.test.mjs:1` (in the *Change*, its old header is about the spell branches), `tests/view/suppressed-pick.test.mjs:3`, `tests/sim/suppression-reasons.test.mjs:88`.
- No repeat of code was taken over.

## Unread material

- `guidelines/styleguide-browser-view.md:1-104`: read in part. The output was cut; I saw the head, „When to read” and the start of the table of roles, not the rest of the role rows. Lines 1762–1805 and 1846–1888 were read whole.
- `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`: read whole, when their step came.
- Everything else of *Read*: whole.

## Searches not found or unclear

- The handoff's „left red” for `suppressed-pick` did not happen (above).
- The 5 failures of `tests/sim/data.test.mjs` on the base are named nowhere in the handoff.

# Fix report — Minor findings 1–7 of the review of the whole change

**Status: done.** Head fixed from `f34b0d7a`; new commits (oldest first): `bd62ba37`, `5ec5741f`, `7dade0a9`. Nothing pushed, nothing uncommitted. Finding 8 is not mine.

## The findings

1. **Fixed** (`bd62ba37`). `tests/sim/discovery.test.mjs`: the test "a piece that a recipe uses only beside another item brings „Wytwórz”…" lays a row `splint` with a recipe of a mushroom and a stick, and asserts that a gathered mushroom brings "craft" (through `discover`, with the mock run of the patrol test). Seen to kill the mutant: `.some` → `.every` at `understanding.ts` `usedByARecipe` gave `node --test tests/sim/discovery.test.mjs` exit 1 (1 failing: this test), restored, exit 0 (67 pass). The `decision:` line quotes the sentence of D-121.
2. **Fixed** (`5ec5741f`). `statusLine` in `character-status.ts` calls `inCamp(state, characterId)` for "W obozie". One unreachable `if (run === null) return null;` stays to narrow the type, with a comment. Check: `npm run typecheck` exit 0; the frame test of `character-screen.test.mjs` and `headquarters-screen.test.mjs` pass.
3. **Fixed** (`5ec5741f`). The comment "D-280. Catches „← Siedziba” missing…" stands above its own test again; the link test has its own comment ("D-447, D-280. Catches „Wybierz mapę →” missing in the camp…").
4. **Fixed** (`7dade0a9`). D-447's *Rejected*: "the pick of a map" became "a button that picks a map in the frame, as against the link to the catalogue of maps that the frame holds". D-280's *Rationale*: "no button leading to the maps stands at a character on Siedziba, whose card is a link to the screen Postać, and the link „Wybierz mapę →” of the frame there leads to the catalogue and picks no map". Binding sentences untouched. Mark: `the cycle's` for both clauses (no row carries them), as D-280 was marked in the first round; D-447 stays `row 3` for its binding sentence and `the cycle's` for the new clause. Check: `foundation_check.py` 0 errors.
5. **Fixed** (`7dade0a9`). The rule "Hints of the tutorial" now reads "tekst w `text`." (the clause about `text-secondary` and `panel` is gone; D-40's *Rationale* holds the reason).
6. **Fixed** (`7dade0a9`). D-40's complies: "a hint of the tutorial lying over the screen on `hint` with its frame in `window-frame`." (three words fewer, so the limit of 600 words holds; `foundation_check.py` 0 errors). The *Rationale* of D-40 still says "a deep fuchsia": it is a reason, not a sentence that must stay true for any value; I left it, as the finding asks only for the pair.
7. **Fixed in my report** (`reports/author-report.md`, not committed). Column *Before* of the table for fibre: "at the later of the first moss and the first fibre: with the moss first, the first fibre already brought „Napraw”, the rope and the tools tree; with the fibre first, nothing until the moss"; stone: "at the later of the first moss and the first stone, as for the fibre"; wolf's loot: "at the later of the first moss and the first wolf's loot taken"; herb: "at the first moss (the bandage's pair), with „Ucisk”; the herb alone brought only the poultice" (the tending tree came with the moss in every order, so the herb row stays at the moss, now said fully). The column *now* and the figures of the probe are unchanged. In the paragraph for the request I added one sentence before "Na Skraju lasu…": "Dotąd drzewa wytwarzania przychodziły z późniejszym z dwóch odkryć: pierwszego mchu i pierwszej sztuki własnego przedmiotu (opatrywanie — zawsze z pierwszym mchem)." The other sentences and figures (minute 30 against 150, minute 30 against never) are kept: they come from the probe and are right.

## Checks (command, exit)

`npm run build` 0; `npm run typecheck` 0; `npx eslint` on the three changed code and test files 0; `npx prettier --check` on them 0; `node --test tests/sim/discovery.test.mjs tests/view/character-screen.test.mjs tests/view/headquarters-screen.test.mjs` 0; `node tests/quality/eslint-size-rules.mjs` 0; `python -B -m unittest test_design_token_contrast test_design_token_sources test_browser_view_token_values` in `tests/invariants` 0; `python -B .the-way/elements/common/foundation_check.py` 0 (0 errors); `python -B .the-way/instruction-files/check_instructions.py` 0 (0 error, 0 warn). Not run: `npm test`, the other test files (the fix touches no more).

## Own-work check

The fix most likely to break something: the change in `statusLine` (finding 2). It keeps the three lines of the frame in every state: the frame test of `character-screen.test.mjs` covers camp, another character's run, going, paused, dead, completed, loop and stopped loop, and passes. The new test of finding 1 was seen failing under the mutant, which is its own check.

## Defects left uncorrected

None met beside the findings.

## Other places that state what changed

Searched the files git lists (`rg -U`, `.the-way` left out): "no button leading to the maps", "the pick of a map", "deep fuchsia", "jaśniejszy niż `text-secondary`", `inCamp`, "Catches „← Siedziba”". Nothing else states what the fixes altered; "deep fuchsia" stays in D-40's *Rationale* (named above); the pair of D-40 was the only example naming the value.

## Unread material

`reports/review-whole-report.md` (the handoff allows it, I did not need it); `reports/review-whole-probe_stryker.out`.

## Searches not found or unclear

None.

## Working copies

`.runs/author/` (the backup of `understanding.ts` for the mutant, commit messages, logs) removed by its full path before returning; the mutant was restored and `dist/` rebuilt from the restored source.

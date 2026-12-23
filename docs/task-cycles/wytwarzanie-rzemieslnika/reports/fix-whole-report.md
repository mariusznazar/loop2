# Report — fix of the findings of the review of the whole change

**Status:** done with concerns (finding 7 stays; parts of findings 8 and 10 are answered, not changed; see below).

## Commits (from a433af13, nothing rewritten, not pushed)

- `4546f763` fix: the cards of the hatchet and of the clothing give what „Naostrz” and „Załataj” give back.
- `1f25bac0` fix: an unknown tree of the Understanding is named as lost when a game is carried.
- `a9c72915` test: missing cases, comments, two guideline table rows.
- `2e28d77b` docs: the *Verification* of the decisions.

`combat.ts`, `combat-spells.ts`, `combat-line.ts` are untouched. No number of the simulation and no rule of a
reference program changed. Product code changes beyond comments: `view/knowledge-facts.ts` (I1),
`sim/carried-save.ts` (finding 11), and in `sim/data/skills.ts` the `BranchEffect` union split into two more members
(same types, so that each comment stands over its own kind). The balance instrument reads none of the two behaviour
changes.

## Findings

- **I1** fixed. `gearParts` writes „Naostrz oddaje 10 użyć” and „Załataj oddaje 120 min”. Expected lines in
  `tests/view/knowledge-facts.test.mjs` changed. The probe prints the part for the hatchet and all five pieces of
  clothing. D-416's `tests:` clause names the sharpening and the patching.
- **I2** fixed: comment over `deadZone` (`data/maps.ts`) and over `deadZoneClubAndBandages` (comment only).
- **1** fixed (`item-target-pick.ts`, `rule-picks.ts`).
- **2** fixed (`mending.ts` header).
- **3** fixed (`skills.ts`, union split).
- **4** fixed: `lightable` names both lightings; `genitive` documented as required of a backpack tool, and a new case
  in `tests/sim/data.test.mjs` holds it. The type stays optional.
- **5** fixed (row `balance/craftwork.mjs`, `copy`).
- **6** fixed (`archetype-picks.test.mjs`).
- **7** stays. Merging `slopeBandages` and `slopeStoneCarrier` changes the set of reference programs the running
  measurement uses, against the handoff. Nothing breaks; the cost is the same rules run twice per map.
- **8** fixed for the clauses and examples this change wrote. D-560, D-561, D-380, D-469, D-472, D-479 lost their
  pair; D-563, D-562 and others keep a pair only for the unheld part. Kept on purpose because no test holds them:
  D-416 (steps of „Wprawne krzesanie”, „Ostrzenie”, „Sucha hubka” on Wiedza), D-455 („Skrzesaj — Patyk” with a stick
  in the hand), D-121 (the tree in the game minute of the first flint), D-289 („Sznur” greyed before the craftsman
  is met), D-363 (no „użycie toporka” in a price), D-467 (cap's line on Postać, flint in the badge of the backpack).
  Older „no test holds yet” clauses the change did not write (D-145, D-379, D-199 and the like) were not audited.
- **9** fixed: D-563 cited in place of D-96; line 46 of `carried-programs.ts` cites nothing; `carried-notice.test.mjs`
  carries the `decision: D-563` line. Line 133 there is left as it is: it speaks of the kept-program sentence, whose
  wording neither decision holds.
- **10** comments fixed (`pieces.ts`, `pieces.test.mjs`, `program-editor.ts`). The remark that `rowOfKind` needs no
  exception is not acted on: it is code with its own test (a tool that shortens nothing and names no `serves`), and
  the finding is about comments.
- **11** fixed: a tree is silent only where the identifier has a former name; one with no name in any version is
  listed as a lost discovery. New case in `carried-save.test.mjs`.
- **12** fixed: case with practice at the character and at its loop; test renamed; the version 26 case compares the
  rules of „Tłuk i sznur” and „Naprawa”; comment over `NOW` in `carried-versions.test.mjs`.
- **13** fixed: case of an attack interrupting both „Skrzesaj” (failed first on the attacker's cooldown in my own
  set-up, not on the product); the stick is picked by a literal.
- **14** fixed: cap on the head and leggings on the legs.
- **15** fixed: four refusals of `flintRandom` in `saved-game-pieces.test.mjs`.
- **16** fixed (row order).

## Checks

| Check | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=3` on 17 affected files (458 tests) | 457 pass, 1 fail (the new case of finding 13) |
| the same on `flint.test.mjs` and `discovery.test.mjs` after the fix of that case (94 tests) | 0 |
| the same on `tests/view/knowledge*`, `chest-pieces`, `rule-picks`, `content-identifiers` (113 tests) | 0 |
| `npx prettier --check` and `npx eslint` on the changed `.ts`/`.mjs` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 (nothing over a threshold) |
| `foundation_check.py`, `check_instructions.py` | 0 |

Not run: the full test set, a browser, a balance run (handoff). No check ran longer than 15 minutes.

**Own-work check:** the requirement most likely missed was I1 for every marked item, not only the two the test
names. The reviewer's probe lists all seven marked items with their part.

## Other places that state what changed

Searched: „without fire”, „lights no fire”, „Napraw oddaje”, „serves no action”, „gone entry but a tree”. Changed:
the places above and D-416. The other hits speak of the page of a map („minutes without fire”) or of the decisions'
rationale, which stay.

**Defects left uncorrected:** none met.

**Unread material:** `whole-findings.md` and the handoff read whole; the task document only at the passages found by
search; `guidelines/testing.md` and `styleguide-browser-view.md` not read whole (no screen's look changed).

**Searches not found or unclear:** none.

**Reaches beyond the dispatch:** `foundation-report.md`, for the list of pairs the foundation step added (finding 8).

**Working copies:** `.runs/fix-whole/` under the task's worktree (edit scripts and logs); removed.

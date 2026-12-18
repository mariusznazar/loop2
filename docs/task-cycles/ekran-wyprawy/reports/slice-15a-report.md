done

# Slice 15a report — the line of the gear taken away

Base: the worktree's HEAD at start, branch `task/ekran-wyprawy`. Commit: `5951d875` (one commit, by path, English message, no push). Tree clean after the commit.

## Files changed

Within the plan's *Change*:
- `src/browser/view/gear-lines.ts` — +5 −21: `gearLine` removed; the file header now describes the badges of the gear. `gearEntries`, `pocketEntries`, `gearBadges`, `wearWords`, `pieceWords`, `pieceNumbers`, `mainHandWords` kept.
- `tests/view/gear-lines.test.mjs` — +6 −247: `gearLine` cases removed; the cases of `wearWords`, `mainHandWords`, `pieceWords` and `pieceNumbers` kept (toporek words, weapon words in pieces, club numbers and words, toporek numbers).
- `tests/view/hand-piece-words.test.mjs` — +5 −85: `gearLine` cases removed; the `pieceWords` damage-noun case and the `backpackText` cases kept.
- `tests/view/item-badges.test.mjs` — +102: three cases added as `gearBadges` cases (see below).

Beyond the plan's *Change*, by the orchestrator's answer of this cycle:
- `tests/view/wearable-words.test.mjs` — +1 −15: the `gearLine` import dropped; its case („the line of the gear of a map run names the main hand and the pockets, and none of what the character wears”) removed here and moved to `item-badges.test.mjs`.
- `tests/view/item-badges.test.mjs` — added to *Change* by the same answer; the case from `wearable-words` lands here.

## Moved cases (each checked against `item-badges.test.mjs`)

Moved from `gear-lines.test.mjs` (the piece's own limit whatever the skills): new case „a club's limit is its piece's own blows, whatever ranks of binding the character bought; a stick of the same skills reads „5/8””, which passes `skills` on the character and gets `gearBadges` output; D-471 Verification.

Moved from `hand-piece-words.test.mjs` (a club's blows independent of the character's counts): new case „the blows of a club in the hand are its piece's, whatever counts the character holds” with counts `{ stick: 3, club: 19 }`; D-467 Verification.

Moved from `hand-piece-words.test.mjs` (the throw for a club in the hand with no piece): new case „a club in the hand with no piece of it is a fault, not read from the count”, `assert.throws` on `/no piece of club/` through `gearBadges`.

Moved from `wearable-words.test.mjs` (the worn clothing and the shield not in the gear's words): new case „the badges of the gear of a map run name the main hand and the pockets, and none of what the character wears” through `gearBadges`, with a club in the hand, a shield, a cap and a bandage in a pocket; expected: the club badge and the bandage badge.

Dropped with the removal, already covered by `item-badges.test.mjs`: the empty-character case, the new stick, the club worn by 6, the stick at 5/8, the bandage counts and order cases, the pocket gap, the function-changes-nothing case, the toporek-with-uses cases, and the toporek-per-pocket cases.

## Checks

Each run in the worktree after the edits; exit codes:
- `npm test -- tests/view/item-badges.test.mjs` — exit 0
- `npm test -- tests/view/gear-lines.test.mjs` — exit 0
- `npm test -- tests/view/hand-piece-words.test.mjs` — exit 0
- `npm test -- tests/view/character-gear.test.mjs` — exit 0
- `npm test -- tests/view/wearable-words.test.mjs` — exit 0 (changed file, beyond the slice's *Checks*)
- `npx eslint src/browser/view/gear-lines.ts tests/view/gear-lines.test.mjs tests/view/hand-piece-words.test.mjs tests/view/item-badges.test.mjs` — exit 0
- `npx prettier --check` on the same four files — exit 0 (Prettier had first rewritten `item-badges.test.mjs` once, on my own new cases; the rewrite is in the commit)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0

No failing run, so no base run was needed. The full gate (`npm test` with no file) was not run, per the handoff.

No invariant test was written, so no failing-first run was recorded; the moved cases are assertions moved from tests that passed on the base.

## Working copies

None made by me. Nothing to remove.

## Other places that state what changed

Search for `gearLine` across the repository (excluding `.runs/`): after the commit, no hit remains outside the git history. The removed function was named only in the test files and in `gear-lines.ts`, all changed here. The header comment of `gear-lines.ts` and a comment in `gear-lines.test.mjs` that named the line were rewritten to say badges. No foundation entry or style text names `gearLine`.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read; the slice's *Goal* says no walk and the slice alters no screen.
- The plan and the frozen task beyond the handoff's passages: not read, per the handoff.
- `src/browser/view/body-row.ts`, `character-gear.tsx`, `world-area.tsx`, `item-details.tsx`, `chest-lines.ts`: only grepped for imports, not read.

## Searches not found or unclear

None.

## Questions and concerns

None open. The moves answer the two questions of the earlier report; the orchestrator's answers are followed as given.

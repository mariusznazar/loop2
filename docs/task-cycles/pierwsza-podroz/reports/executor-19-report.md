# Report — slice 19 (executor)

- **Status:** done with concerns
- **Concerns:** (1) `tests/view/headquarters-screen.test.mjs`, one of the slice's *Checks*, has 6 failures that also happen on the base; (2) three files outside the slice's *Change* had to be changed; (3) `tests/view/character-screen.test.mjs` was not run although `character-screen.tsx` changed.

## Commit and files

- `fc8e8505b` on `task/pierwsza-podroz-s19`, base `6e0a56cf2`.

| File | + | - |
|---|---|---|
| `src/browser/view/character-gear.tsx` | 18 | 9 |
| `src/browser/view/character-screen.tsx` (outside *Change*) | 9 | 4 |
| `src/browser/view/character-status.ts` | 13 | 3 |
| `src/browser/view/character-trees.tsx` | 10 | 1 |
| `src/browser/view/headquarters.tsx` (outside *Change*) | 9 | 2 |
| `src/browser/view/send-lines.ts` | 15 | 10 |
| `src/browser/view/team-cards.tsx` | 12 | 3 |
| `src/browser/view/team-lines.ts` | 15 | 0 |
| `tests/view/journey-elsewhere.test.mjs` (new) | 199 | 0 |

## Adaptations of the plan (small mismatches)

- `src/browser/sim/gear.ts` is in *Change* and needed no change: the base already refuses with `journey` and holds the words „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.”. The gear tab now takes its sentence from `GEAR_REFUSAL_WORDS.journey`.
- `character-screen.tsx` (not in *Change*): `CharacterTrees` gets the new prop `onJourney`, which only its caller can give.
- `headquarters.tsx` (not in *Change*): the screen redraws only when a part it compares changes. Without the new `journeyLine` the card keeps the old land and minute of the journey. Shown by removing the comparison: the card case fails.

## Checks

Run as `npm test -- <file>`.

| Command (file) | Exit | Result |
|---|---|---|
| `tests/view/journey-elsewhere.test.mjs` with `src/` at the base | 1 | 4 fail, 1 passes (the guard for the other character) |
| the same, with only the `journeyLine` comparison removed | 1 | the card case fails, 4 pass |
| `tests/view/journey-elsewhere.test.mjs` | 0 | 5 pass |
| `tests/view/team-lines.test.mjs` | 0 | 19 pass |
| `tests/view/send-lines.test.mjs` | 0 | 10 pass |
| `tests/view/character-gear.test.mjs` | 0 | 21 pass |
| `tests/view/character-skills.test.mjs` | 0 | 24 pass |
| `tests/view/headquarters-screen.test.mjs` | 1 | 65 pass, 6 fail |
| the same with `src/` at the base | 1 | 65 pass, the same 6 fail |
| `tests/sim/gear-acts.test.mjs` | 0 | 29 pass |
| `tests/sim/import-cycles.test.mjs` | 0 | 3 pass |
| `npx prettier --check` and `npx eslint` on the changed files | 0 | clean |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

- The test was written after the code. The failing run above was made afterwards, by reversing the `src/` patch in this worktree and applying it again.
- The first build after the edit failed (`journeyLine` missing from the type `Drawn`); fixed before every run listed.
- Not run: the whole suite, `tests/quality` and other test files (handoff and make-change section 3). `tests/view/character-screen.test.mjs` and `tests/view/waiting-character-screen.test.mjs` cover the changed `character-screen.tsx` and are left to CI.

### The 6 failures on the base

- All in `tests/view/headquarters-screen.test.mjs`, cases that use its `registryOn` helper (about line 1367): `Error: no screen entry holds the kind journeyPage`.
- The helper's list of stand-in screen kinds holds neither `journeyPage` nor `journey`. Guess, not verified: the earlier slice that gave the journey its addresses left the helper behind.
- The file is not in this slice's *Change*, so I did not touch it. It needs an owner: add the two kinds to the list in `registryOn`.

## Own-work check

- Requirement most likely unmet: „A character on a journey is never told of the map run of another character.”
- Check: the new cases put „Ola” on a map run of Las beside „Ala”'s journey and read Ala's line, tile and screen Postać (line, both tabs), and Ola's line. All pass.
- The sentence under the send card („Przejście na mapie … jest niezakończone. Wróć do niego…”) still stands while another character's map run does. It speaks for the card, not of a character, and D-287 asks for it.

## Walk

- The change alters what the player sees: the card in Siedziba, the screen Postać, the tile of the card of sending.
- No walk and no screenshot here: the plan leaves the walks to Slice 25, and the handoff allows no browser otherwise. Left to Slice 25: To do 11 and the words of To do 7 for the tabs of Postać, in the running game, in both layouts. Appearance is unchecked.

## Choices

- `journeyPlace` and `journeyEnding` live in `team-lines.ts` and serve the card line and the tile. Rejected: `journey-words.ts` (not in *Change*). Cost if wrong: one move.
- The journey sentence of „Umiejętności” is a second paragraph beside the map-run one, driven by a boolean. Rejected: widening the prop `run` to a run of either kind, which needs the same change in the caller and mixes two sentences. Cost: small.

## Other places that state what changed

- Searched: „przejścia, które czeka albo się skończyło”, „of the manual map run, of the camp”, „at the character of a manual map run”, „Podejrzyj wyprawę”, and the *Verification* sentences on tests of a journey.
- Changed: the comments of the changed files, including the redraw contract in `headquarters.tsx` and `takesPick` in `send-lines.ts`.
- Only named, outside *Change*:
  - `guidelines/coding-browser-module.md:350` — the example of the screen Postać speaks of the manual map run alone at the sentence on ranks.
  - `foundations/decisions.md:13498` (D-505) „No invariant and no test checks the tile of a character on a journey.” — no longer true, `journey-elsewhere.test.mjs` checks it.
  - `foundations/decisions.md:13784` (D-287) „No invariant and no test checks the sentences of a journey on the screen Postać.” — no longer true.
  - `foundations/decisions.md`, D-1472 (from line 17691) „No invariant and no test checks any part of this decision.” — no longer true for its second sentence.
- Repeated code: `LANDS[journeyTile(seed, at).land].name` also stands in `src/browser/view/end-window-lines.ts` (`journeyLines`, about line 116), and the land of the tile is read the same way in `src/browser/view/map-landscape.ts:37`. Neither file is in *Change*; not merged.

## Reach beyond the dispatch

- `character-screen.tsx`, `headquarters.tsx`, `headquarters-entry.ts`, `character-entry.ts`: to find how each screen is given the state and when it redraws.
- `sim/outing.ts`, `sim/loop-state.ts`, `sim/journey-tiles.ts`, `sim/data/lands.ts`, `sim/types.ts`, `sim/skills.ts` (`purchaseOpen`), `sim/journey.ts` (`startJourney`), `view/end-window-lines.ts`, `view/journey-words.ts`, `view/journey-entry.ts`: the journey's data and existing words.
- `tests/sim/journey-fixture.mjs`, `tests/view/page-document.mjs`, parts of `headquarters-screen.test.mjs`, `character-gear.test.mjs`, `journey-address.test.mjs`: to write the new test.
- `guidelines/coding-browser-module.md` was named and read whole. The other kind files of the coding guidelines did not apply.

## Working copies

- `.runs/slice-19/.runs/executor-19/` (edit scripts, patch, test logs, a probe): removed. No worktree or clone was made. The base runs reversed the patch inside this slice's worktree, which was restored.

## Unread material

- Decisions D-280, D-447, D-310 and D-287: each cut at 7000 characters by my read command. Read: the statement and *Verification* of all four; of *Rationale* and *Rejected* only what stood before the cut.
- The task and plan: only the passages in the handoff.

## Searches not found or unclear

- none

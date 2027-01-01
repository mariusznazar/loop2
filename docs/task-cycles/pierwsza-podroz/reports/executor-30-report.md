# Report — slice 30 (executor)

**Status:** done with concerns

Concerns: `tests/view/tutorial-paths.test.mjs` fails 11 of 11 on the base and after the change (not this slice's fault); D-325 and D-1015 do not name the page of a journey (outside the slice's *Change*).

## Commits and files

Commit `b711f5ac90f8783400937b55b948a072b57a850a` on `task/pierwsza-podroz-s30`.

| File (under the slice worktree) | + | - |
|---|---|---|
| src/browser/view/card-pick.ts | 52 | 12 |
| src/browser/view/game-view.ts | 8 | 2 |
| src/browser/view/journey-page-entry.ts | 5 | 0 |
| src/browser/view/journey-page.tsx | 19 | 4 |
| src/browser/view/maps-entry.ts | 4 | 0 |
| src/browser/view/maps-screen.tsx | 20 | 12 |
| tests/view/journey-page.test.mjs | 53 | 6 |

## What was done

The page of a map learns the switch from state inside the screen Mapy, which is disposed when the address moves to `#/mapy/podroz`. That state is now a memory of the page (`createViewerMemory`, `useViewer` in `card-pick.ts`, D-407), given to both entries by `game-view.ts`, which clears it on any screen other than `maps`, `map`, `journeyPage`. The card of a journey uses `useCardPick` with the switch's character and the page key `"journey"`, so a pick made on the page is taken, ends with the page and leaves the switch alone, and a character that cannot be sent passes the pick as on a map.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/journey-page.test.mjs`, new test written first | 1 | 8 pass, 1 fail: expected ["Ola"], got ["Ala"] in "the card ticks the character picked in the switch of Mapy..." |
| the same with `viewer.set(null)` in `game-view.ts` replaced for a moment | 1 | 8 pass, 1 fail: "after the player leaves Mapy..." expected ["Ala"], got ["Ola"]; code restored from a copy |
| `npm test -- tests/view/journey-page.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 5 pass |
| `npm test -- tests/view/send-card.test.mjs` | 0 | 64 pass |
| `npm test -- tests/view/maps-who.test.mjs` | 0 | 13 pass |
| `npm test -- tests/view/journey-strip.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/maps-record.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/judging-cache-gear.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/tutorial-paths.test.mjs` | 1 | 0 pass, 11 fail |
| the same on the base `be85a2b1b` | 1 | 0 pass, 11 fail, same first error |
| `npm run typecheck` | 0 | |
| `npx eslint src/browser/view tests/view/journey-page.test.mjs` | 0 | the first run on the changed files exited 1 (`unbound-method` at `memory.get`, `card-pick.ts`); fixed by arrow properties |
| `npx prettier --check src/browser/view tests/view/journey-page.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 0 | 0 errors |

`tutorial-paths.test.mjs`: `Error: no screen entry holds the kind journeyPage` — the test builds its own screen registry without the entry of the page of a journey. It is none of this slice's *Checks* or files.

Not run: the whole suite and `tests/quality` (left to CI).

## Own-work check

Requirement most likely not met: "where that character cannot be sent, the card behaves as the card of a map" together with a pick made on the page while the switch holds a character. `useCardPick` with `openMap === null`, as the page passed before, drops every pick made while the switch holds a character, so merely passing the switch's character would have left the tiles dead. The new test presses another tile on the page and reads it ticked; it passes. The unsendable case goes through the same `pickAfter` as the card of a map and has no test of its own for the page of a journey.

## Screen check and walk

The change alters which tile of the card is ticked. No walk and no screenshot: the handoff and the plan leave the walks to Slice 25, so the screenshot is unchecked. No new state, style or element; checked in code and on jsdom. Left to Slice 25: pick the second character in the switch of Mapy, follow the strip „Podróż”, see it ticked; return by „← Mapy” and see the switch unchanged.

## Choices

- The switch keeps its character while the player moves between Mapy and the page of a journey, and „← Mapy” from that page shows it still picked. Rejected: clear it on leaving the screen Mapy and copy it to the page — the card would tick a character the switch forgets on return. Cost if wrong: one entry in the list of kinds in `game-view.ts`.
- With „Cała drużyna” picked the page of a journey behaves as before (the first character that can go); it does not take the card's own pick of the screen Mapy, which the task does not ask. Cost if wrong: that pick would have to move into the page's memory too.
- `viewer` is optional in `createMapsScreen` and `createMapsEntry`, required in the journey page. Rejected: required everywhere — changes many tests outside the slice's *Change*. Cost if wrong: a caller that forgets it gets a switch of its own.
- The first new test carries no `decision:` line: no recorded decision states that the page of a journey follows the switch (question Q6, not confirmed by Mariusz).

## Reach beyond the dispatch

- `guidelines/coding.md` (rules "Size of a function and a file" to "Checking a document from outside"), `guidelines/testing.md` (start to "Trust boundaries"), `src/browser/AGENTS.md`: the product's instructions require them; read in part.
- Decisions D-281, D-325, D-329, D-331, D-407, D-425 (start), D-1013, D-1014, D-1015, D-1470, D-1471: where the pick of the switch lives and how long.
- `screen-registry.ts` (whole), `tests/view/maps-who.test.mjs` (passages), `tests/view/page-setup.mjs` (`fakeAddress`).

## Working copies

`.runs/slice-30/.runs/executor-30/` held a copy of `game-view.ts` for the deliberate break, test logs and a worktree `base` of `be85a2b1b` with a junction `node_modules`. The junction was removed first (link only; the task worktree's `node_modules` still holds its 274 entries), then the worktree (`git worktree remove --force`, `git worktree prune`) and the directory. No remainder.

## Other places that state what changed

Searched for: "character picked over", "picked in the switch", "pick lives", "useCardPick", "lives here, in the screen", "card-pick".

- Changed: header and comments of `card-pick.ts`, header of `maps-screen.tsx`.
- Named only, outside the *Change*: `foundations/decisions.md:13173` (D-325, "the pick lives while the screen Mapy stands, under either address" — it now also lives on the page of a journey) and `foundations/decisions.md:13611` (D-1015, speaks of the page of a map only; no decision says the card of a journey ticks the switch's character — D-1470 or D-1015 is where it would go).
- Left as true: `catalog-lines.ts:93`, `region-strips.tsx:64`, `viewer-lines.ts:7`, `send-lines.ts:42`.
- Code taken over: none; the page of a journey uses the hook of the map's card.

## Defects met and not corrected

- `tests/view/tutorial-paths.test.mjs` fails whole on the base (see Checks); its registry at about line 111-164 lacks the entries of the journey screens.

## Unread material

The frozen task and the plan beyond the passages of the handoff.

## Searches not found or unclear

none

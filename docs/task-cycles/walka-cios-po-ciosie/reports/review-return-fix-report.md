PASS d59710beb67815985b9be5e6ab6ed511112713cb

# Review of the fix, 100a6e51..d59710be

Blocking: 0. Minor: 1. Out of scope: 0.

## The finding

### 1. The new binding sentence of D-316 says more than the code does: **fixed**

`characterThing` (`src/browser/view/scene-timeline.ts:485`) now puts the side the beaten creature lies on ahead of the prop, the walk, the place of the next action and the facing kept in memory. All four rows of the finding are covered by it.

- My probe (`reports/review-return-probe.mjs`) gave 20 lines "TURNS ITS BACK" on the old head and gives none now; all 48 cases face the wolf.
- A wider sweep: watched fights caught at each of the seven props, during „Zbierz” and during „Obchód”, at 13 moments of the round, followed by „Zbierz”, „Obchód” or „Eksploruj”, each read at three times of the moment. 1638 readings, none with the back turned.
- The three new tests hold it. With the prop put back ahead of the creature, the prop test fails; with the creature's side taken out, all three and the older test of the right edge fail.
- The clause `tests:` of D-316 names what the tests now hold. The binding sentence is unchanged.

## What the fix itself might have broken

Nothing found. Removing the exception from `standingFaces` changes what the memory keeps at such a stop, but the drawing overrides it while the creature lies, and after „Wznów” the character faces the way it goes on (tested at the right edge, seen at the berry bush). A creature that attacks, a met archetype and a death take the same paths as before. No code is made for a test's input. No other place in `src`, `tests`, `foundations`, `guidelines` or `.claude` still states the removed exception.

## The concern about the held „Zbierz”

### Minor 1. The gathering pose points away from its prop while the creature lies

Place: `src/browser/view/scene-timeline.ts:485`, `characterThing`.

I composed still pictures from the scene's own layers, on a plain ground, for „Zbierz” next at the berry bush, the fibre, the moss and the herb, for „Eksploruj” next at the berry bush, and for the berry bush after „Wznów”.

- Berry bush and fibre: the hands reach toward the wolf into empty air, the prop behind the back. It reads as a guarded or pointing stance, not as a broken figure.
- Moss and herb: the character bends toward the wolf and reads as looking at it.
- „Eksploruj” next: one still walking frame toward the wolf.
- After „Wznów” the character turns back to the bush and gathers.

Why it does not block: the sentence of D-316 asks for exactly this turn and is recorded as going ahead of D-720; the picture stands only at a stop in which nothing is gathered; no part of the figure is wrong or missing; and it takes no information the player acts on, since the badge over the head names the action and the plaques tell the discovery. The state before the fix, the back to the beaten creature, was worse for what the moment shows.

What would be better: the character standing ready, or simply standing, while a creature lies, in place of the held pose of its next action. That is a choice of look the task does not settle, so it belongs in the request, for the human's eye, with the picture of the berry bush. I would not narrow the sentence.

## Declined to judge

- The Minor findings 2, 3 and 4 of `review-return-report.md`: not in the findings file and not to be fixed here.

## Checks

| Check | Result |
|---|---|
| `node reports/review-return-probe.mjs` | 0 backs turned, 48 facing |
| Sweep of props, actions and moments of the round | 1638 readings, 0 backs turned |
| `tests/view/scene-fight-end.test.mjs` on a copy, unchanged and with two changes of the order | 18 pass; 1 fails; 4 fail, as they should |
| `node --test --test-concurrency=2` on `tests/view/scene-*.test.mjs`, `doing-movements`, `gathering-movements` | 736 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `prettier --check` and `eslint` on the three code files | exit 0 |
| `git diff --check` on the range | clean |

The tests ran on the `dist/` in the worktree, which holds the fix; I made no build. Not run: the type check and `tests/quality` (the fix report gives both as passed; I did not repeat them), the full gate (excluded), a real browser. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/scene-figure.ts` and `scene-thing.ts`, in part: how layers are placed, to compose the pictures.

## Working copies

`.runs/review-return/` in the worktree, with the sweep and the composed picture: removed.

## Unread material

None of the dispatch. `scene-memory.ts` and `scene-timeline.ts` were read in part, around the facing, the lying creature and the advance.

## Searches not found or unclear

None.

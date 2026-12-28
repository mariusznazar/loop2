# Report — the two sides after the merge (stage `after-merge`)

- **Status:** done
- **Commit:** 8e2ba6ed4 `test: :white_check_mark: let the player of the switch of characters know the cook` (not pushed)
- **Files changed:** `tests/view/maps-who.test.mjs` (+5 / -2). No product code changed.

## Checks

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| `npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` | exit 1: 7841 tests, 7840 pass, 1 fail; 1143 s test duration |
| `heavy.py -- node --test tests/view/maps-who.test.mjs` after the repair | exit 0, 13 of 13 |
| `npx prettier --check` and `npx eslint` on the changed test | exit 0 |

Not run: the whole view and sim set was not run again after the repair (the repair changes one test file alone, run by itself); `npm test`, the browser tests, the Python tests, the balance and other tests outside `tests/view` and `tests/sim`. CI on the request is the gate.

## The one failure and its repair

`tests/view/maps-who.test.mjs:386` ("with a character picked the rows of the lists keep the order of the team's, ...") expected the reader's label „Rozwiązana” at `forestDeep` and got „Rozwiązana, ktoś tu jest”. It is the two sides meeting: the test came with PR 286 with a player who knows the craftsman and the mage only, and this task puts the cook on `forestDeep`, so for that player somebody not met stands there. The product is right (the task's point 2). The repair is in the test's fixture: its player also knows the cook. The expected values are unchanged. This test on origin/main alone was not run.

## Walk

Windows 11, headless Chromium by playwright-cli, local start `node scripts/local-start.mjs` over the built `dist/` at https://127.0.0.1:61887, computer layout 1280x720. States composed with the simulation's functions (`after-merge-compose.mjs` beside this report) and sent by `PUT /api/saved-game`. The team: Kuba (cook), Rzemek (craftsman), Mag; every map solved; the cook completed Skraj lasu only.

| Case | By what | Verdict |
|---|---|---|
| (a) the switch of characters on Mapy shows a picture for the cook | screen; dress of its canvas read and its opaque pixels counted | pass: `cook-body`, start legs, torso and head, 468 opaque pixels; the chef with the yellow scarf in the screenshot |
| (b) with the cook picked, a map it can never solve carries no „da wprawę” | strips of „Krainy”, lists „Co daje” and „Postęp” read from the page | pass, and as D-1014 says: no label at Las — polana I and II, Las — wilczy trop I and II, Zbocze — rumowisko I and II, przełęcz I and II, żleb I and II, stary piec, nor at Skraj lasu, which the cook completed; 28 other maps carry it |
| (c) lighting with the lantern, scene of PR 285 | manual run of Las with a cold campfire, a lantern and 2 sticks | pass: the cook kneels at the hearth with the lantern in the near hand and dry grass in the other; the campfire stands and burns after it, temperature reads „przy ogniu” |
| (c) the meeting on Las — głębiej | a mage who has not met the cook, rule „Eksploruj” | pass: band „Odkryto: Rozpal latarenką — ognisko, Latarenka. Poznano: kucharz.”, the cook on the scene beside the mage |
| side observation | console | only the ordinary 401 of the account request before sign-in |

What I did not check: the phone layout; the card „Wyślij na wyprawę” with a character picked over the maps; which drawing renderer the browser used (the scene was drawn, not the still picture, in the lighting pause check; the name of the card was not read); the lighting in motion frame by frame.

Screenshots in `.runs/show/` (not pushed to the screenshots repository): `after-merge-mapy-kucharz.png`, `after-merge-mapy-przelacznik.png`, `after-merge-rozpalanie-latarenka.png`, `after-merge-latarenka-w-rece.png` (an enlarged and brightened crop of the scene), `after-merge-ognisko-plonie.png`, `after-merge-spotkanie-kucharza.png`, `after-merge-spotkanie-scena.png`.

## Other places that state what changed

none: the change alters no name, count, list or path that another file states.

## Choices

- The player of the whole fixture knows the cook, rather than another map in that one test: the other tests of the file also stand on `forestDeep`, and the file is about the switch, not about the mark. Cost if wrong: one line.
- The local game was started with `scripts/local-start.mjs` without `npm run local`'s build, so that `dist/` was not rebuilt under the running tests.

## Observed, not acted on

- The console files an earlier check of this cycle had left in `.playwright-cli/` held two lines `saved-game-rescue version=38 kind=shape` (another local start, port 65394, not this walk). Their cause is unknown to me; a composed state that the game refused would give such a line (guess).

## Working copies

`.runs/after-merge/` and `.playwright-cli/` (the latter with the files of earlier checks too, as the play skill gives at the end of a check) were removed. The local start was stopped and the browser closed. Kept: `.runs/checks/after-merge-console*.txt`, `.runs/show/after-merge-*.png`.

## Reaches, unread material, searches

- Reaches beyond the handoff: decisions D-325, D-327, D-499, D-1013 to D-1017; `src/browser/view/` (maps-screen, strip-lines, viewer-lines, card-pick, maps-who), `src/browser/sim/saved-game.ts` and `program-check.ts` in parts, to compose the walk's states; the skill `loop2-play`.
- Unread material: of `guidelines/testing.md` lines 1 to 384 of 646 were read (the rules on levels, expected values and changing a test among them); of `guidelines/coding.md` only the start, since no product code was written. `.the-way/task-cycle/change/walkthrough.md` and the handoffs were read whole.
- Searches not found or unclear: none.

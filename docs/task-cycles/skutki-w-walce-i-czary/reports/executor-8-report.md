# Report — executor of slice 8

**Status:** done

Worktree: `.runs/worktrees/skutki-w-walce-i-czary-wpisy`, branch `task/skutki-w-walce-i-czary-slice-8`, base `ef698097`.

## Commits and files

- `389b1ffb` feat: the first attack of any creature brings the set of combat, each creature itself
- `94be82ab` test: the citations of the combat discovery cases begin their sentences

| File | + | - |
|---|---|---|
| src/browser/sim/completed-understanding.ts | 3 | 0 |
| src/browser/sim/data/actions.ts | 6 | 6 |
| src/browser/sim/data/conditions.ts | 3 | 3 |
| src/browser/sim/data/revelations.ts | 3 | 1 |
| src/browser/sim/understanding.ts | 5 | 1 |
| tests/sim/combat-discovery.test.mjs (new) | 183 | 0 |
| tests/sim/completed-understanding.test.mjs | 52 | 0 |
| tests/sim/encounters.test.mjs | 5 | 5 |
| tests/sim/fox.test.mjs | 22 | 8 |
| tests/sim/spells-discovery.test.mjs | 2 | 2 |

## Failing runs before the code (`node --test <file>` after `npm run build`)

- combat-discovery: 3 cases failed by assertion (bear with START brought only bear, „Żar”, „Szron”; wolf after bear brought the set; fox brought the fox alone). The other cases hold behaviour that must stay and passed before the code.
- completed-understanding: 2 new cases failed (made-up `attackedByAny` entry; bear without wolf with today's data).
- fox: the rewritten case failed.

## Checks after the commits

| Command | Exit |
|---|---|
| `npm test -- tests/sim/combat-discovery.test.mjs` | 0 (6 pass) |
| `npm test -- tests/sim/fox.test.mjs` | 0 (4) |
| `npm test -- tests/sim/encounters.test.mjs` | 0 (30) |
| `npm test -- tests/sim/spells-discovery.test.mjs` | 0 (4) |
| `npm test -- tests/sim/completed-understanding.test.mjs` | 0 (16) |
| `npm test -- tests/sim/understanding-order.test.mjs` | 0 (6) |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1, 10 errors, none in my files |

The 10 foundation errors: D-143 quotations in `tests/sim/data.test.mjs` (726, 765, 919, 2019) and `tests/sim/spells-data.test.mjs:61` (slice 11 repairs them); D-290 quotations in `tests/view/pressure-pick`, `repair-pick`, `spells-pick`; `craftsman-first-maps` with no citing test. I did not run the check on the base; my slice changes none of those files nor the decisions.

Also run with `node --test`, all pass: carried-save (49), carried-versions (11), carried-fields (3), discovery (69), craft-and-tend (36), catalog-loot-weapons (10), saved-game (82), loop (47), catch-up (35), archetype-meeting (10), gear-combat (8), rules (6). `npx eslint` on `src/browser/sim` and three test files and `npx prettier --write` ran with no remaining change.

Red files, measured on a copy of the base:

| File | Base | After the slice | Added by this slice |
|---|---|---|---|
| tests/sim/data.test.mjs | 4 fail | 7 fail | „combat actions carry their item requirement, combat effect and attack revelation”, „health conditions use the approved thresholds and are revealed by an attack”, „each revealing event reveals exactly…” |
| tests/sim/spells-data.test.mjs | 3 fail | 4 fail | „each spell is revealed by the event of its row in To do 9” |
| tests/sim/former-names.test.mjs | 1 fail | 1 fail | none |

The added ones are announced by the Goal (slice 11).

Not run: full gate, full `progression`, mutation run (the reviewer's).

## Own-work check

Requirement judged likeliest to be missed: a carried game takes any held creature as the proof, adds nothing with none held and nothing twice. Check: the three new cases of `completed-understanding.test.mjs`, two of them on today's data; they pass, and `carried-save` passes. The full carry case of To do 11 (mage skills at practice 0 through a saved document) I did not add here; it rests on the D-548 rule for carried characters that exists.

## Walk

Game: `npm run local`, `https://127.0.0.1:57162`, Windows 11, Playwright CLI (session `ex8`), made-up account `agent8@example.test`. State composed by the simulation: a mage knowing no creature and nothing of the set, on Pustkowie — legowisko, minute 53, one rule „Zawsze → Eksploruj”; then „Wznów”.

| Case | By what | Verdict |
|---|---|---|
| The first bear attack stops the game at its minute, before the first turn | screen, 1280x720 | pass: „Minuta 54 (pauza)”, „Walczy z niedźwiedziem”, chronicle holds only „Napada niedźwiedź (70/70)” |
| The band names the set, „Zawierucha”, the bear, „Żar”, „Szron”, all trees and the three conditions | page text, 1280x720 | pass |
| The program gets no rule | screen | pass: one rule, „Zawsze → Eksploruj” |
| Band on the phone layout | screen and page text, 360x740 | pass: whole text, inside its frame, no sideways scroll |
| Side observation | console, `phone-measure.js`, scene | 0 console errors; see below |

What I did not check: the wolf, fox and known-creature cases in the browser (held by tests); the carried game in the browser; an earning loop in the browser.

Side observations, no correction made:
- The scene shows 8 plaques for 9 actions and the bear: plaques are one per icon (`scene-moments.ts`, documented), and „Żar” and „Szron” carry the `whirlwind` icon of „Zawierucha” in `data/actions.ts` (slice 6), so the two new spells have no plaque of their own. Worth checking that a later slice gives them their icons.
- `phone-measure.js` lists „Zwiń grupę” at 40x40 px and containers 4 px wider than their box, the same before and after the attack; no file of the view is in this slice.

Screenshots (public screenshots repository, commit `4a691e21`):

![The band of the discovery at the first attack of the bear, computer layout](https://github.com/mariusznazar/screenshots/blob/4a691e21e8c60ee2b579d75b6ec8b2bc45969aad/loop2/skutki-w-walce-i-czary/slice8-first-bear-desktop.png?raw=true)

![The band of the discovery at the first attack of the bear, phone layout](https://github.com/mariusznazar/screenshots/blob/4a691e21e8c60ee2b579d75b6ec8b2bc45969aad/loop2/skutki-w-walce-i-czary/slice8-first-bear-phone.png?raw=true)

The computer screenshot also shows the game's own tutorial hint over the program list.

## Other places that state what changed

Searched: `attacked` with `wolf` in `src/browser/sim` data; a multiline search over tracked files (without `.the-way` and `assets`) for „first wolf attack”, „first attack of the wolf”, „wolf's attack”, „pierwsza napaść wilka” and close forms; the `decision:` quotations of D-143, D-121, D-128, D-548.

- Changed: the data rows (`actions.ts` six, `conditions.ts` three), the comment of `Revelation`, D-143 quotations in `encounters.test.mjs` and `spells-discovery.test.mjs`, the header of the latter.
- Named only, outside my *Change* (`foundations/decisions.md`), now out of date because tests hold these things:
  - D-548 *Verification*: „For an attack of any creature, which no test holds yet” — `completed-understanding.test.mjs` holds it.
  - D-143 *Verification*: „a first attack of the fox or the bear bringing what this decision gives, which no test holds yet” — `combat-discovery.test.mjs` holds it.
  - D-121 *Verification*: „what the first attack of the bear brings … which no test holds yet” — the same file holds it.
- Left as they are: Rationale and Rejected texts of D-121 and of the wear decision that mention „the first wolf attack” (records); map texts about beaten wolf attacks (another matter).

Code taken over: none.

## Choices

- The case of a carried game is held by new cases in `completed-understanding.test.mjs`, which is in the *Change*; the plan's „new file” holds the play cases. Cost if wrong: none, a move of cases.
- The earning-loop case stands in the new file though `loop.test.mjs` already holds the invariant for the chill, since the Goal names it. It passed before the code.
- The fox case in `fox.test.mjs` is renamed and now expects the set with the fox: the cause is the requirement (To do 12).

## Reaches beyond the dispatch

`tests/sim/loop.test.mjs` (how an earning loop is started), `tests/sim/understanding-fixture.mjs`, `data/maps.ts` (map of the bear and the fox), `data/skills.ts` (tree identifiers), `view/scene-moments.ts` (why 8 plaques).

## Working copies

All removed: the base worktree `.runs/executor-8/base` (`git worktree remove --force`, `prune`), `.runs/executor-8/` with the walk's scripts, state and the clone of the screenshots, and `.playwright-cli/`, all under the slice worktree. The console of the walk stays in `.runs/checks/slice8-console.txt` of that worktree, as the play skill gives. The local start was stopped.

The walk waited about an hour for the computer's one browser slot, taken by other cycles.

## Unread material

The *Foundation entries* rows were read as copied into the handoff and as the entries in `foundations/decisions.md`; `guidelines/styleguide-browser-view.md` not read (no file of the view changed). Otherwise none.

## Searches not found or unclear

None.

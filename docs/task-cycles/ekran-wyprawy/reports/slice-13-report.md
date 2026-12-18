done with concerns

# Slice 13 report — the backpack and the gear as badges beside the drawing of the map

## Status and commits

- Status: done with concerns (concerns: the two parts carry no `card` class, see "Choices"; the layout beside the drawing is not drawn yet, it is Slice 21's).
- Base: `f4c8d3aa`. Commits on `task/ekran-wyprawy`:
  - `3d988cd6` test: the cases of the element of two parts (`tests/view/world-goods.test.mjs` new, 297 added / 84 removed with `tests/view/world-area.test.mjs`), written first.
  - `cb600cb2` feat: `src/browser/view/world-area.tsx` (+60 / −26 approx.) and `src/browser/view/body-row-cells.tsx` (−6 / +4 approx.); total 65 insertions, 32 deletions.
- Tree is clean (`git status --short` empty).

## What the slice draws

`WorldArea` draws, under the body row, `div.world-goods` with two `section`s:

1. `section.world-pack`: `h3.part-name` „Plecak {pieces}/{cap}”, `div.item-badges` of `ReactItemBadge` (only where the backpack holds something; an empty backpack is the heading alone, no „nic”), `h3.part-name` „Wyposażenie”, then `div.item-badges` of the gear badges or `p.gear-nothing` „nic”, then the lines below the backpack in their old order and classes (`trip-result` solved, `run-practice`, `trip-result` preview).
2. `section.world-map`: `h3.part-name` „Rysunek mapy”, `div.world-drawing` with the terrain drawing, `p.tile-line`.

The words come from `backpackBadges` and `gearBadges` (Slice 12); the heading „Wyposażenie” and „nic” are the screen's, as the orchestrator's note said. `body-row-cells.tsx` no longer draws `p.backpack-text` and no longer imports `backpackText`; the explanation stays right under the cells (and the hints under it), and `world-goods` follows the body row.

## Checks (command, exit code)

All run from the worktree root, after `git add` of the new file.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/world-goods.test.mjs` (first run, before the code, 7 cases) | not read (the pipeline printed the exit of `tail`) | 6 of the 7 cases failed, as required: 5 stopped with a `TypeError` on the missing `.world-goods`, 1 on an assertion of the class list of the world area |
| `npm test -- tests/view/world-goods.test.mjs` (after the code) | 0 | 7 pass |
| `npm test -- tests/view/world-area.test.mjs` | 0 | 20 pass |
| `npm test -- tests/view/run-screen.test.mjs` | 0 | 25 pass |
| `npm test -- tests/view/hints-run-screen.test.mjs` | 0 | 8 pass |
| `npx eslint src/browser/view/world-area.tsx src/browser/view/body-row-cells.tsx tests/view/world-area.test.mjs tests/view/world-goods.test.mjs` | 0 | clean |
| `npx prettier --check` (same four files) | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (a first run gave 6 errors: my `decision:` quotations did not begin a sentence of D-311 / D-467; I changed the quotations to exact sentence starts, none of the test bodies) |

Note on the first run: the exit code printed there was that of `tail`, not of the test. A test that stops with `TypeError: Cannot read properties of null` on a missing element has not failed on an assertion; the missing element is the very thing the test asserts, and the case that did reach its assertion (`expected ["now-frame","body-row","world-goods"], got ["now-frame","body-row","backpack-text","world-drawing","tile-line"]`) failed on it.

Mid-slice failures I fixed (both mine): (1) `run-screen.test.mjs` "no card inside another" failed because I first gave the two parts the class `card` inside the world area, which is a card itself; (2) the toporek icon in my first draft of `world-goods` was a wrong guess (`plain-dagger`), the data's file is `hatchet` (checked in `src/browser/sim/data/items.ts`).

### Failing tests and their result on the base (`f4c8d3aa`, working copy `.runs/slice-13/base`, removed)

| Test | After my slice | On the base |
|---|---|---|
| `tests/view/body-row-cells.test.mjs`: „each cell holds its name and number on one line, the bar or the scale under them and the note under the bar; all four are buttons” and „only the number below its threshold stands in danger, health below 35 included, and the backpack reads its pieces of the cap” | fail (2) | pass (9/9) |
| `tests/view/body-row-explanation.test.mjs`: „an open explanation stands in the flow of the row, between the cells and the backpack, so it moves the backpack down” | fail (1) | pass (6/6) |
| `tests/view/now-frame.test.mjs`: „the scene, Teraz and Potem stand in one card with no title, as the first part of the world area” (expected the card's text without the word „Eksploruj” of the badge over the mage's head) | fail (1) | fail (1), the same case — not this slice's |

The first two are the cases of the line of the backpack that the Goal says the slice leaves failing for Slice 14 (they read `.backpack-text` in the body row). The third fails on the base and in my slice alike and is outside my Change.

Other focused tests I ran for the code I touched, all passing: `tests/view/body-row.test.mjs`, `tests/view/gear-lines.test.mjs`, `tests/view/item-badges.test.mjs`, `tests/view/chronicle-game.test.mjs`, `tests/view/scene.test.mjs` (0 failures each).

## Own-work check (WAY-164)

- Requirement most likely unmet: D-311 gives „nic” to the gear alone, the backpack of nothing is the bare heading; and the lines below the backpack (D-186) stand under the badges of the gear, not between the backpack and the gear. Checks: `world-goods` „an empty backpack is the heading „Plecak 0/15” alone, with no badge and no „nic”” (it asserts the next sibling of the first heading is the heading „Wyposażenie” and that exactly one `.gear-nothing` stands in the card), and „the first card holds the backpack, the gear and then the lines below the backpack…” (the class order of both cards). Both pass.
- Mutations in my head: „nic” drawn for an empty backpack (caught by the first); the gear badges drawn before the backpack heading (caught by the class order and `namesOf`); a pocket bandage counted twice (caught by „2 × opatrunek pod ręką”); gear counted into the backpack (caught: the backpack badges list is `[]` with a stick in the hand); `backpack-text` left in the body row (caught by `world-goods` and by `world-area` classes). Not caught by any test: the heading level (`h3`) and the section tags — a choice, not a requirement.

## The walk (walkthrough.md)

Alters what the user sees, so the walk was made. Place: Windows 11, Chromium through Playwright CLI 0.1.22 (the Playwright MCP of this session did not connect, so I used the CLI as `loop2-play` gives), `npm run local` at `https://127.0.0.1:50724` (stopped), viewport 1280 × 720, made-up account `walk@example.test`. States composed with a working script that built the saved documents with the game's own functions (`pieceOfKind`, `savedGame`, `loadSavedGame` accepted both) and sent them by `PUT /api/saved-game`, then reloaded.

What I did not check: the place and the look of the two parts (columns of 1fr and 220 px, the card look, colours of the badges' text, breaking in rows in the column, a page area of 360 px, the icons of the drawing of „Las — matecznik” at about 67 %) — Slice 21 takes it over; the phone tab „Plecak” (Slices 17/18); the badge of a hatchet in a 360 px page area. I read one screenshot of the viewport (stick-less state B) for the markup only; no screenshot shown to the human, none pushed (the look is not drawn yet); no screenshot stays anywhere.

| Case | By what | Verdict |
|---|---|---|
| Nothing held, new character on Skraj lasu: headings „Plecak 0/15”, „Wyposażenie”, „Rysunek mapy”, „nic” under the gear, no badge, no backpack line in the body row, order `now-frame, body-row, world-goods` | probe of the DOM of the page after „Wejdź jako Ala →” | right |
| A stick in the backpack with two clubs, a stick in the hand and two bandages: „Plecak 3/15”; badges „1 × patyk”, „2 × tłuk” (two clubs one badge); gear „patyk w ręku (Patyk — 8/8 ciosów)”, „2 × opatrunek pod ręką”; icons `wood-stick`, `wood-club`, `first-aid-kit`; badge background `rgb(41, 34, 28)` | probe of the DOM and the computed style after the composed state and a reload | right |
| A club worn by 6 in the hand, two toporki (wear 6 and 10) and a bandage in the pockets: „tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)”, „toporek pod ręką (Toporek — 24/30 użyć)”, „opatrunek pod ręką”, „toporek pod ręką (Toporek — 20/30 użyć)”, each its own badge, `hatchet` icon; backpack empty with no „nic” | probe after the second composed state and a reload | right |
| Page does not scroll sideways at 1280 px (`clientWidth` 1280 = `scrollWidth` 1280); the console has no error and no `uncaught` / `saved-game-load` line | probe; `playwright-cli console error` (0 messages); console saved to `.runs/checks/slice-13-walk-console.txt` | right |
| Part names read in `text-label`, small, with no belt (looked at on the screenshot) | one screenshot read by me, not a measurement | looks as styled by the existing `.part-name`; not a verdict |
| Side observation | — | The two parts stand one under the other, full width of the world column, until Slice 21 sets the columns; a tutorial hint standing over the body row in the first state of a map run covers part of the cells (not this slice's, the same as before). |

Requirements left to a later slice: the place (drawing on the right in a 220 px column, backpack and gear on the left), the card look, the badges breaking in rows within the column and at 360 px, the check of the icons of the wide drawing, the phone tab.

Errors outside the scope: `tests/view/now-frame.test.mjs:84` fails on the base as well (see above).

Working copies: `.runs/slice-13/` (compose script, two saved documents, send scripts, probe, the screenshot, the `local.log`, the base worktree at `f4c8d3aa` with a junction to `node_modules`) — all removed by full path `.runs/slice-13`; `.playwright-cli/` removed; the git worktree `.runs/slice-13/base` removed with `git worktree remove --force` and the junction deleted before (the real `node_modules` is intact). Four test-output files I wrote by mistake into the main checkout's `.runs/` (`.runs/slice-13-*.txt`) were removed at once. `.runs/checks/slice-13-walk-console.txt` stays in the worktree by the rule of the skill (`loop2-play`: console files stay until the end of the cycle).

## Choices (the way rejected, the cost if wrong)

1. **The two parts carry no `card` class** (`world-pack`, `world-map`, plain `section`s). The task says „w jednej karcie … w drugiej”, but `run-screen.test.mjs` „no card inside another” (in my *Checks*) holds that the world area, a card itself, holds no `.card`. Rejected: `card world-pack` (fails that test); changing that test (not mine to weaken). Cost if wrong: Slice 21 must give these sections the card look by their own classes, or move the card off the world area and add `card` in `world-area.tsx`. **Question for the orchestrator**: the plan says „two cards”; which of the two readings is right, and which slice decides it? Recommended: the cycle states it in Slice 21 (the look slice) and lets it change this markup then.
2. **Class and tag names** chosen by me, since the plan names none: `world-goods`, `world-pack`, `world-map`, `item-badges`, `gear-nothing`; part names are `h3.part-name`; the element `world-goods` is the one Slice 17 hides on the phone. The shared class of the name of a part is `.part-name` of `src/browser/styles.css` (exists, from Slice 7). Cost if wrong: renaming in three files.
3. `item-badges` renders only where there are badges (no empty box under „Plecak 0/15”). The key of a badge is its index (texts of two badges can in principle be equal; the order is stable).
4. `gear-nothing` and `item-badges` have no CSS rule yet (not in my *Change*): „nic” stands as a bare paragraph with the default margin until Slice 21.
5. I deleted the case „the line of gear stands right under the backpack line…” from `tests/view/world-area.test.mjs` (the requirement changed, D-311: the gear is badges now, not a line; its words and badges are held by `item-badges.test.mjs` and the new `world-goods.test.mjs`) and rewrote the order case and the case of the death's settlement to read the two parts.

## Other places that state what changed

Searched (whitespace-tolerant, over files git lists, outside `.the-way`) for `backpack-text`, „line of the backpack”, „line of the gear”, `gearLine`, `backpackText`.

Changed: the header comments of `src/browser/view/world-area.tsx` and `src/browser/view/body-row-cells.tsx`; the order and card cases of `tests/view/world-area.test.mjs`.

Named, not changed (outside my *Change*):
- `src/browser/run-screen.css:793` `.backpack-text { margin: 0; font-variant-numeric: tabular-nums; }` — no element carries the class now except the old cases; for the slice that restyles the run screen.
- `src/browser/view/body-row.ts:340` `backpackText` and `src/browser/view/gear-lines.ts:157` `gearLine` (with its header comment at line 1 saying „The line of the gear under the backpack line”) — no product code calls them any more; their cases stand in `tests/view/body-row.test.mjs`, `tests/view/gear-lines.test.mjs`, `tests/view/wearable-words.test.mjs`, `tests/view/hand-piece-words.test.mjs`; for the cleanup slice, if the plan has one.
- `tests/view/body-row-cells.test.mjs:209,243,307` and `tests/view/body-row-explanation.test.mjs:114,145,212` read `.backpack-text` in the body row — the failing cases above, Slice 14's.
- `foundations/decisions.md:12298` (the *Rejected* of D-311, „no gear on the screen of a map run…”) states the old line, as history; left.

No code was taken over from other code.

## Reach beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md` (whole, for the walk: start, CLI, compose, console, end) and `.claude/skills/loop2-play/compose-state.mjs` (as the model of the composing script) — named by the handoff's walk paragraph.
- `src/browser/styles.css` (the rules of `.card`, `.part-name`, `.item-badge`, read by ranges), `src/browser/run-screen.css` (`.world-drawing`, `.tile-line`, `.body-row`, `.backpack-text`, read by ranges), `src/browser/view/body-row.ts` (`backpackBadges`, `heldItems`), `src/browser/view/map-page.tsx` (the `Part` card as a pattern), `src/browser/kitchen-sink/card-samples.tsx`, `src/browser/sim/pieces.ts` (`pieceOfKind`), `tests/view/run-screen.test.mjs:285-322`, `tests/view/now-frame.test.mjs`, `tests/view/item-badges.test.mjs`: to find the existing shared classes and the cases that constrain the markup. Gap in the handoff: the existence of the `no card inside another` case of `run-screen.test.mjs` was not named in the plan's section (it is in the Checks).

## Unread material

- `tests/view/world-area.test.mjs`: the *Read* gave lines 1–60 and 160–400; I read those and changed them, and read 400–470, 535–575 and the lines my edits hit; lines 470–535 and 575–1179 I did not read whole (they hold the rows, the scene and the table; my search of the file for `partsOf`, `classesOf`, `.world-drawing`, `.tile-line`, `.trip-result`, `.run-practice` showed their uses).
- Foundation entries: D-311 whole; D-467 whole; D-186 whole; D-450 and D-455 and the glossary entry „badge of an item” and the rows 10, 16 of the handoff — read only through the quotations in D-311 and D-467 (D-450 not opened; D-455 only as quoted in the tests; the glossary term not opened).
- `.runs/task-cycles/ekran-wyprawy/frozen-task.md`: only the passages the handoff copied.

## Searches not found or unclear

- „the shared class of the name of a part that Slice 7 adds” — found: `.part-name` in `src/browser/styles.css:379`; no part of the handoff gives the file, so I searched by name.
- The plan names no class for the element of the two cards, nor for „nic”; the markup in the handoff is described in words only; I chose the names above.
- Unclear: whether „two cards” of the plan meant elements with the `card` class (see Choice 1).
- The Playwright MCP of this session did not connect (`CONNECT_TIMEOUT`); the walk went through the CLI.

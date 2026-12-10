PASS 3754a801e69422591c7de8e92878ede743ddf6d4

# Review of the fix of the review of correction 1 — warunki-i-laczniki-regul

The fix changed no file: `git rev-parse HEAD` is still 3754a801, the worktree is clean, and the range
of the fix is empty. What is reviewed is the evidence the author gives for leaving remark 4a unmade:
the section "Fix of the review of the correction: returned, nothing changed" of
`reports/correction-1-report.md` (lines 322-386), its two scripts `reports/correction-1-measure-stack.js`
and `reports/correction-1-probe-three-hints.js`, against the findings file
`reports/review-correction-1-findings.md`. Method: `.the-way/task-cycle/review/SKILL.md` and `fix.md`,
as in my review of the correction.

Counts: blocking 0, Minor 0 new, out of scope 0.

## Each finding of the findings file

### Important 1 — remark 4a not made: **withdrawn** (not kept as blocking)

The author contests it with measurements. I repeated them in the running game, in the state the
author could not reach, and they hold for the layout that decides it.

**A gap in the author's evidence.** Hint 4 („Przy każdym odkryciu gra staje…”) and hint 7 (the
campfire) stand only while the band of a discovery stands (`src/browser/sim/data/hints.ts`, moments
`discoveryBand` and `discoveryNames`), and the band stands at the top of the program's area, above
the program (`src/browser/view/run-screen.tsx:279-284`). Every state with three or four hints in the
column's stack therefore has the band above the head of the column, and the room over the head grows
by the band's height. The author measured hint 4 as a copy of a frame in a state with no band
(`correction-1-probe-three-hints.js`), so the room it gives for the three-hint state is short by the
band.

**My measurement**, at 3754a801, `npm run local`, Chromium of Playwright CLI 0.1.22: the state of
`executor-9-evidence/compose-joined.mjs` (group „Ogień”, rules 1.1 and 1.2), sent to Skraj lasu and
paused at a real discovery, composed by `reports/review-correction-1-fix-compose-band.mjs` (argument
`stick`: the shortest band, „Odkryto: Patyk.”; `campfire`: the band naming the campfire, at which
hint 7 stands too), measured by `reports/review-correction-1-fix-measure-band-stack.js`; results in
`reports/review-correction-1-fix-m-*.json`. "Room" is from the top of the program's area (the
section that holds the band and the program) to „sprawdzane od góry”, the start of the list; way (b)
lays the stack with its lower edge there.

| State | Stack | Room | Way (b): top of the stack | What lies there |
|---|---|---|---|---|
| 1280 × 720, short band, hints 4, 8, 5 (all three real) | 236 px | 176 px | y = 28 | the menu bar (0–40) and the header of the map run (40–64) |
| 1280 × 720, campfire band, hints 4, 7, 5 (8 did not come up) | 254 px | 198 px | y = 32 | the same; with hint 8 too, 66 px higher |
| 360 × 740, touch, short band, hints 4, 5 + hint 8 at the author's 85 px | 224 + 85 = 309 px | 304 px | 5 px above the program's area | the gap between the world area (ends 973) and the program's area (starts 1002); the world area not reached |
| 360 × 740, touch, campfire band, hints 4, 7, 5 + hint 8 at 85 px | 326 + 85 = 411 px | 385 px | 26 px above the program's area | the same gap, 3 px short of the world area |

At 1280 × 720 the stack laid from the top of the program's area down ends at 88 + 236 = 324, inside
the header of group 1 (300–367). So in the computer layout no place of the whole stack over the head
of the column — the band included — keeps the header uncovered while three hints stand, short of
going over the menu bar and the header of the map run, which the styleguide rule "Hints of the
tutorial" forbids (`guidelines/styleguide-browser-view.md:1804-1805`). The author's conclusion holds
there. In the phone layout it does not quite: with the band, way (b) fits the three- and four-hint
stacks to within 5 and 26 px, above the program's area but short of the world area — though it then
covers the whole band, its text and its „Wznów”, the very band hints 4 and 7 speak of. The author's
"onto the world area" at 360 px comes from the state without the band.

**The other ways the dispatch names, judged:**

- The order of the stack: changes no height; the stack is as tall in any order. No way.
- A height limit of the stack with its own scroll: within D-482's binding sentences literally, but the
  frame of the last hint then stands cut by the edge of the stack, a part of its text out of view
  (against "żaden tekst nie wychodzi poza ramkę", `guidelines/styleguide-browser-view.md:1822-1823`,
  for the phone), and a hint scrolled out of view would count as shown by D-482's rule of a hint that
  „has stood on the screen” only through a new reading of that rule. It trades the cut header for a
  cut hint — the same look the remark calls broken. Not a way that meets the remark.
- The stack laid under the header of group 1, over the rules: keeps the header uncovered by the letter
  of the remark, but covers the rules hint 5 explains and cuts a row instead of the header; the
  remark's "something on screen is broken" moves, it is not fixed.
- Way (b) where the stack fits (one or two hints, and on the phone most states) and the place of today
  where it does not: meets the remark in most states, not in the three-hint state at 1280 × 720, and
  covers „Zapisz w programie”, the button hint 8 names, while the hint stands. That is a trade of one
  covered control for another and a change of what the styleguide's hint rule promises — a choice
  about what the player sees, which the remark does not make.
- Way (a), the stack taking height: against D-482's binding sentence („moves nothing”).

So no way meets remark 4a in every state within D-482 and the styleguide's prohibitions; the ways that
meet it in part each cost the player something the remark did not weigh. That is the human's choice,
not a requirement the cycle leaves unmet. I withdraw the finding as blocking. The request should put
before the human the partial way with its cost (header uncovered with one or two hints in both
layouts and up to four on the phone, at the price of covering „Zapisz w programie” and, on the phone,
the band), way (a) as a change of D-482, and leaving it as it is.

### Minor 1 — D-40's „each”: remains, as the orchestrator gave; blocks nothing.

## Review of the fix diff

The range is empty; nothing to review in code. The two scripts of the author add nothing to the
product. No new finding.

## Declined to judge

- Whether the stack of the program column should hold fewer hints at once (for instance hint 4 at the
  band rather than in the column): a change of the hints' places in the game's data and of D-482's
  *Verification* („their places … in the game's data”), beyond the remark.

## Checks

| Check | Method | Result |
|---|---|---|
| Head and worktree | `git rev-parse HEAD`, `git status --short` | 3754a801, clean |
| Composed states load | `node .runs/review-correction-1/compose-band.mjs stick` and `campfire` (it calls `loadSavedGame`) | 0, 0 |
| Start | `npm run local` (background), address https://127.0.0.1:54977 | ran; stopped by `npm run local:stop` („Local starts stopped: 1”) |
| 1280 × 720, short band, hints 4, 8, 5 | account made at `example.test`, state sent by `PUT /api/saved-game` (200), map run opened, rule 1.2 moved up by its „W górę” (hint 8 came), `measure-band-stack.js` | `reports/review-correction-1-fix-m-stick-1280.json` |
| 1280 × 720, campfire band | same, campfire state (200); hint 8 did not come up after the arrow | `…-m-campfire-1280.json`, hints 4, 7, 5 |
| 360 × 740, touch, short band | `playwright-cli open --config=.playwright/cli.phone.config.json`, signed in, state sent (200), reload | `…-m-stick-360-4and5.json`, hints 4 and 5; the change of the copy could not be made — rule 1.2's row lay under the frames, out of reach, as D-482 gives — so hint 8 is added at the author's 85 px |
| 360 × 740, campfire band | same, campfire state (200) | `…-m-campfire-360.json`, hints 4, 7, 5 |
| Console | `playwright-cli console` saved | no line `uncaught` or `saved-game-load` |

Not run: no test — no file changed. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/data/hints.ts` (places and moments of the hints), `src/browser/view/run-screen.tsx`
  (where the band renders), `src/browser/view/discovery-band.tsx`, `discovery-band-text.ts` and
  `status-row.ts` (the band's text), `src/browser/run-screen.css:357-376` (the band's style),
  `src/browser/sim/saved-game.ts:1925-1945` and `src/browser/sim/understanding.ts:630-675` (a discovery
  in a saved map run) — to compose the three-hint state with its band.
- D-482, its *Verification* (`foundations/decisions.md:14320-14354`) — the counting of a shown hint and
  the place of the frames taking no height.
- `.claude/skills/loop2-play/SKILL.md`, sections "Start the game", "Operate the game with Playwright
  CLI", "Check the phone layout" (to 139), "Compose a game state", "End the check" — to run the game.

## Working copies

- `.runs/review-correction-1/` (`.runs/review-correction-1/`):
  the compose script, the measuring script, the two states, the four measurements and the log of the
  start — copied to `reports/` as `review-correction-1-fix-compose-band.mjs`,
  `review-correction-1-fix-measure-band-stack.js` and `review-correction-1-fix-m-stick-1280.json`,
  `-m-campfire-1280.json`, `-m-stick-360-4and5.json`, `-m-campfire-360.json`, then removed; the
  console saved there as `console.txt`; the logs of my first review stay there.
- `.playwright-cli/` of the worktree (the send scripts and the tool's files): removed.
- The browser closed and the start stopped; its database under `.runs/local-start/` stays until the
  next start, as the skill gives. `dist/` rebuilt by `npm run local` — the product's own output, the
  code of 3754a801. Nothing runs.

## Unread material

- `reports/correction-1-report.md`: the section of this fix (322-386) read whole; the rest as read in
  my first review.
- `.claude/skills/loop2-play/SKILL.md`: the sections named above; not 140-394 nor 466-589.
- `guidelines/styleguide-browser-view.md`: the rule "Hints of the tutorial" (1749-1823), as before; the
  rest as in my first review.
- D-482: its binding sentences of the place and its *Verification*; not its *Rationale* or *Rejected*.

## Searches not found or unclear

- Hint 8 at 360 × 740 with the band: not measured by me (the copy could not be changed with the rows
  under the frames); its 85 px is the author's measurement in the state without the band.
- Hint 8 at 1280 × 720 with the campfire band did not come up after the arrow; the four-hint state at
  1280 × 720 is not measured, and only grows the overrun.

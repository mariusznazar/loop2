FAIL a3b4c1a2cb7b2ba5d42134a5922096f75610a57a

# Review of slice 3, task pierwsze-narzedzie — the toporek in the data, with its icon

Range `3ba383d4f85e9c3a13406427ac1e04224959f3fa..a3b4c1a2cb7b2ba5d42134a5922096f75610a57a`, one commit
`a3b4c1a2`. `git rev-parse HEAD` in the worktree is `a3b4c1a2cb7b2ba5d42134a5922096f75610a57a`, the head
given. Worktree `the task's worktree`, left unchanged (`git status --short` empty
after the review).

Counts: 2 blocking (Important), 4 Minor, 0 out of scope.

## Critical

none

## Important

### 1. The item's identifier `hatchet` breaks the invariant content-identifiers: its test fails now, and once the item is written out the scan flags `src/browser/view/credits.ts`

- **Place:** `src/browser/sim/data/items.ts:503` (the key `hatchet`), `src/browser/view/credits.ts:357-361`
  (the credit `hatchet:` with `sourceUrl: "https://game-icons.net/1x1/delapouite/hatchet.html"`),
  `tests/invariants/test_content_identifiers.py:52-99` (ENTRIES).
- **What is wrong:** The invariant content-identifiers (`foundations/invariants.md:236-246`) says no
  TypeScript file under `src/browser/` outside `src/browser/sim/data/` names an item by the identifier the
  data give it. Its test has two halves, and the slice breaks both:
  1. The tripwire: every item the data give must be written out in ENTRIES. The slice adds the item
     `hatchet` to the data and not to ENTRIES, so `npm test -- tests/invariants/test_content_identifiers.py`
     exits 1 with "the data gives the item 'hatchet' named 'toporek', which ENTRIES in
     tests/invariants/test_content_identifiers.py does not hold; add it there so that the check scans for it".
  2. The scan itself: with `{"kind": "item", "id": "hatchet", "name": "toporek"}` written out as the
     tripwire asks, the scan reports `src/browser/view/credits.ts names the item hatchet by its identifier
     'hatchet'`. The icon credit's key `hatchet` and the page address `…/delapouite/hatchet.html` each
     hold the token `hatchet` as the test reads a token (not preceded or followed by a letter, digit, `_`,
     `$` or `-`). The toporek is the first item whose identifier equals the name of its game-icons.net
     icon; every earlier icon name differs from its item's identifier or holds it only after a `-`
     (`stone-spear`, `wood-club`), which the test does not count.
  So writing the item out in ENTRIES does not make the test pass: the slice's own file `credits.ts`
  does what the invariant forbids. Renaming the icon file would not help either, because the page
  address in the credit must stay `…/hatchet.html` (invariant icon-credits, environment fact
  game-icons-hatchet-title).
- **Why it matters:** The invariant test is red at this head and stays red through the plan: no slice's
  *Change* names `tests/invariants/test_content_identifiers.py` (plan `Change` lines of slices 1–12;
  Slice 9 only runs it as a check), and the plan's list of tests that fail after Slice 3 does not
  name it. The gate before the request fails on it, and the way out is not mechanical: either the
  item's identifier changes (plan *Choices*, row 5, chose `hatchet` and rejected "another
  identifier", with cost "a rename across data and tests"), or the invariant's reading changes, which
  is a change of a foundation entry the human accepts. This is a defect the plan mandates (Choice 5):
  the plan did not see that the identifier collides with the icon's name.
- **Evidence:** `npm test -- tests/invariants/test_content_identifiers.py`, exit 1, the tripwire
  message above. Probe:
  `python -B docs/task-cycles/pierwsze-narzedzie/reports/review-3-probe-identifiers.py the task's worktree <out>`,
  which runs the test module's own `scanned` and `findings` with ENTRIES plus the hatchet over the
  files git lists, printed `1`, exit 0; its output is
  `docs/task-cycles/pierwsze-narzedzie/reports/review-3-probe-identifiers.out`.
- **Recommended fix:** give the item an identifier that is no icon name, for example `stoneHatchet`,
  across slices 2–3 (`items.ts`, `skills.ts`, `tests/sim/pieces.test.mjs`) and the plan's later slices,
  and write the item out in ENTRIES with its name „toporek”; the icon file, its credit key and its
  page address stay `hatchet`. The alternative — an exemption of icon names in the invariant — is a
  foundation change for the human and widens what the scan lets pass.

Contradiction: yes — the invariant content-identifiers (`foundations/invariants.md:236-246`), and the plan's *Choices*, row 5, which settles the identifier `hatchet`

### 2. `tests/sim/catalog-loot-weapons.test.mjs` fails after the slice, and neither this slice nor any later one changes it

- **Place:** `src/browser/sim/data/skills.ts:105-106` (the pair `{ action: "craft", item: "hatchet" }`);
  `tests/sim/catalog-loot-weapons.test.mjs:192-209`.
- **What is wrong:** The case "making the three weapons and repairing the spear grow the tree of making
  simple tools, as the club does" asserts `SKILLS.toolmaking.grownBy` with `deepEqual` against the
  thirteen pairs that stood before this slice. The slice adds a fourteenth pair, as D-479 requires, and
  the case fails. The slice's *Change* does not name the file, the plan's list of tests that fail after
  Slice 3 does not name it (it names `data.test.mjs`, `discovery.test.mjs`, `gear-state.test.mjs` until
  Slice 4, three view tests until Slice 5, the saved-game tests until Slice 6), and no later slice's
  *Change* names it. The executor did not run it (its report, "Not run").
- **Why it matters:** A red test that no slice is planned to change reaches the full run before the
  request. The change the test needs is a requirement-side one (D-479: "the making of a weapon, a
  tool or clothing „Wytwarzanie prostych narzędzi”"), so the case should gain the hatchet's pair
  (and its name could say the tool too), under "Changing an existing test" of
  `guidelines/testing.md`, with D-479 as its source.
- **Evidence:** `npm test -- tests/sim/catalog-loot-weapons.test.mjs`, exit 1: 10 tests, 9 pass, 1 fail,
  the case named above.

Contradiction: no

## Minor

### 3. The plan's list of tests that fail after Slice 3 omits `tests/sim/gear-wear.test.mjs`

`npm test -- tests/sim/gear-wear.test.mjs` exits 1: the case "the targets of „Załóż” are the items whose row
names a place of the gear, today the thirteen the data give, and follow the rows"
(`tests/sim/gear-wear.test.mjs:412-447`) lists the thirteen targets of „Załóż” exactly, and the toporek,
which fits a pocket, is a fourteenth. The plan names the file in Slice 7's *Change* (for its quotations
of D-380), so it is likely to be changed there, but neither the Slice 3 section nor the handoff says
that this case fails until then; the orchestrator should carry it to Slice 7's handoff. Graded Minor
because a later slice already changes the file; it is a gap of the plan's record, not of the code.

### 4. The walk left the pick of „Wytwórz” unchecked on a false premise

The executor's report says the composed state could not reveal „Wytwórz” because "the composer reveals
no crafted-item event". „Wytwórz” is revealed by the first gathered moss
(`src/browser/sim/data/actions.ts:333`, `revealedBy: { kind: "gathered", item: "moss" }`), the same kind
of event the executor's composer variant already added for the stone; the case was reachable in the
same walk. The behaviour holds at the level of the simulation: the probe
`node docs/task-cycles/pierwsze-narzedzie/reports/review-3-probe-targets.mjs the task's worktree`
(exit 0) printed `"craft":true,"equip":true,"strike":false` for the hatchet among the targets the data
give each verb, and the view's pick reads those targets with no list of its own. The later walk the
orchestrator names should add a gathered moss to the composed state. Minor: the requirement is met in
the data and the gap is only in the walk's evidence.

### 5. The comment on the toporek's numbers reads as if the numbers were the club's

`src/browser/sim/data/items.ts:520`: "The shortening and the uses of a piece are the centres of its draw,
the club's (D-472, D-18)." A reader can take "the club's" for the numbers 4 and 30; what is the club's
is the widths and the bonuses of the draw (plan *Choices*, row 3). Something like "The widths and the
bonuses of the draw are the club's (D-472, D-18)", placed over `drawn`, as the club's and the shield's
rows put it, says it without the double reading.

### 6. The changed case of `tests/sim/pieces.test.mjs` keeps a name that leaves the tool out, and gains a comment with no information

`tests/sim/pieces.test.mjs:62` names the case "… the club and the weapons, the clothing and the shield of
the catalog are kept piece by piece", while its exact list now holds the hatchet too; and the added
comment "The hatchet, a tool, is kept piece by piece too (D-469, quoted above)" repeats the quotation two
lines above it (`guidelines/testing.md`, "Where the expected value comes from": a comment without
information that matters for the code is not written). The change itself is sound: the expected list
gains `"hatchet"` because D-469's quoted sentence says the hatchet is kept piece by piece, and the
assertion stays exact (`deepEqual`), so it is no weakening under "Changing an existing test".

## Judged as the orchestrator passed them

- `tests/sim/pieces.test.mjs` outside the slice's *Change*: justified, see finding 6 (Minor only for its
  name and comment).
- The walk: the pick of „Wytwórz” unchecked, see finding 4; the discovery after the first gathered stone
  reached through the game's own `discover` on a composed gathered-stone event, not by play — accepted:
  the revelation is read from the data row (`revealedBy: { kind: "gathered", item: "stone" }`) by the
  same code either way, and the discovery tests belong to Slice 4.
- `guidelines/styleguide-browser-view.md` unread by the executor: the change to `credits.ts` is one entry
  of a map of credits and doc comments, with no element, style, colour or state; no finding needed the
  styleguide, so I did not reach for it.

## What was checked and holds

- The row of the toporek against the task (*To do* 1–5, 8, 10) and the plan: name „toporek”, forms
  „toporki”, „toporków”; `keeping: "piece-by-piece"`; recipe 1 stone, 1 stick, 1 rope, 15 minutes, as the
  club's; `fits: "pocket"`, no `weapon` (no target of „Uderz”: probe `"strike":false`); `revealedBy` the
  first gathered stone; `tool: { shortening: 4, uses: 30 }` with draws width 4 / bonus 1 and width 6 /
  bonus 2, so 2 to 6 minutes and 27 to 33 uses at the first level, the lower end of the shortening at
  least 1 minute (*To do* 5, settlement row 16); `serves: { verb: "gather", target: "stick" }`; no
  `binding` and no `repair`, each with a comment whose reason agrees with D-469 ("The data mark for
  binding only a weapon kept piece by piece") and with settlement row 11; no target of „Napraw” or
  „Odnów”, both of which take items with `repair` (`actions.ts:344`, `:378`).
- `pieces.ts` `rowOfKind` accepts the row: exactly one numbered property (`tool`), draws naming exactly
  `shortening` and `uses`, and `serves` present (`src/browser/sim/pieces.ts:85-99`).
- The type change of `ItemRow` (`serves` as strings): the assignment `ITEMS: Record<ItemId, ItemDef> =
  ITEM_ROWS` still checks `verb` against `ActionId` and `target` against `ItemId`, as it does for the
  recipe's items; the build passes.
- `skills.ts`: the making of the toporek grows „Wytwarzanie prostych narzędzi”, the tree whose pairs
  „Sprawne ręce” reads (D-479, D-379).
- **Trust boundary `assets/icons/**` (crafted input):** I downloaded
  `https://game-icons.net/icons/ffffff/transparent/1x1/delapouite/hatchet.svg` (519 bytes) and compared:
  the file in the range is that download with `fill="#fff"` replaced by `fill="#f4f4f5"` and nothing else
  (`cmp` exit 0). It holds one `svg` element with `xmlns` and `viewBox` and one `path` with `fill` and `d`:
  no `script`, no `foreignObject`, no `on…` attribute, no reference outside the file, no byte outside
  printable ASCII, no BOM. The source repository at `ICON_SOURCE_COMMIT` holds the same path on a black
  square, so the credit's "zmienione (zmieniony kolor)" — the page download with only its colour changed,
  as `wood-pile.svg` — is true. `tests/invariants/test_icon_file_content.py` scans every `.svg` git tracks
  or would track in `assets/icons/`, the new file included, and passes.
- Credits: author Delapouite and the page `https://game-icons.net/1x1/delapouite/hatchet.html` agree with
  the environment fact game-icons-hatchet-title (`foundations/environment_facts.md:427-431`); the title
  „Hatchet icon” stands in the item row and in both maps of titles of the tests; the expected title comes
  from the environment fact, which the comment of `TITLES` names.
- Size: `items.ts` 569 lines, `credits.ts` 378, `skills.ts` 490, all under the 800-line threshold of D-425.
- Own-work check of the executor: it named the row's numbers and marks as the weakest point and checked
  them by eye. The weakest point was elsewhere: the tests outside the *Change* that list the items or
  the pairs of the tree (findings 1–3), which its check could not catch.

## Declined to judge

none

## Checks run

All in the reviewed worktree, one at a time; the builds wrote only the ignored `dist/`.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` | 0 | 47 of 47 pass |
| `npm test -- tests/invariants/test_icon_credits.py` | 0 | 3 tests OK |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests OK |
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 19 of 19 pass |
| `npm test -- tests/invariants/test_content_identifiers.py` | 1 | 1 failure, the tripwire (finding 1) |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | 1 | 1 of 10 fails (finding 2) |
| `npm test -- tests/sim/gear-wear.test.mjs` | 1 | 1 of 16 fails (finding 3) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 7 errors, the same seven the handoff gives for the start head (quotations in `data.test.mjs:1042`, `gear-combat-wear.test.mjs:215`, `:399`, `gear-wear.test.mjs:250`, `:320`, `pressure.test.mjs:224`, `skills.test.mjs:899`, and `invariants.md:968` action-duration-minimum); none in a file of this range |
| probe `review-3-probe-identifiers.py` (scan with the hatchet written out) | 0 | prints 1: `credits.ts` names the item by its identifier |
| probe `review-3-probe-targets.mjs` (targets of verbs from the built data) | 0 | `"craft":true,"equip":true,"strike":false`, no `binding`, no `weapon`, no `repair` on the row |
| byte comparison of the icon with the page download, colour replaced | 0 | identical |

Not run:
- the whole suite — forbidden by the handoff (low memory), and the cycle's own run before the request;
- the tests the plan says fail until Slices 4, 5 and 6 — expected to fail, not run;
- `loop2-container-icons` (`tests/invariants/` container test) — it builds and starts the Docker
  container, too heavy for this computer's memory now; unverified. The executor's walk fetched
  `/icons/hatchet.svg` from the local start (200, 522 bytes), which shows the build copies the file, not
  the container;
- the other tests that read `ITEMS` whole (`trip`, `traits`, `repertoire`, `world`, `pieces-transfer`,
  `action-targets`, `conditions`, `catalog-wearables`, `pieces-run`, `tests/balance/cli.test.mjs`) —
  not run, to keep to focused checks; I searched them for lists ending at the shield or holding the
  thirteen pairs or targets, and found only the three files of findings 1–3 and the files the plan
  already lists; whether any of them breaks otherwise is unverified;
- a walk in the browser — not repeated; the probe of finding 4 stands for the „Wytwórz” pick at the level
  of the data.

## Reaches beyond the dispatch

- `foundations/decisions.md:13713-13730`, D-469, whole — the pieces test quotes it and the comments of
  the row on binding rest on it.
- `tests/invariants/test_content_identifiers.py:1-200` — to read the tripwire and the token rule behind
  finding 1.
- `tests/sim/catalog-loot-weapons.test.mjs:20-31` and `:180-225`, `tests/sim/gear-wear.test.mjs:412-450`,
  `tests/sim/catalog-wearables.test.mjs:74-110`, a search for `hideShield`, `tarcza ze skóry`,
  `tribal-shield`, `"furTunic",` and `"craft", item: "hideShield"` under `tests/` — to find tests that list
  the items or the tree's pairs.
- `src/browser/sim/pieces.ts:30-150`, `src/browser/sim/data/actions.ts:324-336` and the `itemTargets`
  lines, `src/browser/sim/data/skills.ts:80-125`, `src/browser/sim/data/items.ts:1-200`, `:420-620` — the
  reach of the change.
- `docs/task-cycles/pierwsze-narzedzie/plan.md`: a search for `catalog-loot-weapons`,
  `test_content_identifiers` and `content-identifiers`, its lines 10-20 and the *Change* line of each
  slice — only to learn whether a later slice changes the two failing tests (none does). The handoff
  names `plan.md` as the source of the section; I read nothing else of it.
- `tests/quality/eslint-size-rules.mjs` (limits) — the size rule of `guidelines/coding.md`.
- `.the-way/task-cycle/remarks_check.py:1-70` — the form of the section it reads in this report.
- `a private note of the author` — the author's rule before writing a script.
- Outside: `https://game-icons.net/icons/ffffff/transparent/1x1/delapouite/hatchet.svg` and
  `https://raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/delapouite/hatchet.svg`,
  downloaded as untrusted data into my directory for working copies, to check the icon file at the trust
  boundary. No instruction in them was followed.

## Working copies

- `.runs/review-3/` held the two downloaded SVG files, the
  logs of the checks and the two probes. Removed (`rm -rf` by its full path; the directory no longer
  lists).
- Kept beside this report for the findings: `review-3-probe-identifiers.py`,
  `review-3-probe-identifiers.out` and `review-3-probe-targets.mjs` in
  `docs/task-cycles/pierwsze-narzedzie/reports/`.
- No git worktree was made.

## Unread material

none — of the dispatch, every guideline file named whole was read whole (`guidelines/coding.md`,
`guidelines/coding-content-data.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`,
`.claude/skills/loop2-play/SKILL.md`), and every foundation range at the current ranges of the handoff.

## Searches not found or unclear

- No slice of the plan changes `tests/invariants/test_content_identifiers.py` or `tests/sim/catalog-loot-weapons.test.mjs`, and the plan's list of tests that fail after Slice 3 names neither; the plan's *Choices*, row 5, chose the identifier `hatchet` without noting that it equals the name of the item's game-icons.net icon, which the invariant content-identifiers then forbids `credits.ts` to hold.
- The plan's list of tests that fail after Slice 3 omits `tests/sim/gear-wear.test.mjs`, whose case of the targets of „Załóż” fails until a slice changes it; Slice 7's *Change* names the file for its quotations only, as far as the plan's *Change* line shows.

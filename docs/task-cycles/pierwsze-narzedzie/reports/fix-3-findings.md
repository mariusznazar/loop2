# Findings of the review of slice 3 to fix, in the reviewer's words (from `reports/review-3-report.md`, `FAIL a3b4c1a2`)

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

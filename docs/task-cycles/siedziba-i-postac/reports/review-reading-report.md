FAIL 3003a08118b5468f9333bdc8567ac6d8dedf8188

# Reading of what the review of the whole change left unread — task `siedziba-i-postac`

Range `c5ae2f435acaff0b81389d83211ac0efc813c7f9..3003a08118b5468f9333bdc8567ac6d8dedf8188` (76 commits),
read in a detached worktree of `3003a081` under `.runs/review-reading/head`, `.the-way` populated at
`c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`, the commit `git ls-files --stage -- .the-way` records. The
human's remark 5 of `reports/correction-1-remarks.md` starts this reading; the review of the whole change
(`reports/review-whole-report.md`) and its fix passed, and this report holds only what that review left
unread.

Counts: 2 blocking findings (Important), 6 Minor findings (all within the task), 0 out-of-scope findings;
4 lines under Declined to judge.

My index: the 43 decisions of `.runs/review-whole/decision-index.md` plus D-329, which remark 5 names and
that index lacks — 44 decisions, written anew at the head with
`python -B .the-way/elements/common/decision_index.py --decision …` to
`.runs/review-reading/index-head.md`. That index lists binding parts only, so each entry was read whole
from `foundations/decisions.md` at the head, heading to next heading, Verification, Rationale and Rejected
included.

## Blocking findings

### B1 — Important — D-499's Verification still claims tests of the bar at section headings on Siedziba and Postać, which this change took away

- Place: `foundations/decisions.md`, D-499 (heading at line 5660 at the head), *Verification*: „tests: the
  bar in `accent` at the left of the heading of each section, with its size and its colour in
  `text-strong`, on the screens Siedziba, Postać, Wiedza and Mapy, …”.
- What is wrong: after this change neither Siedziba nor the screen Postać holds a heading of a section.
  D-287, third paragraph (written by this change): „The name of a tab is the heading of the section that
  stands in it, and no section heading stands inside the tab”; D-287's Verification: „with no heading of a
  section inside a tab of Siedziba or of the screen Postać”; the styleguide rule „Section headings, group
  headings and cards” (`guidelines/styleguide-browser-view.md:1312-1314`) now says the sections of those tabs
  have no section heading; the header card of Postać has none either
  (`tests/view/character-screen.test.mjs:328-335`, and `:1193` asserts `.section-heading` absent in a tab).
  `grep section-heading` finds no such class in `src/browser/view/headquarters.tsx`, `team-cards.tsx`,
  `chest-grid.tsx`, `character-screen.tsx`, `character-gear.tsx` or `character-trees.tsx`, and the base's
  test of the bar on Siedziba (`tests/view/headquarters-screen.test.mjs:309` at `c5ae2f43`, counting
  `.section-heading`) is gone. So the entry states tests that do not exist and cannot exist on two of the
  four screens it names.
- Why it matters: the change edited this very line (it appended the clauses of the chest's bar, the item
  tile and the blocks over the screen) and left the two screens in it, so the foundation now says two
  opposite things about Siedziba and Postać: D-287 forbids a section heading in their tabs, D-499 claims a
  test of one. A later agent who reads D-499 adds a heading with its bar to a tab, or a reviewer takes the
  bar on those screens for covered.
- Origin: the fix after the earlier review, commit `e18a7d3e` („name the tests that hold the decisions of
  Siedziba and Postać …”), which rewrote the line; the plan's *Foundation entries*, row 16. No slice.
- Fix (complete): in D-499's *Verification* write „on the screens Wiedza and Mapy, in the region headers of
  the catalog of maps and in the section „Plan wyprawy”” in place of „on the screens Siedziba, Postać,
  Wiedza and Mapy, in the region headers …”; nothing else changes and no test changes.
- Evidence: the lines quoted; `git show c5ae2f43:tests/view/headquarters-screen.test.mjs | grep -n
  section-heading` (line 309) against the head (no match).
- Contradiction: yes — D-499 (its *Verification*, written by this change) against D-287's third paragraph
  and the settlement Q5 / row 7 of *Settlements to record*.

### B2 — Important — D-40 says the field of a picture stands on `highlight`, and rejects it on the card's background, while D-446 puts the field on the Siedziba card on `panel`

- Place: `foundations/decisions.md`, D-40 (line 5151 at the head), *Rationale*: „A thing set apart on its
  card — a tile of the chest or of a slot of the gear, the plaque of the resurrection, the pick of a slot,
  the field of a picture, the square of an icon — stands on `highlight` always, lighter than the card or
  the block it stands in, as the mockups draw it”; *Rejected*: „… the pick of a slot, the field of a picture
  and the square of an icon on the background of the card or the block they stand in … — … nothing forces
  that departure”. Against: D-446, third paragraph (line 4964): „On its card on Siedziba the field of the
  picture stands on `panel`, framed in `divider`, and stays on `panel` while the card under the pointer
  takes `highlight`.”
- What is wrong: the code does what D-446 says — `src/browser/character-portrait.css`,
  `.character-portrait-card { background-color: var(--panel) }`; the card has no background of its own, so
  the field stands on the `panel` of the tab's card, which is exactly the way D-40's *Rejected* names for
  „the field of a picture”, and it is not lighter than its card at rest, as D-40's *Rationale* says every
  field of a picture is. Only the field in the header card of Postać is on `highlight`
  (`.character-portrait-head`), as D-40's *Verification* and the Roles row of `highlight` say.
- Why it matters: two entries this change wrote disagree about one element, and D-40's reasons read as
  covering both fields; a later change read against D-40 „fixes” the Siedziba field to `highlight`, against
  D-446 and its test (`tests/view/character-parts.test.mjs`, the case of the field on `panel`).
- Origin: commit `9ea0181f` of the fix (the sentence added to D-446 for the earlier finding M4) did not
  bring D-40's *Rationale* and *Rejected*, written at the foundation step (`9f451f25`; plan's *Foundation
  entries*, row 18), in line. No slice.
- Fix (complete): in D-40's *Rationale* write „the field of the picture in the header card of the screen
  Postać” in place of „the field of a picture”, and add after that sentence that the field of the picture on
  the card on Siedziba keeps `panel`, as D-446 gives; in D-40's *Rejected* write „the field of the picture in
  the header card” in place of „the field of a picture”. No code and no test changes.
- Evidence: the quoted sentences; `src/browser/character-portrait.css` at the head.
- Contradiction: yes — D-40 (*Rationale* and *Rejected*, written by this change) against D-446's third
  paragraph, which this change wrote (row 11 of *Settlements to record* and the fix of the earlier M4).

## Minor findings (all within the task)

- **m1 — within the task.** `tests/view/character-gear.test.mjs` keeps a heading the tab no longer has, in
  names and messages whose assertions the change rewrote: the message at `:280` „no line under the tiles, the
  heading and the tiles only” for the expected `["DIV", "DIV"]`; `:637` „the heading, the sentence, and then
  the tiles with the figure” for `["P", "DIV", "DIV"]`; `:718` „the sentence stands under the heading, and the
  stick's blows left under the tiles” for `["P", "DIV", "DIV"]`, the blows now beside the tiles; the test
  names at `:605` („… under the heading with its sentence above them …”) and `:665` („… with the sentence
  naming the map under the heading”); the comments at `:4` („which sentence stands under the heading”) and
  `:603`. Fix: say „the sentence at the top of the tab, then the figure with the tiles, then the second
  column” and „beside the tiles”; assertions unchanged. The sweep `a0fdcdfe` missed these. These may
  overlap with the three stale messages another agent is correcting now (remark 3); where they are among
  them, drop this item.
- **m2 — within the task.** `tests/view/character-screen.test.mjs:328-329`: the case „the header card stands
  as a card of a section, on panel with its frame in divider, and holds no heading of a section” quotes D-499
  „… `accent` stands … at the left of a section heading”, which holds neither the card's look nor the absence
  of a heading. Fix: quote D-446 „At the top of the screen Postać, under „← Siedziba”, stands across the
  content the header card of the character” (the look of a card of a section is a rule of the styleguide,
  „Section headings, group headings and cards”, which no decision carries).
- **m3 — within the task.** `guidelines/styleguide-browser-view.md:2734-2735` (rule „The section „Drużyna” of
  Siedziba”): „ramkę w `accent` wokół tego, czego szczegóły stoją otwarte, D-499 daje tylko kaflowi Wiedzy
  albo skrzynki i wierszowi listy” — D-499 at the head reads „around or at the left of the thing whose details
  stand open beside its list or over it, such as a tile of the chest or a row of a list”: no „only” and no
  tile of Wiedza (that was the projected wording). Fix: „D-499 daje ją temu, czego szczegóły stoją otwarte
  obok jego listy albo nad nią, jak kaflowi skrzynki albo wierszowi listy, a plakietka nie stoi w liście”, as
  the sentence of the explanation button in „States of shared controls” already says it.
- **m4 — within the task.** D-421 (`foundations/decisions.md:4923`), *Verification*, complies: „the rules of
  the folded credits that name the login card and Siedziba in `src/browser/credits.css`” — after this change
  the folded section stands on the login card alone (`credits.css`, `.account-card .credits-section`), and
  Siedziba has the window, `.over-screen-middle.credits-window`, which names no class of Siedziba. D-421 is
  not an entry this task writes, but the change made that example untrue (task To do 13 checked only the
  binding sentence). Fix, through the return step or the entry's owner: „the rules of the folded credits of
  the login card and of the window „Autorzy grafiki” over Siedziba in `src/browser/credits.css`”.
- **m5 — within the task.** `guidelines/styleguide-browser-view.md:1060-1062` („zakładki mają 52 px na
  ekranach Mapy, Postać i Wiedza …”) and the source of `--tab-height` (`src/browser/tokens.css:103`, which
  cites `mapy.html`, `postac.html` and `wiedza.html`) do not name Siedziba, whose tabs this change adds and
  which take the same token. Fix: add Siedziba to the sentence, and `siedziba.html` with its line to the
  source where that mockup draws the height. Another agent is correcting the tabs now; this may fold into
  that correction.
- **m6 — within the task.** Against `.the-way/product-guidelines/template.md` („A rule lists no state and
  repeats no decision or value”): the rewritten rules repeat values of `tokens.css` and decisions word for
  word — for example `:2872-2874` (window 300 px, radius 8 px, padding 14/16 px, sheet 16/20/24 px, handle
  40 × 4 px, all tokens with sources) and `:2738-2748` (D-217's closing of the explanation). It follows the
  convention the whole file already keeps, so its only cost is drift when a token changes; I recommend
  letting it through.

## Mismatches and earlier findings

None passed to me. The two blocking findings of the earlier review (B1 D-275, B2 the invariant's docstring)
and its M1–M10 are not graded again; I saw their fixes at the head (D-275 amended, the docstring, the
portrait tokens, the track's three pairs in D-40, D-42, the invariant and its test, `resurrection-plaque.css`,
the dashed fixtures, the icon square, the Wiedza comment, „ze znakiem”, `isScreenHost`).

## Declined to judge

- The tabs' width and phone stretch, the pick cell's fill: another agent is correcting them now (handoff).
- The items the human let through in `reports/correction-1-remarks.md` (remarks 1–4) and the merge items 6–11.
- Behaviour in a real browser: no walk was in my handoff; I judged the code and its tests only.
- The structure of the code (sizes of files and functions): the earlier review measured it and found
  nothing; my handoff did not ask for it again.

## Checks

| Check | Command or method | Result |
|---|---|---|
| Head | `git worktree add --detach … 3003a081` | detached at `3003a081` |
| Pin | `git -C .the-way rev-parse HEAD` vs `git ls-files --stage -- .the-way` | both `c81d2fa3…` |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` (head worktree) | exit 0, „0 errors” |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` (head worktree) | exit 0, 0 error, 0 warn, 155 info |
| Index of my selection | `python -B .the-way/elements/common/decision_index.py --decision …` (44 numbers) | exit 0, 44 listed in full |
| Changed entries | script mapping the hunks of `git diff c5ae2f43..3003a081 -- foundations/decisions.md` to headings | D-280, D-282, D-445, D-446, D-447, D-27, D-39, D-40, D-42, D-44, D-48, D-272, D-274, D-275, D-276, D-499, D-217, D-199, D-201, D-184, D-246, D-330, D-389, D-502, D-503, D-287, D-461, D-467, D-474, D-475 |
| Section headings | `grep section-heading` in the view files and tests; `git show c5ae2f43:tests/view/headquarters-screen.test.mjs` | B1 |
| Quotations | the `decision:` lines the range adds, counted by decision, and 130 of them read with their case names (D-40, D-39, D-499, D-274, D-276, D-42, D-396, D-330, D-280, D-272, D-445, D-462, D-474, D-487, D-416, D-218) | m2; the rest hold their case |
| Code against entries | read `headquarters.tsx`, `team-cards.tsx`, `chest-grid.tsx`, `chest-lines.ts`, `item-details.tsx`, `over-screen.tsx`, `resurrection-plaque.tsx`, `character-screen.tsx`, `character-gear.tsx`, `character-trees.tsx`, `character-portrait.tsx`, the `explain` and `item-tile` kinds of `react-button.tsx`, `headquarters.css`, `over-screen.css`, `resurrection-plaque.css`, `character-portrait.css`, the diffs of `styles.css` and `credits.css`, parts of `character-screen.css` | no behaviour found against a binding sentence |
| Not run | focused tests | `node_modules` absent; no finding of mine is behavioural, and the earlier review ran the focused tests green on the same code but the fix; unverified for the fix's own code |

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-48, its changed *Verification* hunk only: the diff touched it (the track's pairs); no finding.
- `guidelines/coding-browser-module.md`, rule „Wspólna kontrolka w jednej postaci” (lines 179-225) and the
  diff of the file: to judge the links in the look of a button on the cards and the guideline change against
  the coding template; no finding (the link-as-button pattern stands at the base and the styleguide names it).
- `guidelines/testing.md:95-110`: what a quotation of a test must hold, for m2.
- `src/browser/tokens.css` (the portrait, tile, chest and block tokens and `--tab-height`): for B2 and m5.
- `siedziba.html` of the mockups (outside the repository), a search for its tab rule: for m5; not found.
- `git log -S` on the quoted sentences: the origin commits of B1, B2, m1, m3.

## Working copies

The worktree `.runs\review-reading\head` (detached
`3003a081`, `.the-way` populated, no `npm ci`) was removed with `git worktree remove --force`; my extracts,
diffs and the extraction script there were deleted. Remains: the index of my selection,
`.runs\review-reading\index-head.md`. The reviewed
worktree was not read for files of the product, and nothing in it changed.

## Unread material

Decisions of the index of my selection read whole: 44 of 44 — D-39, D-40, D-42, D-44, D-217, D-274, D-276,
D-280, D-282, D-287, D-329, D-330, D-474, D-27, D-445, D-199, D-184, D-246, D-461, D-467, D-475, D-389,
D-201, D-272, D-499, D-43, D-396, D-285, D-421, D-462, D-218, D-244, D-245, D-51, D-54, D-349, D-416, D-487,
D-471, D-275, D-502, D-503, D-446, D-447. Not read whole: none of the index. Outside the index: D-48 read in
its changed hunk only.

`guidelines/styleguide-browser-view.md` (3169 lines) is not read whole. Read whole: Roles (12-48), „Focus does
not fall to the page” (1180-1197), „Section headings, group headings and cards” (1294-1342), „Main button,
secondary action and tab” (987-1127), „The screen Postać” (1625-1864), „The picture band of Siedziba”,
„The section „Drużyna” of Siedziba” and „The section „Skrzynka” of Siedziba” (2667-2944). Read in their
changed hunks only: „No value in place of a design token”, „Contrast of every pair”, „States of shared
controls” (its new rows for the slot tile, the item tile and the explanation button whole), „A stylesheet of
its own for each screen and each shared part”, „The kitchen-sink page”, „Two layouts and one threshold
between them”, „A name typed by the player breaks in its row”, „Menu bar, the menu „Konto” and the list of
programs”, „The screen Wiedza” and „The body row of a map run”.

`.the-way/product-guidelines/template.md` read whole; `.the-way/product-guidelines/coding/template.md` read in
its headings and form (lines 1-140 by search), not whole; `.the-way/product-guidelines/styleguide/template.md`
not read. Invariants of `browser-view` the change reaches: `design-token-contrast` and
`loop2-container-sprites` read whole in their changed sentences; the other invariants of the part
(`browser-view-token-values`, `browser-view-focus-outline`, `design-token-sources`, `icon-file-content`) not
read. `task.md` read whole; `plan.md` read in *Foundation entries* (lines 1-62) and its list of slices only.
The tests: the `decision:` lines sampled as the Checks give, not each changed case.

## Searches not found or unclear

- Which three stale messages remark 3 names, which another agent is correcting: not in my handoff, so m1 may
  overlap with them.
- The height of a tab in `siedziba.html`: no rule of its own found by a search of the mockup (m5).

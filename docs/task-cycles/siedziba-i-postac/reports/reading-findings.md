# Findings of the reading of what the review of the whole change left unread — task `siedziba-i-postac`

Source: `reports/review-reading-report.md` (first line `FAIL 3003a08118b5468f9333bdc8567ac6d8dedf8188`), the fresh reviewer of remark 5 of `reports/correction-1-remarks.md`. The two blocking findings, each with the reviewer's mark of contradiction with the settlements, then the Minor findings within the task, in the reviewer's words. The reviewer's list of what stayed unread is in its report.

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

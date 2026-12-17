# Slice 9 report — the screen Mapy

**Status:** done

**Commit:** `341087e2` (base `3f509d9d`), on branch `task/przewodnik-reguly-ogolne`. Only `guidelines/styleguide-browser-view.md` changed: 53 added, 77 removed lines.

## What was done

- "The screen Mapy" (heading kept; D-466 cites it) stands after "The screen Postać" in the short form: *Decision* (the old list plus D-271, the pictures of the regions), *Invariant* `none`, one paragraph with the screen's files (the hint of the tutorial: `WhoHint` in `src/browser/view/maps-screen.tsx`, built from `src/browser/view/controls/react-hint.tsx`, moments in `src/browser/view/hint-moments.ts`), a list of 33 rules with a reason each, *Good* and *Bad* each one line. The description is gone.
- The rule of the order of "Co daje" that D-466 cites stands on the list ("Co daje" grupuje mapy po zasobie…), with the rule of the z/ze of the record of the bear that tests cite.
- New general rule "A screen is entered by a change of its address" (after "A picture of a character and the dot before its line name no one"). It takes what Siedziba and Postać both held (entry = change of address from outside the screen; no entry by redraw, by a click on the screen's own menu item, by a change of tab, or between two addresses of one screen) and what the old Mapy description said of entering (D-325, D-331). The Siedziba bullet and the Postać bullet lost the shared definition and kept their own parts (what closes and what persists on Siedziba; what persists through a change of tab on Postać).
- Pointers "(reguła The screen Mapy)" in four general rules that the list no longer backs were dropped or reworded: States of shared controls (zwijak; pick cell: "podają D-329 i D-505"), A line at a text takes the colour of that text, Section headings, group headings and cards. Pointers that the list still backs stay: No value in place of a design token (strip geometry), Contrast of every pair (dimmed circle), A stylesheet of its own (`maps-screen.css`), Nothing scrolls to the side (strip), A change is checked in both layouts, Hints of the tutorial (focus after "Puść w pętlę").

## Rules dropped as stated elsewhere (where)

- Two addresses, catalog and page never side by side, page in place of the catalog, columns of the page, state living while the screen stands, opening on "Krainy" with no text typed, pick of the card, strip position: D-325, D-331, D-329, D-327, D-282, D-396, D-332.
- Title "Mapy" at 24 px, no bar; tabs bar stays at top; initial tab: rule "Section headings, group headings and cards" (titles), D-276, D-325.
- Region header (section heading, bar in `positive` on `highlight`): D-325, D-39, rule "Section headings…". Strip with own thin frame in `divider` and no card: rule "Section headings…" (text kept there), Roles table (`divider`).
- Picture of a region: 2x pixels, 1344 x 200, never fractional, dark layer, file name from the data of regions: D-389, D-272, D-271, rule "No value in place of a design token". Position of circles at 36 % and 62 %: same rule. Colour and thickness of the path as named tokens: same rule.
- Circle states (solved: "✓" and `positive`; waiting: `accent`, icon or "●"), the name under the circle in light text with dark shadow, the padlock (look, condition "? · po: {mapa}", no name, strip dimmed by a darker layer with padlocks in full colour): D-331, D-134, D-499, D-149, D-272. Padlock not touched by search: D-325 (search finds open maps).
- Dimmed circle opens the page, keeps the colours of D-331, 4.5:1: D-325. Dimming by roles of the tile that takes no pick, words of its line, no dot before it, no "●": D-505, D-217, D-329, D-506.
- Scrolling of the strip (arrows in the computer layout, drag in the phone layout, fade, counter, opening position, stays after return, last solved map): D-331, D-396. Page opens from the top, "← Mapy" returns to the place: D-325.
- Rows in "Co daje" and "Postęp" as links, row in the phone layout at least `--touch-target-min`, hover `highlight` and none on a device that does not hover: D-325, D-396, rules "Everything is done by touch…" and "Two layouts and one threshold between them". "Postęp": rows of all opened maps in data order with no place for solved maps: D-466, D-325. Record of the bear stored by the browser: D-441, D-440.
- Page of a map: picture, name at title size, tag of state, region name, columns and their order in both layouts, parts the map lacks not drawn, "Odbiera" only on a map with a cap or a skill it suppresses, everything the data hold shown, numbers from the simulation: D-327, D-328, D-333, D-272, D-499. Sections as cards with a section heading: rule "Section headings…".
- Card "Wyślij na wyprawę": hold in the window, never taller than the window, upper part whole, result scrolling in its own area, no hold when the scroll ends early, in the phone layout last in the flow: D-504, D-329. Tile of a character: shared pick cell, always on `highlight`, frame `control-border`, no change under the pointer (rule "States of shared controls", D-40), picture as first frame in a 40 px field with the sheet 240 x 60 offset −10 / −20 (rule "No value in place of a design token", D-446, D-272), name breaking in its row (rule "A name typed by the player breaks in its row"), line "W obozie · wskrzeszenia 3 z 3" and its roles (D-217), no dot (D-329, D-447), round mark with a dot in `accent` (D-499), pick of the first character that takes one and its move (D-329), the tile that takes no pick does not click and is not judged (D-329, D-506). List "Program" with its badge "szczelny: 12 z 12" in `positive`, "{n} z 12" in `text` (D-440), hint 1 of the tutorial beside it (rule "Hints of the tutorial", D-482), "Wejdzie: …" always (D-329, D-180), warning of a clipped plan (D-188), main button "Wejdź jako {imię} →" at 52 px and 17 px (rule "Main button, secondary action and tab", D-274), line of practice (D-489, D-329), "Oceń na 12 ziarnach" and "Puść w pętlę" as actions of a section (D-274, D-243, D-490), warning "Pętla nic nie zarobi do skrzynki" (D-326), "Oceniam…" while counting (rule "States of shared controls"), second click "Puść mimo to" with the warning "Na {k} z 12 ziaren program mapy nie rozwiązuje." in `warning` (D-243), result standing until the player picks another program or character, judges again or leaves (D-329), card with no pick and the sentence of an empty team (D-329, D-287), manual map run that waits (D-287).
- Bar of the phone: always on the page, name and program of the picked character, "Wejdź →" in the main look, line in `accent` at the top that takes no colour of the text beside it, no name and no program without a pick: D-329, D-499, D-279.
- The whole closing paragraph "Układ telefonu i komputera": touch targets (D-396, rule "Everything is done by touch…"), review reading roles, dimming and the two-fold magnification of pictures (rule "Each role in its meaning", D-389, rule "Sections of screens": review compares the screen with the rule and its section). The browser check of the held card, the fade, the counter and the bar stays as a rule.
- The paragraph "Ocena, jej odznaka, dopisek o zapasie i zdanie przed drugim kliknięciem nie wnoszą nowej roli…": rule "Each role in its meaning".
- Paragraph "Przygaszenie przez role, nie przez przezroczystość": D-149, D-505, D-325 (the sentence "to the only two things" stated nothing new; the by-eye judging stays as a rule).

## Rules moved to the general rules

- Entry to a screen (see above). Mapy's own entry text was entirely stated by D-325, D-331 and D-329, so the Mapy list holds nothing of it. No other rule of the Mapy list is also held by "The screen Siedziba" or "The screen Postać": the nearest ones (focus after an act; hover of tile) are applications of general rules to different controls, not the same rule.

## Rules removed outright

None for length. Every rule not on the list is stated by a decision or a general rule, named above. **Rules for the project's notes:** none.

## Reasons I wrote where the old text gave none

The old text gave no reason to these rules; the reason is taken from the cited decision or general rule, not from a source of its own. Where it is the layout of the rule itself, I say so.

- Search field (lupa, label): D-27, D-43 (icon as a mask takes the colour of the text beside it).
- Search literal match and the message "Nic nie pasuje…": D-325 (fragment of a name), D-40 (`text-secondary` = note).
- Counters under tab names: D-499 (counter that invites to act is in `accent`).
- Arrows of the strip: D-331, D-396 (in the phone layout the strip is dragged).
- Fade and counter "jeszcze {n} →": D-331.
- Strip dimensions and spacing of circles: D-43 (layout dimension, geometry computed in TypeScript), D-389.
- One link for circle and name; one icon: D-281, D-332.
- Screen reader reads the state: D-134.
- Padlock not a link: D-149.
- By-eye judging of dimming: D-42.
- Vertical place of the catalog: D-325.
- Order of "Co daje": no other reason found; the reason written is that D-466 relies on the rule (the layout of the rule itself).
- Row of "Co daje" (where the search found it; "nie wraca" in `warning`): D-325, D-39.
- "Postęp" empty place: D-40 (`text-disabled`), D-149.
- Facts of a row not broken inside: no other reason found; the reason written is the layout of the rule itself.
- "ze" before some numbers: "tak się mówi po polsku" (the rule is a rule of Polish speech; the old text gave only the rule).
- "Cel", "Teren", "Co tu jest", "Odbiera" roles: D-40, D-39.
- "ⓘ" not after the line of the tile: D-217.
- Line of practice in the row of the buttons: D-40, D-274.
- Result of a judging, note of a stock: D-40, D-39.
- Link of the sentence of a waiting map run: D-287.
- Bar of the phone over layers: D-329 (stands always). Size of "Wejdź →": rule "Main button, secondary action and tab".
- Check in the browser: rule "Two layouts and one threshold between them" (jsdom does not apply the layout).
- Reasons that the old text gave and I kept: the double frame of the selected tile, the sticky bar's rest at the end of the page, the share of colour of a dimmed circle (D-42), the mockup for the counter of a region.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 70 errors. None at `guidelines/styleguide-browser-view.md`; all 70 are `tests/…` lines `decision:` whose quotation "stands in no binding sentence of D-44 / D-40" (from the decisions stage, which moved sentences of D-39, D-40 and D-44; the plan repairs those lines in a later slice). I did not run the check on the base `3f509d9d`; the errors name tests and quotations of D-40 and D-44, which this slice did not touch. Not a pass for the cycle; it is no new error of this slice.
- `rg -n '^### ' guidelines/styleguide-browser-view.md` — exit 0; order: "The screen Siedziba" (1442), "The screen Postać" (1477), "The screen Mapy" (1513), then "The screen Wiedza".
- Full gate (`npm test`) not run, as the handoff holds it back.

## Own-work check

Requirement most likely not met: a rule that no decision and no general rule states was lost with the description. Check: read each paragraph and bullet of the old section against the decision index (47 decisions; `decision_index.py --decision` over the section's list) and the general rules read whole (lines 1–1358 of the file); every sentence either has its source named above or stands on the list. Showed: the lost-looking ones were the by-eye judging, the one-link circle, the screen-reader reading of the state, the "z/ze" rule, the sticky rest of the bar, the order of "Co daje" and the focus after "Puść w pętlę"; all are on the list. Also checked that D-466's citation and the tests' ("The screen Mapy" in `tests/view/catalog-lines.test.mjs:262`, `tests/view/maps-record.test.mjs:176`, `tests/view/send-card.test.mjs:2546`) are backed: the order of "Co daje", the z/ze rule and the warning of "Puść mimo to" — the last one is stated by D-243, and the test comment's pointer to the rule is a comment of a test (see below).

## Other places that state what changed

Searched tracked files outside `.the-way` (`git ls-files -z … | xargs -0 rg -U`, whitespace between words) for "The screen Mapy", "screen Mapy" and "rule of the screen Mapy", and for `paragraph "…"` pointers into the styleguide.

- Changed (in my *Change*): four pointers in the general rules (above).
- Only named (outside my *Change*; comments of code and tests; the heading "The screen Mapy" stays, so they still find the section):
  - `src/browser/maps-screen.css:775`: names the paragraph "Pasek telefonu" of the old description, which no longer exists; the bar's rules are now bullets "Pasek telefonu…" of the list.
  - `src/browser/maps-screen.css:10`, `:272`, `:719`, `:899`, `src/browser/view/maps-screen.tsx:2`, `:128`, `src/browser/view/judging-result.tsx:16`, `src/browser/tokens.css:220`: point at "the rule The screen Mapy" for descriptions (roles of the lines of a result, layout) that now stand in decisions and list bullets; the tokens comment mentions the strips.
  - `tests/view/catalog-lines.test.mjs:262` (order of "Co daje": on the list), `tests/view/maps-record.test.mjs:176`, `tests/view/catalog-lines.test.mjs:565` (z/ze: on the list), `tests/view/send-card.test.mjs:2546` (sentence over "Puść mimo to": D-243, not the list).
  - `tests/view/end-window-lines.test.mjs:417`: quotation of D-466 ("the rule of the screen Mapy"): kept.
- Foundation: D-466 cites "the rule of the screen Mapy in `guidelines/styleguide-browser-view.md`" and still finds it (list bullet on the order of "Co daje").

## Reaches beyond the dispatch

- `decision_index.py --decision D-502 --decision D-280`: to see what D-502 states of entering Siedziba (the entry rule).
- `src/browser/view/*` file names for the files paragraph (`ls`, first lines of each file), and `rg` for where the hint of the tutorial is drawn.

## Unread material

- `guidelines/testing.md` and `guidelines/coding.md` were not read: the slice changes a guideline text, no code or test.
- `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` and `:60-61`: read (the lines are longer than the ranges; I read items 1–11 and the acceptance criteria whole).
- `foundations/decisions.md:6458-6472` and `:11631-11647` (D-466, D-331): read through the index output, whole entries.
- Template lines 151-177: read.
- Styleguide lines 1–1401 and the section Mapy: read whole (ranges moved).

## Searches not found or unclear

- Why "Co daje" starts with the resource that gives the fewest open maps: no decision, no old text. The reason written is that D-466 relies on the rule; for the human: the real reason is not recorded.
- Why facts of a row do not break inside: not found; layout reason written.
- The handoff said "a rule that Siedziba or Postać also holds": found none in the Mapy list beyond the entry rule (moved).
- The foundation check shows 70 test errors; I did not measure them on the base (a base run would need a working copy).

## Working copies

`.runs/executor-9/` held the decision index and my drafts; removed. A copy of the decision index of this slice stands at `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-9-decision-index.md` for the reviewer (not a working copy; no remainder).

## Choices

- The entry rule as a new general rule rather than leaving two copies: cost if wrong: one more section of 8 lines, which a reviewer may move back; rejected: leave the definition in Siedziba and Postać (kept two copies of one rule, against the "Sections of screens" rule).
- Long bullets in the Mapy list (the row of a map, the roles of "Teren" and "Co tu jest") kept together by subject; rejected: splitting each role into its own bullet, which would double the list.

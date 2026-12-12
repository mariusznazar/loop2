# Report — correction 1 for the human's remarks (`make-change`), task `mapy`

**Status:** done

Branch `task/mapy`, worktree `the worktree of the task`, from `0143c683`. Nothing pushed; the full gate not run (held back by the handoff).

## Commits

| Commit | What |
|---|---|
| `e1c06e0c` | docs: the log agrees with the screen Mapy — D-421, D-272, D-149, D-243, D-329, D-27, D-271; the styleguide's bad example of a strip of padlocks; the comment of the labels of the strips; the quotations of D-243 (`tests/sim/loop.test.mjs`) and D-272 (`tests/view/map-page.test.mjs`, `tests/view/region-strips.test.mjs`, the quotation lines alone, staged apart so that the commit passes the foundation check) |
| `51a67bbb` | test: the cases of the reading of the tests (B1–B7) |
| `90dfead8` | docs: the comment of the picture of a region (D-149's threshold) and the title of the loop case (D-243's pick) |
| `f7a0f1dd` | docs: the *Rationale* of D-272 (labels set off by their dark layer and shadow, or the counter's pill) |

## Files changed (added / removed lines, `0143c683..f7a0f1dd`)

| File | + | − |
|---|---|---|
| `foundations/decisions.md` | 24 | 16 |
| `guidelines/styleguide-browser-view.md` | 1 | 1 |
| `src/browser/maps-screen.css` (comments alone) | 4 | 4 |
| `tests/sim/loop.test.mjs` | 2 | 2 |
| `tests/view/catalog-lines.test.mjs` | 7 | 4 |
| `tests/view/map-page.test.mjs` | 33 | 10 |
| `tests/view/maps-record.test.mjs` | 9 | 3 |
| `tests/view/maps-screen.test.mjs` | 14 | 5 |
| `tests/view/region-strips.test.mjs` | 34 | 8 |
| `tests/view/send-card.test.mjs` | 59 | 9 |
| `tests/view/send-lines.test.mjs` | 9 | 12 |

No behaviour and no look of the screen changed: the only product file touched, `maps-screen.css`, changed in comments alone.

## Each remark, as made

- **Remark 1** (states not seen in the running game) — asks for no work; none done.
- **Remark 2** (three small things for later tasks) — asks for no work; none done. The colour of the condition under a padlock stays `text-label`; finding A2 was met by wording alone, as the orchestrator's note gives.
- **Remark 3** (the incomplete reading of the whole-change reviewer) — the reading it asked for ran (`reports/reading-findings.md`); every finding of it is fixed or answered below, in this round.
- **Remarks 4–9** — accepted by merging; no work.

## Each finding of `reports/reading-findings.md`

### A. The reading of the decisions

1. **D-421 names the columns of Mapy in `styles.css`** — fixed (`e1c06e0c`): the clause reads „the columns of Programy and Wiedza with their `@media`”, as the styleguide (`guidelines/styleguide-browser-view.md:673`) and `src/browser/styles.css` say. No code.
2. **D-272 light text against D-149 `text-label`** — fixed by way (a), as the orchestrator's note gives (`e1c06e0c`, `f7a0f1dd`). D-272's second paragraph now reads: „… and the name of its region. The counter stands in light text on a dark pill of its own. Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text.” Its *complies* example says the label „? · po: Las — głębiej” stands „in `text-label` with a dark shadow”; its tests clause names the labels of Mapy the tests hold (name, region, tag, condition, counter on its pill); its *Rationale* no longer counts the condition among light letters. The code stays; the faintness stays for task 4, *To do* 23. The new sentence is held by lines `decision:` in `tests/view/region-strips.test.mjs` (the name under a circle; the padlock case, which reads the condition's `text-label` and its shadow; the counter case, which reads the pill's background and text tokens) and `tests/view/map-page.test.mjs` (the name, the tag and the region).
3. **D-149's *Rationale*: the conditions keep thresholds of D-42** — fixed (`e1c06e0c`, `90dfead8`): „so that the padlocks keep on their circles the threshold of D-42, which an opacity of the whole strip would take them below, and their conditions keep their full colour.” The same in the styleguide's *Bad* („przy której kłódka schodzi na swoim kółku poniżej progu D-42, a jej warunek traci pełny kolor”) and in the comment of `.region-picture`, `src/browser/maps-screen.css:1050-1057`.
4. **D-272: the counter stands with a dark shadow** — fixed (`e1c06e0c`): the counter stands „in light text on a dark pill of its own” (the tokens `--realm-count-background`, `rgba(0, 0, 0, 0.6)`, and `--realm-count-text`, `#ffffff`, `src/browser/tokens.css:227-233`).
5. **D-243: „the pick clears” reads as the pick of a character** — fixed (`e1c06e0c`, `90dfead8`): „and the pick of the program for that character clears”, and in *Verification* „clearing the pick of the program for that character”. The quotation of `tests/sim/loop.test.mjs:278` follows, and the case's title says „clears the character's pick of a program”. The case asserts `pickedPrograms` losing the character's entry, so the wording is the behaviour checked.
6. **D-329 puts the warning of seeds „beside” the button** — fixed (`e1c06e0c`): „with the warning of an empty list „Wynieś” (D-326) beside it and the warning of seeds left unsolved (D-243) above it”. Checked against `src/browser/view/send-card.tsx:262-268` (the sentence before `send-card-loop-row`) and the styleguide (`:1468`, „nad przyciskiem”). No quotation of D-329 reached those words (searched).
7. **D-27's *Verification* one icon short** — fixed (`e1c06e0c`): „the magnifying glass of the search of the catalog of maps and the padlock of a map not yet opened, which no thing of the data names, each standing as an SVG file in `assets/icons/` with its credit in the same section, after the credits of the data's icons, the padlock's right after the magnifying glass's”, as `tests/view/icons.test.mjs:522`, `:542` hold.
8. **D-271: the paragraph of the pictures of the regions with no test and no pair** — fixed by a pair of examples (`e1c06e0c`), since no test can compare the files with the sprites they came from. Added word for word, for the description to quote under the entry:
   - complies, appended: „the picture of each region composed of sprites of Pixel Crawler, every pixel of them moved unchanged, the picture of Pustkowie on dry, rust-coloured ground”
   - violates, put first: „a picture of a region made from the forest of the scene recoloured by a filter of the browser, or from sprites with a pixel changed; the picture of Pustkowie on snow”

### B. The reading of the tests

1. **The bar of a region on the phone reads no `@media`** — fixed (`51a67bbb`): `tests/view/region-strips.test.mjs` gains `resolvedIn`, which reads the plain rules and the blocks of the phone layout, `(width < 1280px)` and `(width < 1280px) and (hover: none)`. The bar case reads the phone half through it. On the probe (`.region-bar { display: none; }` in the phone block) it fails: „the bar is not hidden in the phone layout: expected null, got "none"”.
2. **„Drawn only in the phone layout” not checked; the quotation names the wrong sentence** — fixed (`51a67bbb`): `tests/view/send-card.test.mjs` gains `declaredIn`, and the case reads the block `(width < 1280px)`: the bar's `display` is not `none` there, its `position` is `sticky` and its `bottom` `0`. The line `decision:` of D-499 quotes the sentence that names the bar („On the screen Mapy it also stands … and as the line at the top of the bar pinned to the bottom of the screen in the phone layout.”), and one of D-329 is added („In the phone layout the card stands last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at all times”). On the probe (`display: flex;` taken out of that block) it fails: „the block of the phone layout shows the bar: expected anything but "none"”.
3. **„The others in light text” not checked** — fixed (`51a67bbb`): `tests/view/map-page.test.mjs` expects the name in `var(--map-hero-name-colour)` and the region in `var(--map-hero-region-colour)`, the tokens of the light text of the picture at the top of a page (`src/browser/tokens.css:252-253`). The region reads its own token, not the name's, as the code declares it (`maps-screen.css:371`); the reviewer's suggestion of the name's token for both would have failed on correct code. On the probe (the name in `var(--danger)`) it fails: „the light text of the name: expected "var(--map-hero-name-colour)", got "var(--danger)"”.
4. **Loops over the rows of the lair with no check that a row is there** — fixed (`51a67bbb`): `lairRows` in `tests/view/maps-record.test.mjs` asserts that the list holds the row of Las — matecznik before it returns, so each of the seven loops has it. On the probe (the lair taken out of the open maps of `catalogLines`) seven cases fail with „the list holds the row of Las — matecznik”, the five loops the reviewer named among them.
5. **A duplicate case that cannot catch the dot its line names** — fixed (`51a67bbb`): the case of the tiles that take no pick in `tests/view/send-card.test.mjs` (formerly `:394`) checks that Ala's greyed tile holds no „●” anywhere, in an earning loop and in a map run that goes on, waits and has ended, with the line `decision:` of D-329's sentence. The case of `tests/view/send-lines.test.mjs` that joined `tileLine` of a run that goes on is removed: its comparison repeated the case before it (`:139-141`), and its sentence is now held by the view case. Cause, under „Changing an existing test”: a duplicate that brings no new evidence (testing guidelines, „Testy bez dodatkowej ochrony”); D-505's „no minute” stays held by the case before it. On the probe (a „● ” span before the line of a greyed pick cell, `react-pick-cell.tsx`) the view case fails: „in an earning loop: no dot: expected false, got true”.
6. **Quotations that do not hold what their case checks**:
   - `tests/view/maps-screen.test.mjs` (the catalog and the cards) — fixed: the D-499 line is replaced by D-40 („The background `page` means that here is the game, `panel` a block set apart”), held by a new check that each card stands on `var(--panel)`, and D-329 („The card „Wyślij na wyprawę”, framed in `accent`”), held by the frame check of B7.
   - `tests/view/catalog-lines.test.mjs` (the order of „Co daje”) — answered with evidence, comment changed: the quotation of D-325 is held by the case, which deep-compares the row of Las under moss with its facts (`8 h`, `bez ognia 83 min`) and the numbers of moss (`≈ 6 z 16 · po 6`, `+1 co 60 min`). The order the case also checks stands in the styleguide rule „The screen Mapy” (`:1445`, „zaczynając od tego, który daje najmniej otwartych map … w grupie najpierw rozwiązane”), and a search of `foundations/decisions.md` for it found no decision. The comment of the case now says which part the line holds and where the order comes from.
   - `tests/view/send-card.test.mjs` (the click of „Wejdź →” of the bar) — fixed: it quotes D-329's sentence of the bar.
   - `tests/view/send-lines.test.mjs` (the main button) — fixed: the case adds a paused run (`setPaused(run, true)`) and a run ended by a death, and its title says „inactive while a run goes on, waits in a pause or has ended”. On the probe (`enterActive` true over a paused run) it fails.
7. **The frame of the card stated as `divider`** — fixed (`51a67bbb`): in `tests/view/map-page.test.mjs` the parts are checked framed in `var(--divider)` and the card „Wyślij na wyprawę” in `var(--frame-width) solid …` with `border-color` `var(--accent)`; in `tests/view/maps-screen.test.mjs` each card's frame colour is `accent` for the card that sends and `divider` for the others. On the probe (`border-color: var(--accent)` taken out of `.card.send-card`) both fail („and its frame in accent (D-329): expected "var(--accent)", got null”; „… expected "var(--accent)", got "var(--divider)"”).

## Entries and their marks

| Entry | What changed | Mark |
|---|---|---|
| D-272 | binding sentences (the counter's pill, the condition in `text-label`), tests clause, *complies* example, *Rationale* | the cycle's — the binding sentences change; precedence with D-149 needs none now, since D-272 names the exception |
| D-271 | pair of examples added | the cycle's — the pair is quoted above |
| D-421 | one clause of the binding sentences, brought to the code that the task's *To do* 16 made | the cycle's |
| D-149 | *Rationale* alone | — |
| D-243 | wording of one binding sentence and of *Verification*, no change of meaning | — |
| D-329 | „beside” of the warning of seeds becomes „above”, as D-243 says | — |
| D-27 | *Verification* alone | — |

Meanings, English and Polish:
- D-272 — EN: the counter of a strip stands in light text on its own dark pill; the other labels on a picture stand with a dark shadow over a dark layer, the tag in its colour, the condition under a padlock in `text-label`, every other in light text. PL: licznik pasa stoi jasnym tekstem na własnej ciemnej pigułce; pozostałe napisy na obrazie stoją z ciemnym cieniem na ciemnej warstwie, znacznik w swoim kolorze, warunek pod kłódką w `text-label`, a każdy inny jasnym tekstem.
- D-271 — EN: unchanged sentences; an agent now compares a picture of a region with the pair. PL: zdania bez zmian; agent porównuje obraz krainy z dodaną parą przykładów.
- D-421 — EN: the shared stylesheet holds the columns of Programy and Wiedza, not of Mapy. PL: wspólny arkusz trzyma kolumny Programów i Wiedzy, nie Map.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/region-strips.test.mjs` (26 pass) | 0 |
| `npm test -- tests/view/map-page.test.mjs` (13 pass) | 0 |
| `npm test -- tests/view/maps-screen.test.mjs` (5 pass) | 0 |
| `npm test -- tests/view/maps-record.test.mjs` (10 pass) | 0 |
| `npm test -- tests/view/send-card.test.mjs` (62 pass; the first run failed 1, „at its bottom: expected "0", got "0px"”, my own expectation; the check takes `0` or `0px`, then 0) | 1, then 0 |
| `npm test -- tests/view/send-lines.test.mjs` (9 pass) | 0 |
| `npm test -- tests/view/catalog-lines.test.mjs` (17 pass) | 0 |
| `npm test -- tests/sim/loop.test.mjs` (47 pass) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` — first run 2 errors (two lines `decision:` lost their space after the number by my edit, `region-strips.test.mjs:567`, `:1234`), fixed; then at HEAD `f7a0f1dd` „0 errors”; at `e1c06e0c` alone, in a temporary worktree, „0 errors” | 1, then 0 |
| `python -B .the-way/instruction-files/check_instructions.py` („0 error, 0 warn, 128 info”) | 0 |
| `npx prettier --check` on the eight changed test files and `src/browser/maps-screen.css` — first run: `send-card.test.mjs` not formatted; `prettier --write` on it, then | 1, then 0 |
| `npx eslint` on the eight changed test files | 0 |

The failing run of each strengthened case, on the probe: `reports/correction-1-probe.patch` (seven probes in four product files: P1 bar of a region hidden on the phone, P2 bar of the phone left hidden, P3 the name in `danger`, P4 the lair without a row, P5 a dot on a greyed tile, P6 the main button active over a paused run, P7 the card that sends framed in `divider`), applied on `51a67bbb`, each file then run with `npm test -- tests/view/<file>.test.mjs`, exits 1 for all six; the failing cases and messages in `reports/correction-1-probe-run.txt`. The patch was reverted with `git checkout --` of its four files, and the eight focused runs above then passed. P6 also fails two older view cases of `send-card.test.mjs` and P7 an older one (the card framed in accent), which shows those behaviours were held in the view already; the new checks add the pure function and the two frame loops.

Not run: the full gate (`npm test` with no file argument, CI, `gate_times.py`), held back by the handoff until the day advisor's start signal. No command ran longer than 15 minutes.

## Own-work check

The requirement my work most likely missed: that the new D-272 sentence matches what the code draws for the counter and the warning of seeds above „Puść w pętlę” (D-329). Check: read `src/browser/tokens.css:227-233` (`--realm-count-background` `rgba(0, 0, 0, 0.6)`, `--realm-count-text` `#ffffff`, a light text on a dark pill) and `src/browser/maps-screen.css` `.region-more` (no `text-shadow`, its own background), and `src/browser/view/send-card.tsx:262-268` (the sentence `send-card-loop-unsolved` stands before `send-card-loop-row`). Both agree with the new wording. The mutations in the head are the seven probes, each caught.

Walk: none — a correction reports no walk, and this one changes no behaviour a user sees (comments, foundation entries and tests alone).

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-499 (to find the sentence that names the bar of the phone, B2), D-40 (a sentence for the cards' background, B6), D-325 and D-327 (for B6), read whole; D-27, D-149, D-243, D-271, D-272, D-329, D-421 read whole as the entries changed.
- `guidelines/styleguide-browser-view.md`: the rule „Section headings, group headings and cards” (`:1347-1400`) and the paragraph of „Co daje” (`:1445`), for B6.
- The cycle's foundation reports `reports/foundation-d-report.md` and `reports/return-step-report.md`, for whether D-271's paragraph had a pair from the foundation step (row 1; no pair).
- `.the-way/elements/decisions/` (`SKILL.md`, `read.md`, `decide_entry.md`, `template.md`), `.the-way/elements/common/way_of_working.md` and `rules.md`, to write the entries; `.the-way/product-guidelines/styleguide/SKILL.md`, to see whether a one-clause fix of an existing styleguide rule goes through it — it leads the refinement of a styleguide task, so the fix was written in place by the template's form, as the cycle's author writes the styleguide.

## Working copies

- `.runs/correction-1` — logs, the stage files of the first commit, commit messages; removed with `rm -rf` of its full path.
- `.runs/correction-1/wt-e1c06e0c` — a worktree of `e1c06e0c` to run the foundation check on that commit alone; removed with `git worktree remove --force` and `git worktree prune`.
- Kept in `reports/`: `correction-1-probe.patch` and `correction-1-probe-run.txt`.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` and `\s+` between words:
- `Programy,\s+Mapy`, `Mapy\s+(and|i)\s+Wiedza` — `src/browser/styles.css:15` („Programy, Mapy and Wiedza have a stylesheet of their own”) is about the stylesheets, true; `decisions.md:4618` and styleguide `:1116` are other matters. Nothing changed.
- `pick\s+clears`, `clearing\s+the\s+pick`, `clears\s+the\s+pick`, `counts\s+as\s+a\s+send`, `jako\s+wysłanie` — D-243 and its *Verification* (changed), `tests/sim/loop.test.mjs:277-278` (title and quotation, changed).
- `Each\s+of\s+them\s+stands\s+with\s+a\s+dark`, `condition…light\s+text`, `ciemnym cieniem`, `jasnym tekstem`, `jeszcze {n} →` — the two quotations (changed), the comment of `.region-label` (`maps-screen.css:1160-1164`, changed), D-272's *Rationale* (changed); the styleguide (`:1406`, `:1423`, `:1428`, `:1439`, `:1451`) already says the condition is `text-label` and the name light text — nothing to change.
- `thresholds\s+of\s+D-42`, `progów\s+D-42`, `progu\s+D-42`, `conditions\s+keep` — the comment of `.region-picture` (`maps-screen.css:1054-1056`, changed), the styleguide's *Bad* (`:1407`, changed); the other hits speak of other things.
- `seeds\s+left\s+unsolved`, `warning\s+of\s+seeds` — D-329 alone (changed).
- `which\s+no\s+thing\s+of\s+the\s+data`, `magnifying`, `lupa` — D-27 alone states the list (changed); the credits code and tests already hold the padlock.

## Defects left uncorrected

- `guidelines/styleguide-browser-view.md:1432` — „żadna z nich nie bierze przezroczystości, która spycha tekst i ramki poniżej progów D-42”, said of both the tile and the strip of padlocks, can read as if the condition under a padlock had a threshold of D-42; it holds for the tile's `text-disabled` and the padlock's frame and icon. Not the sentence the finding named; left.
- `tests/view/catalog-lines.test.mjs:264` — the case checks the order of the groups of „Co daje”, which only the styleguide rule gives and no decision carries; „Where the expected value comes from” asks the requirement into the foundation. It stood so at the base (`d88545cf`).

## Unread material

- `guidelines/testing.md` — read whole in parts; the table rows of the trust boundaries (`:176-193`) read as far as they bear on the view, not every case name of the server.
- `guidelines/styleguide-browser-view.md` — the passages the findings name (`:673`, `:1406-1407`, `:1428`, `:1468`) and the rules above; not the whole file.
- The frozen task, `.runs/task-cycles/mapy/task.md` — searched for the points that bear (*To do* 2, 4, 14, 16, 18, 19), not read whole.

## Searches not found or unclear

- No decision of the log gives the order of the groups of „Co daje” (search of `foundations/decisions.md` for `fewest`, `fewer maps`, `solved maps first`); only the styleguide does.
- The handoff names a probe file in the plural of the reading („the probes it ran”); `reports/review-reading-tests-probe.patch` holds three of the seven findings' probes (B1, B2, B3), so the probes of B4, B5, B6d and B7 are mine.

## Choices

- A2 by way (a), as the orchestrator's note gives; the cost if wrong: two sentences of D-272 to rewrite when task 4 changes the colour.
- A8 by a pair rather than a test: a test would need the source sheets of the pack to compare pixels with; cost if wrong: the paragraph stays checked by an agent's reading alone.
- B3 expects the region's own token, not the name's, as the code declares; rejected: the reviewer's single token, which fails on the current correct code.
- B4 in the helper rather than at each loop: one place, so a new loop cannot miss it; rejected: seven separate assertions.
- B5 removes the duplicate case rather than keeping it with a new title; rejected: a case with no evidence of its own, which the testing guidelines name.
- B7 in `map-page.test.mjs` splits the parts from the card that sends; in `maps-screen.test.mjs` it reads `border-color` before `border`; rejected: leaving `.send-card` out of the loop, which would leave its frame colour unchecked there.
- The first commit stages only the quotation lines of `map-page.test.mjs` and `region-strips.test.mjs` (a blob built from HEAD with those lines), so that it passes the foundation check alone.

## Questions or concerns

None that stop the work. Three entries carry the mark `the cycle's` (D-272, D-271, D-421) and stand before the human at the merge.

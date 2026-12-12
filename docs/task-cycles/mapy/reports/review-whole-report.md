FAIL aa9188dfd198c1e182bf3b77f1f10a956c7d6ab2

# Review of the whole change (`review-change`), task `mapy`

Range `d88545cf..aa9188df` (79 commits, 75 files), branch `task/mapy`; `git rev-parse HEAD` = `aa9188dfd198c1e182bf3b77f1f10a956c7d6ab2`, as given. The pin of `.the-way` (`c81d2fa3`) equals the gitlink. I made no part of the change.

## Blocking findings

### B1 — Important: the game no longer lets a player judge a program for a character in an earning loop or in a manual map run, which D-439 still gives, and the test that quotes that sentence checks something else

- **Where:** `src/browser/view/send-card.tsx:342-404` (the judging exists only in `FootRow`, for the picked character) with `src/browser/view/send-lines.ts:28-30` (`takesPick` = in camp); `tests/view/send-card.test.mjs:1227-1253`.
- **What is wrong:** D-439 (`foundations/decisions.md:13993`, unchanged, and named by the task among *Obecne decyzje bez zmiany, na których zadanie stoi*) says: „A program can be judged on every map open to the player, a map not yet solved included, and for a character in an earning loop or in a manual map run, and the judging changes nothing of either.” Its *Scope* is `simulation · browser-view`. At the base every character in „Kto idzie” had its own „Oceń na 12 ziarnach”, and the case `tests/view/maps-screen.test.mjs:1680` at `d88545cf` („the button of a judging stays active at a character in an earning loop and while a manual map run goes on, waits or has ended”) held it. In the new card a character in an earning loop or in the manual map run takes no pick (D-329, D-505), and the button of a judging stands only for the picked character, so the screen Mapy — the only place in the view with that button (`grep` of `JUDGE_BUTTON_TEXT` in `src/`: the card, its sample and its words only) — can no longer judge for such a character. The player whose character walks an earning loop must stop the loop (losing what it carries, D-245) before judging a new program for it. D-287 says too that the screen Mapy keeps „active what the simulation allows”, and the simulation still allows this judging.
- **The test:** the case at `tests/view/send-card.test.mjs:1230` quotes that sentence of D-439 in a `decision:` line, but checks that the button stays active **at the picked character while another** character is in a loop or a run. The foundation check therefore counts the sentence as held by a view test while no view test, and no view, does what it says. Executor 19 named the gap as „Unclear” (`reports/executor-19-report.md:113`) and resolved it by that reading; the review of slice 19 did not raise it.
- **Why it matters:** the log and the screen disagree on a capability a player uses before an earning loop (D-439's question is „How does the game judge a program before an earning loop?”), and the quotation hides the disagreement from every later check.
- **Evidence:** `reports/review-whole-quotes-probe.py` (run from the worktree root, `python -B`) lists the quotations the base's tests held whose sentence still stands in the log and that no test of the head holds; its output, `reports/review-whole-quotes-probe.txt`, is this one sentence of D-439 in its short form. The rest is reading of the code above.
- **Fix:** a decision for the human, then code or text: either D-439 gets a sentence that in the browser view a program is judged for the character picked in the card „Wyślij na wyprawę”, so not for a character in an earning loop or in the manual map run (and the quotation of `send-card.test.mjs:1231` quotes that sentence), or the card offers the judging at a tile that takes no pick, which D-329 and D-505 do not foresee.
- **Slice:** spans Slice 18 (`45a9a885`, the tiles that take no pick, the base case removed) and Slice 19 (`4fc424f2`, `5310ee2b`, the re-pointed quotation); its root is the plan's *Foundation entries*, where no row reconciles D-439 with D-329.

Contradiction: yes — D-439 (and D-287, „keep active what the simulation allows”)

### B2 — Important: at 1280 × 720 with three characters the upper part of the card, with „Wejdź jako {imię} →”, is not in the window when the page of a map opens, which D-504 requires

- **Where:** `src/browser/maps-screen.css:300-308` and `:539-556` (the card sticky at `top: var(--space-m)`, the column stretched to its row), under the picture of the region across both columns (`map-page.tsx`, D-327).
- **What is wrong:** D-504 (written by this change, `foundations/decisions.md:11807`): „stays held in the window while the page scrolls, whatever the height of the left column … Its upper part — the tiles, the list „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, the line of the practice, „Oceń na 12 ziarnach” and „Puść w pętlę” — stands whole in the window”, and its *Verification* names exactly the state: „in a window of 1280 × 720 px with three characters and the result of a judging unfolded, on a map whose left column is shorter than the card, the card standing in the window from its tiles to „Puść w pętlę” while the page scrolls to its end”. Executor 21 measured (Concern 1, `reports/executor-21-report.md:60, :101`): the card starts at y 306, the row of the buttons stands at 765–876 at scroll 0, and the page scrolls at most 282 px, so the card never sticks on today's maps; it is whole in the window only at the end of the scroll. With the foot at 765 the main button stands at about 701–753, cut by the lower edge of a 720 px window. Slice 25 moved „← Mapy” 12 px up, which does not change the order of magnitude (picture 180 px + the link + the gap ≈ 300 px over an upper part of ≈ 570 px for three characters).
- **Why it matters:** the player of Skraj lasu or Las with three characters opens the page and sees the main button cut at the bottom of the window — the complaint the task was made for („„Wejdź” … gdzieś na dole i chuja widać”, task *Need*). The entry and the styleguide (`guidelines/styleguide-browser-view.md:1458`) promise what the screen does not do at the top of the page.
- **Fix:** a decision for the human: either D-504 (and the styleguide sentence) gets a sentence that at the top of the page the card stands in its flow under the picture of the region and is held from the moment the page has scrolled it to the top of the window, so that at 1280 × 720 a large team brings its foot into the window by a scroll; or a layout in which the upper part fits at scroll 0 (a lower picture or more compact tiles), which D-327 and mockup M bound. The orchestrator already puts this before the human (Q-14); this finding gives it its grade.
- **Evidence:** executor 21's measurement above (I took no walk of my own; the geometry follows from the stylesheet and D-327), and D-504's *Verification* text.
- **Slice:** spans the plan's *Foundation entries* (D-504, agent A, `5f9e7ac0`) and Slice 21 (`4c89f929`).

Contradiction: yes — D-504 (task *Settlements to record*, row 7; *To do* 10)

### B3 — Important: the check of the instruction files ends with a warning

- **Where:** `guidelines/styleguide-browser-view.md:516` — „(`postac.html` wiersz 81)”.
- **What is wrong:** `python -B .the-way/instruction-files/check_instructions.py` at the head: exit 0, „0 error, 1 warn, 128 info”, the warning `dead-path guidelines/styleguide-browser-view.md:516 `postac.html` does not exist`. `whole_change.md` makes any warning of this run a finding of this review, Important and within the task, with no comparison with the base. The line stood at the base too (line 503), so no slice brought it.
- **Fix:** name the mockup so that it reads as no path, as other mentions of mockups in the file do (for example „makieta ekranu Postać, wiersz 81”), and run the check again.
- **Slice:** none — it stands at the base; Slice 25 named it and left it.

Contradiction: no

## Minor findings

1. **Stale `tests:` clauses of entries the change writes or makes untrue** (within the task). `foundations/decisions.md:5555` (D-274): „tests: „Wejdź” at a character in „Kto idzie” of the card of a map of the kind `main` …” — no such control or test exists now; D-499's clause on „the region headers of the catalog of maps” (agent D, concern 3); D-43 `:5221-5222` „the card of a map” in its `tests:` clause and `complies:` example (agent A, concern 6); D-463's „beside „Program:”” (agent C, concern 2). A reader of the log looks for tests that are gone. The cycle gives these to the return step; this finding is so that they are not lost.
2. **Comments and doc comments that still describe the old screen** (within the task; includes the slice-19 review's Minor 1). „Kto idzie”, „the card of a map” or a „Wejdź” at each character in `src/browser/sim/game.ts:534-535`, `src/browser/sim/programs.ts:499`, `:772`, `src/browser/sim/types.ts:690`, `src/browser/view/game-view.ts:187`, `src/browser/view/judging-result.tsx:2-3`, `src/browser/view/judging-lines.ts:2`, `src/browser/view/headquarters.tsx:16`, `src/browser/view/hint-moments.ts:40`, `:67`, `src/browser/view/hint-tracker.ts:285`, `src/browser/kitchen-sink/control-samples.tsx:622`, `src/browser/knowledge-screen.css:90`, and the places executor 25 lists (`trip-lines.ts:19`, `:34`, `styles.css:459`). A name that stopped being true sends the next reader of the code to a section that is gone.
3. **Over-long comment lines** (within the task; includes the slice-19 review's Minor 2): `src/browser/maps-screen.css:517` and `src/browser/view/character-portrait.tsx:6`, past the width of the neighbouring lines (Prettier does not wrap comments). Polish only.
4. **Differences from mockup M that no answer of the human agrees** (within the task, acceptance criterion 1; each small in its effect on the user, so Minor): the picked tile framed by 1 px in `selected` where the mockup draws 2 px (line 115); the counter of a region 13 px on the computer where the mockup draws 15 px; the line of the practice 15 px where the mockup draws 13 px (line 311), which is also why it wraps into 3 lines at 1280 px and 4 at 360 px beside its buttons (the slice-19 fix review's M1); the arrows of a strip as the 32 px `square` button with „‹ ›” where the mockup draws a 36 px chevron (the plan's Choice „arrows”); the state tag as a label with a shadow where the mockup draws a chip (Slice 16, read from D-272). Criterion 1 holds for these only once the human agrees them in the request; the 13 px line of the practice and the 2 px frame are one value each.
5. **Hint 1 clears „Wejdź jako {imię} →” by 3.2 px at 360 px** (executor 25; frame bottom 1527.95, button top 1531.14), within the task. The rule „Hints of the tutorial” keeps the main button uncovered; it holds by the length of today's text, so a longer text of task 6 or a larger system font covers the button. Nothing caps the frame's height.
6. **The condition under a padlock reads only with effort on a lit strip** (within the task; executors 12 and 25): „? · po: Las — głębiej III” in `text-label` on the picture under the lighter layer of an open strip. D-42 leaves the short labels on a picture to the eye, so the human judges it from the screenshots; the finding is that two walks found it faint.
7. **D-39 says „region” where the approved projected wording says „land”** (within the task; agent B, concern 1; an orchestrator's choice). The meaning is the same and the log now has one word for one thing; the departure from the approved words is the request's to name.
8. **Slice-7 review, Minor 1** — executor 7's report says the padlock has no source commit, a misreading (the icon is the repository's file at `ICON_SOURCE_COMMIT`, which the credit names). Nothing in the files is wrong. Outside the task: a claim of a report, not the change.
9. **Slice-7 review, Minor 2** — `src/browser/view/credits.ts` was edited before the styleguide was read. Nothing in the file bears on it. Outside the task: the order of the work, not its result.

Judged and not a finding: Zbocze draws the pieces of an item as a bar and as a row with the icon and the sentence (D-327 and its *Verification* name both; mockup M draws neither); the region pictures are byte-identical to the sample of Q1 (sha256 of each pair equal); `padlock.svg` is a plain path with no script, link, image or event attribute, and is credited; `screen-address.test.mjs` is unchanged and passes, and `judging-cache-gear.test.mjs` changes two selectors only and passes; no function or file is over the threshold of D-425.

## Declined to judge

- `divider` as the frame of a padlock's circle against D-40's meaning of `divider`: D-149 (approved) gives it, and D-40 is task 6's to write whole (agent D, concern 2). Out of scope.
- Parts shared with other screens that differ from mockup M (section headings with a belt, the 16 px side padding of the page, the menu „Konto” on its own row on the phone): task 1's shared look. Out of scope.
- D-330's *Rationale* „the tutorial leads from the team to that button” (agent B, concern 5): the tutorial is task 6's. Out of scope.
- Firefox, Edge and a real phone: no walk of mine. Out of scope of what this review could run.

## Structure of the code the change leaves

- Sizes (`python -B .the-way/task-cycle/change_file_sizes.py d88545cf aa9188df`, exit 0): the largest growths are `src/browser/maps-screen.css` 680 → 1211, `tests/view/send-card.test.mjs` new at 2926, `tests/view/region-strips.test.mjs` new at 1353, `src/browser/view/region-strips.tsx` new at 420, `src/browser/view/send-card.tsx` new at 406; `maps-screen.tsx` shrank 718 → 519 and `maps-screen.test.mjs` 3035 → 304.
- The size rule (`node tests/quality/eslint-size-rules.mjs` in a worktree of the base and one of the head, exit 0 each): „0 functions and files over a threshold” in 517 files at the base and in 528 at the head. Nothing pushed over a threshold.
- Code with no user: the old card's words were removed from `map-lines.ts`; `resurrectionLine` left with „Kto idzie”; `stop` left `maps-entry.ts` with the card that has no „Zatrzymaj”. Names that stopped being true: Minor 2.

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head) | 0 | 0 error, **1 warn** (B3), 128 info |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, head) | 0 | „0 errors” |
| `python -B .the-way/task-cycle/change_file_sizes.py d88545cf aa9188df` | 0 | table above |
| `node tests/quality/eslint-size-rules.mjs`, worktrees of base and head | 0, 0 | 0 over a threshold at both |
| `node scripts/build.mjs` (head) | 0 | |
| `node scripts/test-node-file.mjs tests/view/<f>.test.mjs` for 27 files: send-card 61, send-lines 10, maps-screen 5, map-page 13, region-strips 26, strip-lines 9, map-catalog 14, catalog-lines 17, map-lines 18, maps-scroll 3, maps-record 10, hints-maps-screen 8, account-screen 135, judging-cache-gear 12, judging-cache-page 6, judging-cache-record 70, screen-address 68, icons 50, shared-controls 152, team-lines 19, uncaught-failure 19, chronicle-game 4, end-window-game 27, end-question 17, trip 8, character-screen 47, headquarters-screen 66 | 0 each | all pass, 0 fail; log `reports/review-whole-focused.log` (13:40–13:42) |
| `python -B scripts/test.py` on `tests/invariants/test_design_token_contrast.py`, `test_icon_credits.py`, `test_browser_view_token_values.py` | 0, 0, 0 | 5, 3, 4 OK |
| `npx eslint` on the 40 changed `.ts`, `.tsx`, `.mjs` files | 0 | |
| `npx prettier --check` on the changed code, styles and test files | 0 | |
| `reports/review-whole-quotes-probe.py` | 0 | 1971 quotations at the base, 2028 at the head, 65 gone, 1 of them of a sentence still in the log (B1) |
| sha256 of the three region pictures against the sample folder of Q1 | — | equal |
| reading `assets/icons/padlock.svg` for script, link, image or event attributes | — | none |

The tests ran in the reviewed worktree: they change no tracked file (`git status` clean after them); the build wrote `dist/`, which `.gitignore` keeps. Not run: the full gate (`npm test` with no argument, CI, `gate_times.py`), held back by the handoff; a walk of my own in a browser (B2 rests on executor 21's measurement and the stylesheet's geometry). No command ran longer than 15 minutes.

## Walks of the slices

Slice 12's walk took over from Slice 11 the strips' part of To do 2–4 and 6 and gave each a case with its verdict; Slice 25's last walk names, with a reason, what it left unseen („szczelny: 12 z 12”, the rows „rozwiązane” and „bez rozstrzygnięcia” — its composed judgings solved no seed; „gasi:” — no such page opened). The walks that judged „no change a user sees” (Slices 1–6, 9, 17, 24) agree with the change. Slice 21's walk is where B2 comes from.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-439 (found by the probe; read for B1), D-43 and D-274 (stale clauses), D-325 and D-149 (binding sentences at the head), D-389, D-502, D-503 (beside D-504 while reading it).
- `guidelines/testing.md:178`, the row of `judging-cache.ts` in „Trust boundaries” (whether it names the old section).
- The sample folder `_zadania/mapy_loop2_probka/` in the author's notes: the three PNG files, for their hashes.
- `tests/view/maps-screen.test.mjs` at `d88545cf`, lines 1636–1700 (the base case of B1).

## Working copies

- `.runs/review-whole` held two worktrees (`base` at `d88545cf`, `head` at `aa9188df`, each with a junction to the worktree's `node_modules`), the outputs of the checks, the index of decisions and the probe. The junctions were removed first with `rmdir`, the worktrees with `git worktree remove --force` and `git worktree prune`, the directory with `rm -rf` by its full path. Nothing remains.
- Kept in `reports/`: `review-whole-quotes-probe.py` and its output `review-whole-quotes-probe.txt` (B1), and `review-whole-focused.log`.

## Unread material

- **Decisions:** the index of my selection (`decision_index.py --section "Screen Mapy and Siedziba" --section "Look of the browser view: styleguide, controls, pictures and fonts" --section "Judging a program" --section "Tutorial" --part browser-view --part simulation --part agent-workflow` plus `--decision` for the 61 entries of the task's *Decisions in play* and its sources) listed 76 in full and 361 by heading. **I read 12 decisions whole:** D-327, D-328, D-329, D-330, D-331, D-332, D-333, D-389, D-502, D-503, D-504, D-505. Read in part: D-274 (binding sentences and the start of *Verification*), D-439 (first two paragraphs and the start of *Verification*), D-325 and D-149 (binding sentences), D-43 (binding sentence and *Verification*), D-217 (two lines). Bearing on the change and not read whole: D-325, D-149, D-217, D-287, D-39, D-280, D-282, D-53, D-133, D-134, D-170, D-180, D-188, D-243, D-244, D-440, D-441, D-499, D-40, D-42, D-272, D-276, D-396, D-271 and the other entries of *Decisions in play* — read through their projected wording in `task.md` and the foundation agents' reports, not in the log. The index itself I read by filtered search, not whole.
- **Guidelines:** `guidelines/styleguide-browser-view.md` (46 900 words) — read only the rule „The screen Mapy” (1402–1479) and lines 503–520; `guidelines/coding.md` — only „Size of a function and a file”; `guidelines/testing.md` — only line 178; `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` — not read.
- **Task and plan:** `task.md` read whole. `plan.md`: lines 1–150 and 1131–1200, and lines found by search; the slices 2–26 not read whole.
- **Reports:** whole — `foundation-a-report.md`, `foundation-d-report.md`, `executor-21-report.md`, `executor-25-report.md`; in part — `executor-12-report.md` (39–108), `foundation-b`, `-c`, `-e` (concerns and entries), the own-work checks and concerns of executors 1, 2, 8–18, 20, 22, 23, 26, the line of D-439 in `executor-19-report.md`. Not read: executors 3–7, 15 (first), 19 (but one line), 24, and the reports of the slice reviews and the fix (their findings taken from the handoff).
- **Code:** read whole — `send-lines.ts`, `send-card.tsx`, `maps-screen.tsx`, `maps-phone-bar.tsx`, `strip-lines.ts`, `region-strips.tsx`; in part — `map-page.tsx` (1–80), `maps-screen.css` (280–580, 1100–1211), `react-pick-cell.tsx`, the diffs of `test_design_token_contrast.py`, `README.md`, `maps.ts`, `hints.ts`, `test_icon_credits.py`, `judging-cache-gear.test.mjs`, `maps-entry.ts`, `team-lines.ts`, `character-portrait.tsx`. Not read: `map-catalog.tsx`, `catalog-lines.ts`, `map-lines.ts`, the diffs of `styles.css`, `tokens.css` (but two tokens), the kitchen sink, the play skill, `coding-browser-module.md`, the diff of `decisions.md` outside the entries named, the styleguide's diff outside its Mapy rule, and the test files beyond the passages named (so a test that asserts nothing could stand among the 11 667 added lines unseen).
- **Sources:** mockup M and the definition — not opened; their lines were taken from the task and the executors' measurements.

## Searches not found or unclear

- Whether D-504's „stands whole in the window” includes the page at its top, before any scroll: unclear in the entry (B2); executor 21 named the same.
- Another place in the view that judges a program for a character in an earning loop or a manual map run: `grep -rln "JUDGE_BUTTON_TEXT\|Oceń na 12 ziarnach" src/` finds only the card, its words, its stylesheet and its kitchen-sink sample (B1).
- The source of `--realm-picture-brightness-locked` (`src/browser/tokens.css:226`) names screenshots at commit `701caaca…` of the public screenshots repository, while executor 25's report names commit `2d9cfc7b…`; not checked against that repository.
- Whether hint 0 of the tutorial points at „Wybierz mapę →”, which D-330's *Rationale* asserts: not checked (Declined to judge).

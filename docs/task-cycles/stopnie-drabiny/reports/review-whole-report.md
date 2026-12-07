FAIL 36fb460f36bfa4805f8258e61f7fd82313b76fb7

# Review of the whole change — `stopnie-drabiny`

Range `e322afab..36fb460f` (`git rev-parse HEAD` = `36fb460f36bfa4805f8258e61f7fd82313b76fb7`, `.the-way` at the pinned
`06d828db`). Every slice was `Risk: none`, so this review judged each slice (the foundation step and Slices 1-18). One
blocking finding (Important), four Minor findings within the task, none out of scope.

## Findings

### Important

**I-1. D-466, as Slice 17 left it, says an order of the maps that the data, and its own first sentence, contradict.**
Slice 17, commit `36fb460f` (the part of D-466 it rewrote); the sentences it left came from before the change but became
false with the rungs of Slices 4, 6, 7, 10 and 11.

- `foundations/decisions.md:6366`, second sentence of D-466: "The maps that one map opens stand in the order in which they
  were added, each followed at once by its line of rungs, so the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las —
  wataha, Las — głębiej II, … Las — jar, Las — jar II, Las — jar III, Las — wataha II and Las — wataha III". In the data
  (`src/browser/sim/data/maps.ts`, the order test in `tests/sim/data.test.mjs:137-177`), four maps that another map opens
  are **not** followed at once by their line of rungs: Las — wataha (its line `forestPack2`, `forestPack3` stands at the
  end of the data, after `forestRavine3`), Pustkowie (Pustkowie — legowisko and its line stand between `wasteland` and
  `wasteland2`), Zbocze (Zbocze — grań and its line stand between `slope` and `slope2`), Las — jar (Martwa strefa and its
  line stand between `forestRavine` and `forestRavine2`). The example list in the same sentence shows the break itself:
  Las — wataha stands fourth and its rungs stand last. The data follow the first sentence of D-466 ("right after the last
  map that the map opening it already opens and after the line of rungs that grows from that last map"), which I traced row
  by row for all 14 rungs; the second sentence states a different rule — a rung right after its opener — which D-466's own
  *Rejected* turns down ("a rung right after the map that opens it … two rules, a rung placed otherwise than the other maps").
- `foundations/decisions.md:6372`, *Verification*, complies: "a new map that Las — głębiej opens standing right after
  Zbocze, before Zbocze — grań". By the first sentence such a map now stands after the line of rungs that grows from Zbocze,
  that is after Zbocze III and before Las — matecznik (Zbocze's line, `slope2`, `slope3`, stands after Zbocze — grań III).
  The example now names as complying a placement the rule forbids. (Executor-17 found this and left it: `executor-17-report.md`,
  "Found and not changed".)

Why it matters: D-466 is the entry the next change that adds a map reads to place it; an agent following the second
sentence or the complies example puts a rung right after its opener or a new map of Las — głębiej before Zbocze — grań,
and the order test then fails or, worse, the test is "corrected" to the wrong order. The task asked D-466's example and
*Verification* to take the new rungs (*Decisions in play*, D-466), and the handoff's question 6 asks whether D-466 now says
what the data hold: it does not. A foundation entry the change writes that restates its rule differently from what the
data do is Important (WAY-263). The fix is in words only: the second sentence says each map followed by the maps it opens
and their lines before its own line (or drops "at once"), and the complies example names a new map that Las — głębiej opens
standing after Zbocze III and before Las — matecznik; the first sentence, which the task freezes, stays.

Contradiction: yes — D-466 (the entry the change writes: its first sentence and its *Rejected* against its second sentence
and its complies example).

### Minor (all within the task)

**M-1. The styleguide and the kitchen-sink page disagree on whether the hint's „✕” has a disabled look** (Slice 2, `b57e8586`).
`guidelines/styleguide-browser-view.md:427-430`: "Disabled — „✕” jest poza zasięgiem klawiatury i myszy, gdy okno reguły albo
grupy reguł zakrywa go w całości (D-482): wtedy nie jest widoczny, więc jego wygląd wyłączenia, tekst w `text-disabled`, nie
stoi na ekranie". `src/browser/kitchen-sink/hint-samples.tsx:71`: "jej „✕” jest poza zasięgiem, gdy okno reguły albo grupy reguł
zakrywa go w całości, więc wtedy nie widać go i nie ma wyglądu wyłączenia". The code (`src/browser/view/controls/react-hint.tsx:138-197`)
makes the covered „✕” `inert`, not `:disabled`, so no rule of `src/browser/styles.css` (`.button:disabled`, line 445) gives it
`text-disabled`: the kitchen-sink sentence is the true one, and the styleguide names a look the control never takes. The plan asked
the kitchen-sink sentence to say "the same as the styleguide". No player sees it (the „✕” is covered then); an author reading
the styleguide may think a disabled look exists, or add one.

**M-2. The comment of `wastelandDen2` states as a fact a failure the measurement did not show** (Slice 6, `e49f995e`).
`src/browser/sim/data/maps.ts:496-499`: "a second would pay the practice of „Otul” … and Zbocze — grań, which stands after this
line, would then no longer measure harder than Zbocze (D-449, D-485)". The measurement of the line of two (`executor-6-report.md`,
"Length of the lines") read Zbocze — grań `yes`, 99.2 % against 99.4 %, a margin of 1 run of 500, "formally still `yes`"; the line
was shortened by the cycle's judgment that one run is noise, not because the check failed. The same holds for the one rung of
Las — wyręb (`executor-4-report.md`: 219 → 1 run, "both read `yes`"). A later reader takes the comment as a measured failure. It
matters for the request too: To do 2 accepts fewer than 30 maps where the description says where and why a line is shorter, and
D-449's new sentence shortens a line where a new map *overturns* a check; the description should say "the margin of Zbocze —
grań fell to 1 run of 500, and the cycle took that as overturned", not that the check failed.

**M-3. `everyMap` no longer names every map** (Slice 14, `fbc268fa`). `tests/view/map-catalog.test.mjs:676` keeps the constant
`everyMap` with the 15 maps of the base while the data hold 29, and the case now asserts "Las · 10 z 15", "Zbocze · 2 z 6",
"Pustkowie · 3 z 8". A name that stopped being true (`whole_change.md`, structure); the case still guards the order of what it
lists, so the effect is on the reader only.

**M-4. The timing of a full `progression` run in the skill is the one measured under load, and a narrowed run still "has no
measured time"** (Slice 17, `36fb460f`). `.claude/skills/loop2-balance/SKILL.md:449-453` and the equal `.agents/…` copy: "took 26
min 1 s on 19 threads (the default), measured later through `npm run` with other tests running beside it for much of the time.
A run narrowed to a map that stands late in the data has no measured time". The 26 min 1 s and its caveat agree with
`executor-11-report.md` ("about 20 minutes" of focused tests beside it), so the claim the handoff asked me to check holds as
written; but the cycle also has a run with nothing beside it (Slice 10, 27 maps, 22 min 27 s) and narrowed runs of late maps
(Slice 9, `--maps forestLair`, 13 min 31 s; Slice 11, 19 min 25 s for four late maps). An agent planning a run reads an
inflated figure and is told no narrowed figure exists. Polish only.

### Out of scope

none.

## Answers to the handoff's questions

1. **Margins of the final run.** Recomputed from the second table of `executor-11-progression.md` (lines 1226-1254),
   (opener's best − best with the opener's character) × 500: Las 126, Las — głębiej 6, Las — wataha 231, Las — głębiej II
   14, III 41, IV 68, Las — wyręb 75, Las — wyręb II 19, Pustkowie 38, Pustkowie — legowisko 10, Pustkowie — legowisko II 16,
   Pustkowie II 19, Pustkowie III 22, Zbocze 55, Zbocze — grań 168, Zbocze — grań II 18, III 24, Zbocze II 50, Zbocze III 27,
   Las — matecznik 233, Las — jar 63, Martwa strefa 245, Martwa strefa II 18, III 80, Las — jar II 30, III 57, Las — wataha II 29,
   III 39. All 29 maps read `yes` in both columns; every number equals `executor-11-report.md`'s table. Against the base: Zbocze — grań
   219 → 168 (Slice 4's rung), Las — jar 118 → 63 (Slice 8's programs), Martwa strefa 272 → 245 (Slice 9's price); none of those
   maps changed a number. The "Margin at the base" column of executor 11 gives 63 for Las — jar and 168 for Zbocze — grań, which are
   the margins after Slices 8 and 4, not the base's 118 and 219 (`baseline-margins.md`); the request should take the base column
   from `baseline-margins.md`.
2. **Pustkowie.** Yes: the last column of the final table is Pustkowie measured with the character built for Las, 86.4 % (432 of
   500) against Las's 94 % (470), margin 38. Pustkowie still asks for „Otul” (frost -5 °C, no stick, carry-in cap 10, `maps.ts:455-472`)
   and still passes without it: I ran the comparison of D-468 on the head (holders including the two programs Slice 8 added):
   without „Otul” P22 91.8 % (459 seeds), with „Otul” P33 100 % — equal to Slice 5's rows. One number of Pustkowie changed
   (ambient temperature 5 → -5); Pustkowie — legowisko changed none.
3. **Practice for „Ucisk”.** The 11 practice come from the first solvings of Las — wyręb II (P41, 5) and Zbocze II and III (P42,
   3 + 3), all before Las — matecznik. After Slice 8 only Slices 9 (the price) and 10, 11 (rows after Las — matecznik) changed
   measured inputs; rows after the lair cannot reach its character (D-438), and the price changes what is bought, not the practice.
   The final run on `cd217a14` (data and programs equal to the head; Slices 12-18 change no `src/browser/sim/`,
   `tests/sim/reference-programs.mjs` or `balance/`) gives P40 on Las — matecznik 81.2 %, deaths "combat 54, hunger 40",
   word for word Slice 8's row at price 1 and Slice 9's row, against 54.8 % at price 3. The practice was not printed on the head
   (the table holds no practice); it is inferred from that row. The margin over the threshold is one point (11 against 10), held by
   no test (D-449 makes it data of the moment): a later change of P41, P42 or the Zbocze rungs can leave the rule of „Ucisk” dead
   again with only a progression run to show it.
4. **`forestLairClub`'s rule of „Ucisk”.** It acts in the final state, by the evidence above (the share moves 54.8 → 81.2 % with
   the price alone; Slice 8's turn-by-turn script shows two turns of „Ucisk” raising health 60.1 → 73.1 and 61.1 → 74.1). The program
   names `bandage ×3` in its gear (`tests/sim/reference-programs.mjs:1586`), and the stock held 3 bandages. I did not re-run the
   turn script (`trace` prints no turns of a fight).
5. **Invariants of the rungs.** `tests/sim/discovery.test.mjs` (first-exploration-discovery on every map), `tests/invariants/test_content_identifiers.py`,
   `tests/invariants/test_map_run_tiles.py`, `tests/sim/data.test.mjs` (shared parts, density > 0, suppression equal to the opener's)
   all pass on the head. D-425: `node tests/quality/eslint-size-rules.mjs` reports 0 functions and files over a threshold; `maps.ts` has
   793 lines, about 647 of code (the limit 800 counts code lines; tests are outside the file limit). Saved games: no grid, resource kind
   or attacker of Pustkowie or the legowisko changed, and `tests/sim/saved-game.test.mjs` and `saved-game-suppression.test.mjs` pass.
   The two invariant tests the change altered are `tests/invariants/test_map_run_tiles.py` (`MAP_RESOURCES` rows for the 14 rungs and the
   driver's solved maps) and `tests/invariants/test_content_identifiers.py` (`ENTRIES` rows); both only add rows for the new maps.
6. **Order and entries.** The order of the rows is the order D-466's first sentence gives, rung by rung (traced). D-466's text does not
   say what the data hold: finding I-1. D-485, the new sentence of D-449 and the reason in D-482 *Rejected* describe the present state
   with no account of how it was reached; D-485's binding sentence ("a line that grows from a wall … has from one to three rungs") is the
   durable part of row 1 and leaves Las — matecznik without rungs consistent (its complies example). D-449's sentence matches row 2 and
   D-482's reason matches row 4 word for word in meaning.
7. **Removals from D-448 and D-438.** D-448 keeps its three binding paragraphs; its *Verification* keeps the tests clause and a complies
   and a violates list that no longer mention Pustkowie ("a second map" became "a map", which reads right without the exception); its
   rationale ends on the sentence about the exception for Las that *Rejected* turns down, which still has its referent in *Rejected*. D-438's
   rationale ends at "would silence the check on the early maps." Both read whole and consistent. D-438's rationale still cites a measurement
   in which programs with „Otul” solved Pustkowie as often as Las — a record of a measurement, not a statement of the present, so no finding.
8. **The two copies of the skill.** Equal (file hashes equal). `npm run --silent balance -- programs` lists 42 programs, P1-P42, as the
   skill says; `check-map` 1 min 20 s is executor 17's own measurement (80 s, its report); 26 min 1 s agrees with executor 11's report (M-4).
   The list of maps under `--map` holds the 29 identifiers in the data's order with the composed names.
9. **Other tests on the number or order of maps or the price 3.** A search of `tests/`, `balance/`, `src/`, `scripts/` for the old counts,
   lists ending in `deadZone`, "fifteen/ten maps" and „cena 3” finds only the files this change updated. `tests/view/pressure-pick.test.mjs:53`
   says "3 points of 60 practice" of „Ucisk” bought — still true (60 practice give 3 points). I ran 25 focused tests that read the maps or
   the price (list under Checks); all pass. The full gate is the orchestrator's.

## Against the task

Every item of *To do*: 1 (baseline, by the orchestrator before the plan); 2 (14 rungs in eight lines of one or two, 29 maps; the two lines of
one are Las — wyręb and Pustkowie — legowisko, each shortened at a margin of 1 run of 500 for Zbocze — grań — see M-2 on how the request words
it); 3 (no old map changed a number; Pustkowie the one exception, the legowisko unchanged); 4 (Pustkowie at -5 °C, harder than Las, D-448's
exception removed from D-448, D-438, both skill copies and the comment of the data); 5 (bandage programs before the lair, price of „Ucisk” 1,
D-379 changed, `forestLairClub` with bandages in its pockets and a rule that acts); 6 (final run of Slice 11, 29 maps, all `yes`); 7.1-7.4
(Slices 1-3 and the foundation step). The acceptance criterion holds (question 4). Settlements rows 1-4 are written (D-485, D-449, row 3 in the
data, programs and D-379, D-482). Nothing outside the task was added: the retuned wolves of Zbocze II and III are rungs this change adds.

The executors' walks: each data slice walked the cards and the catalog of its new maps and named what it left unchecked (the phone layout, the
completion by play) with reasons; Slice 11 did not open `walkthrough.md` but its walk holds a plan of cases, verdicts and where each was checked,
which is what that file asks. No requirement was left to a walk of a later slice without a case. Slice 1's measurement (base overlap 2.38 px on
the phone, 0.42 px on the computer; after the change clear by 1.63 px and 3.58 px) agrees with the +4 px of `--space-m` 12 → `--space-l` 16;
its screenshot is not among the commits. Slice 9's change of `tests/sim/saved-game.test.mjs`: each crafted document is still refused for the
reason it was written for — "a rank above its price" (no second price), "bought with practice 9, below its one point" (points short of the price,
now 0 of 1 where it was 2 of 3), "the map run's character … beyond its points" (two ranks costing 2 on 1 point, where it was 4 on 3) — and the edge
"bought with exactly its price" loads at practice 10; with price 1 "some points, fewer than the price" cannot exist, so no case is lost.

My own arithmetic on the task and plan: 15 + 14 = 29 maps, regions 15 + 6 + 8 = 29; the plan's 31 = 15 + 8 × 2; Pustkowie's bound 94 % × 500 = 470,
so 469 or fewer, and 432 passes; Slice 8's 5 + 3 + 3 = 11; the streak sentences (840 = 14 h, 250 = 4 h 10 min, 210, 225, 540, 570, 600, 630 min)
and the mean attack gaps on the cards (80 + 1/0.017 ≈ 139, 55 + 1/0.025 = 95, 120 + 1/0.012 ≈ 203, 100 + 1/0.02 = 150) all agree.

## Declined to judge

- `guidelines/styleguide-browser-view.md:1047-1050` (the view „Postęp” lists the rows of open maps and then the empty places), which executor 14
  read as differing from the product: older than this change and untouched by it; I did not verify the product against it.
- D-466 *Rationale* "after a completion of the wolf pack „Dokąd” shows the rung in progress above the lair", which executor 17 called untrue: read as
  the rung of Las — głębiej, still above the lair in the data, it holds; not a statement this change made.
- The fragility executors 4 and 6 found, that „Otul” practice of 35 buys „Druga skóra” and makes Zbocze — grań nearly as easy as Zbocze: a property of
  the ladder's design, which the change measured and stayed clear of; no defect of the change.

## Checks

- `git rev-parse HEAD` → `36fb460f…` (equal to the handoff); `git -C .the-way rev-parse HEAD` = gitlink `06d828db`.
- `python -B .the-way/instruction-files/check_instructions.py` → exit 0, "0 error, 0 warn, 120 info" (no warning).
- `python -B .the-way/task-cycle/change_file_sizes.py e322afab 36fb460f` → exit 0 (23 files, +585 lines; `maps.ts` 629 → 793).
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors".
- `node tests/quality/eslint-size-rules.mjs` → exit 0, "0 functions and files over a threshold in 472 files"; the invariant is not marked violated,
  and the gate on the base was green, so nothing was pushed over a threshold (I ran no separate worktree of the base for it).
- `npm run --silent balance -- programs` → exit 0, 42 programs.
- `npm run --silent balance -- progression --maps wasteland --thing-program wastelandWrap --holder-programs forestSettledWrap,forestClearcutStay,forestClearcutRoam,wastelandDenFight,wastelandDenGust,forestClearcutMaker,forestClearcut2Bandages,slopeStoneCarrier,slopeBandages,slopeRidgeFire,slopeRidgeTunic,forestLairClub --out .runs/review-whole/pustkowie-otul.md`
  → exit 0, 3 min 19 s on 19 threads: Pustkowie `yes` (86.4 % against 94 %); without „Otul” P22 91.8 %, with „Otul” P33 100 %.
- `npm test -- <file>`, one at a time, each exit 0: `tests/sim/data.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/sim/discovery.test.mjs`,
  `tests/invariants/test_map_run_tiles.py`, `tests/invariants/test_content_identifiers.py`, `tests/sim/saved-game.test.mjs`,
  `tests/sim/saved-game-suppression.test.mjs`, `tests/sim/pressure.test.mjs`, `tests/sim/tending.test.mjs`, `tests/view/map-lines.test.mjs`,
  `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/end-window-lines.test.mjs`, `tests/view/maps-screen.test.mjs`,
  `tests/view/character-skills.test.mjs`, `tests/view/hint-frame.test.mjs`, `tests/view/hints-maps-screen.test.mjs`, `tests/view/maps-record.test.mjs`,
  `tests/agent_workflow/test_loop2_balance_skill.py`, `tests/sim/rules.test.mjs`, `tests/view/end-window.test.mjs`, `tests/view/knowledge-lines.test.mjs`,
  `tests/view/pressure-pick.test.mjs`, `tests/balance/progression.test.mjs`, `tests/quality/test_function_and_file_size.py` (2 min 22 s together).
- Manual: hash comparison of the two skill copies (equal); trace of the D-466 placement of each of the 14 rungs against the data; recomputation of
  the 28 margins.
- Not run: the full gate (the cycle's own run); no full `progression` run of my own (the final run of Slice 11 stands on data and programs equal to the
  head, which I checked by the range: Slices 12-18 touch none of `src/browser/sim/`, `tests/sim/reference-programs.mjs`, `balance/`); the turn-by-turn
  script of Slice 8 (not repeated; the share is the evidence); no walk of the running game (no finding needed one).
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/controls/react-hint.tsx` (search for `inert`/`disabled`) and `src/browser/styles.css:436-460`: to judge whether the „✕” has a
  disabled look (M-1).
- `tests/sim/saved-game.test.mjs:4730-4775`: the refused documents of Slice 9 (handoff's first gap).
- `executor-4-report.md:1-70`, `executor-6-report.md:1-60`: the reason of the two lines of one rung (M-2).
- `foundations/glossary.md`, entries `wall` and `rung`, by search.
- `tests/quality/eslint-size-rules.mjs` (first 80 lines): how D-425 counts lines.

## Working copies

- `.runs/review-whole/` in the reviewed worktree: the diffs I wrote there and the test log were removed; `index.md` (the decision index),
  `programs.txt` (the output of `programs`) and `pustkowie-otul.md` (the comparison above, the evidence of question 2) remain at
  `.runs/review-whole/`. No worktree was made; the tests built `dist/` (ignored).
  `git status` of the worktree is clean.

## Unread material

- Decisions of my index read whole: 7 (D-438, D-448, D-449, D-464, D-465, D-466, D-485). D-379 and D-482: their binding sentences (index) and the
  parts the change touched (the diff, with the whole *Rationale* and *Rejected* of D-379 and the *Rejected* sentence of D-482), not every line of their
  *Verification*. The other 44 decisions listed in full in the index were read as index entries only; of the 372 listed by heading I scanned those whose
  question names maps, branches, prices, order, the catalog, the instrument or hints, and opened none.
- `guidelines/coding.md` and `guidelines/coding-content-data.md`: read whole. `guidelines/styleguide-browser-view.md` (2429 lines): read the passages of
  the change — "States of shared controls" (lines 380-435), the screen Mapy around „Kto idzie” (1118-1127), the view „Postęp” (1040-1053) and „Hints of the
  tutorial” (1598-1617) — not whole. `guidelines/testing.md` (509 lines): not read. Invariants: not read as entries; their tests were run.
- The part map entries of the five touched parts: not read.

## Searches not found or unclear

- `npm test -- a b c` refuses more than one file ("Expected exactly one test file, or no argument for the full gate"); the tests ran one by one.
- The executors' "margin at the base" columns mix the base with later slices (question 1); the request should take the base from `baseline-margins.md`.

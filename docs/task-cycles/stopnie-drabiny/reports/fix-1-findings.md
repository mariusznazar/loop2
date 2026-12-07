# Findings of the review of the whole change (head 36fb460f), for the fix

Cut word for word from `reports/review-whole-report.md` (first line `FAIL 36fb460f36bfa4805f8258e61f7fd82313b76fb7`): the blocking finding with its mark, then the Minor findings within the task (WAY-161).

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

### Important

**1. In the computer layout a reason after a long action disappears, with no „…” in the row.**

- **Place:** `src/browser/program-panel.css`, `.rule-act > .rule-line` (`flex: 0 0 auto; max-width: 100%`) with `.rule-reason` (line 419: `flex: 1 1 0; min-width: 0`).
- **What is wrong:** the action takes its whole width first and the reason gets what is left, down to 0 px. To do 4 of the task and D-1371, which this change writes, say that a reason that does not fit is cut with „…”. Here nothing of it stands, not the „…” either.
- **Why it matters:** the row says nothing about a reason existing beyond the amber bar, so the player has no hint that the open rule gives one. Before the change the reason had no `nowrap` and went to a new line, so it was read.
- **Evidence:** at 1280 × 720 in a real run in a fight, with nothing altered in the page, the plain rule „Ugotuj w garnku — Gorący wywar z mchu” has the reason „robi to kucharz” in the document at a width of 0 px, of 103 it needs (a picture of the row on the computer with its reason gone, kept in the cycle's ignored record directory). „Zaklnij ciepłem — Nogawice z włókna” with „trwa walka” keeps 20 px of 76, drawn as „tr…”. In an unfolded function the same action keeps 0 px at a count of four digits, and „Zaklnij płomykiem — Kamienny nóż” 15 px. The committed height test holds no action that long.
- **Not affected:** the phone layout; no reason there came under 60 px in the probe. The heights stay equal in all these rows.

**2. Three parts of the binding sentences the change writes have no test and no mention as unchecked (WAY-419).**

- **Place:** `foundations/decisions.md`, D-1371 (and D-293, which sends the caption to the place of „tura”); `tests/view/rule-plaques-look.test.mjs`, `tests/browser/rule-row-heights.test.mjs`, `tests/view/open-rule-reason.test.mjs`.
- **What is wrong:** the *Verification* of D-1371 names one unchecked part only, the room for a new longest reason. These parts are unheld too:
  - phone: the time or the caption stands „at the end of the line of the action”;
  - phone: the reason stands on the line under it with „Wykonano {n}×” „at its end”;
  - the editing shows the reason in `warning`.
- **Why it matters:** the test in `rule-plaques-look.test.mjs` quotes the first two sentences on a `decision:` line, but asserts only `display: contents` and `display: none`. A reader takes them for held, and this layout is the centre of the task (To do 2).
- **Evidence:** three trial breaks in a copy, each with a rebuild and a run of `rule-plaques-look`, `rule-turn-caption`, `condition-lines`, `open-rule-reason`, `rule-plaques`, `function-rows` and `tests/browser/rule-row-heights`; every run gave 61 pass, 0 fail:
  - `order: 3` to `0` on `.rule-time` / `.rule-turn`: the time goes before the condition;
  - `order: 6` to `4` on `.rule-count`: the count leaves the end of the line under the action;
  - `--warning` to `--text` in `.rule-panel-reason`.

**3. The new browser test names content of the game and a map other than the first, which D-691 forbids.**

- **Place:** `tests/browser/rule-row-states.mjs`: `walk` (berry, fiber, stone), `strike` (stick), and the map `forestDeep`, taken as the default of `attackedRun`.
- **What is wrong:** D-691: „The browser tests name no content of the game — no skill, item, spell, creature, map but the first … so a new one enters the measure with no change of a test”. Its example of a violation is „a browser test that opens the page of a named map other than the first”. `guidelines/testing.md:574` repeats the rule.
- **Why it matters:** the test says it measures the longest reason of the game, but three names picked by hand decide it. A new resource with a longer name leaves the test green while the place in the editing overflows; that is the part D-1371 itself lists as unchecked. Finding 1 stayed unseen for the same cause: no action of the data with a long thing is in the program.
- **Evidence:** reading, and a search of `tests/browser/` at the base for the names of things and maps: none but `forestEdge` stands there, though `screen-layout.test.mjs` takes a fixture of `tests/sim/` whose rules hold sticks. The first map has no attacker, so a fight needs another map; one with an attacker, and the three longest names, can be read from the data. If a fixed name is wanted, that is a change of D-691, not of the test alone.

### Minor

**4. A long comment was re-wrapped with a leftover break.** `src/browser/program-panel.css`, the comment „„⠿” with the number, the sentence and, in the computer layout, …”: the line „at the right. The” ends after three words and the text goes on in the next. Within the task.


# Author report — background journey and the foundation

- **Status:** `done with concerns` (one sentence of the screen Postać, under *Problems*; the sign's part of two *Verification* fields, under *Problems*)
- **Commits:** `fd658d37c` feat: let a journey go on off its screen, beside a map run (code, tests, decisions); `38340a8e9` docs: loop2-play.

## Files (+/-)

`fd658d37c`: `foundations/decisions.md` +39 -22; in `src/browser/view/`: `clock.ts` +36 -34, `game-saver.ts` +2 -2, `journey-entry.ts` +16 -3, `journey-store.ts` +4 -16, `pick-pause.ts` +11 -1, `run-entry.ts` +6 -8, `run-screen-state.ts` +22 -2, `scene-host.ts` +1, `scene-readings.ts` +24 -2, `state-store.ts` +44 -31, `tutorial-tracker.ts` +20 -10; in `tests/sim/`: `catch-up.test.mjs` +5 -5, `journey-pace.test.mjs` +1 -1, `journey-run.test.mjs` +1 -1; in `tests/view/`: `clock.test.mjs` +6 -5, `journey-clock.test.mjs` +174 -30, `journey-hints.test.mjs` +70 -1, `journey-saving.test.mjs` +51 -39, `journey-scene-host.test.mjs` +24, `journey-screen.test.mjs` +92 -32, `store-fixture.mjs` +7 -2, `tutorial-shared-condition.test.mjs` +1 -1.
`38340a8e9`: `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md` +25 -6 each, still identical.

## How it works now

- A reading passes the earning loops, then the map run with its death and completion, then the journey with its death, whatever screen shows. The store gets the journey's part as a second result of the same reading, so chronicle, scene and window know whose events they get; one save follows both.
- Leaving the journey's screen sets the journey going only where the question or the pick animation had made the pause in force; it holds after the animation was closed with „Rozumiem”, and ends at „Wznów”.
- The 30-second save runs while either passes.
- The tutorial is told which of the two ended, so an end in the background does not end the hints of the other.
- Coming back to a journey that went on meanwhile draws the scene anew, with no walk from the place last seen.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on the six changed view files (`journey-clock`, `-hints`, `-saving`, `-screen`, `-scene-host`, `clock`), with **`src` put back to the base** | 1, as meant: 24 tests fail, among them every new behaviour test except "a map run goes the same…" and "a journey the player paused after the play…", which hold what must not change |
| the same with the change | 0 |
| through the queue: `node --test --test-concurrency=2` on each file of `tests/view` that uses the clock, the store, the game view, the scene host or the tracker, with `tests/sim/catch-up`, `camp-together`, `journey-*` | 0 (1044 pass) |
| after the last edit of `tutorial-tracker.ts`: `tutorial-*.test.mjs` and `journey-hints.test.mjs` | 0 (256 pass) |
| through the queue: `test_function_and_file_size` | 1: `createTutorialTracker` 205 lines of 200; after one helper moved out: 0 |
| through the queue: `test_styleguide_length`, `test_guideline_tables`, `test_quality_invariants`, `test_source_tool_scope` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npx eslint`, `npx prettier --check` on the changed files | 0 (ESLint first found one unused name in a test, corrected) |

The tests were written after the code, not before it; the run on the base's `src` stands for the failing run. The batch of 1044 ran before the last edit of `tutorial-tracker.ts`, which moved one helper out. On the base the last of the six files' failures include changed old tests.
While proving the tests I broke the built store so that one outing's events reached the other's fight: no test failed. Reading the code showed that such events act only at the first sight of a fight, so they can change nothing, and I took my separation of them out again.
Not run: the full gate, whole `tests/sim` and `tests/view`, `tests/invariants` (no simulation file changed), `tests/browser`: limits of the handoff, left to CI. No balance measurement: the task asks none.
No check ran longer than 15 minutes. No long measurement is left.

## Walk

Not made; the handoff leaves it to a later agent. To be looked at, computer and phone 360 × 740:
1. A journey going while another character plays a map at 16×: both minutes run, the map stays smooth (each reading now draws two results).
2. Leave the journey and come back after some minutes: current minute, the scene at once as it stands, no walk, no landscape passage.
3. A discovery in the background: on entry the band with „Wznów”; the map run goes on. Its tutorial hint waits for the journey's screen.
4. A return and a death in the background: window „Koniec podróży” on entry, the last image with no effect; loot in the chest; the chronicle holds the minutes off the screen.
5. Leave during „Zapisać, odrzucić, wrócić?”, during „Jak {imię} wybiera”, and after „Rozumiem”: the journey goes on, unsaved changes stand; the same after „Pauza”: it stays paused.
6. A hidden tab; a reload (stands until „Wznów”).
7. The sign of the other agent, its stickiness, and the description of it in `loop2-play`.

## Foundation entries

| Entry | Mark | Meaning |
|---|---|---|
| D-1472 (sentence) | row 1 | EN: the journey's link is its sign for pause, discovery, return and death; the last three stand until „Wznów”, „Restart” or „Zakończ”. PL: odnośnik podróży jest jej znakiem i mówi o pauzie, odkryciu, powrocie i śmierci, a trzy ostatnie stoją do „Wznów”, „Restart” albo „Zakończ”. |
| D-1472 (sentence) | row 2 | EN: while the journey waits after a discovery, return or death, the sign stands at the window's top edge on a scrolled page. PL: gdy podróż czeka na gracza, znak po przewinięciu stoi przy górnej krawędzi okna. |
| D-283 | row 3 | EN: a journey goes on when its screen is left, also where the question or the animation had stopped it. PL: podróż idzie dalej po wyjściu z ekranu, także gdy zatrzymało ją pytanie albo animacja. |
| D-242 | row 4 | EN: a reading settles loops, map run, journey, and in that order the last resurrection is taken. PL: odczyt rozlicza pętle, mapę i podróż i w tej kolejności postacie biorą ostatnie wskrzeszenie. |
| D-1550 (second paragraph) | row 5 | EN: a journey's time counts in a hidden tab too. PL: czas podróży liczy się też w ukrytej karcie. |
| D-250, and D-118's sentence on time stopping | row 6 | EN: a pause, discovery or end stops only its own outing. PL: pauza, odkrycie i koniec zatrzymują tylko to, w czym padły. |
| D-1550 | projected | EN: pace 1× or 2×, goes on off its screen, what stops it, and the sign; word for word. PL: tempo 1× albo 2×, idzie poza swoim ekranem, co ją zatrzymuje i znak; słowo w słowo. |

D-1550 also took from D-21, unchanged in meaning, the sentence that a fight may slow the journey's clock, and D-21 lost its paragraph and its rejected ways on a journey. From D-242 went the clause that the earlier death in real time takes the last use, which row 4 replaces. D-283 names `narrows D-518`, since on a journey the pause of the animation no longer lasts until „Wznów”. One sentence of D-212's *Rationale* (that a journey has no sign yet) now tells what the sign says after a load. No decision was split.

## Other places that state what changed

Searched: all tracked files but `.the-way` for a journey near "pause", "its screen", "stands still" and their Polish words; D-21, D-118, D-242, D-250, D-283, D-1472 in code, tests, skills and guidelines; the quotations of changed sentences in tests. Changed: comments in the files above, the quotations in `tests/sim/catch-up`, `journey-pace`, `journey-run`, `tests/view/clock`, and both skill copies. Left: nothing found that states the old behaviour. No repeat of code was left.

## Reaches beyond the dispatch

None. None of the other agent's files was changed.

## Working copies

`.runs/author/`, `.runs/d1.txt`, `.runs/d2.txt`: removed.

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1–380, and parts of the sections on the tutorial and the map-run screen; no stylesheet or component was changed.
- `guidelines/coding-saved-game.md`: searched only; nothing of the saved game changed.
- `foundations/invariants.md`: `player-map-run-pace`, `minute-span-split`, `death-settled-once`, the start of `resurrection-renewal`; others searched only.
- `foundations/part_map.md`: searched only.

## Searches not found or unclear

none

## Choices

- Two results in one reading instead of one result with marked events. Rejected: marking each event with its outing, which touches the simulation and the saved chronicle texts. Cost if wrong: two redraws of the screens at each reading.
- The pause made by the question or the animation is remembered in the page, not in the game state. Rejected: a field of the save, which the task excludes. After a reload in that pause the journey stands until „Wznów”, as any loaded journey.
- The scene is drawn anew when a journey's minute has changed since the player left. Rejected: feeding the hidden scene. Cost if wrong: a cut where a walk could have gone on.
- D-250 and D-118 say row 6 both, as the task's *Decisions in play* names both.

## Problems

1. **The screen Postać, „Umiejętności”, of the travelling character.** Until now a journey was always paused off its screen, so the purchases there were always open. Now, while the journey goes, „Kup” stands inactive, as D-200 says, but the sentence above (D-287) still says only that a bought rank acts from the next journey; nothing tells the player to press „Pauza” first. I changed nothing: the sentence is a decision's text and no row covers it. Leaving it: the player sees inactive buttons with no reason. Changing it: one more sentence in D-287, one line of code and a test. I recommend raising it with the human as a small later task.
2. **The sign in *Verification*.** D-1472 and D-1550 say that no test checks the sign, which is true on my commits. Once the other agent's tests carry lines `decision:` for these sentences, both fields have to become `none`.

## After the join

- **Status:** `done with concerns` (problem 1 above stands; problem 2 is settled here)
- **Commits** on top of `baec72b06`: `7ab1b242f` fix: move a tutorial step when the sign of a waiting journey comes or leaves (code, tests, decisions); `19d2df14c` docs: describe the row of a waiting journey in the styleguide and in loop2-play.

### The four points

1. **Places that stated the old sign.** Both copies of `loop2-play`, step 3: the link is an item of the bar while the journey goes or is paused, and the row `.journey-sign` under the bar once it waits. `guidelines/styleguide-browser-view.md`, menu bar: a new rule for the row (place, height, colours, sticking, `--journey-sign-cover`), D-1472 among its decisions; the rule of one row per way back stays, since it still holds for the ways back in the bar. Two more rules there said that the bar of tabs alone sticks or hides what it lies over; both name the row now.
2. **Verification.** D-1550: `none`; D-1472: only that the row stays at the top edge in a page that is laid out has no test, since jsdom lays nothing out. New lines `decision:` stand at two tests of the sign author, and two new tests in `journey-links.test.mjs` hold the rest: the sign stands on every screen but the journey's own, and a look at that screen leaves it while „Wznów”, „Restart” and „Zakończ” take it away. After a return only the link's text is tested, not the buttons.
3. **Decisions.**
   - D-1472, its sentence on the sticky sign: the sign stands in a row of its own under the bar, not among its items. Its *Rationale* says 48 pixels and why a row.
   - D-1193: the bar of tabs sticks to the foot of that row, and the row lies over an element as the bar does, in both layouts; the heading names the sign.
   - D-529: unchanged. The row is part of the page that lies dimmed and out of reach, so its words hold.
   - Not written as decisions: the texts and colours, and that an end goes before a discovery in the same minute. The task gives them, and the code with its tests and the styleguide hold them.
4. **The step and the tracker.** They share no code and do not collide. Together they showed one fault: a journey now ends or discovers something while a step of the tutorial stands on another screen, the row then moves the page by 48 px with no scroll, and the step kept its old place. The step and the tutorial's window now hear of the row coming and leaving (`watchJourneySign` in `view/controls/tutorial-reach.ts`). The new test fails with that watching taken out.

### Foundation entries

| Entry | Mark | Meaning |
|---|---|---|
| D-1472 (sentence) | `the cycle's` | EN: a waiting journey's sign stands in a row of its own under the bar, which stays at the window's top edge. PL: znak podróży, która czeka, stoi w osobnym wierszu pod paskiem i trzyma się góry okna. Row 2 gives the top edge; the row of its own is the cycle's. |
| D-1193 | `the cycle's` | EN: the row of a waiting journey hides what it lies over as a bar of tabs does, and that bar sticks under it. PL: wiersz podróży, która czeka, zasłania to, na czym leży, jak pasek zakładek, a pasek staje pod nim. |

What was weighed for the row of its own stands in the sign author's report (fixing the link in the bar by a script); *Rejected* of D-1472 does not repeat it.

### Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on `journey-links`, `-hints`, `-screen`, `-clock`, `-saving` and `tutorial-*` | 0 (315 pass) |
| `tutorial-step.test.mjs` with the watching of the row taken out of the built file | 1, the new test alone |
| through the queue, after the last edit: `journey-*`, `tutorial-*`, `menu-*`, `end-window*`, `page-around-card`, `screen-registry`, `clock`, `run-screen-state`, `scene-host*` of `tests/view` | 0 (691 pass) |
| through the queue: `test_function_and_file_size`, `test_styleguide_length`, `test_guideline_tables` | 0 |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 errors, 0 warnings |
| ESLint and Prettier on the changed files | 0 |

Not run: the full gate, `tests/browser`, `tests/invariants` (limits of the handoff; CI).

### Left to the walk

- A step of the tutorial on another screen while the journey comes to wait: frame and light move with the element, computer and phone.
- On the computer, under the stuck row: the send card, the card of Wiedza beside the list, the editing of a rule.

Files changed outside my first part, now mine: `view/controls/tutorial-reach.ts`, `react-tutorial-step.tsx`, `react-tutorial-window.tsx`, `tests/view/journey-links.test.mjs`, `tutorial-step.test.mjs`, `tutorial-step-place.test.mjs`. Working copies in `.runs/author/`: removed.

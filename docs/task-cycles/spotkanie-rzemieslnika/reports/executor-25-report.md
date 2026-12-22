# Executor report, slice 25: the walk of a craftsman through the game

**Status:** done with concerns

**Change:** none. The worktree `the task worktree` is clean after the walk (`git status --short` shows nothing). No commit was made. Branch `task/spotkanie-rzemieslnika`, base `24240ef2b04bae96ece1a8b703e3acc125320582`, pin `.the-way` `52807c1de54ade1e5e255c543d21555fb4b7aa81` (checked, matches).

**Checks**
- `npm run local` (background): built and started, game at `https://127.0.0.1:55129`, Loop at `http://127.0.0.1:55128`. Stopped at the end with `npm run local:stop` ("Local starts stopped: 1").
- The walk itself is the check; its evidence is below. No unit tests were run (no change). The full gate was not run (handoff limit). `foundation_check.py` and `prettier`/`eslint` were not run: there is no file change to check.

**Judgement of the walk:** the change alters no behaviour; this slice only walks the behaviour that slices 12–24 produced. The walk is done as far as the composed state allowed.

## Walk method

- Account: `agent@example.test` (made-up address at `example.test`), created through the login card. Password not recorded here.
- State: composed with `.claude/skills/loop2-play/compose-state.mjs` copied to a working file, changed to hold the Understanding of mage and craftsman and two characters: "Agent" (mage, the composer's own) and "Rzemieslnik" (craftsman, name typed without diacritics). Sent with the ordinary `PUT /api/saved-game` (revision 2). Later a second craftsman "Druga" was made through "+ nowa postać" and a resend of the same document (revision 21) gave a fresh "Rzemieslnik" for the phone run.
- Desktop: Playwright CLI at 1280×720. Phone: `.playwright/cli.phone.config.json`, 360×740, touch.
- Chronicle and console saved to `.runs/checks/` (outside the record): `craftsman-chronicle.txt`, `craftsman-console.txt`, `walk-chronicle.txt`, `walk-console.txt`. The console has no line starting `uncaught` or `saved-game-load`.
- Working copies: the composer and send scripts, frames and the screenshot clone lived in `.playwright-cli/` and `.runs/screenshots/`; both were removed after the evidence was in this report. The screenshot repository commit is kept (see below).

## Plan of cases and verdicts

| # | Case | By what | Verdict |
|---|---|---|---|
| 1 | "+ nowa postać" on Siedziba offers the archetype choice, a group "Archetyp nowej postaci" with "Mag żywiołów" (pressed by default) and "Rzemieślnik"; choosing it presses it. Item 3 of the note. | Desktop, DOM read after click | complies |
| 2 | Focus ring of an archetype cell (item 3 of the note): keyboard Tab onto "Rzemieślnik" | Desktop, computed style after Tab | complies: `:focus-visible` true, `outline` 2 px solid, colour rgb(251,244,234) |
| 3 | Body row of the craftsman, desktop (To do 2, 13): no "Energia natury" cell; three equal cells in one line | Desktop, bounding boxes | complies: Temperatura 229 px, Sytość 229 px, Zdrowie 233 px, all on one line; the body row shows Temperatura, Sytość, Zdrowie only |
| 4 | Body row of the craftsman, phone 360 px (To do 2, 13) | Phone, bounding boxes | complies: Temperatura and Sytość 168 px each on one line, Zdrowie 344 px full width below |
| 5 | Action pick of the rule, group "Czary" (To do 3; row 12): "Otul" and "Wyczuj" greyed with "robi to mag" | Desktop run screen, DOM | complies: both disabled, reason "robi to mag", energy costs shown |
| 6 | Group "Żywność i walka" (To do 3): "Iskra", "Podmuch", "Zawierucha" greyed "robi to mag"; "Uderz", "Kopnij", "Odskocz", "Zjedz", "Załóż" open | Desktop run screen, DOM | complies |
| 7 | Group "Wytwarzanie": "Wytwórz" open; its target list shows "Suszona jagoda" and "Szczapa" open | Desktop run screen, DOM | partly: "Tłuk" (greyed "robi to mag" in the data) does not show, since this composed Understanding never held it; "Napraw" does not show in the group, same reason. Not checked. |
| 8 | Offer of the program editor outside a map run (To do 7; row 6): "Otul", "Wyczuj", "Iskra", "Podmuch", "Zawierucha", "Wytwórz — ognisko", "Zapal — ognisko" all enabled | Programy page, DOM | complies: the union of mage and craftsman, as in this state's Understanding |
| 9 | Death of the craftsman by cold (To do 15; rows 16 and the 'Teraz' text): "Teraz" reads "Rzemieślnik zamarzł"; end window title "Rzemieślnik zamarzł" at minute 243, its sections "Ostatnie minuty", "Nie zadziałały ani razu" (rule 1.1), "Na co poszedł czas" (Czeka 92 %, Eksploruj 8 %), "Wyprawa i teren"; the buttons "Restart" and "Zakończ" below | Desktop, DOM and snapshot, 16× pace | complies |
| 10 | Chronicle entry of the death: "243 Rzemieślnik zamarzł" | Chronicle saved to `.runs/checks/craftsman-chronicle.txt` | complies |
| 11 | Judging on 12 seeds of the second craftsman "Druga" (To do 15): "Ziarno 1–12: rzemieślnik zamarzł w 243. minucie" | Mapy, card "Wyślij na wyprawę", DOM of the list | complies: lower-case word "rzemieślnik", dead craftsman's word, minute 243 |
| 12 | Judging of the mage "Agent" (texts of the mage unchanged, To do 15) | Same card, DOM | complies: "mag zamarzł w 243. minucie" |
| 13 | Scene of the craftsman, standing, desktop and phone (To do 8) | Phone screenshot of the run at minute 15 | partly: the craftsman stands in the scene small and in its frame at 360 px; the mage was not on the same screen to compare the frame line, so "as the mage stands" is not judged |
| 14 | Fall frames (To do 8, "falls in 1280 ms") | Screencast of the stream during death, 17 sampled frames of the last 1.5 s saved; one frame (016) read | partly: the lying figure after death is seen (frame 016, screenshot `craftsman-fall-desktop.jpeg`). The 1280 ms duration was NOT measured: the sampled frames were not timed against the animation. Not checked. |
| 15 | Sprites on the sheet: craftsman-idle, run, bend, death exist under `/sprites/` (To do 8) | Page DOM | complies in presence: death sheet 1024×128 px (eight 128 px frames). Frame sizes, card, picture band and the screen Postać were not looked at: not checked. |
| 16 | Reduced motion on (item 5 of the note, slice 23) | Playwright `emulateMedia` reducedMotion reduce, matchMedia true | not checked: the progress bar of "Teraz" needs a running action, and the composed program has none ("Czeka — żadna reguła nie pasuje" throughout); the meeting was not reached |
| 17 | Zbocze entrance tile carries the archetype icon after the craftsman was met (item 1 of the note, slice 21) | Mapy page | not checked: Zbocze is not on the map list; the region is unlocked only after solving Las, which this composed state does not hold. |
| 18 | Craftsman's combat record: "Rzemieślnik odskakuje", "Rzemieślnik zginął w walce" (To do 15) | none reached | not checked: the craftsman met no creature in the walk, so no combat occurred |
| 19 | Body row of a craftsman with an energy condition "Energia natury poniżej" never holding (To do 2) | not reached: the composed program holds no such rule | not checked |
| 20 | Side observation (no bearing on the task): the program-group control "Zwiń grupę" is 40×40 px on the phone (touch minimum 48 px, D-396) | Phone measure, `controlsSmallerThan48` | a fault outside this task: see Defects below |

## What fell wrong

Nothing in the craftsman texts or rows fell wrong in the cases above. The one wrong result is the phone touch target of "Zwiń grupę" (case 20), which is not part of this task; the orchestrator should carry it to the request's findings outside the task's scope.

Observed, cause a guess: "Wejdź jako …" stayed disabled for a character whose program copy showed "Program — niezapisane zmiany" (unsaved changes made in the editor). After the composed document was sent again, the entry was enabled. Guess: the send needs the saved program. Not verified against the code.

## Defects (named, not fixed)

- `src/browser/view/rule-row.tsx:476` (the control "Zwiń grupę" in a rule group's heading), phone layout: 40 × 40 px, below the touch minimum of 48 px (D-396). Found by `phone-measure.js`. Not craftsman-specific and not in the task; the orchestrator carries it to the request's findings.

## What I did not check and why

- Fall timing (1280 ms) of the craftsman: frames captured, not timed (case 14).
- Postać screen, card portraits, picture band, send card portrait: not looked at beyond the DOM presence (cases 15).
- Combat record and "Rzemieślnik odskakuje": no creature met (case 18).
- Reduced motion meeting and progress bar: no running action in the composed state (case 16).
- Zbocze icon: Zbocze locked, Las not solved (case 17).
- Energy condition "Energia natury poniżej" for the craftsman: no such rule in the composed program (case 19).
- "Tłuk" greyed in Wytwórz and "Napraw" greyed whole: not discovered in the composed Understanding (case 7).
- Mage's own sentences other than judging: not walked beyond the judging line.

Requirements left to a later slice: none named by the orchestrator for this walk beyond the list above.

## Screenshots for the request

Pushed to `github.com/mariusznazar/screenshots`, branch `loop2/spotkanie-rzemieslnika`, commit `74b620fa5afe4d258736b0fde77b644118c0f259`:

- The craftsman lying after death, desktop: ![Rzemieślnik lying after death at minute 243, desktop](https://github.com/mariusznazar/screenshots/blob/74b620fa5afe4d258736b0fde77b644118c0f259/loop2/spotkanie-rzemieslnika/craftsman-fall-desktop.jpeg?raw=true)
  (It shows the end state, not the fall in motion; see case 14.)
- The craftsman standing in the scene, phone 360 px: ![Rzemieślnik standing in the scene, phone](https://github.com/mariusznazar/screenshots/blob/74b620fa5afe4d258736b0fde77b644118c0f259/loop2/spotkanie-rzemieslnika/phone-craftsman-run.png?raw=true)
- The archetype choice with "Rzemieślnik" pressed, desktop: ![Archetype choice on new character, Rzemieślnik pressed](https://github.com/mariusznazar/screenshots/blob/74b620fa5afe4d258736b0fde77b644118c0f259/loop2/spotkanie-rzemieslnika/choice-craftsman-desktop.png?raw=true)

The mage beside the craftsman in the same frame was not captured, so the request's "craftsman beside the mage" picture is still missing (case 13).

## Unread material

- `foundations/decisions.md` nine ranges, as the handoff gives them, read whole: D-178, D-196, D-120, D-289, D-310, D-334, D-368, D-344, D-147.
- `src/browser/sim/data/archetypes.ts` read whole.
- `.claude/skills/loop2-play/SKILL.md` read whole; `.claude/skills/loop2-play/compose-state.mjs` read whole.
- `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/walkthrough.md` read whole.
- `guidelines/styleguide-browser-view.md` (named in the handoff) not read: the change alters no file of the part.
- `.runs/task-cycles/spotkanie-rzemieslnika/task.md` not read, as the handoff forbids; the passages the handoff quotes were used.
- `ui_check.md` not read: the change alters no screen, so no screenshot check of a change applies.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/compose-state.mjs`: copied to a working file to add a craftsman, because the skill's own composer has only a mage.
- The screenshot repository: a clone under `.runs/screenshots` for the push, removed afterwards.

## Working copies

- `.playwright-cli/` (composer, send script, phone measure, frames, screenshots): removed.
- `.runs/screenshots/` (clone of `mariusznazar/screenshots`): removed. Its commit is on the remote as listed above.
- `.runs/checks/`: kept (chronicle and console files), outside the record, until the cycle ends.
- No git worktree was made.

## Searches not found or unclear

- Napraw in the "Wytwarzanie" group: not found in this state (not discovered).
- Tłuk in Wytwórz targets: not found in this state (not discovered).
- Zbocze entrance on the Mapy list: not found (region locked).
- The craftsman's sprite frame size against the mage's: not compared.

## Other places that state what changed

none (no change made).

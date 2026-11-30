# Spec — Czary maga — drzewa czarów, które mag rzuca w przejściu za energię natury, a gracz wpisuje do programu

- Task: `.runs/task-cycles/czary-maga/task.md`
- Open choice: (1) the frame of the temperature cell of the body row while Otulina lasts and nothing
  burns on the character's tile, also at 37,0 °C, and the entries that follow; (2) the nature energy
  that „Iskra”, „Podmuch” and „Zawierucha” take in the minute their turns resolve, against D-141, and
  the entry that makes the foundation and the code agree. Found with them and settled here: (3) no
  entry holds that Otulina's minutes stand still in combat (*To do* 3), (4) three readings of the
  body row under Otulina that the task's words leave open, and (5) where Otulina stands in the order
  of a game minute (D-71): from which minute an „Otul” that lands warms, and in which step one of
  Otulina's minutes passes.

## Intent

The mage gets five new spell trees (Otulina, Iskra, Podmuch with Zawierucha, Wyczucie, Odnowa),
paid with nature energy and written into the program, as the frozen task gives them whole. This spec
does not redesign any of that. It settles what the task and the foundation leave open where Otulina
meets the body row and where combat spells meet the minute of the combat turns, so that the plan can
be written and the foundation step knows every entry the change writes.

## Goals and non-goals

Goals:

- The frame of the temperature cell keeps saying what acts on the character (D-337) while Otulina
  warms the body.
- The foundation says, in the decisions on when combat turns take effect (D-141) and on the order of
  a game minute (D-71), that the turns of M+5 take the nature energy of the spells they carry out,
  that Otulina stands still in the minutes of combat, and where Otulina warms and passes in a minute
  outside combat, so that the code and both decisions agree.
- The body row under Otulina has one reading of the note's order, of its {n} and of the screen after
  the end of a map run.
- *Foundation entries* lists every entry the change writes or changes, the rows of *Settlements to
  record* and the entries the planner found in its §1.3 included.

Non-goals:

- No new role, no new design token, no new pair of contrast: the amber and the bluish frame keep
  their values and their contrast with `panel` (D-42, invariant `design-token-contrast` unchanged).
- No change of the explanation that a click on the temperature cell opens (`bodyExplanation`): its
  sentence on the campfire stays true with Otulina, and the task does not ask for Otulina there.
- No frame that follows the way the temperature goes; D-337 rejected it.
- No change of what the task settles: prices, times, effects, words, groups, icons, revealing events,
  reference programs, measurement, the browser check of the club (*To do* 1–18).

## Constraints

- The frozen task, its *To do* items and the accepted rows 1–20 of *Settlements to record*, read as
  they stand; the planner's report is material, not an answer.
- D-337, third paragraph: the frame of the button of the temperature cell says what acts on the
  character — amber while something burns on the character's tile, also at 37.0 °C, bluish while
  nothing warms the character and its map is colder than its body, plain on a map that does not cool
  it; no pulse; it changes only when what acts on the character changes. Its *Rejected* holds the
  frame following the way the number goes.
- D-39: `warming-frame` means that something warms the character; `chill-zone` stands at the frame
  while nothing warms the character and its map is colder than its body. The styleguide's rule „Each
  role in its meaning”: a new or changed meaning of a role is a changed decision approved before the
  code, and the same change adjusts the table Roles.
- Loop, the predecessor game, at `feat/archetypes` (commit `cdc7c0d`),
  `src/components/probe/RunWorld.tsx`: the temperature bar takes the warm tone at a fire and under
  the wrap alike — `tone={freezing ? 'alarm' : atFire || body.wrap ? 'warm' : 'calm'}` — and its note
  reads `freezing ? 'marznie' : body.wrap ? wrapNote(body.wrap) : atFire ? 'przy ogniu' : …`. D-39's
  rationale takes the amber of the frame from loop's warm bar.
- Row 6 (D-337): while Otulina lasts, „otulina {n} min” stands **in place of** „bez ognia {n} min”, and
  with „Druga skóra” „otulina, {n} ciosów”.
- *To do* 3: Otulina's warmth is warming (D-59), added to a campfire's warmth and to the cooling of the
  same minute, capped at 37,0 °C; in the minutes of combat Otulina stands still with the body — its
  minutes do not pass and it does not warm (D-141, D-60). Row 5 (D-58): Otulina ends with the end of
  the map run; with „Druga skóra” it does not pass with time and breaks after 3 blows.
- D-141: the turns of an encounter resolve together in M+5; during M+1 through M+5 the needs,
  automatic health recovery and nature energy stand still; the turns change health in M+5. Its
  rationale: „the game has no spell of combat today, so energy in combat would serve nothing”.
- D-71, which narrows D-141: outside combat a game minute takes effect in the order — the body cools
  by the map's ambient temperature and warms by what burns on its tile, satiety falls, the energy of a
  well-fed mage comes back, health changes, then burning loses a minute, tiles renew and the ending
  action takes effect; so an ordinary action's effect acts from the next game minute, „a campfire's
  minutes of burning are as many warm minutes”, and its *Verification* holds „a campfire and a stick
  lit in a minute warming from the next”. In each game minute of combat the body and the nature
  energy stand still, and in the last combat minute the turns resolve. Its rationale repeats D-141's
  reason: „the energy serves nothing in combat, the game having no combat spell today”.
- Row 4 (D-177) and *To do* 2: every spell's energy leaves when the spell takes place; a spell an
  attack interrupts takes none (D-63); with less energy than the price the program passes over the
  rule and picks a later one (D-23).
- D-82: a test's expectation comes from the foundation, so a sentence the code no longer keeps must
  change with it.
- The code at base `6ee55e7e`: `temperatureFrame` in `src/browser/view/body-row.ts` returns warming
  only for `warmthAt(...) > 0`; `needNotes` in `src/browser/sim/body.ts` orders chilled, fire, not
  cooling, minutes; `resolveCombat` in `src/browser/sim/combat.ts` returns health, gear, backpack,
  pieces and wear after the turns, and `finishMinute` in `src/browser/sim/run.ts` writes them to the
  run in the minute of the turns; `minuteBeforePick` stands the body and the energy in a minute of
  combat. The size rule (D-425) leaves little room in `run.ts`, `game.ts` and `resolveCombat`
  (planner's report §2.2).

## Decisions

### D1. The frame under Otulina: amber, as at a fire

While Otulina lasts, the frame of the temperature cell stands in `warming-frame`, as it does while
something burns on the character's tile: also once the temperature stands at 37,0 °C, also while the
character is chilled, also on a map that does not cool the body, and with „Druga skóra” as long as
Otulina has blows left. The bluish frame stands while nothing burns on the tile, no Otulina lasts and
the map is colder than the body; the plain frame where none of the two warms and the map does not
cool. The frame changes when Otulina starts and when it ends or breaks, and at no other moment of
Otulina.

Why: the frame says what acts on the character, and under Otulina warmth acts on it, whatever the
net way of the number — exactly as at a campfire, whose warmth D-337 also shows in amber whether or
not it outweighs the map's cold. Loop, from which the amber is taken, shows its warm bar under the
wrap as at a fire. The meaning of `warming-frame` — something warms the character — does not change;
only the list of when it stands grows, so no new role, token or contrast pair enters.

Ways rejected:

- Bluish, as the code gives now, with D-337 reworded to „while nothing burns on the character's
  tile” — the least code, but the frame says „cools” while the temperature rises, the misreading the
  frame exists to prevent; and D-39's `chill-zone` clause and its Roles row („dopóki nic postaci nie
  grzeje”) would change to a meaning that is false under Otulina.
- Plain — says that nothing acts on the character while Otulina does; D-337 and the `chill-zone` row
  change all the same.
- A colour or role of its own for Otulina — a new role in D-39 or D-40, a token with its source, a
  contrast pair in D-42 and in the invariant `design-token-contrast` with its test, a sample on the
  kitchen-sink page: the most entries, for a distinction the note under the temperature already
  makes („otulina {n} min” against „przy ogniu”), and loop has no such colour.
- Amber under Otulina only below 37,0 °C — a second rule unlike the fire's, which keeps amber at
  37,0 °C because loop keeps its warm bar there; loop keeps it under the wrap too.
- A frame by the net way of the temperature — rejected by D-337 already.

Cost if wrong: one condition of `temperatureFrame` and its test, a sentence each of D-337 and D-39,
the Roles row of `warming-frame` and a paragraph of the styleguide's body-row rule; nothing saved,
cheap to reverse.

Entries this decision writes: D-337 (third paragraph and *Verification*), D-39 (the sentence of the
frame, its *Verification* and a line of its rationale), the styleguide's Roles row `warming-frame` and
its rule „The body row of a map run”, paragraph „Ramka komórki temperatury”. It leaves unchanged: the
Roles row `chill-zone` and D-39's `chill-zone` clause, whose words „while nothing warms the character”
already exclude Otulina; D-40; D-42; the token file.

### D2. The turns of M+5 take the energy of the combat spells: a sentence of D-141 and of D-71

D-141 changes: the turns take, in M+5, the nature energy of the spells they carry out, as they change
health there, and each turn reads the nature energy as the turns before it in the same encounter left
it, so a mage with 15 energy carries out one „Iskra” at 10 and its next rule with „Iskra” is passed
over for a later one (D-23, row 4). The energy's return by itself still stands still in M+1 through
M+5. The rationale's sentence that the game has no spell of combat gives way to the reason: a combat
spell takes place in its turn (row 4), and the turns take effect together in M+5.

D-71 repeats D-141's standstill and its reason, so it changes with it: in each game minute of combat
the body and the energy's return stand still, and in the last combat minute the turns, as they
resolve, take the nature energy of the combat spells they carry out; its rationale's „the game
having no combat spell today” goes, with the same reason as in D-141.

Ways rejected:

- No entry, reading „nature energy stand still” as its return only — D-141's sentence, its
  *Verification* („nature energy standing still in those minutes”) and its rationale would stay at
  odds with the code, and by D-82 a test written from D-141 would expect energy that does not move.
- The energy taken at the attack minute, or minute by minute in M+1 through M+5 — against row 4 (the
  energy leaves when the spell takes place) and against D-141's one resolution of the turns.
- The energy taken after the encounter, in a minute of its own — the turns read energy that the spells
  before them have not paid yet, and a mage could cast more than it has.

Cost if wrong: one sentence each of D-141 and D-71 and their tests; no saved shape depends on the
wording.

### D3. Otulina stands still in the minutes of combat: in the same entries, D-141 and D-71

*To do* 3 settles that in the minutes of combat Otulina's minutes do not pass and it does not warm,
and no row of *Settlements to record* and no decision says it: D-141's needs standing still exclude the
warmth, but not the passing of Otulina's minutes. D-141 lists Otulina among what stands still in M+1
through M+5, and says that the creature's blows of the turns count against Otulina with „Druga skóra”
in M+5 (*To do* 8: every blow of the creature counts, one a dodge brought to zero too).

D-71, which gives the same minutes of combat in its order of a minute, says it too: Otulina stands
still with the body in each game minute of combat, and in the last combat minute the creature's
blows of the turns count against Otulina with „Druga skóra”.

Way rejected: the sentence in D-58 beside Otulina's warmth (row 5) — D-58 speaks of what cools and
warms the body; the list of what stands still in combat and its tests live in D-141 and D-71, and a
third place would split them.

Cost if wrong: where one sentence stands; no behaviour changes.

### D4. Three readings of the body row under Otulina (each picked, each written down)

- **The note's order.** Row 6 puts „otulina {n} min” and „otulina, {n} ciosów” in place of „bez ognia
  {n} min”, so the note reads the first that holds of: „marznie” below 35 °C, „przy ogniu” while
  something burns on the character's tile, „nie stygnie” on a map that does not cool the body, the
  note of Otulina while Otulina lasts, and „bez ognia {n} min”. Rejected: loop's order, with the
  wrap's note before „przy ogniu” — row 6's words, which Mariusz accepted, say „zamiast „bez ognia {n}
  min””; the cost if wrong is the place of one case in `needNotes` and a sentence of D-337.
- **The {n}.** In „otulina {n} min”, {n} is the whole game minutes of Otulina left after the game
  minute just ended, as D5 counts them, so the note reads „otulina 60 min” right after „Otul” lands
  and Otulina ends, and its note with it, once {n} would reach 0; in „otulina, {n} ciosów”, the blows
  Otulina with „Druga skóra” bears before it breaks; the words stand as row 6 gives
  them, with „ciosów” at every {n} (the task accepts the same lack of declension at „4 ciosów”).
  Rejected: {n} as the minutes left until the body is chilled, as for „bez ognia {n} min” — under
  Otulina the body does not cool towards chill, and loop counts the wrap's own minutes.
- **The screen after the end of a map run.** The notes and the frame show the state of the stopped
  game minute (D-337), so an Otulina that lasted at that minute stands there in the note and in the
  frame. „Otulina ginie z końcem przejścia” (row 5) means that no map run starts with an Otulina,
  not that the stopped minute's state loses it. Rejected: clearing Otulina at a death or a completion
  — the end screen would show a state other than the stopped minute's, unlike a campfire still
  burning there.

### D5. Otulina in the order of a game minute: from the next minute, one minute passing in the body's step

D-71 changes for a minute outside combat: the body warms by what burns on its tile **and by Otulina**,
wherever the character stands, in the body's step, and in that same step, where Otulina lasts with
no „Druga skóra”, one of Otulina's minutes passes. „Otul” is an ordinary action whose effect lands at
the end of its minute, after the body's step, so an „Otul” that lands in minute t warms from minute
t+1, as a campfire and a stick lit in a minute warm from the next (D-71's *Verification*); its 60
minutes are 60 warm minutes, as „a campfire's minutes of burning are as many warm minutes” (D-71's
rationale). In a minute that ends in death the ending „Otul” does not take hold (D-71). In the
minutes of combat Otulina stands still (D3).

Ways rejected:

- Otulina warming already in the minute „Otul” lands — against the order D-71 gives every ordinary
  action, and the first warm minute would be counted in a minute the character spent casting.
- One of Otulina's minutes passing with the burning, after health, rather than in the body's step —
  between whole minutes it reads the same {n}, but it ties Otulina's count to the burning of things on
  the tile, which Otulina is not, and a death in the minute would leave Otulina's minute unspent while
  its warmth was counted; the body's step keeps the warmth and its minute together.

Cost if wrong: one minute of warmth at the start or at the end of each Otulina, one step of the
minute in the code, D-71's sentence and its tests; nothing saved depends on it beyond the minutes
left, which the state holds either way.

### Units and their interfaces (where this spec adds them)

- **The query of Otulina** (simulation): given a map run, says whether Otulina lasts and what is left
  of it — whole minutes, or blows with „Druga skóra” — and nothing where none lasts. The body's step
  (which also spends Otulina's minute, D5),
  the note under the temperature, the frame and the scene read Otulina through it, not through the
  fields of the state; it depends on the map run's state alone.
- **The frame** (`temperatureFrame`, view, pure): warming where something burns on the character's
  tile or the query of Otulina gives an Otulina; otherwise cooling or plain as now. Depends on
  `warmthAt`, the query of Otulina and the body's step.
- **The note under the temperature** (`needNotes` and `temperatureNoteText`): one new case for Otulina,
  carrying its minutes or its blows, in the place D4 gives, and its words as row 6 gives them.
- **The result of the turns** (`resolveCombat`, simulation, pure): besides what it returns now, the
  nature energy and the Otulina as the turns leave them; each turn reads the energy the turns before
  it left. `finishMinute` writes both to the map run in the minute of the turns, together with health.

## Foundation entries

Every entry the change writes or changes; the foundation step words them, starting from the wording
at the base, not from the task's quotes where they differ (planner's report §7: D-379 reads „ten
character skills”, D-290 holds „Napraw” in „Wytwarzanie”).

Decisions changed:

- **D-337** — decision: under the temperature, while Otulina lasts, „otulina {n} min” or with „Druga
  skóra” „otulina, {n} ciosów” stands in place of „bez ognia {n} min”, with the order and the {n} of
  D4, and the frame stands amber while something burns on the character's tile or Otulina lasts, also
  at 37,0 °C (row 6, D1, D4); its rationale, which says the words and their order are loop's „less the
  note of a wrap … that this game has no field for”, says instead that the game now has that note and
  that it stands where row 6 puts it, in place of „bez ognia {n} min”, not where loop put the wrap's
  note, between „marznie” and „przy ogniu” (D4).
- **D-71** — decision: outside combat the body warms in its step by what burns on its tile and by
  Otulina, wherever the character stands, and one of Otulina's minutes passes in that step, so an
  „Otul” that lands in a minute warms from the next; in each minute of combat Otulina stands still
  with the body and the energy's return; in the last combat minute the turns take the nature energy
  of the combat spells they carry out and the creature's blows count against Otulina with „Druga
  skóra”; the rationale's „the game having no combat spell today” goes (D2, D3, D5).
- **D-39** — decision: `warming-frame` stands at the frame of the temperature cell while something
  burns on the character's tile or Otulina lasts; its meaning, that something warms the character,
  stays (D1).
- **D-141** — decision: the turns take in M+5 the nature energy of the spells they carry out, each
  turn reading the energy the turns before it left; Otulina stands still in M+1 through M+5, and the
  creature's blows of the turns count against Otulina with „Druga skóra” in M+5 (D2, D3).
- **D-379** — decision: the mage has five more spell trees with the thresholds, branches, effects and
  prices of row 1, fifteen character skills in all (row 1, *To do* 8, 15).
- **D-150** — decision: „Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” and „Zawierucha” grow
  „Rzucanie czaru Podmuch” (rows 2, 3).
- **D-177** — decision: every spell of the mage is carried out while its nature energy reaches the
  price from the game's data, its energy leaves when the spell takes place, and with less the program
  passes over the rule, which stays, reading „brak energii natury: {ma} z {trzeba}” (row 4).
- **D-58** — decision: while Otulina lasts the body gains 0,1 °C a game minute wherever the character
  stands; „Otul” gives 60 minutes of it, it ends with the map run, and with „Druga skóra” it does not
  pass with time but breaks after 3 blows (row 5).
- **D-144** — decision: in combat the mage also uses the spells with no target „Iskra” (6 damage, 2
  more a bought rank of „Mocniejsza iskra”), „Podmuch” (ends the encounter in flight) and
  „Zawierucha” (takes the creature's next two turns) (row 7).
- **D-140** — decision: after „Zawierucha” the creature loses its next two turns and the encounter goes
  on; with „Rozbłysk” bought the character acts first in every turn of the encounter, also when
  attacked (row 8, *To do* 5, 8).
- **D-146** — decision: „Podmuch” ends the encounter with no beaten creature, the attack unbeaten, a
  result of its own in the record (row 9, *To do* 5).
- **D-142** — decision: after a flight by „Podmuch” the next attack may come once more than half the
  map's cooldown has passed since the end of that encounter (row 10).
- **D-25** — decision: „Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps, the
  character's tile included, on which the thing lies, with the discoveries of exploring; it is carried
  out where any unrevealed tile lies within the radius, and one that found nothing takes the energy
  and gives no practice (row 11).
- **D-289** — decision: the target of „Wyczuj” is only a thing that lies on maps (row 12).
- **D-145** — decision: „Odnów — {rzecz}” works outside combat on the piece in the main hand whose
  kind the data mark for repair, today the club alone, and takes back 4 blows of its wear; it is not
  carried out with no such piece in the hand or with one not worn (row 13).
- **D-451** — decision: „Odnów — {rzecz}” renews the piece the main hand holds (*To do* 18, row 13).
- **D-380** — decision: „Otul” while Otulina lasts reads „otulina trwa”; „Wyczuj — {rzecz}” with no
  unrevealed tile within the radius „wokół wszystko odkryte”; „Odnów — {rzecz}” with nothing to renew
  in the main hand „nic do naprawy”; every spell short of energy „brak energii natury: {ma} z
  {trzeba}” (rows 14, 4).
- **D-121** and **D-143** — decisions: „Otul” comes with the first chill, „Wyczuj — {rzecz}” with the
  first finished exploration, „Odnów — {rzecz}” with the first club crafted, „Iskra” and „Podmuch”
  with the first wolf attack, „Zawierucha” with its tree (row 15).
- **D-290** — decision: a sixth group „Czary” after „Wytwarzanie” with „Otul”, „Wyczuj” and „Odnów”;
  „Iskra”, „Podmuch” and „Zawierucha” in „Żywność i walka” after „Odskocz” and before „Ucisk”; Płomyk
  stays in „Ogień” (row 16, *To do* 10).
- **D-316** — decision: while Otulina lasts the scene shows its lasting effect around the mage; the
  combat spells stay in the scuffle with no flash (row 17).
- **D-317** — decision: Otulina's effect is no effect of an ordinary event and lasts while Otulina
  lasts (row 18).
- **D-318** — decision: at „Otul”, „Wyczuj — {rzecz}” and „Odnów — {rzecz}” the mage stays where it
  stands (row 19).
- **D-199** and **D-416** — decisions: „Druga skóra”, „Rozbłysk” and „Zawierucha” join the branches
  with no number, and the counts in their rationales become fifteen trees and thirty branches (*To
  do* 8, 15; base: ten trees, twenty-one branches in the data, „nine trees and eighteen branches” in
  the rationales).

Invariant changed:

- **icon-credits** — invariant: its *Rests on* gains the six facts of the new icons' titles.

Environment facts new (each from a read of its page on game-icons.net, with
`the-way-record-environment-fact`):

- **game-icons-heat-haze-title**, **game-icons-spark-spirit-title**, **game-icons-wind-slap-title**,
  **game-icons-whirlwind-title**, **game-icons-radar-sweep-title**, **game-icons-glowing-hands-title**
  — environment facts: the title each icon's page gives, as `game-icons-auto-repair-title` holds it.

Entries the change leaves as they are, named because the task touches them: D-59 (Otulina is warming,
capped by the sentence as it stands), D-60, D-63, D-175, D-310 (the new reasons fall in the world and
the backpack, before the energy), D-147, D-340, D-320, D-206 (the version rises by its rule), D-449;
the glossary gets no term „spell” (row 26 rejected); D-40, D-42 and `design-token-contrast` (D1).

Notes for the foundation step (remarks of the spec's review, not changes this spec settles):

- The glossary term „combat turn” says a turn ends early „when either side dies before the other
  side's response”. With „Rozbłysk” the character acts first, so a „Podmuch” ends the turn before
  the creature answers, with no death. „At most one action” stays true; the foundation step weighs
  whether the list of early ends gains the flight, through `the-way-record-glossary-term`.
- D-140's *Rejected* holds „the mage's Rozbłysk of loop, which gives the character the first strike
  even when it was attacked, made a stronger first Iskra instead — it would skirt the problem for the
  mage and leave it whole to the hunter”; row 8 now brings „Rozbłysk” in as loop has it, the character
  acting first, so the foundation step reconciles that rejection with the changed D-140.
- D-199 and D-416 hold, in their *Rejected*, „about 27 rows at nine trees and eighteen branches”; with
  the counts of this change that figure becomes about 45 rows at fifteen trees and thirty branches.

Guideline changes that follow (no foundation entries; through `the-way-maintain-styleguide`):

- `guidelines/styleguide-browser-view.md`, Roles row `warming-frame`: its text names Otulina beside
  something burning on the character's tile as a time the frame stands amber (D1).
- Same file, rule „The body row of a map run”: the paragraph „Ramka komórki temperatury” with Otulina
  (D1), and the list of the note's words with Otulina's note (row 6).

## Left to the maker

- The wording of every entry above, in the foundation step, and the words of the styleguide changes.
- How Otulina's lasting effect in the scene looks — a picture from a pack or a CSS layer — and its
  place in the scene's order of layers, with the three checks of `.claude/skills/loop2-scene-art/SKILL.md`
  and the row it adds to the styleguide's rule „The scene of a map run” (task, *Questions carried to
  cycle*).
- The shape of Otulina in the game state (minutes left, blows left), the new combat outcome, the lost
  turns and the half cooldown, and the rise of the saved game's version with its refusal case in the
  trust-boundary table of `guidelines/testing.md` and the lines of `guidelines/coding-saved-game.md`
  (*To do* 12).
- Where the new engine code stands — a module of its own for the spells, helpers to `resolveCombat`
  and `Scene` — within the size rule (planner's report §2.2).
- The tests, each with its expectation from the entries above (D-82), and whether D-59's or D-175's
  *Verification* gains an Otulina or a combat-spell case.
- The two reference programs, the measurement and its tables, the browser check of the club's path,
  and *To do* 16 if task 22's hints stand in the game by then (*To do* 13, 14, 16, 17).

# Spec — Walka cios po ciosie — scena pokazuje po kolei prawdziwe tury walki, z kamerą bliżej

- Task: docs/task-cycles/walka-cios-po-ciosie/task.md
- Open choice: the seven choices of the task's *Questions carried to cycle*: the form of the animals' movements in the data, the division of a turn's time with the shortest turn shown and the pace of the camera, a real approach or an enlarged part of the frame, the gap between the two sides, the flying icon and the badge while the camera moves, the bound and the reuse of the count of turns, and the split of the files.

## Intent

A player watches the fight the program fights: every action of both sides, in the order and with the outcome the chronicle later tells, seen from closer. Each action is told from the others without reading. Today the five minutes of a fight show two figures and a cloud of dust. The simulation already gives the turns; this change is about what the scene does with them.

## Goals and non-goals

Goals:

- The scene shows the turns `encounterTurns` gives and nothing else, one after another, the last ending with the fight.
- Every action of a fight and every thing an animal does has a movement in the game's data, and one added without it stops a test.
- One picture for one instant: what is seen follows from the memory and the time asked for, so a frame drawn twice is the same.
- The camera comes closer and goes back without a jump, at every pace.
- No overlap of the lying mage's hat with a creature's muzzle, nor of the fox's muzzle with the mushroom.

Non-goals:

- The rules and numbers of a fight, the draw, the saved game, the chronicle and the health bar stay as they are.
- No turn that was passed over is made up for. At 16× a fight of two or more turns shows the threat alone.
- The gathering movements (task 7), „Załóż” and the pictures of the healing things (task 8), clothes, and a weapon carried all the time (task 16).
- No shaking of the picture, no particles from a blow, no other camera movement.
- No general way to cut a scene into shots; there is one closer view and it serves the fight.

## Constraints

- The task, whole, with its answers Q1–Q10 and settlements 1–11. It is the measure where this spec is silent.
- D-04, D-532: the scene draws from the game state, its previous reading, events, data and the memories D-532 names.
- D-18: movements, things, pictures and their numbers stand in `src/browser/sim/data/`. The view names no creature, action or thing.
- D-141, D-386: turns take effect in the fifth minute; a saved game that loads today keeps loading.
- D-318: the character fights where the attack found it. Props do not move.
- D-415: chosen drawings are not changed; a missing pose is drawn from the same animal.
- D-425: at most 200 lines of code in a function, 800 in a file.
- D-622: nothing of a landscape covers a side of the fight. The stage draws the figures after the landscape without a depth test, which holds this at any enlargement.
- D-710, D-711: a movement goes faster when time is short and never slower than its own length; whole pixels and quarter turns; never half drawn.
- D-317: at most three flashes a second, never over the whole area; reduced motion shows stills.
- The clock reads the game every 200 ms (`TICK_MS`). A pace *p* makes one minute last 1/*p* s, so a fight lasts 5000/*p* ms of real time.

## Decisions

### 1. An animal has its own description, with the timing it shares with the character's

For each creature the data hold one row for each thing it does or meets in a fight: a bite that takes health, a bite held off, a dodge, a hurt, a lost turn, a threat, a loss of balance (the turn of „Podmuch”), a fall, running in, running off, being blown off. A row is a movement: a list of images with beats, a beat length, whether it repeats, and the still image for reduced motion. That frame is the one the character's movements already have (D-710). Only the content of an image differs: here it names one frame of one of that animal's own sheets and a shift in whole pixels, not parts.

- The table is typed by creature and by thing done, so a creature or a row left out does not compile, and a test reads it too. An animal that dodges in no data today still has the row.
- Poses missing from the four present sheets stand on one new sheet for each animal, drawn from its own drawing.
- The function that picks an image by time, and the length of a movement, read only the shared frame, so both kinds use them.
- `CREATURE_FIGURES` goes, with its test: nothing but the test reads it, only the wolf is in it, and the description above does its work.

Rejected:

- *The character's description with a frame put in place of the parts, for one type of both.* Every reader of parts, held things and turns would have to ask which kind it holds, and an animal could be given an arm or a turn that means nothing.
- *The wolf's way for all: cut each animal into parts.* The three drawings are one shape of fur each; cutting them opens gaps, and D-415 forbids repainting them.

If wrong: the rows are rewritten once, about eleven for each of three animals; no code outside the picture of a creature reads them.

### 2. What a turn shows: steps

A **step** is one side's action together with the other side's answer to it, on one clock. A turn is its steps in the order the fight took them: the creature then the character, or the reverse where the result says the character is first. A side that recorded no action has no step.

| Recorded | Acting side | Other side |
|---|---|---|
| a creature's strike that takes health | the bite that takes health | `hitTaken` |
| a creature's strike that takes none | the bite held off | `hitHeldOff` |
| a creature's dodge | the dodge | stands ready |
| a creature's lost turn | the lost turn | stands ready |
| a character's action that takes health | the movement of the action | the hurt |
| „Podmuch” | the movement of the action | the loss of balance |
| any other action of the character | the movement of the action | stands, or goes on losing its turn |

- The creature's defeat adds one last step to the last turn, the fall. Where fire beat the creature the fall follows the steps the turn has, so with „Rozbłysk” it comes after the character's action. Fire beating the creature is read from its health after the fire, not from a missing action.
- Fire that takes health has no step and is no hurt; the sign of the fire is what shows it.
- A character with no action in a turn stands as with no action, and does not play readiness during the creature's step.
- **Signs of lasting effects** are counted from the turns, not kept: stunned from the action that leaves it until the creature's last turn lost to it; burning and slowed from the action that leaves them until the end of the turn whose record says they end. A turn lost to slowing is told from one lost to a stun by the record of slowing. All signs end with the fight. Each of the three has a small moving picture on the creature.
- The **look** of a turn is the list of its steps with the action, the thing used, whether health was taken, whether a weapon broke, the signs that stand, and, for the last turn, how the fight ended. Rule numbers and amounts of health are not in it. Two turns are the same exactly when their looks are.

### 3. How time is divided

**The time of the turns.** At the reading that brings the attack, the time left to the end of the fight, or 200 ms where less is left, is what the scene has: no result can come before the next reading. The run-in takes 300 ms / pace of it, and the turns divide the rest equally. So one turn at 16× always has at least 181 ms, wherever in the fight the reading fell. After the last turn its last image stands until the reading of the result.

**An attack that is a discovery** has no run-in and no share for it. At the stop the creature stands still beside the character. The turns begin at „Wznów” and divide equally all the time that is left there. The rule holds for the stop itself, however the scene came to it: also where the game is loaded, or the screen returned to, at that stop. It is known by a discovery standing in the very minute of the attack. A game loaded, or a screen returned to, after „Wznów” falls under *No plan is kept* below, with the run-in's share.

**Inside a turn.**

- Every step has a length of its own, the longer of its two movements. Starting values: about 400 ms for an action, about 350 ms for a fall.
- A turn longer than its steps begins with the threat of both sides and ends with the steps, at their own length.
- A shorter one has no threat and all its steps go faster by one share, so each side keeps its proportion and no action is cut off. The two sides therefore get equal time only where their movements are equally long.
- In a turn the creature loses, the lost turn fills the whole of the turn, repeating if need be; outside its own step the character stands ready, and the creature does not threaten at any time of the turn. With „Rozbłysk” the action that stuns or slows may come in the same turn; the lost turn then begins with that action, and before it the creature stands still, so that nothing is seen before its cause.

**Too short to show.** A turn that would last less than **160 ms of real time**, whatever its number of steps, is passed over. Starting value: about 80 ms, five frames, for a side. The reading that brings the attack may come up to 200 ms late, so with it all turns are shown of a fight of up to 2–3 turns at 8×, 6–7 at 4×, 13–14 at 2× and 28–29 at 1×; at 16× only a single turn. The longest fight measured has 15 turns and is shown at 1×; one of all 40, which no measured fight reached, is a threat at every pace. While it is passed over, both sides threaten. Since the turns that share a time are equal, they are shown or passed over together. The threat runs on without starting again from turn to turn.

*How the starting values are judged:* in the built game, one agent watches fights of each action at 160, 120 and 200 ms a turn and names the actions without the chronicle; the shortest at which every action is named stands. The lengths of the movements are judged at 1× the same way, with stills or recordings in the merge request.

**A plan in the memory.** The scene's memory holds a plan of the fight: the looks, and for each turn the scene time it begins and ends at. Scene time stands still at a pause and at a stop, so the fight does too. A frame only looks an instant up in the plan. The plan is made anew only at a reading, in these cases:

- **The pace changed.** A turn that has begun its steps keeps how far they are, and the rest of them plays in what is left of its slot at the new pace, going no slower than its own length. Where the slot is longer, what remains of it shows the threat, with two exceptions: in the last turn the last image of its steps stands, the fallen creature lying, until the reading of the result; and in a turn the creature loses, the lost turn goes on and the character stands ready. In a last turn that is also lost, the last image stands. A turn still in its threat, and every later one, takes its new length; only the threat before the steps gets longer or shorter. Nothing plays twice or is skipped, but turns that are now too short are passed over, and turns not begun that are now long enough are shown.
- **The looks changed**, compared at the first reading at which time goes on, so several edits during a pause count as one. The first turn whose look differs is found. Where its time has begun or passed, shown or not, the turns from it on divide the time left from now. Where it has not, the turn under way ends when it was to and the later ones divide what is left after it.
- **The map is now solved first.** The threat stands to the end. Where a change of the program takes the scene out of this, all turns are new and divide the time left.
- **No plan is kept**, after a load or a return to the screen, save at the stop of the attack itself (above). The turns divide the whole time of the fight after the run-in's share, by the game's own minutes, and the scene enters at the place the clock is at; the creature already stands. The whole time counts at most the last five minutes before the fight's end.

Rejected for the division:

- *The whole fight by the game's minutes also at the attack's own reading.* Simplest, one rule for both cases, but at 4× and faster a late reading would eat the first turn or two of a fight the player is watching from its start.
- *Half of a turn for each side.* Easy to say, but a lost turn or a missing action would leave half of a turn empty, and a fall would need a third rule.
- *Turns counted from the time alone, no plan.* It cannot hold what Q1 and the change of pace ask: which turns have had their time.

If wrong: the lengths are numbers in the data and in one constant. The plan is one unit, so another division changes it alone.

### 4. Threat, stills and flashes

- The threat is a movement of its own for each creature, swaying with the head down and bared teeth, and a readiness of the character. It is the same before blows, in passed-over turns and where the map is solved first.
- Under reduced motion a turn's slot is divided equally among its steps and each shows one still picture, the acting side's and the answer's still images together; the fall is a step here too. No threat stands before them, and a spell shows its picture that does not flash. The threat's own still image stands only where no turn is shown at all, since something has to stand there.
- Only spells flash. A spell has a picture that flashes and one that does not, such as sparks, a gust, a flame or rime, and the second always plays. The plan keeps a flash only where fewer than three flashes began in the 1000 ms before it, counting those already shown, also in an earlier plan or an earlier fight. A flash not kept is not shown late. No flash picture is larger than a creature's frame, 64 × 64 px.
- The held things, the pictures of the spells, the flashing ones too, and the signs stand in the light and the warmth of the scene like everything it draws (D-315); none is added to that decision's exceptions.

### 5. What the character holds, and the fight's data

- Movements of a fight stand in a file of their own, joined to `MOVEMENTS` and `PLAYS` by one line each. The states get a third kind beside `hitTaken` and `hitHeldOff`: readiness.
- A row of a play may say that a hand is filled by **the thing the action is done with**. „Uderz” and „Ucisk” say so, and the things themselves are found by the item's identifier among the held things. A new weapon needs its picture and nothing in the plays.
- Each of the five weapons has a straight and a slanted picture with its grip. The order of hand, thing and head is set by the movement, so that the face stays free.
- A weapon that breaks falls apart into the two halves of its own picture at the end of the strike; the hand is empty until the turn ends. No second drawing is needed, and the break is part of the character's step.
- „Ucisk” has its own movement of the hands, which plays also with no picture of the thing. Until task 8 brings the pictures and „Załóż”, the hand is empty in „Ucisk”, and through an „Załóż” the character stands, as with no action, and not in readiness. „Załóż” takes the movement of task 8 with empty hands.

Rejected: *a row for each weapon in the play of „Uderz”*, the form the data have today: every weapon would be written in two places and the second forgotten.

The test of the fight reads from the data which actions a fight has (`combat` and `alsoInCombat`) and which use a thing (`strikes` and `heals`). The whole-game test beside it goes over every action and holds a temporary list, each entry with the task that owes it; an entry whose picture exists fails the test, so the list empties itself.

### 6. The gap is 14 pixels, and the side rule stays

The creature's frame begins 14 px from the character's envelope, 2 today. The rule that picks the side stays: the right where the frame fits in the scene, else the left. So a fight at the berry bush moves to the left side, as it is at the right edge now.

- The lying mage reaches column 55 of its frame and the creature's frame begins at column 59; mirrored on the left the distance is the same.
- At the herb the fox stands with its nose from column 253, and 249 in its bite; the mushroom ends at 248.
- A blow bridges the gap by a shift in its own movement: the side that acts leaps in and comes back. No shift takes a creature of the herb's place over the mushroom except in the leap itself.
- An archetype met on a map keeps its own gap of 2 px, as a number of its own; it is not a fight.

Rejected:

- *More gap on the left side only, and 2–3 px at the bush on the right.* The hat still lies on the muzzle there, one of the two overlaps to remove.
- *Letting the creature's frame leave the scene on the right.* The phone layout crops there, and the wolf's tail and the bear's back end with the frame.
- *Moving the fighters or the prop.* D-318 and the task forbid it.

If wrong: one number, checked by a test over all creatures, both archetypes and all places the scene puts a character at. The gathering task adds second places; the test goes over those too once both are in.

### 7. The camera shows a part of the frame, larger

The closer view is a rectangle of the scene drawn on the whole canvas: 1/1.28 of the width and height, about 262.5 × 118.75 px, its lower edge on the scene's lower edge, its middle on the middle between the two sides and moved no farther than the scene's edges allow. The camera itself does not move; it draws a smaller part of the same view. Everything in the scene, near or far, grows by the same share.

Rejected:

- *The camera really coming nearer, as in the trial.* It has more depth, the landscape sliding behind the figures. But it shows edges of the landscapes that no rule of D-622 was checked for, on twelve landscapes with no measure of what is right, and every page element would need the depth of its place. Task 3 is still adding landscapes.
- *Enlarging the finished picture.* It enlarges the frost, which must not move, and blurs the pixels.

If wrong: the rectangle is the only thing the rest knows, so a nearer camera can replace it inside the stage.

**When.** One rule: the view is close while a fight is under way and time is going or the player's pause holds it; else it is the usual one. From this follow the approach at „Wznów” after an attack that is a discovery, the return with the effect of a discovery, a death or a completion, also one just after a fight, and a discovery in the middle of a fight, at which it goes back and comes again.

**How fast.** Every move of the view takes **400 ms of real time** at every pace, starting and ending slowly. It begins from the rectangle that is seen at that moment, so a fight that ends early, or another that begins elsewhere before the return ends, makes no jump. Starting value; judged in the built game at 1× and 16× beside 300 and 600 ms, by whether the eye keeps the two figures.

- A move runs on scene time while time goes, stands in the player's pause, and runs on the time of the moment at a stop. A stop's effect lasts at least as long as the return, also at a discovery with no plaque. „Wznów” before the return ends lets it go on from where it is; where a fight is under way it turns round there.
- After a load or a return to the screen in a fight the view is close at once. Where a stop is drawn again at its last image, and under reduced motion, it is the usual one.

**What follows the view.** The landscape, the figures, the light, the shadows, the grains and the bands of the weather are in the scene and follow it by themselves. Two things count in lines of the canvas and are told the view: the line above which the picture is blurred, which would otherwise reach the figures' heads, and the line and the edges by which heat bends the landscape. The frost and the specks are drawn on the finished picture and stay. Figures are set on whole pixels of the canvas through the view. Where the scene cannot be drawn and the still picture stands, the view is the usual one.

### 8. The flying icon follows, the badge waits

- **The icon of a gathering** keeps its own size and flies between places of the scene. Its place is turned into a place of the frame through the view at each instant, so it leaves the prop and reaches the character where they are seen.
- **The badge** stands at its usual place over the head, and only while the view is the usual one. No badge stands in a fight (D-320), so this adds only its absence in the return, at most 400 ms; it appears where the camera has come back. A player's pause in those 400 ms holds the scene without it.
- **The plaques** of a discovery keep their places of the frame.

Rejected for the badge:

- *Following the head at its own size.* It would move with the camera, which the task and the wording for D-349 exclude.
- *Standing at its usual place through the return.* The head is then up to about 33 px beside it and 14 px higher, so the badge covers the face of a character or stands beside it.

If wrong: one condition; the badge follows by the same turning of places the icon has.

### 9. The count of turns is bounded where it is counted

- `encounterTurns` answers with a kind of its own, *not yet*, where the fight's end is farther away than a fight lasts (`BALANCE.combatMinutes`), and passes no minute. Any other answer passes at most that many minutes. The scene shows the threat until the end is near enough; then the last five minutes are the fight. The reader of saved games does not change.
- The answer is remembered for the state object it was asked for, as the forecast of the next action in the same file is. The scene asks at a reading, never at a frame.

Rejected:

- *Refusing or shortening such a fight when a save is read.* A save that loads today would not, or would change (D-386).
- *Remembering by a list of what the turns depend on, such as the program and the seed.* It saves passing five minutes at each reading, but the list is written by hand, and the day something is missing from it the scene shows turns that are not the fight's.

If wrong: a reading in a fight costs the passing of five minutes. The forecast of the next action does the like at each reading already; the maker measures it once and says the number.

### 10. The end of a fight

- The fall is in the last turn, so the effect of a fallen creature after the fight goes. The effect of a departure stays, 300 ms at every pace, and has two forms: running off, and blown off where the fight ended by „Podmuch” (the outcome `characterFled`).
- At a stop at a discovery or a completion in the fight's own last minute, a defeated creature lies in its place on the last image of its fall, from the first instant of the moment, also after a load. That it lies is read from the last fight in the state: beaten, and in the minute that is standing. A creature that departed is absent there.
- **Where it lies.** The scene's memory keeps the place of the fight, where the character and the creature stood in it, from the first reading of the fight until the fight, or the moment that ends it, is over. The creature lies at that place, and not beside the place a next action leads the character to; the character stands where it fought, its next walk held at the start. After a load, or a return to the screen, the memory has no such place; the creature then lies beside the character as it is drawn, on the side and with the gap of choice 6. An archetype met in the same minute stands as beside a creature that attacks (D-316), so no figure lies under another. The camera's middle in the fight and in the return is taken from the same kept place.
- After the death of the character, or a completion before the turns, the creature stands still beside the character as today. The death itself plays as today.
- The cloud and the loop of the scuffle go, with their number in the data. The dust of a failed gathering keeps its file and its place.

### 11. Units

New, each a file:

| Unit | Purpose | Takes → gives |
|---|---|---|
| Fight movements (data) | the character's movements, states and spell pictures of a fight, and their plays | — → rows for `MOVEMENTS` and `PLAYS` |
| Creature movements (data) | a creature's row for each thing it does | — → a table by creature and thing done |
| Held things (data) | weapons' pictures with grips | — → `THINGS`; it leaves `figures.ts` |
| Turn looks | what a turn shows, with the signs; whether two turns look the same | a result of a fight and data → looks |
| Fight plan | when each turn, threat and flash is | looks, time left, pace, now, the plan before → a plan |
| Fight at an instant | the images, shifts, signs, spell pictures and broken halves of both sides | plan, instant, data → what stands in the scene |
| Scene view | the rectangle seen, and a place of the scene as a place of the frame | the fight under way, standing, the move kept, instant → rectangle |

- All seven are pure and name no creature or action. The turn looks do not know time, the plan does not know pictures, and the view does not know turns.
- `scene-fight.ts` keeps where a creature stands and the effects of running in and departing. `scene-memory.ts` keeps the plan, the place of the fight and the camera's move and calls their units at a reading. `scene-timeline.ts` calls the fight at an instant and puts its answer into what is shown. `scene-host.ts` passes the turns at a reading. `stage-camera.ts` takes the rectangle; `stage-things.ts` draws the creature's images, signs and spell pictures.
- What the timeline knows of a creature's sheets today moves out to the fight at an instant, so the timeline gets shorter. Reason: it holds 552 lines of code, the host 604, and the limit is 800 (D-425); the design adds calls to them and no logic.
- The same function lists the movements for the pictures to load and for the page of drawings. The page gets a row for each movement of the character and of each animal, each weapon in both drawings, each spell's pictures and each sign. The trial movement goes with its picture, unless another task removed it first.
- Tests: the looks, the plan, the view and the coverage each in a file of their own; the group of the fight apart from those of tasks 7 and 8.

The shape rebuilt here, a creature's part of the scene in `scene-fight.ts`, came with commit `4c46f71a`: "The creature that stands in the scene, its place beside the character, the cloud of the scuffle and the creature's effects of an attack and of a combat's end move to scene-fight.ts. […] no behaviour changes." This keeps that cut, one place for the fight's figures. The scuffle came with `2f144fdb`; its description gives no reason for the gap of 2 px, and D-316 gives the one for the scuffle, which this task replaces.

## Foundation entries

New decisions, taking numbers from D-830 on, in this order:

- **What does the scene show of a fight?** (decision) — the real turns, their division of time and the return to the first changed turn, in the task's words.
- **How does the scene give a turn of a fight its time?** (decision) — no movement slower than its own length, the threat before the blows and wherever no turn is shown, none by a creature that loses its turn, and a passed-over turn below a shortest length (settlements 1 and 5, Q7–Q9).
- **What does the character hold in a blow or while it dresses a wound?** (decision) — the very thing used, for the time of the action, a broken weapon falling in two (settlements 2 and 11).
- **How is one blow or spell of a fight told from another?** (decision) — a bite that takes no health looks different, blows do not flash and spells do, each spell known without its flash, and a lasting effect stands on the creature while it lasts (settlement 6, Q10).
- **In what form do the data hold an animal's movements?** (decision) — a description of its own from frames of its own sheets, with the timing of D-710.
- **How does the camera of the scene come closer?** (decision) — by showing a part of the frame, larger, lower edge kept, middle between the two sides.

Changed decisions, in the wordings the task gives:

- D-720 — the part on fights and animals, with the exception of „Załóż” and „Ucisk” while task 8 is out.
- D-316 — the turns as a source, a creature's stand, fall and departure, no scuffle; the fall ends before the effect of the moment, or the creature already lies (settlement 3).
- D-317 — a turn of a fight in place of the scuffle, three flashes a second, the run-in divided by the pace (settlement 10).
- D-322 — the turns begin at „Wznów”, and the camera too (settlement 9); the camera goes back with the effect.
- D-349 — the closer view, up to 1.28, and its equal time at every pace (settlement 8).
- D-532 — the turns, which have had their time and from when the rest divide what is left.
- D-141 — the rationale loses the sentence that is no longer true.
- D-271 — the mention of the scuffle.
- D-147 — in *Rejected*, the way of a sign on the scene beside the creature for an effect over turns goes, with its reason: the scene now shows the turns one by one and such signs in them. What the player reads does not change.
- D-315 — in *Verification*, the cloud of the scuffle leaves the things that stand in the light and the warmth, and the held weapons and things, the pictures of the spells and the signs of lasting effects join them. Its binding sentences stay.
- D-320 — one sentence: no badge stands while the camera goes back from a fight. This is not in the task's list; choice 8 needs it.
- D-711 — „An animal takes from a description what its own frames allow” becomes that it moves by a description of its own, made of its own frames. The task lists the sentence as kept; choice 1 keeps its meaning and changes who it speaks of.

Other entries:

- `scene-picture-coverage` (invariant) — actions of a fight and creatures join the resources.
- The part map — the line for the trial's picture goes, unless gone already.
- The styleguide of the browser view — the scene does not shake at blows (settlement 7), the layers without the scuffle, the camera, the badge in the return, and the list of files where the scene's times stand.
- No glossary term and no environment fact.
- Unchanged: D-415, D-622, D-710, D-425.

## Left to the maker

- The images, shifts, beats and exact lengths of every movement, within the starting values above, and how high and far a leap goes, as long as both sides stay inside the closer view.
- The colours and shapes of the weapons, spell pictures and signs, and of the new poses; how a bite held off differs from one that takes health.
- Names of files, functions, types and fields, except the data file `movements-fight.ts`, which the task names.
- The curve of the camera's move, and whether figures are set on whole pixels of the canvas while it moves or only when it stands.
- The order of the work, and how the merges with tasks 3, 7 and 8 are taken in.
- The choice among the values judged in the browser, by the ways of judging named above; a value outside what is named goes back to the orchestrator.

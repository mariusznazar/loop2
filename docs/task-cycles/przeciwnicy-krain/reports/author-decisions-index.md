# decision_index.py: index of the decisions of the log

Log: foundations/decisions.md
Listed in full: 54. Listed by heading alone: 584.

## Listed in full

### D-213 — Which file is the exemplar for saved-game code?

The exemplar for kind `saved-game` is `src/browser/sim/saved-game.ts`, and its kind guidelines are read before adding or changing a file of that kind. Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it. An error of its own code is no refusal: it leaves the load as a thrown error, which the browser view writes to the console without its text, and the saved game state on the server and the unsaved game state in the page's memory stay as they stand, while the player gets the sentence of D-96.

The load refuses a document only where it is badly formed — a key missing, foreign or not its own, a number of a wrong type or out of its range, an identifier the game's data do not hold, a reference the simulation follows that leads nowhere, a hole in a list, or a count of pieces other than the pieces in the places they stand in — and it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing. The agreement of fields of the same document with each other that reads no game data belongs to the build of the document, and a document whose fields disagree so is refused. The one exception is the refusal of a game state in which the game cannot go on, today only the Understanding without „Zawsze” or „Eksploruj” and the Understanding without any archetype, and a further such refusal takes a change of this decision.

One agreement of fields reads the data of the game, that of the reaction of a creature with the action it follows: the document is refused so where the data name that action neither as one a creature defends against nor as one that takes the defence of a creature, also where a later change of the data took the action out. A second is that of the pieces missing from a tile of a journey's world with the resources the seed puts there (D-1168): the document is refused where it counts pieces of a resource that does not lie on the tile, and loads where it counts more than the tile was made with.

A document of the current version that the load refuses goes, unless D-206 discards it whole, to the reader of D-206, which puts what it understands into a new game and names what was lost, and the page writes one line to the console with the fact, the version and the kind of the refusal and nothing of the document. The load stays as strict as above and is the last gate of every game the reader makes: a refusal there is an error of the reader's code, not of the document. The load calls nothing of the reader, and the reader checks single values with the checks of the load and holds no copy of them.

- **Scope:** simulation, browser-view, agent-workflow

### D-418 — Where do the screenshots that a task cycle of loop2 shows the human lie, and how does the description of its request embed them?

The screenshots that a task cycle shows the human lie in the public GitHub repository `mariusznazar/screenshots`, in its directory `loop2/` and in that a directory for each cycle, named as the directory of the cycle's own record, on a branch of that repository named `loop2/` and the name of that directory, never on `main`, and the description of the request embeds each as an image by a link to its file in a particular commit of that repository, with `?raw=true` appended. That repository holds only the screenshots of public products and may be cleared after a long time, and the images of old requests then stop showing. The screenshots of the predecessor game, loop, deployed at `https://kantarion.bieda.it/`, may lie there too, since that game counts as a public product.

- **Scope:** agent-workflow

### D-206 — What happens to a saved game state of another version?

A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one. A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96). The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399), which an account with the previous-save privilege can restore (D-544).

Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans, the programs assigned to the characters, the hints shown, the archetypes that left a tool (D-541), the pace, the counters of numbers and, of the camp, the minutes its campfire still burns, how many pieces of each item it leaves in the chest and the satiety and nature energy of each character. A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it, and a character is lost only where the data lack its archetype, its gear then going to the chest. In a saved game state from before the kinds of programs (D-991) every program is a map program, and the program picked for a character, or else the one it used last, is the map program assigned to it, and where no map program can be kept the game adds one empty one.

Carried with the programs are the player's functions (D-1140), a rule inside one read as a rule of a program, and a saved game state from before the functions gives none.

The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make, in which something new would never come to the player.

The judgings the browser remembers (D-441) are no part of the saved game state: a discarded saved game state takes none of them along, and the game started anew shows none of those remembered for the game discarded. A carried game, made at the moment of its carrying (D-04), shows none of them either.

The server keeps as the previous save (D-399) also the saved game state that the load refused, whatever the reason of the refusal, a saved game state loaded after a conflict (D-209) included, once it accepts the first save after the refusal (D-399); where it refuses that save, as one of a lower version than the stored saved game state (D-210), nothing moves and the refused saved game state stays the current one. The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game.

- **Scope:** simulation, browser-view, account-server

### D-416 — What does the screen Wiedza show?

The screen Wiedza shows the actions, items and creatures in the Understanding and the skill trees to read, with no level of a character and no buying, under the title „Wiedza” with one sentence of what the screen holds and the tabs „Czynności”, „Przedmioty”, „Stworzenia” and „Umiejętności” (D-276), a tab with nothing to show standing nowhere and no sentence standing for an empty screen. Under the name of each tab stands its counter, the number of its things or „{n} drzew”, and beside the name of a tab that holds a thing new since the player's last visit to the screen a dot in `discovery`.

In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf among the creatures; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab, and in a sheet sliding in from the bottom in the phone layout. The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says. A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card.

The tab „Umiejętności” holds the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser at the start of the row, as the row of a tree on the screen Postać; each entering of the screen starts with the trees folded. An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn, and under the description, in both layouts, its steps as tiles: first the value with no step of the branch bought, then each step in turn with its price and the value it gives, taken from the same data of the game from which the screen Postać writes „teraz → po kupnie”. A branch whose data give no number shows its description and its prices with no steps as tiles.

A branch of a tier above the first (D-496) also gives „od poziomu {n}”, the level of its tier from the game's data and not of the character.

The counters of the screen decline by the number, as in loop: „1 drzewo”, „3 drzewa”, „8 drzew”, „1 gałąź”, „3 gałęzie”, „1 stopień”, „3 stopnie”. The unit of each value of the steps of a branch declines by that value as on the screen Postać (D-199).

The steps of „Szybki posiłek” and „Wprawne krzesanie” write „do ” before each value above 0, as the screen Postać does (D-199).

The furnace stands among the items with base values alone.

- **Scope:** browser-view

### D-22 — Where does the simulation's randomness come from?

Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them — and the map run draws its map's layout at its start, before the first game minute, in a fixed order. A restart of a map run keeps its seed, any other map run outside an earning loop takes a new seed, and each map run of an earning loop takes its seed from a draw of the map run before it. The first map run of an earning loop, with none before it, takes a new seed, as a send of a character does.

Every random draw of a character's work at the camp comes from generators seeded by the camp seed the game state keeps for that character, one generator for each kind of draw, and moves no draw of a map run. The draw of the numbers of a piece made at the camp is a draw of that work.

The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run, so that two map runs of one seed give the same pieces and a piece made or won moves no draw of another kind.

The draw of a dodge in a fight (D-1261) is a kind of draw of its own, made anew from the seed of the map run, the minute of the attack, the round and the side that dodges, and it moves no other draw.

A judging of a program (D-439) runs on the twelve fixed seeds of a judging, the same on every map and at each judging, and takes no new seed, each of its twelve runs drawing from its own seed as a map run does.

- **Scope:** simulation

### D-71 — In what order does a game minute of a map run take effect?

Outside combat a game minute takes effect in this order: the character's body cools by the ambient temperature (D-58) and warms by what burns on its tile and by Otulina wherever the character stands, a minute of Otulina with no „Druga skóra” passing in that step, satiety falls, the nature energy of a well-fed mage comes back, up to its cap, health changes for cold and hunger or recovers, and the streak follows D-136; health at zero ends the map run in death at that point, otherwise burning loses a minute, tiles renew, the ending action takes effect, completion is checked, and a continuing run tries an eligible attack before the ordinary program pick, with an attack replacing that pick and interrupting any action still running. An „Otul” that lands in a game minute warms from the next one, as a campfire lit in it does. Worn clothing slows the cooling of the body in that step (D-58), and each worn piece bears its minute of wear in the same step, before the ending action takes effect (D-481).

In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out, the creature's blows counting against Otulina with „Druga skóra”, their result and cooldown are recorded, a creature defeated in those turns adds a beaten attack and death ends the run before completion is checked; completion is checked in the earlier combat minutes too and ends the encounter with its attack description and no turns or outcome, while a continuing run after the final combat minute picks its next ordinary action in that same minute. The loot of a creature beaten in those turns enters the backpack (D-480) before completion is checked.

Discoveries of a manual map run enter the Understanding where their cause occurs — body, ending action or attack — and the following effects and picks read that updated Understanding and program, a rule written by a discovery included, with discoveries collected once for the whole minute and the pause taken after that minute has finished.

In the step of the body outside combat a warm meal slows the cooling with the worn clothing (D-58), from the game minute after the one in which it was eaten, and one of its minutes passes in that same step. The minutes of a warm meal stand still in each game minute of combat.

Worn clothing enchanted with „ciepło” (D-58) warms the body in the step of the body, in which a minute of Otulina passes, and warms nothing in the minutes of combat, though they count among the minutes of its warmth.

A burning furnace (D-994) keeps this order as a campfire does: it warms in the step of the body, loses a minute where burning does, in combat too, and one lit in a game minute warms from the next. Its embers, 60 minutes from the moment it goes out, lose a minute in that same step in every game minute in which it does not burn.

The breastplate (D-1021) wears by blows alone and bears no minute in that step.

The satiety of those fed (D-1090) falls and their dish passes in the step in which the character's satiety falls.

On a journey the return to the camp is checked in place of completion, so a death of cold or hunger in that game minute is a death.

- **Scope:** simulation

### D-140 — How does combat go?

Combat goes in rounds, the sides exchanging one action each in a round; the needs stand still during combat, and the whole combat costs a fixed number of game minutes. Combat verbs can be carried out only in combat, and only they can be carried out in it, but for „Załóż” (D-458). A creature acts by its fixed sequence of moves (D-1240), and an attack interrupts the action under way, which is lost.

A round is an announcement and two turns: the creature announces its move, the character's turn follows and then the creature's turn, also when it was the creature that attacked. In each turn the other side reacts at once, and the reaction takes no turn of its own. A creature that the character's action beats carries out no move.

„Załóż” can be carried out in combat and out of it, and like every action it takes the one rule that a free minute or a turn of combat starts: in combat the character's turn of a round, after which the creature's turn follows as in any round, and out of combat 1 minute.

After „Zawierucha” the creature loses its next two turns and the encounter goes on.

An effect that lasts over turns (D-580) sits on the creature and counts the creature's turns from the first one after the cast, and it ends with the encounter at the latest. A burning takes health at the start of each of the creature's turns, before the creature acts, also in a turn the creature loses.

„Loses turns” is one effect, whatever brings it: it takes the creature's turns from the next one on, so that a move already announced is carried out, and it is not renewed while it lasts. In a turn it loses the creature announces nothing, and then it returns to the move that would have fallen in that turn, so that a lost turn puts the move off and does not skip it. A creature that loses its turn neither attacks nor defends in that round.

- **Scope:** simulation

### D-141 — When do combat turns take effect?

An encounter is scheduled for five game minutes after its attack minute M, with its turns resolved together in M+5 using the program as it stands then, unless the map run completes earlier as D-71 gives, and the player reads their record afterwards. During M+1 through M+5 the needs, automatic health recovery, the return of nature energy and Otulina stand still, burning and resource renewal continue and the streak grows; the turns change health in M+5. Editing the program during the encounter leaves its resolution minute, attack generator and cooldown intact, and resets solving progress as D-131 gives.

The turns take in M+5 the nature energy of the spells they carry out, each turn reading the nature energy as the turns before it in the same encounter left it, and the creature's blows count against Otulina with „Druga skóra” there. A blow that missed counts against nothing, Otulina with „Druga skóra” among it. The turns take the nature energy of the other actions of a fight that cost it in the same way (D-175).

The minutes of a warm meal (D-58) stand still during M+1 through M+5 too.

An edit of the program during the encounter leaves the draws of its dodges (D-1261) as they were.

- **Scope:** simulation · browser-view

### D-142 — When can a creature attack a map run?

An attack uses the per-game-minute chance and cooldown in its map's data, with the cooldown counted from the start of the map run and from the end of each encounter; for Las — głębiej the chance is 0.028 and the cooldown protects the full 54 minutes after either point, so the first eligible minute is 55 or E+55 after an encounter ending in E. Each eligible ordinary game minute tries its attack after the ending action's effect and the completion check, including a minute inside a longer action; an action still running is lost on an attack, while a finished action keeps its effect. The attack generator is a separate stream seeded by the map run, advanced by the eligible trials, with cooldown, active combat, death and completion leaving it as it stands, so two continuing runs on one seed meet their first attack in the same minute.

„Wytwórz” and „Opatrz” take what they use out of the backpack when they end, together with their effect, so an attack that interrupts either takes nothing.

After an encounter that „Podmuch” ended in flight the next attack may come once more than half the map's cooldown has passed since the end of that encounter, in place of the full cooldown.

- **Scope:** simulation

### D-143 — What does the first attack of a creature reveal?

The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding, and each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn. It brings the action „Załóż” and the condition „Miejsce wyposażenia” into the Understanding with them. The discovery leaves writing combat rules to the player; the game adds no rule at this attack, and later attacks of an already known creature leave time running unless the minute discovers something else.

„Zdrowie” comes with the first attack only where no gathered moss brought it before (D-121).

The first attack of any creature brings the spells „Iskra” and „Podmuch” into the Understanding as well.

With them come „Rzuć” and the condition „Czas do możliwej napaści”, which branches of the trees that enter then open (D-195).

The first attack of any creature brings the condition „Przeciwnik szykuje” (D-1242) into the Understanding as well. The first attack of any creature brings the condition „Wytrzymałość” (D-151) into the Understanding too, to every character.

- **Scope:** simulation · browser-view

### D-144 — What actions does a character use in combat?

The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage of the piece in the main hand where its weapon is kept piece by piece (D-471) and the damage the weapon's data give, 6 for the stick, where it is counted in pieces, increased by its bought branch ranks, each strike using up one blow of the weapon (D-145), „Kopnij”, which deals a base 3 damage increased by its bought branch ranks and needs neither an item nor a target, and „Odskocz”, a reaction in the creature's turn that succeeds with a chance of 70 % (D-1261), makes any blow of the creature it succeeds against miss whole and takes its cost (D-1260) also when it fails. In a round in which the creature strikes no blow the character does not dodge and pays nothing.

„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand, and that damage can end the encounter (D-146), wears no weapon (D-145) and gives no practice. „Kontra” wounds at each successful dodge; its numbers are D-498's.

A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, never below zero. The protection of the shield and of the breastplate (D-1021) is one sum taken off a blow.

In combat the character can use „Załóż — {rzecz}” (D-458) as well, which takes one of its turns, and a program swaps the weapon in the main hand by it, the strike swapping none.

The character uses „Ucisk — {rzecz}” as well, an action of combat that the bought branch Ucisk opens and that the player writes as a combat rule with a health threshold of its own, while „Opatrz” stays out of combat. „Ucisk — {rzecz}” uses up one piece of its item from a pocket of the belt, an empty pocket taking a piece from the backpack (D-457), while „Opatrz” outside combat takes its piece from the backpack. In one combat turn it gives back what „Opatrz” gives back with the same item, the bought ranks of „Mocniejszy zwój” included, never above full health, and at full health it is not carried out.

The mage uses the spells „Iskra”, „Podmuch” and „Zawierucha” in combat as well, each with no target. „Iskra” deals 12 damage, 2 more for each bought rank of „Mocniejsza iskra”; „Podmuch” ends the encounter in flight (D-146); „Zawierucha”, which the bought branch „Zawierucha” of „Rzucanie czaru Podmuch” opens, takes the creature's next two turns (D-140).

What an enchanted weapon adds, D-791 gives.

„Uderz” names the sword too (D-996).

While „gulasz” works (D-1023), „Uderz” deals 4 more damage with every weapon, and „Rzuć”, „Kopnij”, „Kontra” and the spells deal what they deal without it.

- **Scope:** simulation

### D-145 — How do the wear of a weapon and of a tool and wound dressing work today?

Every weapon loses one blow of wear with each strike it deals. The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand; the count of blows that the next sentence gives is that of a weapon counted in pieces alone, which breaks at the limit of blows the data of the item give, leaving the main hand. The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off; taking the weapon off on the screen Postać and „Załóż” leave the count as it stands, a break sets the count of its kind to zero, and a death that takes the gear (D-190) sets the count of every kind of weapon to zero.

Each finished „Zbierz — Patyk” with a hatchet in a pocket of the belt, a hit or a miss (D-66), takes one use from the hatchet it takes (D-23). The uses a hatchet has borne are a number of the piece (D-471) and last from map run to map run, and a hatchet whose borne uses reach the uses it withstands breaks and leaves its pocket.

The bought branch „Naprawa” of „Wytwarzanie broni” opens „Napraw — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife. Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear, and it is not carried out until the item has lost at least 10 blows, nor with an empty main hand, into which it takes nothing from the backpack. The blows it gives back are given to the piece the main hand holds where the item is kept piece by piece.

How a flint and a pickaxe wear, and what „Naostrz” and „Załataj” give back, D-561 and D-953 give.

„Opatrz — {rzecz}” uses up one piece of the thing, an item the data give a healing, and gives back that healing to health whatever took it — cold, hunger or a blow of combat — never above full health. It is not carried out in combat and cannot be carried out at full health, and where health is full when it ends, the piece stays in the backpack and the action ends with no effect. The health „Opatrz — {rzecz}” gives back is the healing the data give the thing, increased by the bought ranks of „Mocniejszy zwój”.

The spell „Odnów — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife, works outside combat on the piece in the main hand and gives back 4 blows of its wear. It is not carried out with no such piece in the main hand or with a piece that has lost no blow, and it waits for no number of lost blows.

„Wielka odnowa” gives back wear too, also of knives and of a shield (D-773), and a weapon thrown by „Rzuć” leaves the main hand unbroken and is lost (D-774).

- **Scope:** simulation

### D-146 — What ends an encounter?

The encounter ends immediately when either side reaches zero health: a creature at zero makes a beaten attack, and a character at zero dies of combat in the minute of the turns, before it can answer a lethal strike. The current data limits an encounter to 40 rounds, in each of which the character has an action and a defence; if both survive that limit the creature leaves and the attack remains unbeaten. A character that finds no feasible rule whose action it can carry out in combat gives up its action of that turn; every resolved encounter starts the cooldown again, and combat wounds leave the streak as it stands.

„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns.

- **Scope:** simulation

### D-147 — What record of an encounter does the player read?

From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each, and after them it gives the turns in order, followed by the encounter's result. The paragraph stands through „Wznów”, editing, a load of the saved game state and the frozen death or completion screen until another attack replaces it as the last one or „Restart” or „Zakończ” removes its map run; a completion before the turns keeps the attack description and leaves the outcome absent. At the end of the map run the same paragraph stands in the end-of-run window (D-368), in a section of its own outside „Ostatnie minuty”, and after a load of the saved game state too.

Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character. A dodge that fails reads „Unik się nie udał”, and a dodge the character's resource does not reach reads „Brak sił na unik”. At the attack the scene shows the first announcement, also in the pause after the first attack.

„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it; at another creature it reads „Walczy z” and the form of that creature's name after „z” that its data give, as „Walczy z niedźwiedziem” at the bear.

Before the turns the paragraph also gives one sentence on the creature's defence.

A creature's blow that takes no health, its whole damage taken by the protection of the character (D-144), reads in the paragraph as blocked, in the words of its move, as „{creature} gryzie: cios zablokowany” at a bite, with the creature's name and no number.

The paragraph also gives each turn of a burning (D-140) and its end: a turn of burning reads „{creature} płonie: {creature} {health}/{most}” before the creature's move or its lost turn. A turn the creature loses, whatever took it, reads „{creature} traci turę”. The last turn of a burning is closed by „{creature} gaśnie”, right after the creature's part of that turn, and not where that part ends the encounter.

A blow of „Uderz” names its weapon by the instrumental of that item's name that the items' data give (D-444), as „Mag uderza włócznią: wilk 18/24”, and a kick names no weapon.

A throw of „Rzuć” names its weapon by the same instrumental from the same data, as „Mag rzuca kamiennym nożem: niedźwiedź 46/70”.

The power of an enchanted weapon (D-791) has a sentence of its own right after the blow at which it acts, „Płomyk z broni oślepia {creature}”, „Broń podpala {creature}” or „Broń mrozi {creature}”, with the form of the creature's name that its data give, as „Broń mrozi niedźwiedzia”, while of a power that only waits the paragraph says nothing. The break of the weapon at that blow stays an entry of its own after the paragraph (D-340).

- **Scope:** simulation · browser-view

### D-148 — Where is an attacking creature pictured today?

An attacking creature appears in the encounter's text and in the scene, and the terrain drawing has no picture of it.

- **Scope:** browser-view

### D-150 — Which character skills open the current combat actions?

„Uderz — {rzecz}”, with every target, grows „Walka bronią jednoręczną”, „Kopnij” grows „Kopanie”, and „Odskocz” grows „Unik przed ciosem”, all present among the elemental mage’s predispositions. „Ucisk — {rzecz}” grows „Opatrywanie małych ran”, which stands among the elemental mage’s predispositions too. „Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” grows „Rzucanie czaru Podmuch”, and „Zawierucha”, which a branch of that tree opens, grows „Rzucanie czaru Podmuch” as well, both trees standing among the elemental mage’s predispositions.

„Żar” grows „Rzucanie czaru Żar” and „Szron” grows „Rzucanie czaru Szron”, both trees standing among the elemental mage’s predispositions.

„Rzuć — {broń}”, with every target, grows „Walka bronią jednoręczną”.

- **Scope:** simulation

### D-151 — Whose health and stamina do combat conditions compare?

The condition „Zdrowie” compares the acting side’s current health points, and „Zdrowie przeciwnika” compares its opponent’s current health points, with strict less-than comparison in the direction „poniżej” and from the number up in „co najmniej”; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively. The character chooses its rule immediately before its action, from the ordered groups and repertoire of its program, and the creature chooses nothing: it follows its sequence of moves (D-1240). Outside combat the own-health condition still reads the character’s health and the opponent-health condition is false, while ordinary world conditions keep their meaning in combat; the opponent-health condition is false outside combat in both its directions.

The condition „Wytrzymałość” compares the character's stamina (D-1260) with a number from 0 to 100 in steps of 1, 50 at first, in both directions, and holds in neither outside a fight nor for a character without stamina. A condition read in the creature's turn reads the state after the character's turn (D-1263).

- **Scope:** simulation · browser-view

### D-480 — What does a beaten attack leave to the character, and where does it go?

A beaten attack leaves the loot the data of its creature give — from each wolf 1 skin and 1 fang, from the bear 1 fur, always — as pieces of counted items, which come by themselves at the beating, with no action of the character, into the backpack in the order of the creature's row of data.

What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340).

The carcass of a beaten animal, one from each wolf and each bear and none from a fox, is a thing of its loot that comes into the backpack, after the rest of the loot, only where the frozen list „Wynieś” of the map run (D-179) names it and the backpack holds fewer of it than that list says, and otherwise stays behind. This holds for every character, the cook included. The other loot comes with no such list.

- **Scope:** simulation · browser-view

### D-580 — How do the offensive spells of the mage differ?

The offensive spells of the mage differ by the effects they leave on the creature or on the character for the number of the creature's turns the game's data give, not by their damage alone, and such an effect is a mechanism of combat that any combat action may use.

- **Scope:** simulation · browser-view

### D-582 — What do the spells „Żar” and „Szron” do in combat, and when can a spell whose effect lasts be cast again?

The mage uses the spells „Żar” and „Szron” in combat as well, each with no target: „Żar” sets the creature burning, taking a base 3 of its health a turn for a base 4 of its turns, and „Szron” makes it lose a base 1 of its turns, each increased by the bought ranks of its branches (D-140, D-581). „Żar” is not carried out while the creature burns, and neither „Szron” nor „Zawierucha” is cast while the creature loses turns, whatever took them. These numbers stand in the data of the actions (D-18).

The burning that the power of a weapon left on the creature (D-791) refuses „Żar” in the same way.

- **Scope:** simulation

### D-774 — What does „Rzuć” do with a weapon?

„Rzuć — {broń}”, an action of combat that the bought branch „Rzut bronią” opens, throws a weapon kept piece by piece, the club, the stone knife, the fang knife or the spear, and never the stick, which is counted in pieces. It deals twice the damage of the piece thrown, to which „Mocniejszy cios” adds nothing and from which the wear of the piece takes nothing. The piece is lost, whatever comes of the encounter: it goes to no backpack, to no chest and onto no tile.

The sword is a weapon kept piece by piece (D-996) and is thrown by the same rules.

The weapon flies from the main hand, and into an empty main hand it comes from the backpack in the same turn, the piece that came there first (D-457, D-474), while with another weapon in the hand the throw is not carried out, as „Uderz” is not. After the throw the main hand is empty. The multiplier stands in the data of the action (D-18).

A throw always hits: the creature does not defend against it (D-1262).

- **Scope:** simulation

### D-1240 — How does a creature act in a fight?

A creature repeats one fixed sequence of moves kept in the game's data, from its first move in every fight, with no draw and no condition. A move is an ordinary blow or a strong blow. Its blows cost the creature no stamina, so an announced blow takes nothing to carry out.

The fox has 30 health and its moves are a bite of 4, an ordinary blow, and a strong bite of 10, a strong blow; it has no defence. The wolf has 24 health and its moves are a bite of 4, an ordinary blow, and a leap of 10, a strong blow; its defence is a dodge with a chance of 30 %, and of its 30 stamina a defence costs 30 and 30 come back in a round. The bear has 66 health and its moves are a paw blow of 7 and again a paw blow of 7, both ordinary, and a crush of 24, a strong blow; its defence is a counterattack of 15, and of its 100 stamina a defence costs 100 and 50 come back in a round.

The fox is the easiest of the three and the bear the hardest.

- **Scope:** simulation

### D-1242 — What does the condition „Przeciwnik szykuje” ask about?

The condition „Przeciwnik szykuje” asks for the kind of the blow the creature announced in the round, an ordinary blow or a strong blow, or for „obronę”, which holds while the creature has the stamina to defend, and not for a particular move or creature. It is false for each of the three outside a fight and in a turn the creature loses.

„Obronę” can hold together with the kind of the blow, and the announcement holds to the end of the round.

- **Scope:** simulation · browser-view

### D-1243 — How does the player see the move a creature announces?

An announced move is shown by the pose of the creature, by a sign over its head that stands through the whole round, and by a sentence of the chronicle (D-147). Each kind of move has a coloured sign of its own, and the same sign stands at the condition „Przeciwnik szykuje” (D-1242).

Where the creature has the stamina to defend, the sign of its defence stands beside the sign of the blow, one sign for a dodge and another for a counterattack. The condition keeps the shield for its pick „obronę”, whose description says that it covers both, and a later kind of defence gets no sign of its own by that alone.

- **Scope:** browser-view

### D-1244 — What does the game carried into the fight with announced moves tell its player?

The notice above a carried game (D-96) holds one more sentence, which says that actions of a fight use up strength, that part of the animals defends against a weapon and that the condition „Przeciwnik szykuje” answers it. It is true for a player who knows a creature and whose game is older than the fight with announced moves, and it stands before the sentence of D-563.

A game carried from before that fight holds „Kopnij” wherever its programs held „Kopnij w łapę”.

- **Scope:** browser-view · simulation

### D-1245 — Which blow of a creature does the game give where it gives one?

Where the game gives one blow of a creature, on the page of a map (D-327) and among the creature's numbers that the record of a map is kept with (D-441), it is the blow of its strongest move (D-1240).

- **Scope:** browser-view · simulation

### D-1260 — What does a character pay for its actions in a fight with?

An action of a fight uses up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina. The maximum of a resource, what a fight starts with, the cost of each action and what comes back in a round stand in the game's data, and the maximum, the cost and the return are read in one place for the character and the creature. An action whose cost the resource does not reach is passed over, as any action not feasible then (D-177).

The resources come back at the end of a round, after both turns, also in a round in which the creature loses its turn.

- **Scope:** simulation

### D-1261 — What in a fight is drawn at random?

A dodge of the character and a dodge of a creature succeed with a chance in percent that the game's data give, and nothing else of a fight is drawn. Whether a dodge succeeds depends on the seed of the map run, the minute of the attack, the round and the side that dodges, and not on the program or on the draws before it.

- **Scope:** simulation

### D-1262 — What does a creature's defence stop, and what gets through it?

A creature whose data give it a defence defends in the character's turn against „Uderz” and „Kopnij” while its stamina reaches the cost of the defence, and it pays that cost for a failed dodge too, while spells and „Rzuć” always hit. A blow that a creature dodged wounds nothing, gives no practice, wears no weapon and starts no power of an enchanted weapon, and it takes its cost from the character's resource all the same. „Kopnij” provokes the defence and so takes the stamina of one defence, no counterattack answers it, and from a creature that cannot afford a defence it takes nothing.

A counterattack is a blow of the creature for the shield, the breastplate, a waiting „płomyk” and the Otulina of „Druga skóra”, the character does not dodge it, and a creature that the character's blow beats does not give it.

- **Scope:** simulation

### D-376 — What numbers does a condition on the body, the backpack, the campfire, the furnace, the tile and the next attack accept?

A condition that takes a number holds in one of two directions, „poniżej” below the number or „co najmniej” from the number up. A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number. The program check refuses a number that is no finite number, lies outside the range or off the step, and keeps a number on the step as the decimal with as many places as the step has, 36.6 and not 36.60000000000001.

„Zdrowie” and „Zdrowie przeciwnika” take the numbers D-151 gives.

A number that a stored program already holds is read by the program check as the load of a saved game state reads it (D-213), as any finite number kept as it stands, whether the load reads it or an edit leaves it as it was, an edit leaving a number as it was where the program before the edit holds that number in a condition of the same kind; a number the player writes or changes meets the range and the step above.

„Czas do możliwej napaści” takes from 1 to 240 game minutes in steps of 1, with 40 at first, and reads the game minutes left to the first minute in which the map can draw an attack (D-142), the fewest among the creatures of the map: it says when an attack becomes possible and never when one comes. It goes on holding from then until an encounter, and it holds neither in combat nor on a map with no attacks; that is its direction „poniżej”, and in „co najmniej” it holds on a map with no attacks at any number and does not hold in combat.

Where there is nothing to ask about, both directions of a condition are false: the opponent's health outside combat, the nature energy of a character that has none, and the time to a possible attack during a fight. No burning campfire is 0 minutes of burning, so „Czas palenia ogniska” then holds „poniżej” every number above 0 and „co najmniej” no number above 0.

„Czas palenia pieca” takes the range, the step and the first number of „Czas palenia ogniska”, and a furnace that does not burn, or a map with none, is 0 minutes of burning for it (D-994).

„Wolne miejsca w plecaku” reads the free places of the backpack under its cap, which what the character wears on the back raises (D-64), and never reads below 0. „Zapas” counts pieces. A full backpack is written as „Wolne miejsca w plecaku poniżej 1”, and no condition asks for a full backpack alone.

Every character has „Działanie potrawy”: 0 to 240 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works.

For „Sytość podopiecznych” D-1095 gives what it reads.

- **Scope:** simulation · browser-view

### D-1264 — How does the player see what each side has left in a fight?

In the minutes of a fight the stamina of a character that fights with it stands in the body row beside health and leaves it with the fight, and right under the body row stand the health of the creature and, where it has a defence, its stamina. The stamina of the creature is in the same unit as the character's, its bar full at its own maximum, and the values of both sides follow the turn the scene shows.

The cell „Wytrzymałość” stands after health with its whole number and a bar full at the maximum, with no note and no alarm. A click on it opens its explanation, which says what an action costs and what comes back in a round, with the numbers of the game's data, and it opens and closes as the explanations of D-450 do.

- **Scope:** browser-view

### D-830 — What does the scene show of a fight?

Through the minutes of a fight the scene shows its real turns one after another: each strike, kick, dodge, spell and other action the character's program picked and each action of the creature, in the order the encounter gives them and with their outcome. It reads them from a function of the simulation that gives, at the attack, the turns the fight resolves to with the program as it stands, computed anew after every change of the program, and it invents no blow; the turns take effect when D-141 says.

An attack whose end lies farther ahead than a fight lasts, which only a saved game state changed by hand holds (D-386), gets no turns from that function.

A turn lasts 1 second at the pace 1× and as many times less as the pace is faster, two turns a round, and a turn too short to show is passed over. The clock on the screen slows where the turns need more time than the minutes of the fight give, and goes at its ordinary pace where they need less.

When time goes on after a change of the program in a fight, the scene goes back to the first turn that changed and shows the rest from it, or goes on without going back where that turn's time has not yet begun, and it shows the turns still to come at their full length. After a load in a fight, or a return to the screen of the map run, it enters the turn that answers to the part of the fight that has passed.

- **Scope:** browser-view · simulation

### D-1160 — What world does a journey go through?

The world of a journey is made of hexagonal tiles as a game map is, has no bounds and comes into being as the character goes, by rules the player can foresee and with chances of what lies there that change on the way. Every start of a journey draws a new world, a „Restart” included.

- **Scope:** simulation

### D-1161 — Whose are the lands of a journey?

A land is a pattern in the game's data: the bounds of the ambient temperature, of the chance, the stock and the time of renewal of each resource, together with the skills it suppresses. A tile of a journey draws its numbers within the bounds of its land, and the numbers of each game map of a land keep within them, so a change of the land holds for the maps and the journeys alike.

The lands of a journey are Las, in which it starts, Pustkowie and Martwa strefa, and they alternate on the way.

- **Scope:** simulation

### D-1162 — What grows harder with the distance from the camp?

The farther from the camp, the nearer to the hard end of the bounds of its land the numbers of a tile are drawn, while the rules of the land stay the same.

- **Scope:** simulation

### D-1163 — Which lands lie beside each other in the world of a journey?

Two touching tiles of different patches of a journey's world are always of different lands, and the camp lies in the middle of a patch of Las.

- **Scope:** simulation

### D-1164 — What of a game map keeps within the bounds of its land, and what renews on a journey?

A game map of a land keeps within the bounds of the land in the numbers it gives alone, so a resource that does not renew on a map is allowed there, while on a journey every resource renews.

- **Scope:** simulation

### D-1340 — Which skills does a game map of a land suppress?

A game map of a land suppresses every character skill its land suppresses, and it may suppress others of its own, which neither its land nor a journey takes over.

- **Scope:** simulation

### D-1165 — From which part of its land's bounds does a tile of a journey draw its numbers?

A tile of a journey draws each of its numbers from a half of the bounds of its land that moves evenly with the distance from the camp, from the easier half at the camp to the harder half at 40 tiles and beyond, and no number ever leaves the bounds.

- **Scope:** simulation

### D-1166 — How are distance and the way counted in the world of a journey?

The distance between two tiles of a journey's world is the fewest steps between them, and a way on a journey leads over unrevealed tiles too.

The way of „Idź” and of „Idź — ognisko” on a journey passes the tile of the camp by over its whole length where a way as short does so, and where every shortest way leads through the camp, the character enters it and the journey ends. Of equally near goals the character takes the one it can reach without entering the camp, and only then the one of the smaller row and, in one row, of the smaller column. The same order of rows and columns settles which of equally near tiles „Wyczuj” reveals and „Przywołaj” takes from, since a journey has no list of tiles.

- **Scope:** simulation

### D-1167 — What lies on the camp tile of a journey?

Nothing to gather lies on the camp tile of a journey.

- **Scope:** simulation

### D-1168 — What does the saved form of a journey's world hold?

The saved form of a journey's world holds its seed, its revealed tiles and the state of those alone from which something is missing, and the rest is made again from the seed.

- **Scope:** simulation

### D-1169 — Where do the lands lie from one world of a journey to another?

The patches of a journey's world are turned around the camp by an angle drawn from its seed, one of many more than the six that turn their lattice onto itself, so that the lands lie elsewhere from one world to another.

- **Scope:** simulation

### D-1220 — Where does the list of rules stand in the window once the editing of a rule or a rule group closes?

Once the player closes an editing, the list stands in the window where the player last saw it, that is, where it stood as the editing opened, and after „Kopiuj regułę”, which opens the editing of the copy at once, where it stood as the first of these editings opened. Where the row or the header that takes the focus, or the place of a deleted rule or rule group, does not stand there whole under the bars held at the top of the window, the list scrolls so that it stands in the middle of the window, the part those bars cover left out. It is so at every way the player closes the editing, a deletion, „Kopiuj z regułami”, „Zrób z tego funkcję” and „Rozwiń na reguły” among them, on Programy and on the screen of a map run, in the rules of a function and in both layouts.

- **Scope:** browser-view

### D-1221 — How does the list of rules show what the editing has just changed?

As the player closes an editing, the rule or the rule group created or changed in it has for about a second a frame in `accent` inside its edge, two pixels thick, which fades, moves nothing in the list and leaves the background and the bar of the state in sight. The frame stands in the row of a rule and in the header of a rule group, and for a rule in a folded group in the header of that group. A rule added, a copy and a group made a function have it with no other change too, the original of a copy only where it was changed, and after „Rozwiń na reguły” every rule that took the place of the one unfolded.

Where the player deleted the rule or the rule group in its editing, a line of the same colour, thickness and time stands in its place, thicker than the line between two rows, at the start and the end of the list too, above „Pusta grupa — przepuszcza dalej.” in a group left empty and under the header of a folded group, and the rows beside it have no frame.

An editing that closes with the rule or the group as it was as it opened marks nothing, one with a change made and undone among them. Under the system's setting for reduced motion the frame and the line stand as long and go at once, with no fading.

- **Scope:** browser-view

### D-1450 — What does the notice above a carried game say of a journey?

Where a journey went on, the notice of D-96 holds „Podróż zakończyła się bezpiecznym powrotem do obozu.”, right after the place of „Trwające wyprawy i pętle zostały zakończone.”, which stands only where a map run or an earning loop went on. The program kept from the copy of a journey (D-546) has a sentence of its own, „Niezapisane zmiany z podróży zapisano jako program „{name}”.”, after that of the program kept from a map run.

- **Scope:** browser-view

### D-1451 — What does a reset do with a journey, and what does it say of it?

„Mapy” of a reset (D-402) closes a journey as D-546 gives, „Postacie” takes it with its character and backpack, and „Skrzynka” and „Programy” alone leave it going on, after „Programy” with its own copy of the program. „Wszystko” gives a new game with no journey.

Where „Mapy” or „Postacie” is ticked and a journey goes on, the window says „Trwająca podróż się zakończy.”, and of the unsaved changes of its copy, one that ended included, it says what it says of those of a map run, with „podróży” in place of „wyprawy”. The sentence above the game after the reset names the program kept from a journey, „Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany z podróży zapisano jako program „{name}”.”, and where one is kept from a map run too, both: „Poprzednia gra czeka jako poprzedni zapis, a niezapisane zmiany zapisano jako programy „{name}” i „{name}”.”, that of the map run first.

- **Scope:** simulation · browser-view

### D-1470 — From where does the player send a character on a journey, and what does the card leave out?

Once the journeys are open (D-1471), the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż”, and while there is a journey, to its screen.

The card holds no judging of a program, no earning loop, no line of the practice and no list of the rules the character will not carry out.

- **Scope:** browser-view

### D-1471 — When can a character go on a journey, and which lands stand in it?

A character can go on a journey once the map „Las — głębiej” is solved, and every land stands in the world from the first journey, a land whose map the player has not solved included. The character may take along all that its backpack holds, and the trip plan works as on a game map.

- **Scope:** simulation · browser-view

### D-1472 — How does the player get back to a journey, and what does the line of its character say?

Outside the screen of a journey the menu bar holds a link of the journey's own to that screen, beside the link to a map run (D-280).

The line that says what a character does (D-447) names, for a character on a journey, the land it is in and the minute of the journey.

- **Scope:** browser-view

### D-1473 — How is the screen of a journey laid out?

The screen of a journey is laid out as the screen of a map run (D-311), and in the place of the bar of the solving condition stand the land of the character's tile and the distance of that tile from the camp.

- **Scope:** browser-view

### D-1474 — Which screen opens after signing in when the saved game state holds a journey?

Where D-96 leads after signing in, and after a reload at an address with no fragment, to Siedziba or to a manual map run, a saved game state that holds a journey and no manual map run leads to the screen of the journey.

- **Scope:** browser-view

### D-1475 — Which rules of a journey does the program editor mark as not going to fire?

In a journey the program editor marks a program rule that surely will not start as it does in a map run (D-305), but for two reasons alone: the conditions of the rule and of its rule group can never hold together, or a rule „Wędruj” above it always wins.

The marks of a journey are kept with the journey, apart from those of a map run, and go with it at „Zakończ”. None of them stands on the screen Programy.

- **Scope:** simulation · browser-view

### D-1476 — What does the drawing of the map of a journey show?

The drawing of the map of a journey holds the revealed tiles, one ring of unrevealed tiles around them and the tile the character is on, however far from those. That tile stays unrevealed, and the drawing is as large as holds every tile it draws, that of the camp among them.

- **Scope:** browser-view

## Listed by heading alone

- D-03 — How is the browser view built?
- D-04 — What is the game built with?
- D-06 — How are the browser and server built together?
- D-07 — How is the work of the game split between the server and the browser?
- D-18 — Where does the game's content live?
- D-263 — Which tool bundles the browser's code?
- D-266 — Where does the output of the browser's compilation stand?
- D-532 — Which memories outside the game state does the browser view draw the game from?
- D-550 — What draws the scene of a map run?
- D-28 — Which coding-guideline discipline does loop2 adopt?
- D-29 — Which rules check TypeScript and JavaScript?
- D-30 — Which Python rules block a change?
- D-31 — Which Bash rules block a change?
- D-32 — How is web code formatted?
- D-34 — Which file is the exemplar for content data?
- D-35 — Which file is the exemplar for simulation modules?
- D-36 — Which file is the exemplar for browser modules?
- D-117 — Which file is the exemplar for a browser API client?
- D-351 — How does loop2 keep the imports of its parts within the dependencies its part map allows?
- D-362 — How does loop2 point to places outside the repository that its readers cannot reach?
- D-393 — What keeps the simulation from using names outside the JavaScript language?
- D-394 — Does the simulation keep `actionFeasible`, which the game does not call?
- D-425 — How large may a function and a file of the code be?
- D-433 — How is Python formatted?
- D-434 — How are the Bash scripts formatted?
- D-1040 — May the files of loop2's simulation depend on each other in a circle?
- D-1070 — What happens where a new action or condition has no entry in a common place of the simulation's rules?
- D-73 — Which testing discipline does loop2 adopt?
- D-74 — When are tests on generated inputs considered?
- D-75 — When are complete player journeys tested in a real browser?
- D-76 — When do fonts and the preview server gain refusal tests?
- D-77 — How are tests selected and limited as a whole?
- D-78 — How is one test case shaped?
- D-79 — How is the npm registry response contract checked?
- D-81 — At which levels do loop2 tests stand?
- D-82 — Which product documents supply test expectations?
- D-83 — Where are tests written and how do they enter the gate?
- D-84 — Which real mechanisms do new or changed tests exercise?
- D-85 — Which cases are the exemplars of the test levels?
- D-87 — When are whole-screen pixel comparisons used?
- D-88 — How are real browser events, focus and SVG checked?
- D-89 — Who revisits a deliberate testing exclusion?
- D-432 — Where does the knowledge of a test that fails at random with no cause found stand?
- D-554 — How is the scene checked?
- D-94 — Where does loop2 use a mutation testing tool?
- D-95 — When is the mutation testing tool removed?
- D-264 — What does a test of a screen built with React run on?
- D-268 — What keeps a test on a document imitation from taking the machine's memory?
- D-417 — How does an agent operate the game as a player does?
- D-252 — How does loop2 write its failures to its logs, and what does it log?
- D-253 — Which processes of loop2 have a last-resort handler of their own?
- D-347 — How does an agent learn what went wrong in the game running in the browser?
- D-356 — How does the operator learn that the running game failed?
- D-101 — How long do independent browser sessions last?
- D-102 — How are account attempts limited?
- D-104 — Which request origin and body may change account state?
- D-108 — What public address do the game and account server share?
- D-109 — What identity authorizes an account request?
- D-138 — How is a player's login kept between requests?
- D-139 — What does the login of a blocked account tell the player?
- D-160 — What does an emailed link of a blocked account do?
- D-202 — Who can create and use a player account?
- D-410 — What is the role of an account, who gives it and where does the server read it?
- D-96 — What does a player see before and after signing in?
- D-97 — What does the player's logout do?
- D-98 — Which player passwords are accepted?
- D-99 — How are player email addresses compared and checked?
- D-100 — What do duplicate registration and failed login tell the player?
- D-259 — Which state does the login card open on, and what stands above its fields in each state?
- D-260 — What does the switch of the login card do to what the visitor typed?
- D-261 — Where does the page's one sentence stand on the login card?
- D-262 — What stands on the screen of the login card, and where do the waiting screens stand?
- D-278 — Where does the login card stand in the height of the window?
- D-381 — How does the page open, focus and close the login card, and what does the card do while a form waits?
- D-152 — How does a player sign in and reset a forgotten password?
- D-156 — How does an emailed link confirm a player's email address?
- D-157 — What does a signed-in player see of an unconfirmed address, and who may ask for another confirmation message?
- D-159 — Can an account's email address change?
- D-222 — What does a request for a password-reset link answer?
- D-224 — What form does a password-reset link take?
- D-225 — What does the form „Ustaw nowe hasło” hold, and how does it end?
- D-352 — What does a page whose game is open do when the fragment of an emailed link appears in its address?
- D-203 — What happens to unsaved progress when a session expires?
- D-204 — How does the browser exchange saved game states with the server?
- D-207 — When does the game save the game state on the server?
- D-208 — What does the player see of saving the game state?
- D-209 — Which browser's save of the game state does the server accept?
- D-210 — What does the server do with a save of the game state whose version differs from the one it holds?
- D-211 — What does the player see when a save of the game state finds no session?
- D-212 — How do a manual map run and a journey come back from a loaded saved game state?
- D-386 — Which game states does the load of a saved game state admit?
- D-399 — Which saved game state does the server keep beside the current one?
- D-400 — What is the previous-save privilege and who gives it?
- D-402 — How does an account with the privilege start the game anew, in whole or in part?
- D-1011 — What does a reset of the game do to the camp?
- D-544 — How does an account with the privilege bring its previous save back?
- D-545 — When does a carried character lose the branches it bought?
- D-546 — What becomes of the map run, the journey and the loops of a game that is carried or reset?
- D-548 — What does the carrying of a saved game state add to what the player and a character know?
- D-549 — Where does the name of an element that left the game's data stay?
- D-563 — What does a player read of the making the mage gives up when a game is carried?
- D-265 — What form does a shared control of the browser view have?
- D-267 — What keeps the rules of hooks and of effects in the browser view's code?
- D-269 — Does the kitchen-sink page hold React?
- D-270 — Which libraries built on React may the browser view take?
- D-280 — Which screens does the game have, and how does the player move between them?
- D-281 — How does an address name a screen?
- D-282 — What do the screens leave room for from the start?
- D-285 — How does the menu „Konto” open and close?
- D-286 — How long does the page's sentence stand above the game?
- D-323 — What does the game do, and what does the player read, after an error that no code of the game handled?
- D-395 — What does a shared control of the browser view know of the screens that use it?
- D-407 — Does the browser view keep a React root for each screen, and where does its state live?
- D-408 — What does a new screen of the game add, and where?
- D-411 — What does the screen of the list of accounts show, and how does it run the four operations?
- D-421 — Which stylesheets does the browser view have, and what does each hold?
- D-445 — How does the figure of a character stand on the screen Postać?
- D-446 — What does the screen Postać show of a character in its header card, and what stands under that card?
- D-447 — What does the screen Postać say of what the character does now?
- D-1028 — What does „W obozie” say of a working dish?
- D-531 — How does the game tell what is new on the screen Wiedza?
- D-534 — How does the screen Wiedza show a skill tree and a card that is new, and which tab does it open on?
- D-27 — Where do the game's icons come from?
- D-38 — Which styleguide discipline does loop2 adopt for the browser view?
- D-39 — What do the signal colours of the browser view mean?
- D-40 — What do the neutral roles of the browser view mean?
- D-41 — What do the roles of the terrain grid and of keyboard focus mean?
- D-42 — Which accessibility requirements does the browser view keep?
- D-43 — What counts in the browser view as a value written in place of a design token?
- D-44 — Which controls do the screens of the browser view build on?
- D-45 — Where does the browser view's kitchen-sink page stand?
- D-46 — Which fonts does the browser view use, and where do they come from?
- D-47 — Which elements of the browser view are controls, and how does their focus show?
- D-48 — How are the design tokens of the browser view named?
- D-271 — Where do the scene's pictures come from?
- D-272 — Where may a picture of the game stand?
- D-273 — How are the files of `assets/sprites/` checked when a build takes them?
- D-274 — What do the three levels of a button look like, and which button takes which?
- D-275 — Which actions of the browser view stand as text rather than as buttons?
- D-276 — What is a tab of the browser view, and which sections stand in tabs?
- D-277 — How does the menu bar show where the player is?
- D-279 — What colour does a frame or a bar that sets a text apart take?
- D-396 — In which browsers and from which window size does the game have to work?
- D-499 — What does the accent of the browser view mean?
- D-500 — What folds and unfolds a part of a screen of the browser view?
- D-501 — Which shared controls besides the button, the fields and the pick cell do the screens build on?
- D-507 — Which buttons of the browser view are destructive?
- D-508 — Which sentences about a shared control of the browser view stay in a decision for the whole browser view, and which stand in the decision of one place?
- D-514 — What do the buttons of the forms, of „Wyślij ponownie” and of the controls of the saved game read while they wait for the server?
- D-535 — What is the tile of a thing of the browser view?
- D-539 — Where do the layers of a joined sprite lie, and what joins them?
- D-600 — What is the drawings page, and what does it show?
- D-601 — Where do the variants of a drawing wait, and when do they go?
- D-931 — How long may the styleguide of the browser view be?
- D-1060 — May two things the game shows share one picture?
- D-21 — How does time pass in a map run the player starts?
- D-24 — What is a game map made of?
- D-55 — How many manual map runs go on at a time?
- D-129 — How long does the pace the player picks stay?
- D-130 — Where does the player pick the pace, and with which control?
- D-131 — Which changes of the program a map run carries out reset its solving progress?
- D-132 — What does the screen show, and what can the player do, after a completion?
- D-133 — Where does the player see a map run's streak and a map's solving condition?
- D-134 — Where does the player see that a map is solved?
- D-135 — Does the game show the longest streak of a map run?
- D-136 — How is a map solved, and what opens the next one?
- D-149 — When does the game offer a map opened by another map, and what does the screen Mapy show of it before?
- D-214 — By which moment's state is a manual map run judged for what it pays and returns?
- D-215 — Where does the player read that a manual run of a map its character completed pays no practice?
- D-388 — What numbers do the maps Las and Las — głębiej have?
- D-397 — Which map does a new game open on?
- D-398 — What numbers does the map Skraj lasu have?
- D-404 — What does the first pass of a new account on Skraj lasu have to reach?
- D-438 — May the progression require the player's absence?
- D-448 — How may a map differ from the map that opens it?
- D-449 — Which numbers of a map are requirements of the game?
- D-464 — How does a rung stand in the game's data?
- D-465 — What is a rung named?
- D-466 — Where does a new map stand in the order of the game maps' data?
- D-485 — How many rungs does a line of rungs have that grows from a wall or from a map with a new rule?
- D-993 — Where does a furnace stand on a map, and when does the player see it?
- D-997 — Does a map with a furnace ask for more than the thing made at it?
- D-1029 — What sets the ambient temperature of a map?
- D-1090 — Where do those whom the character feeds on a map stand, and what do they need?
- D-1291 — Does a map that asks for a dish say so?
- D-1330 — What opens „Las — wykrot”, and what does its goal ask for?
- D-51 — What team does a new game start with?
- D-52 — What name and what archetype does the player give a character?
- D-54 — In what order do the characters of the team stand?
- D-56 — How does the game state tell one character from another?
- D-57 — In what unit does a character's warmth stand?
- D-58 — What cools a character's body?
- D-59 — How far do warming and eating raise a character's warmth and satiety?
- D-60 — When does a character lose and regain health?
- D-61 — When does a character die, and of what?
- D-62 — What does the screen show, and what can the player do, after a character's death?
- D-190 — What does a character's death take?
- D-216 — Where does the player read what a death took and what a completion returned?
- D-217 — What does the game show of a character's resurrection?
- D-218 — How does the headquarters show a character's generation number?
- D-219 — Whose clock counts the renewal of a resurrection?
- D-220 — What generation number and resurrection does a new character have?
- D-221 — When is a character's death settled?
- D-387 — What numbers do the body, the gathering, the campfire and eating have?
- D-1005 — In what state of body does a character enter a map run?
- D-1010 — With what satiety and nature energy does a character come back to the camp?
- D-63 — How does a character light a campfire or a thing to light?
- D-64 — What does the backpack's cap count, and what sets its height?
- D-65 — What does a full backpack do to gathering?
- D-66 — What does a missed gathering do?
- D-67 — How does a tile's stock renew?
- D-68 — What becomes of a campfire that burns out?
- D-69 — How much does feeding add to a burning campfire?
- D-70 — How does the browser view show a campfire?
- D-72 — Where does a character craft a campfire and light a thing to light?
- D-373 — How does the flame of the campfire show how long the fire has left?
- D-444 — How do the game's data tell an item from a resource?
- D-484 — What does „Wyrzuć — {rzecz}” do?
- D-560 — How does a character with no nature energy light a fire?
- D-1016 — What does the mage's lantern give, and what uses it up?
- D-953 — How does the character take ore from the rock, and what does it cost?
- D-994 — How is a furnace lit and kept, and what does work at it ask for?
- D-1023 — How does one dish differ from another?
- D-1024 — What fire does a cooking need?
- D-1025 — How are dishes counted, and do they hold numbers of their own?
- D-1310 — Who eats raw meat, and what is done with it?
- D-1311 — How many kinds of meat are there?
- D-1313 — What does the dressing of a carcass need, and what does an attack do to it?
- D-1091 — Whom does „Nakarm” feed, and what does a portion do?
- D-175 — What does a mage pay for with nature energy?
- D-176 — With how much nature energy does a mage start a map run?
- D-177 — What does too little of a resource do to an action?
- D-178 — What does the body row show of a mage's nature energy?
- D-191 — How does a character skill grow?
- D-192 — What describes a character?
- D-193 — When and how much practice does an action add?
- D-194 — When does a manual map run pay its practice to its character?
- D-195 — When does a character skill tree become known?
- D-196 — Which branch actions does the program editor offer outside a map run?
- D-197 — What does the gathering branch Obchód do?
- D-198 — What does the exploration branch Zwiad do?
- D-199 — What does the screen Postać show of character skills?
- D-200 — Where does the player buy a branch rank, and when does it act?
- D-201 — What does the map-run view show of its practice?
- D-374 — How short can an action shortened by bought branches or a tool be?
- D-377 — How fast does a mage's nature energy come back?
- D-378 — Can a program of the closed lists solve Las?
- D-379 — What are the effects and prices of the branches of the character skills, apart from those that D-497, D-498, D-562, D-581, D-772, D-793 and D-995 give?
- D-479 — Which character skill do the making and the use of an item grow?
- D-489 — Whose first completion of a map pays practice?
- D-492 — Can the player take back a bought rank of a branch?
- D-493 — Do the points of a character skill buy its whole tree?
- D-494 — Which branches of its tree may a character buy?
- D-495 — What are the curves of practice of the character skills?
- D-496 — At which level of its skill does the tier of each branch open?
- D-497 — What do the branches that make Płomyk, Iskra, Podmuch, Zawierucha, Wyczucie, Szron and enchanting cheaper give, and at what prices?
- D-498 — What do „Podcięcie” and „Kontra” give, and at what prices?
- D-513 — How does the bar of the practice of a tree on the screen Postać apply the roles of the browser view?
- D-562 — What do the branches of the craftsman's trees of making and of lighting give, and at what prices?
- D-581 — What do the branches of „Rzucanie czaru Żar” and „Rzucanie czaru Szron” give, and at what prices, apart from „Tańszy szron”?
- D-770 — Does every tree of a character skill have a branch that is no number?
- D-772 — What do the branches that are no number give in the six trees, and at what prices?
- D-773 — What does „Wielka odnowa” mend, and at what price?
- D-775 — What does „Przywołaj” bring, from where and at what price?
- D-790 — Who enchants a piece of an item?
- D-793 — What do the branches of „Zaklinanie przedmiotów” give, and at what prices, apart from „Tańsze zaklinanie”?
- D-954 — What do the branches of „Wydobycie” give, at what prices, and what does „Rozłup” do?
- D-995 — What does the tree „Praca przy piecu” give, and at what prices?
- D-1026 — What does the tree „Gotowanie” give, and at what prices?
- D-1312 — What does the tree „Oprawianie” give, and at what prices?
- D-118 — When does the player learn what the world holds?
- D-119 — Whose is the knowledge of the world, and what may a character use of it?
- D-120 — What does an archetype open to a character?
- D-121 — What brings each action, item and condition of the first maps into the Understanding?
- D-122 — What does a map run do, and what does the player see, when something is discovered?
- D-123 — What does the game write into the program at a discovery?
- D-124 — What does „+ reguła” do?
- D-125 — What do the body row, the backpack, the list of revealed tiles and the drawing of the game map show of what is not yet discovered?
- D-128 — Where does what reveals an action, an item, a condition or a creature stand?
- D-312 — How does the band of a discovery name the program rule the game wrote?
- D-487 — What does the description of a thing say, and from what does the game tell where an item comes from?
- D-541 — How does an archetype come into the game?
- D-542 — Where does the player meet an archetype?
- D-543 — What does the tile on which an archetype's figure stands show on the drawing of the map?
- D-958 — What brings the ore, extraction and its things into the Understanding?
- D-1006 — When does the player learn a recipe of a dish?
- D-998 — What does a furnace bring into the Understanding?
- D-1017 — What does the meeting of the cook bring into the Understanding?
- D-1093 — What do those fed on a map bring into the Understanding?
- D-1110 — What does the meeting of the craftsman bring into the Understanding?
- D-20 — What interrupts the character's action in progress?
- D-23 — How does a character act by its program?
- D-25 — How does a character move?
- D-26 — How does a program point at things of the world?
- D-90 — Where do the program rules of a program belong?
- D-91 — What program does a new game start with?
- D-92 — What counts as one firing of a program rule?
- D-93 — What does a program rule show the player?
- D-126 — What does the simulation do with a program rule outside the character's repertoire?
- D-127 — What does the simulation do with a rule group whose condition lies outside the character's repertoire?
- D-375 — Where does „Wędruj” go, and how does it draw?
- D-380 — Which reason does a refused action name before another?
- D-443 — How does an action name what it acts on?
- D-491 — How does a program rule join several conditions?
- D-547 — What becomes of an element of a program that the game no longer has?
- D-992 — Which actions and conditions does a camp program hold?
- D-1095 — What does the condition „Sytość podopiecznych” read, and which numbers does it take?
- D-1263 — How does one program answer both turns of a round?
- D-1230 — Where does „Idź” with several things lead?
- D-1231 — Which actions of a program rule take several things?
- D-164 — Who owns a program?
- D-165 — How does the game state tell one program from another?
- D-166 — Where does the player see the player's programs and pick the one to edit?
- D-167 — What can the player do with the list of programs?
- D-168 — What becomes of a map run whose copy's program the player deletes?
- D-169 — How is a program named?
- D-170 — Which programs are assigned to a character, and where does the player assign them?
- D-171 — How does the program panel show the copy and its unsaved changes?
- D-172 — How does the game announce a save of the copy over a program that changed?
- D-173 — What can the player do with the copy after a map run ends?
- D-174 — How does the player switch the character to another program during a map run?
- D-384 — Which program does the program panel show when the one it showed is gone?
- D-442 — How does the game state count the changes of a program's content?
- D-990 — Which resources that the map of the map run lacks may an edit of the copy name?
- D-991 — What kinds of programs are there, and what does the player use each for?
- D-1140 — What is a function?
- D-1141 — What does a use of a function in a program rule do?
- D-1142 — What does „Zrób z tego funkcję” do?
- D-1143 — What does „Rozwiń na reguły” do?
- D-1144 — When can a function not be deleted?
- D-1145 — What becomes of a changed function at a save as a new program?
- D-1146 — What kinds of functions are there?
- D-1147 — How does a rule with a function show during a map run?
- D-1370 — Does what happens in a map run change the height of a rule's row?
- D-1371 — Where does the reason a rule cannot start stand?
- D-1372 — Where in the row of a rule do the plaques „teraz” and „potem” stand?
- D-1373 — What does the folded row of a function say of its rules during a map run?
- D-1148 — Where does the player see and change the functions?
- D-1149 — From when does the player see „Zrób z tego funkcję”?
- D-1150 — What becomes of the functions at „Zacznij od nowa”?
- D-1200 — What is a variable of a function?
- D-1201 — With what values does a new use of a function begin?
- D-1202 — What happens where the thing of a use does not fit a rule of the function?
- D-1203 — How does a variable come into a rule of a function in its editing?
- D-1204 — How does a finished function gain and lose variables?
- D-1205 — In which conditions may one variable that is a number stand?
- D-1206 — What may the player pick as the value of a variable?
- D-1207 — How does the player choose what becomes a variable?
- D-1208 — How do a variable and a place that can become one look in the rules?
- D-1209 — What does the reader of an older saved game state carry of the variables of a function?
- D-50 — Whose is the chest?
- D-179 — How do items go into a map run and out of it?
- D-180 — Where does the player arrange the trip plan?
- D-181 — Which entries does a trip list accept?
- D-182 — What trip plan does a new program hold?
- D-183 — What happens to carried items when the player stops a run or completes with items outside its plan?
- D-184 — How does the headquarters show the chest's capacity?
- D-185 — Where does the player read what completion deposited?
- D-186 — What does the running map show of the frozen bring plan?
- D-187 — How does a map cap equipment and loot?
- D-188 — Where does the player learn that a map cuts the trip plan?
- D-189 — What pays, and what takes from the chest?
- D-307 — What does the line of an empty trip plan say?
- D-983 — How does the player throw counted items out of the chest of Siedziba?
- D-984 — How does the player throw a piece with numbers of its own out of the chest of Siedziba?
- D-985 — When may the player throw things out of the chest?
- D-1092 — May food from the chest go into a map that asks for feeding?
- D-1290 — Which food goes from the chest into a map that asks for a dish?
- D-239 — How fast does the earning loop go?
- D-240 — When and how is the time away computed?
- D-241 — How does the game state hold earning loops?
- D-242 — Which clock drives an earning loop?
- D-243 — How does the player start an earning loop?
- D-244 — What does the player see of an earning loop?
- D-245 — What does „Zatrzymaj” do?
- D-246 — What does the player read after being away?
- D-247 — When is time away computed, and how much?
- D-248 — What is the save time?
- D-249 — What does a map run of an earning loop discover?
- D-250 — What does a pause or an end screen hold?
- D-409 — Where does an act of the player that depends on time catch up the time?
- D-490 — On which maps may a character run an earning loop?
- D-1002 — How fast does time pass at the camp?
- D-1003 — Does work at the camp pay practice?
- D-1004 — What does a character at the camp do, and what stops its work?
- D-1007 — How long does fuel burn in the campfire of the camp, and when does nature energy come back there?
- D-1008 — What may work at the camp take from the chest?
- D-1009 — What does the report after being away say of the work at the camp?
- D-288 — How does the player write a program rule?
- D-292 — How does the program editor number rule groups and program rules?
- D-293 — What time of an action does the program editor show?
- D-294 — Where does the program editor keep which rule groups are folded?
- D-295 — What does a folded rule group show, and where does a rule dropped on it land?
- D-296 — Where does the player change and delete a rule group?
- D-297 — What moves a program rule across the edge of its rule group?
- D-298 — How does the player fold and unfold every rule group at once?
- D-300 — What does the program editor show beside a condition?
- D-301 — What does an empty rule group say?
- D-303 — Does deleting a program rule or a rule group ask first?
- D-304 — Where does the player add a rule group?
- D-305 — Does the program editor mark a program rule that does not fire?
- D-423 — Which item and number does the condition „Zapas” start with in the program editor?
- D-510 — What colours does the state bar of a program rule and of a rule group take in the program editor?
- D-516 — Which controls does a list of a condition hold in the editing of a rule, and of which shared controls are they made?
- D-811 — How does the program editor set apart the two rules an explanation of the mark speaks of?
- D-987 — How does the player copy a program rule or a rule group?
- D-1315 — When does a rule „Opraw” get the mark of a rule that does not start?
- D-289 — What does the rule panel show greyed, and with which reason?
- D-290 — How does the pick of the rule panel group its cells?
- D-291 — Which icon stands for an action?
- D-299 — Does the pick of the rule panel hold a search or a row of recent picks?
- D-302 — What does the rule panel of the copy say of the streak?
- D-306 — How does the rule panel take the player through a rule?
- D-308 — What state does a program rule show during a map run?
- D-309 — What do the signs of a program rule show in the minutes of an attack?
- D-310 — How does a program rule that cannot start name its reason?
- D-350 — How does the editing of a rule meet the folding of the rule group of its rule?
- D-363 — Where does the player read what an action costs?
- D-486 — How does the player read what the colours of a program's rules mean and what an action, a condition and an item are before picking one?
- D-988 — When does a condition suggest the action of a program rule?
- D-989 — Which actions may a condition write into a rule by itself?
- D-999 — What price do the actions at a furnace show?
- D-1018 — How does the pick of a thing in the rule panel group the things?
- D-1111 — Does the price of the lighting with a lantern name the use of the lantern?
- D-1232 — How does the player pick the things of „Idź”?
- D-53 — Where does the player send a character from, and where do the buttons that end a map run lead?
- D-325 — What does the screen Mapy show?
- D-326 — What does the game say before an earning loop that earns nothing?
- D-327 — What does the page of a map hold?
- D-328 — Does the page of a map show what the player has not discovered?
- D-329 — What does the card „Wyślij na wyprawę” of the page of a map hold, and in what order?
- D-330 — What is the first of the three clicks from Siedziba to the first map run?
- D-331 — How do the strip of a region and the circles of its maps look on the screen Mapy?
- D-332 — What does {map} name in `#/mapy/{map}`?
- D-333 — How are the numbers of the page of a map counted, and where?
- D-389 — What does the picture band at the top of Siedziba show, and how does it stand and move?
- D-502 — What stands on Siedziba, and in what order?
- D-503 — How does Siedziba show the items of the chest?
- D-504 — How does the card „Wyślij na wyprawę” stand in the window of the computer layout?
- D-505 — What does the tile of a character that takes no pick show in the card „Wyślij na wyprawę”?
- D-506 — Does the page of a map judge a program for a character in an earning loop or in the manual map run?
- D-533 — What takes the accent in the bar of the phone on the page of a map?
- D-986 — What does the page of a map say of a figure the player has not met?
- D-1000 — What does the page of a map say of a furnace?
- D-1013 — Whose solving of the maps can the player look at on the screen Mapy?
- D-1014 — How does the screen Mapy mark the maps of a picked character, and where does a strip open for it?
- D-1015 — Which character does the card „Wyślij na wyprawę” pick while one is picked on the screen Mapy?
- D-1020 — What does the player learn before the entry of the rules the character will not carry out?
- D-1022 — What does the card „Wyślij na wyprawę” show for a program that waits for its whole set?
- D-1094 — What does the page of a map say of those fed on it and of the recipe it gives?
- D-1331 — Does the card „Wyślij na wyprawę” warn of a map whose fed the character cannot feed?
- D-19 — How does the player interact with the drawing of the game map?
- D-283 — What happens to a manual map run when the player leaves its screen?
- D-284 — Does a return to the screen of a manual map run resume it?
- D-287 — What do Siedziba, the screen Postać and the screen Mapy allow, and say, while a manual map run waits or has ended?
- D-311 — How is the screen of a map run laid out?
- D-324 — What does the map run do, and what stands on the screen, while the question of „Zakończ” stands?
- D-334 — What does „Teraz” say on the screen of a map run?
- D-335 — What does „Potem” say on the screen of a map run?
- D-336 — What does a click on „Teraz” or „Potem” do?
- D-337 — What does the body row show of each value of the body, and of how long each need lasts?
- D-346 — How long does the pick of „Kronika” or „Teren” hold on the screen of a map run?
- D-349 — What size is the scene on the screen of a map run?
- D-368 — What does the end-of-run window say, and how does it open and close?
- D-369 — What does a manual map run keep of itself for the end-of-run window, and how does a load read it?
- D-370 — How does the end-of-run window cover the screen of a map run, and where does the keyboard go?
- D-371 — Who remembers whether the end-of-run window is open, and where does „Koniec przejścia” stand?
- D-385 — How does the list of revealed tiles show an item that burns on a tile?
- D-450 — What do the cells of the body row show on a click and at a creature's blow?
- D-509 — How does the body row of a map run apply the roles of the browser view?
- D-512 — How do the icons of the drawing of the game map stand?
- D-515 — How is the screen of a map run laid out in the phone layout?
- D-930 — What does the gear on the screen of a map run name?
- D-1027 — What does the body row show of a working dish?
- D-1096 — How does the explanation of temperature write a fraction?
- D-1100 — How does the player see the drawing of the game map larger?
- D-1420 — Where on a phone do the drawing of the map of a map run and the table of revealed tiles stand?
- D-338 — What does the chronicle of a map run hold?
- D-339 — Where does the chronicle of a map run live, and what of it stands after a load?
- D-340 — Which actions of the character give an entry of the chronicle, and how does it read?
- D-341 — When does a loss of the streak give an entry of the chronicle, and how does it read?
- D-342 — Which changes of the program give an entry of the chronicle, and how does it read?
- D-343 — How does the chronicle stand in the area with the tabs, and how does the player filter it?
- D-344 — What does the kind „Świat” of the chronicle hold, and how do its entries read?
- D-345 — What does the entry of a discovery say in the chronicle?
- D-348 — From what does the chronicle learn what happened in a game minute and what the player changed in the copy?
- D-382 — How does the list of the chronicle draw a chronicle that grows through a long map run?
- D-383 — How long does the pick of a filter of the chronicle hold on the screen of a map run?
- D-1314 — What does the chronicle say of a carcass?
- D-314 — What does the background of the scene show?
- D-315 — Where does the tint of the scene's light stand?
- D-316 — What does the scene show, and from what does it draw?
- D-317 — How long do the scene's effects last?
- D-318 — Where does the character go for each action?
- D-319 — How does the mage walk to its place?
- D-320 — What stands over the mage's head?
- D-321 — Does a click on the scene do anything?
- D-322 — What does the scene show while time stands still?
- D-364 — How does the character show a gathering?
- D-365 — What flies when something is gathered?
- D-366 — Where does the dust of a miss stand?
- D-367 — Which readings of the game show an effect of the end of a gathering?
- D-372 — What does the frost on the edges of the scene's frame show?
- D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?
- D-540 — Which figure does the scene show?
- D-551 — What does the player see where the browser cannot draw the scene?
- D-552 — What stands in the place of the scene until its pictures have loaded?
- D-553 — Where do the colours and strengths of the scene's light stand?
- D-555 — When does the scene draw no frames?
- D-620 — What gives the scene its light and its weather?
- D-621 — May two maps have the same time of day together with the same weather?
- D-622 — How does a landscape stand in the game's data, and what does a layout keep clear?
- D-640 — How are the game's own characters and animals drawn?
- D-710 — How is a character's movement described?
- D-711 — How does the scene draw a described movement?
- D-720 — How does the scene show what the character does?
- D-831 — How does the scene give a turn of a fight its time?
- D-832 — What does the character hold in a blow or while it dresses a wound?
- D-833 — How is one blow or spell of a fight told from another?
- D-834 — In what form do the data hold an animal's movements?
- D-835 — How does the camera of the scene come closer?
- D-1012 — How do the props of the scene appear and vanish?
- D-1097 — How does the scene show those fed on a map?
- D-1300 — On which maps does the sky of the scene show stars, and do they move?
- D-427 — Where do the reference programs stand?
- D-959 — What must sharpening give on a map with ore?
- D-439 — How does the game judge a program before an earning loop?
- D-440 — What does the game remember of a judging, and what stands beside the list „Program”?
- D-441 — Where does the game keep the last judging of each character, program and map?
- D-451 — Where does an action take the piece it uses from?
- D-452 — Whose is the gear, and where does the player put it on from?
- D-453 — When may the player change a character's gear?
- D-454 — Does the screen Postać show a slot of the gear that nothing fits?
- D-455 — Is the gear a backpack?
- D-456 — Which slots does the gear have, and which item fits which?
- D-457 — When does an empty slot of the gear take a piece from the backpack?
- D-458 — Which action puts a piece on the gear, and what does it do?
- D-459 — What does the condition „Miejsce wyposażenia” ask?
- D-460 — How is the gear of a character in an earning loop merged at the end of a map run?
- D-461 — How does the player change the gear on the screen Postać?
- D-462 — What do the tiles of a character in an earning loop show?
- D-463 — How does the game state count the player's acts that erase a character's judgings?
- D-467 — Where does the player read the wear of a piece of the gear, of a flint and of a lantern?
- D-481 — How do clothing and a shield wear?
- D-1021 — How does the breastplate protect, warm and wear?
- D-469 — Which items are single pieces with numbers of their own?
- D-470 — Where do the numbers of an item's piece come from?
- D-471 — Which numbers does a piece of a kind kept piece by piece carry?
- D-472 — How do the maker's skill and chance set a number of a piece at its making?
- D-473 — When does a branch of the tree that the making grows act on a piece?
- D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks?
- D-475 — How do the chest of Siedziba, the end-of-run window and the lists of the trip plan show pieces?
- D-476 — Does the game give a piece of a kind kept piece by piece in a way other than making it?
- D-561 — How does a flint wear, and how do „Naostrz” and „Załataj” give wear back?
- D-791 — What does the enchantment of a piece of an item give?
- D-792 — How does a mage enchant a piece of an item, and what does it cost?
- D-955 — What is the whetstone, and when does „Naostrz” use it?
- D-957 — Where does the player read the wear of a pickaxe and of a whetstone?
- D-478 — What do the items for food, fire, healing, fighting and wearing give over what their roles have without them?
- D-996 — What is the sword, and what acts on it?
- D-482 — How does the game teach a new player?
- D-518 — How does the game show the player how a character picks a program rule?
- D-519 — Which map run the player starts begins paused?
- D-520 — At which visit do the steps of the first visit of Siedziba, Postać and Mapy stand?
- D-521 — How do the steps of the first visit of Mapy go from the catalogue to the page of a map?
- D-522 — Does the step „Wyposażenie” of the first visit of Postać change the tab the screen shows?
- D-523 — When does the window of the first skills stand?
- D-524 — When does the window of the first bracket stand?
- D-525 — What do a step of a later moment and the first play of the animation of the pick do while their element is hidden?
- D-526 — How many hints of the tutorial stand at once?
- D-527 — Where does the step of the moment of a program rule that cannot start stand?
- D-528 — When does a hint of the tutorial stand again once the player has brought the hints back?
- D-529 — What stays in the player's reach while a step or a window of the tutorial stands?
- D-530 — In which form does a text of the tutorial take the character's name?
- D-536 — How does a step of the tutorial place its frame beside its element and bring both into the window?
- D-810 — When does the game advise writing a common condition of program rules in a rule group?
- D-1019 — How does the game introduce an archetype the player meets on a map?
- D-1130 — Does a press on a step or a window of the tutorial close what the player opened?
- D-1190 — When does the game advise splitting a long rule group?
- D-1191 — When does the game advise making a function of rules that stand in two places?
- D-1192 — Which hint about the layout of a program comes when several fit at one closing of an editing?
- D-1193 — What of an element does a step of the tutorial count as out of the window under a bar of tabs?
- D-660 — How does the browser keep the files of the game?
- D-661 — What does the game do when the outcome of a reset of the whole game is unknown?

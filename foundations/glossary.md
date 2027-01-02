# Glossary

Terms used by this product's foundation.

## character skill

A character skill is an area of what a character can do that grows apart from the character's other
areas.

- **Not:** none

## game minute

A game minute is the unit of the simulation's time.

- **Not:** none

## map run

A map run is one attempt of one character at one game map, from entering it until a completion,
the character's death or the player stopping it.

- **Not:** none

## program

A program is the written behaviour by which a character acts, made of ordered rule groups whose
program rules are ordered within each group, and holding a trip plan unless it is a camp program.

- **Not:** none

## camp program

A camp program is the program by which a character works at the camp, holding no trip plan, as opposed to a map program, by which a character acts in a map run, a journey or an earning loop.

- **Not:** none

## deployment

A deployment is the act of building one commit of a game on its server and starting it there as the
game's running instance.

- **Not:** the game and its server installed and running on a host — "instance"

## test server

The test server is the server on Mikrus where loop2 runs for its players while the game is still
being built, and where player accounts are served.

- **Not:** none

## public address

A public address is the HTTPS origin at which players open a game, as opposed to the IP address or
the port at which its server is reached.

- **Not:** none

## program rule

A program rule is a pair held by a program or a function: a condition, which may join several conditions by AND and OR, and an action of a character or, in a program, a use of a function.

- **Not:** none

## rule group

A rule group is a named set of program rules under a condition of its own.

- **Not:** none

## function

A function is a group of program rules written once under a name and used in programs as an action.

- **Not:** none

## variable

A variable is a named part of a function into which each use of the function puts a thing or a number of its own.

- **Not:** none

## map run restart

A map run restart is a map run of the same character on the same game map, which the
player starts in place of the map run in progress or of a map run ended in the character's death
or in a completion that still stands on the screen.

- **Not:** none

## free game minute

A free game minute is a game minute of a map run at which the map run starts, or at which the
character's action, waiting or encounter ends and the map run goes on.

- **Not:** none

## extinguished campfire

An extinguished campfire is a campfire standing on its tile with no minutes of burning
left, whether it has burnt out or has not been lit yet.

- **Not:** none

## headquarters

The headquarters is the screen Siedziba, which shows the player's team with its characters and its chest.

- **Not:** the place where a character stands — at the camp

## at the camp

A character is at the camp when it is on no journey, in no manual map run, going, paused or ended and waiting for „Restart” or „Zakończ”, and in no map run of an earning loop, a character whose earning loop waits for the things of its list „Zabierz” included.

- **Not:** the picture band at the top of the headquarters with the characters drawn in it, of which it holds only the first that fit — `campDrawing`

## unit test

A unit test executes simulation rules or view logic in memory, possibly across several functions, without network, files holding test data, processes or a browser.

- **Not:** none

## integration test

An integration test checks a specific operation or connection using real files, local HTTP or processes, including scripts checking repository files.

- **Not:** none

## predisposition

A predisposition is a character skill that a character's archetype lets the character learn.

- **Not:** none

## archetype

An archetype is the kind of character that sets its predispositions.

- **Not:** none

## Understanding

The Understanding is the record of the game's actions, items, conditions, creatures, archetypes and character skill trees, each with all its branches (D-195), that the player has
discovered or that the carrying of a saved game state added (D-548), together with the condition „Zawsze”, the action
„Eksploruj” and the archetype of the mage, which it holds from the start of a new game.

- **Not:** none

## repertoire

A character's repertoire is the subset of the Understanding that the character can use in a program.

- **Not:** none

## manual map run

A manual map run is a map run that the player starts outside an earning loop.

- **Not:** none

## completion

A completion is the end of a map run that meets its map's solving condition.

- **Not:** none

## solved map

A solved map is a map on which a map run of any of the player's characters has had a completion,
whether or not an earning-loop program survives every seed.

- **Not:** none

## streak

A streak is a count of successive game minutes of one map run that a map's solving condition can ask
for.

- **Not:** none

## blocked account

A blocked account is a player account the operator, or an owner from the owner panel, has cut off from signing in and playing, which stays so until the operator or an owner unblocks it.

- **Not:** an email address refused for 15 minutes after five failed logins (D-102) — "locked"

## beaten attack

A beaten attack is an attack in which the creature reaches zero health in combat, as distinct from an attack whose creature departs at the turn limit.

- **Not:** none

## combat turn

A combat turn is the part of a round of a fight in which one side has at most one action and the other side reacts to it (D-140), the character giving no action when it finds no feasible rule whose action it can carry out (D-146), and the creature having no turn where the character's turn ended the encounter.

- **Not:** the announcement together with both sides' actions — "round of a fight"

## round of a fight

A round of a fight is the creature's announcement of its move followed by two combat turns, the character's and then the creature's (D-140).

- **Not:** none

## copy

A copy is the program a map run or a journey carries out, taken from one of the player's programs at the start of either, at a switch of the character to another program or at the start of an earning loop, whose changes reach a program by the player's save and on which a map run restart or the „Restart” of a journey carries on.

- **Not:** none

## practice

Practice is the accumulated count of a character skill's actions that ended in effect.

- **Not:** none

## trait

A trait is a number describing a character that acts always, not in one action alone.

- **Not:** none

## well fed

A mage is well fed in a game minute in which its satiety, after that game minute's fall, reaches the
threshold the data files give.

- **Not:** none

## trip plan

A trip plan is two ordered lists with counts: what a character takes into a map run or a journey and what it brings out of it.

- **Not:** none

## resurrection

A resurrection is what the account has, one for all its characters, with a number of uses, of which the death of a character with practice uses up one while any is left, the use then protecting that practice, its bought ranks and its generation number, the map run ending in death with a use left too; the death of a character with no practice uses none up.

- **Not:** one of its uses — "use"

## generation number

A generation number is a count kept at a character that grows by one at a death that takes the character's practice because no use of the resurrection is left, and at no other, the death of a character with no practice included, the character staying the same character with the number the game gave it at its creation (D-56).

- **Not:** the number the game gives a character at its creation (D-56) — "character's number"

## earning loop

An earning loop is a succession of map runs that one character makes on one map without the player starting each.

- **Not:** none

## loop

The loop is the predecessor game, the game that loop2 starts from.

- **Not:** a succession of map runs that one character makes on one map without the player starting each — earning loop

## catch-up

The catch-up is the computing of the game minutes that passed since the save time, after each load of a saved game state and after a sign-in to the same account with the unsaved game state kept in the page's memory.

- **Not:** none

## save time

The save time is the moment of the browser's clock at which a saved game state was saved, which the game state holds and from which time away counts.

- **Not:** an occasion on which the game sends a save (D-207) — "moment of saving"

## loop clock

The loop clock is the date, kept by the browser view apart from the game state, up to which the whole game minutes of the earning loops and of the camp have been counted.

- **Not:** none

## reading

A reading is one pass of the browser view in which it reads the browser's clock, passes the real time elapsed to the simulation where game time runs, and draws the screen from the game state it then holds, the previous reading being the pass before it.

- **Not:** a command's output that an environment fact's Source quotes — the form of `Source` that quotes a command, in `.the-way/elements/environment-facts/template.md`

## secondary action

A secondary action is an action of the browser view drawn as underlined text without a frame, which
opens or leaves a state of a form and stands under that form, skips the steps of the tutorial beside
the button that goes on, or is the link „Autorzy grafiki” at the foot of Siedziba (D-275).

- **Not:** none

## chronicle

The chronicle is the record the page keeps of a manual map run or of a journey for the player to read, each entry with its game minute.

- **Not:** the events a function of the simulation returns, which a screen reads as they pass and which nothing keeps — "events"

## previous save

A previous save is the one saved game state the server keeps beside an account's current one: the one an accepted save of a higher version, an accepted save marked as one that replaces the stored game by another game — the first after a refused load, after a restore or after a reset of a part of the game — or a reset of the whole game replaced.

- **Not:** none

## previous-save privilege

The previous-save privilege is the flag the operator, or an owner from the owner panel, sets on a player account that allows the account to restore its previous save and to start the game anew, in whole or in part.

- **Not:** none

## operator

The operator is the person who reaches the server and runs its commands, such as the block of an account, the grant of the previous-save privilege and the giving of the owner role.

- **Not:** none

## owner

An owner is an account whose role is `owner`, the role that lets its holder use the owner panel of the game and that only a human gives, with the command `account-role`; every other account has the role `player`.

- **Not:** the person who reaches the server and runs its commands — operator

## overlay

An overlay is a file that changes the game's data in memory for the time of one measurement of the balance instrument, such as by adding a game map or changing the numbers of one, and leaves the game's data files untouched.

- **Not:** none

## wall

A wall is a map that asks for something new that improves the result — an item, a spell or another idea of a program — as distinct from a map that brings a new rule into its solving condition (D-448).

- **Not:** none

## judging

A judging is twelve runs of one character's program on one game map, each from one of twelve fixed seeds that are the same on every game map, the runs being no map run of the character and each able to end at a cap of game minutes, neither solved nor in a death.

- **Not:** none

## loop record

A loop record is the largest number of map runs of one earning loop completed in a row with no death between them, counted from the start of that earning loop and gone with it.

- **Not:** none

## content revision

A content revision is the count a program of the player's list carries, 0 when the program is made and one higher at each save after which its rules, with the rules of its functions and the values of their uses written in, its rule groups or its trip plan differ, a rename leaving it as it is, which the game state keeps and the server neither gives nor reads, unlike the revision the server gives each save it accepts (D-209).

- **Not:** none

## phone layout

The phone layout is the look the game takes in every window whose page area, the area of the page inside the browser's window, is narrower than 1280 px, whether the window belongs to a phone or to a computer, and it is made for a phone held upright with a page area 360 px wide (D-396).

- **Not:** none

## computer layout

The computer layout is the look the game takes in every window whose page area, the area of the page inside the browser's window and not the resolution of the screen, is 1280 px wide or wider, its smallest window having a page area of 1280 × 720 px (D-396).

- **Not:** none

## gear

Gear is what a character wears, wields and has at hand, apart from its backpack.

- **Not:** what a trip plan takes from the chest into a map run — "equipment"

## rung

A rung is a game map that differs from the map that opens it by its numbers and by the look of its scene alone, which is its layout of the landscape, its time of day and its weather, save that it carries no figure of an archetype, and is made by the ladder mechanism, from a row of the game maps' data that names the map that opens it and gives only those numbers and that look (D-464).

- **Not:** none

## tier

A tier of a character skill's tree is the branches of that tree that a character may buy from the same level of the skill, as distinct from a rank, one bought step of a branch, and from a row, the line of a tree on the screen Postać.

- **Not:** none

## collapser

A collapser is the one shared control of the browser view that folds and unfolds a tree, a rule group, a section or a list: a framed square at the start of a row, with a chevron that turns a quarter while what it folds stands open.

- **Not:** none

## action of a section

An action of a section is a button of the middle of the three levels of a button (D-274), its text and frame in `accent` with no fill, for an action that works within one section of a screen, such as „Kup”.

- **Not:** none

## switch of a setting

A switch of a setting is a shared control of the browser view whose track fills with `accent` while the setting it turns is on, such as „Objaśnienia”.

- **Not:** the switch of a character to another program (D-174) — „switch of the program” · the switch of the login card between signing in and creating an account (D-96) — „switch of the login card” · the switch of the pace of a map run (D-130) — „switch of the pace”

## page of a map

The page of a map is the screen Mapy under the address of one map, standing in place of the catalog of maps, with the picture of the map's region, its name and state, the sections „Cel”, „Teren” and „Co tu jest”, and the card „Wyślij na wyprawę” (D-325, D-327, D-329).

- **Not:** the document of the browser the game runs in — „page”

## badge of an item

A badge of an item is a shared control of the browser view that carries the icon of an item with its name and what the screen says of it, such as its count in the backpack or its place and wear in the gear of a map run (D-311).

- **Not:** the block of the scene over the character's head that shows the current action and its progress (D-320) — „badge over the character's head”

## editing of a rule

The editing of a rule, or of a rule group, is the view of the program editor that takes the place of the list of rules in the area of the program while one program rule or rule group is changed, from a click on its row or header until „Gotowe”, „← Program” or, over a function opened on its own, „← Funkcja” brings back the list (D-288, D-1148).

- **Not:** none

## hint of the tutorial

A hint of the tutorial is a step of the tutorial, a window of the tutorial or the first play of the animation of the pick of a rule, by which the game teaches a new player (D-482), shown once and back only after the player brings the hints back.

- **Not:** none

## step of the tutorial

A step of the tutorial is a frame that lights up one element of the screen, with its text and its buttons (D-482); a step of a first visit also carries its number among the steps of its screen and a button that skips them.

- **Not:** none

## carrying

A carrying is the act by which the reader of saved game states puts what it understands of a saved game state of an older version, or of one of the current version that the load refused, into a new game.

- **Not:** none

## element that does not work in this version

An element that does not work in this version is what stands in a program in the place of an action, a condition, a part of a condition, a list of conditions or an item of the trip plan that the game's data no longer hold, holding its former name alone and, in the trip plan, its count.

- **Not:** none

## order map

An order map is a game map whose solving condition asks for pieces of an item made on it in the map run.

- **Not:** none

## enchantment

An enchantment is the power that a mage has put into one piece of an item and that stays with it, „zaklęcie” in the words of the game, as distinct from a spell, „czar”, which is what a mage casts.

- **Not:** none

## those fed

Those fed are the people or animals whom the data of a game map name for the character to feed on it, whether
or not any food has reached them yet and whether they are hungry or not.

- **Not:** none

## journey

A journey is one going out of one character from the camp into a world without bounds, drawn anew for it, from its start until the player closes it with „Restart” or „Zakończ”, going, paused or ended by the return to the camp or by the character's death.

- **Not:** the whole path of a player through the screens of the game that a test in a browser follows — "player journey"

## land

A land is a pattern in the game's data from which the tiles of a journey are made.

- **Not:** a group of game maps that the tab „Krainy” of the screen Mapy shows under one name — "region"

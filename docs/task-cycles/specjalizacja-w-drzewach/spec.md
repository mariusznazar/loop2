# Spec — Specjalizacja w drzewach

- Task: `.runs/task-cycles/specjalizacja-w-drzewach/task.md`
- Open choice: how a taken-back rank erases the judgings of a character; what the load of a saved game refuses after the change, and the version of the saved game state; the English word for a row of branches that opens at one skill level; and, following from these, the units the change adds.

## Intent

The fourteen trees the task deepens get further thresholds and branches, every tree puts its branches in rows opened by the level of the skill, the points of a skill buy less than its whole tree, and the player can take back the last bought rank of a branch. This spec settles what the task leaves open about how the game remembers a take-back, what a saved game may hold afterwards, and what such a row is called.

## Goals and non-goals

Goals:

- The change does all that the task gives under *To do* and *Acceptance criteria*, the choice of numbers by the computation of *To do* 14 included. The goals below are what the choices of this spec add.
- A take-back erases every judging remembered for the character, on every map, in every tab and on every device.
- A saved game of the current version holds no branch rank that the rules cannot make.
- One English word names a row of branches opened by a level, with no clash with a word the foundation already uses.

Non-goals:

- Any migration of a saved game of an earlier version.
- Any check of the combat record beyond what this change adds to it.
- What the task puts under *Out of scope*, and the ways its *Questions to settle* give as not chosen.

## Constraints

- The version of the saved game state is 21 in the worktree. It rises with a change of shape and with a change after which an old document describes a game the rules no longer make (`guidelines/coding-saved-game.md`).
- The load may refuse more than the types, closed lists and data admit, never less, throws on no value and completes no missing key (same file).
- A map run keeps the skills of its start (D-200), so the skills of a map run's character and of the same character in the team may differ. The load reads each record on its own.
- A remembered judging must not depend on which tab, device or page made a change (D-463, *Rationale*). Today, apart from the load, only the judging cache of the browser view reads the count of gear changes.
- An encounter is resolved whole within one game minute. The reduction waiting for the creature's next blow lives inside it and in no saved state.
- A combat record holds each turn's action and damage, and the gear only as the encounter left it. „Załóż” can change the gear in an encounter and a shield can break in one. Today nothing but the load reads the damage of a recorded turn of the character; after the change the combat paragraph needs it at „Odskocz”, to give the creature's health or not (task, *To do* 1). No computation of the game's state reads it.
- The load bounds the minutes of a lasting Otulina by the character's bought ranks as the data give them, so what „Trwała otulina” adds counts in that bound.
- The balance instrument buys through the game's purchase in the order of the data and passes over a refused branch, so the rule of the tiers needs no change of it (task, *To do* 2).

## Decisions

### 1. One count at a character for what erases its judgings

The count of gear changes becomes one count of the acts of the player on the screen Postać that erase the character's judgings: putting on, exchanging and taking off a piece, as today, and taking back a rank. Each counts one. A purchase, a refused act, a return from a map run and a death count none, and the count never goes down, so buying the rank again does not bring an erased judging back. A remembered judging holds this one count, and reading it and removing it when the page opens compare the count as they compare the gear count today.

The count is no longer named after gear, in the game state and in the stored judging. The key version of the stored judging rises from 3 to 4, so a value of version 3 shows nothing (D-463).

The reason for the shape that exists, from the description of merged request #182 (merge commit `be4e9c09`), point 9: „stan gry liczy przy każdej postaci zmiany wyposażenia, które gracz robi na ekranie Postać, a zapamiętana ocena programu trzyma ten licznik i stoi tylko dopóki równa się on liczbie w grze, więc znaczek „szczelny: 12 z 12” nie przeżyje zmiany wyposażenia, także zrobionej na innym urządzeniu. […] Nie wybrałem drogi starszej reguły (strona kasująca zapamiętane oceny przy zmianie), bo znaczek zrobiony na innym urządzeniu dalej by kłamał.” The take-back keeps that reason.

Rejected:

- A second count for take-backs alone: the gear count keeps its meaning, but the game state and each stored value hold two numbers and compare two, with no difference the player can see.
- Take-backs added to the count under its present name: the smallest change, with no new version of the stored judging, but a saved key that says gear would count ranks, and renaming it later raises the saved-game version again, which discards every saved game.
- The browser view removing the stored judgings at a take-back: a judging in a browser on another device keeps standing.
- The judging holding the character's ranks and comparing them: buying the rank back would bring the erased judging back.

Cost if wrong: if something later needs the gear changes alone, splitting the count raises the saved-game version.

### 2. The saved game state: version 22 and what the load refuses

The version rises to the next number after the one on the main branch, 22 as the worktree stands. Two grounds: the count of decision 1 changes the shape, and the rows and the new numbers of the dodge branches change what the rules can make. Every document of an earlier version is refused whole as another version (D-206), so a saved character with two ranks of „Zwinny odskok” never reaches the check of shape, and nothing is migrated. As at every earlier raise, each saved game starts anew; the server keeps the replaced document as the previous save, whose programs an account with the privilege can pull (D-206, D-401).

A document of the current version is refused as `shape` where:

- a branch holds a rank and the practice of the same record does not give the level of the branch's tier — at a character of the team and at the character of a map run, a map run of an earning loop included;
- a branch holds more ranks than it has prices, the check that stands today, which follows the new data by itself;
- a turn of „Odskocz” in a combat record deals damage above 0 and the character of that map run, by the map run's own skills, bought no rank of „Kontra”.

It is admitted:

- damage of „Odskocz” of any amount from 0 where „Kontra” is bought, with a shield or without; the amount is not compared with the ranks;
- skills of a map run's character that differ from those of the team's character, as after a take-back while the map run waits;
- no new key for „Parowanie” or „Podcięcie”, since the reduction they set is in no saved state.

Rejected:

- Admitting a rank above the level of its tier: the load would take, and the game would act on, a state no rule makes.
- Admitting damage of „Odskocz” without „Kontra”, as the load does today: an effect that only a branch gives would stand with no branch, against what the load already holds for an action a branch opens.
- Refusing damage of „Odskocz” with a shield: the record holds no gear for each turn, so the one sound check covers part of the cases (the gear left holds a shield and no turn of „Załóż” stands in the encounter). It would guard no more than a line the player reads, and the load does not compare a creature's recorded damage with the shield either.
- Comparing the damage with the ranks times the damage of a rank: the load compares no recorded damage with its numbers, and a later change of that number would refuse documents of the current version.

Cost if wrong: a refusal too wide shows a player „Zapis był uszkodzony” and loses the game, so a later change that raises the level of a tier, or a threshold, past a rank a save may hold raises the version. An admission too wide lets a document written by hand show, on that player's own screen, a creature's health after an „Odskocz” that the rules would give none.

The paragraph of `guidelines/coding-saved-game.md` that lists what the load checks against the data names both new checks.

### 3. The word is „tier”

A tier of a character skill's tree is the branches of the tree that a character may buy from the same level of the skill. The foundation, identifiers and comments use „tier”; the player sees no Polish noun for it on the screens, which write „od poziomu {n}”. The word stands for no other thing in the foundation, the guidelines or the product code today.

Rejected: „rank row”, since a rank is a bought step of a branch and a row is the row of a tree on the screen Postać (D-199); „row” or „level row”, one word with two meanings in the same entries; „band”, which says nothing of an order that opens step by step; „level”, which the skill's level takes.

Cost if wrong: a rename of the term and of identifiers. The tier is data, in no saved state.

### 4. Units

- **The data of the branches.** Each branch holds the skill level of its tier, the first tier included, none implied. The branches of a tree stand by tier, and within a tier in today's order, the new branch after them (task, *To do* 2). Rejected: a list of tiers at each skill naming its branches, which says a second time which branches a tree holds.
- **Whether a tier is reached.** The simulation answers in one place whether a character's level of a skill reaches the tier of a branch, from the character's skills and the branch. The purchase, the load and the screen Postać ask there.
- **The purchase.** It refuses a branch whose tier is not reached, as it refuses one the points do not pay.
- **The take-back.** A new operation of the simulation beside the purchase, used the same way: it takes the game state, a character and a branch and gives the game state after. It changes nothing where a purchase is closed (D-200), where the character or the branch is unknown to the game, or where no rank is bought. Otherwise it removes the last rank, the points returning because the points spent are counted from the ranks held, and raises the count of decision 1. A branch left with no rank has no entry among the ranks, since the load admits a rank from 1 alone. The screen sends it as it sends a purchase.

## Foundation entries

- Decision, new: „Can the player take back a bought rank of a branch?”, the projected entry the task quotes.
- Decision, new: „Do the points of a character skill buy its whole tree?”, the projected entry, with about two thirds as the aim.
- Decision, new: which branches of its tree a character may buy — those of the tiers its level of the skill reaches (D-191, D-200 in *Relations*).
- Glossary term, new: `tier`, as decision 3 words its meaning, with „row” and „rank” as words it is not.
- Decision D-463, changed: the count is of the player's acts on the screen Postać that erase a character's judgings, the take-back among them.
- Decision D-440, changed: a take-back erases every judging remembered for the character, on every map.
- Decision D-441, changed: the sentence of its *Rationale* that calls the stored count the count of gear changes.
- Decision D-200, changed: the sentence and the example saying that there is no undo of a purchase go.
- Decision D-199, changed: the screen Postać shows the tiles in tiers, the tier not reached, the dots of the ranks and „Cofnij”.
- Decision D-416, changed: „od poziomu {n}” at a branch above the first tier, as the task gives.
- Decision D-287, changed: the sentence at „Umiejętności” of *To do* 9.
- Decision D-144, changed: the weakening of the creature's next blow by „Parowanie” and „Podcięcie”, and the damage of „Odskocz” with „Kontra” and no shield.
- Decision D-379, changed and split into entries that each answer their own question (task, *To do* 13).

## Left to the maker

- The numbers of „Kontra” and „Zwinny odskok” and the new thresholds of „Unik przed ciosem” that *To do* 14 lets the change choose, by the computation it describes and under *Acceptance criteria*.
- The names of the count, of the take-back operation, of the new branches and of the new kinds of effect.
- How the four new effects are expressed in the data, and how a waiting reduction carries whether „Odskocz” set it.
- Where the question of a reached tier stands, and how the files stay within the size the foundation sets.
- How the screen shows a tier not reached and the dots of the ranks, within *To do* 7 and 10; a new role or a new meaning of a role is a decision before the code that uses it.
- The tests and the order of the work.

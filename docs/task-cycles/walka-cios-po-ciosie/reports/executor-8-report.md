# Executor report - slice 8

**Status:** done with concerns

Concerns, in short:

1. The branch of task 8, `task/ruchy-pozostalych-czynnosci`, already holds „Załóż” and the pictures of the bandage and the poultice, so I took them as the *Goal* says. The sentence of D-720 on the two exceptions („Załóż” stands, „Ucisk” has an empty hand) no longer agrees with the code. The orchestrator has to have it changed.
2. „Załóż” now plays in the game outside a fight too, before Slice 24.
3. I broke the memory limit once (see "Limits").

## Commits and files

- `ccb96c81` feat: give every action and state of a fight a movement of the character
- `0c5e7040` fix: tell the dressing of a wound in a fight from a blow held off

| File | Added / removed | In *Change* |
|---|---|---|
| `src/browser/sim/data/movements-fight.ts` (new) | 466 / 0, then a few lines in `0c5e7040` | yes |
| `src/browser/sim/data/movements.ts` | 3 / 0 | yes |
| `tests/view/fight-movements.test.mjs` (new) | 168 / 0 | yes |
| `tests/view/scene-pictures.test.mjs` | 6 / 2 | yes |
| `tests/view/drawings-list.test.mjs` | 20 / 0 | yes |
| `guidelines/coding-content-data.md` | 1 / 0 | yes |
| `src/browser/sim/data/held-things.ts` | 17 / 1 | **no** |
| `assets/sprites/held-bandage.png`, `held-poultice.png`, `held-belt.png` (new) | binary | **no** |
| `tests/view/icons.test.mjs` | 3 / 0 | **no** |
| `README.md` | 1 / 1 | **no** |

The files outside *Change* are what "take them unchanged where they exist" needs: the pictures, their rows among the held things, and the two places where every sprite file must be named (`icons.test.mjs` fails without them).

## What was made

Each action takes 400 ms, plays once and ends on the place it began at. „Załóż” takes 900 ms, as in task 8.

| Doing | Movement |
|---|---|
| „Uderz” | weapon over the shoulder, leap of 14 px, cut down, back |
| „Kopnij” | leap of 14 px, the leg out level, arms flung back |
| „Odskocz” | spring up and back by 15 px, deep crouch, back |
| „Iskra” | lunge, one arm thrust ahead and one thrown back |
| „Podmuch” | stooped with both arms behind the back, then both flung ahead, chin up |
| „Zawierucha” | rises off the ground with the arms spread wide |
| „Żar” | both arms high, then hurled down in a stoop |
| „Szron” | drops to a knee, a hand on the ground |
| „Ucisk” | sinks down with a straight back, presses with both hands twice |
| „Załóż” | that of task 8 |
| blow taken | thrown back, chin up, arms flung |
| blow held off | crouched, leaning on both stretched arms, pushed back 3 px |
| readiness | feet wide, hands before the body, slow rocking; the only one that repeats |

The near arm and its thing are drawn behind the head in every fight movement but „Załóż”, which keeps the order of task 8.

## „Załóż”, the bandage and the poultice

`main` and `origin/main` hold none of them. `task/ruchy-pozostalych-czynnosci` at `d2b6bc1b` holds all: movement `PUTS_ON` in `src/browser/sim/data/movements-doings.ts`, rows in `things-doings.ts`. The three PNG files are the same byte for byte (`cmp`); the rows and the images of the movement were copied by hand with the same values. That branch is not merged, and its files may still change.

At the merge with that branch these will meet: `putOn` in `MOVEMENTS`, `equip` in `PLAYS`, and `bandage`, `poultice` and `belt` in `THINGS` will stand twice, one of each to be removed; `THINGS` lives there in `figures.ts`, here in `held-things.ts`.

The movement of task 8 holds a belt, while `spec.md` choice 5 says "with empty hands". `task.md` says "postać zapina pas, a broni w ręce nie trzyma" and "bierze je bez zmian", so I kept the belt.

## Checks

| Command | Exit code |
|---|---|
| `node --test --test-concurrency=2 tests/view/fight-movements.test.mjs`, before the code: 3 of 6 fail on assertions ("strike has no movement", "strike with stick", "strike") | failed as expected; code not captured, output went through a filter |
| the same with the order of the parts taken out of the built file: the face test fails at `elementalMage, strike, image 1`; restored, exit 0 | failed as expected; code not captured |
| `npm run typecheck` (last commit) | 0 |
| `npm run build` (last commit) | 0 |
| the eight test files of *Checks* (first commit, 149 pass) | 0 |
| the same eight with `held-things`, `gathering-movements`, `scene-figure`, `icons` (last commit, 233 pass) | 0 |
| `held-things`, `icons`, `gathering-movements`, `creature-movements` and every `tests/view/scene-*.test.mjs` (first commit, 614 pass) | 0 |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` (last commit) | 0 |
| `heavy.py -- npm test -- tests/invariants/test_simulation_isolation.py` (last commit) | 0 |
| `python -B .the-way/elements/common/foundation_check.py`: first run 1, a quotation of D-833 in my new test did not begin a sentence; quotation mended | 1, then 0 |
| `npx prettier --check` and `npx eslint` on the changed data and test files | 0 |
| `npm run drawings -- --build-only`: one run failed because my own file server held the folder open; server stopped, run again | not 0, then 0 |

In the first run before the code, three tests passed with nothing to test yet: the face, „Załóż” and the empty hand of „Ucisk”. The last now also asserts that a described movement plays.

Not run: the full gate (forbidden here). Stryker: the reviewer runs it (D-94).

No check ran longer than 15 minutes.

## Limits

- I opened a browser once with about 5.2 GB free, under the limit of 6 GB. I saw it after opening, closed it and waited for memory; every later browser started above 6 GB.
- The first builds and tests ran in the foreground, not in the background, with over 5 GB free.
- The first `git add` named the directories `src/browser/sim/data` and `tests/view`; `git status` showed only my files, and both commits were made by path.

## Own-work check

Requirement most likely unmet: neither the hand nor the thing covers the face, for every weapon, on both characters. The check compares the skin pixels of the head with every pixel drawn over it, in every image of every fight movement with every held thing. It is a permanent test, passes, and failed when I took the order of the parts away. It covers the skin and not the beard or the eyes.

## The walk

Where: Windows 11, headless Chromium. The drawings page from `dist/drawings` at `http://127.0.0.1:8931/`, served by a plain file server so that no window opened on the desktop; the game from `scripts/local-start.mjs` over HTTPS, through the helpers of `tests/browser/`. The page shows both sizes and both facings; nine samples of each row, 155 ms apart.

| Case | By what | Verdict |
|---|---|---|
| a row for each action, for each thing it is done with and for each state, at both characters, none a gap | the page | right |
| each action told from the others at 1× without reading | the page, my own look at the samples | right after a correction: on the mage „Ucisk” looked like a blow held off; „Ucisk” got a straight back, and I looked at both again |
| „Uderz” shows each of the five weapons | the page | right; the two knives are small at 1× |
| „Ucisk” with the bandage, the poultice and an empty hand | the page | right |
| the thing does not reach below the ground | enlarged sheets drawn from the built data | right after a correction: the bandage and the poultice hung 1 to 3 px under the line, so the hand went up |
| „Załóż” in the game outside a fight | a map run set to „Załóż · tłuk”, mage, computer layout | right: belt held, movement plays, then the next action |
| side observation | both | the console held one error only, a missing `favicon.ico` of my file server |

No test holds the likeness of „Ucisk” and a blow held off: it is a judgement by eye.

**What I did not check:** the movements in a fight of the running game, which Slice 24 shows; „Załóż” in the game at the craftsman and in the phone layout; reduced motion in the browser; no person but me judged whether the actions are told apart. No screenshot was kept.

Left to Slice 24: the walk of To do 3 in the game. Not part of this slice: the weapon that breaks, the flashes of the spells, the signs on the animal.

## Reaches beyond the dispatch

- `task/ruchy-pozostalych-czynnosci`: its data files and the diff of its tests, `README.md` and `foundations/decisions.md`, to answer the question on „Załóż”.
- `src/browser/view/scene-movement.ts`, `scene-figure.ts`, `scene-pictures.ts`, part of `scene-picture.ts`, and `src/browser/drawings/drawings-list.ts`, `movement-rows.ts`, `motion.ts`: how a play fills a hand and how the page lists rows.
- `foundations/decisions.md` D-711 and `foundations/invariants.md` `scene-picture-coverage`: quoted by the tests beside mine.
- `tests/view/gathering-movements.test.mjs`, `held-things.test.mjs`, `tests/browser/` helpers: the pattern of the test and the walk in the game.

## Working copies

`.runs/executor-8/` (scripts, sheets, logs, screenshots) and `.playwright-cli/` in the worktree: both removed. The file server and the browsers were stopped. No worktree or clone was made. `dist/drawings/` stays as ignored build output.

## Other places that state what changed

Searched over the files git tracks, `.the-way` left out: `movements-gathering`, `THINGS in`, `scene reads no state`, `hold no movement|picture`, ``hitTaken`, `hitHeldOff``. Changed: `guidelines/coding-content-data.md`, `README.md`. Only named, all outside my *Change*:

- `foundations/decisions.md:14463` (D-720): "Two actions of a fight depart from this…" - no longer true for either action. Its *Rejected* speaks of the same two.
- `.claude/skills/loop2-scene-art/SKILL.md:208` and its copy under `.agents/`: names only the file of the gathering movements; the fight has one too.
- the same files, `:219`: lists the states as `hitTaken` and `hitHeldOff`; `readiness` is missing since an earlier slice.
- the same files, `:247`: says `THINGS` is in `figures.ts`; it is in `held-things.ts` since an earlier slice.
- `guidelines/styleguide-browser-view.md:1870`: speaks of the gathering movements only; still true, and may want a line on the fight.

Code taken over or repeated:

- The names of the legs `STANDING`, `CROUCHED`, `KNEELING`, `ASTRIDE` stand in `movements-gathering.ts` and now in `movements-fight.ts`, with the same values. Not merged: `movements-gathering.ts` is not in my *Change*. The branch of task 8 has moved them to `movement-legs.ts`, the natural place for both after the merge.
- The names of the arms and of the ways a thing points, and the function `image`, follow `movements-doings.ts` of that branch; its `image` takes the things as a parameter of its own, mine among the rest. To be merged after that branch is in.

## Unread material

- `guidelines/testing.md`: read from "When to read" to "Behaviour, not implementation" and from "AI in tests" to the start of "Where in code", with very long lines cut; "Trust boundaries" not read, nor the rest of "Where in code".
- `guidelines/coding.md`: read "Linter" in part, "Logging scope", "Size of a function and a file", "Comments", "Splitting a file along its parts", "No re-export in the simulation"; the rest not read.
- `guidelines/coding-browser-module.md`: only the start of its table of files; I changed no module of the view.
- `src/browser/sim/data/actions.ts`: read by the range given.
- `README.md` and `tests/view/icons.test.mjs`: changed by search, only the passages around the change read.

## Searches not found or unclear

- The handoff and the plan do not say that the branch of task 8 already holds „Załóż” and the pictures, while D-720 is written as if it did not; the *Goal* and the decision point to different results.
- `spec.md` choice 5 ("with empty hands") and `task.md` ("zapina pas") differ on what the hands hold at „Załóż”.
- The handoff says typecheck and build run outside the queue and the section sends them through it; I followed the handoff, as it says to.

## Choices

- **The hand is given to the thing in the rows of the targets**, made from the items that hold the property of the action's targets, and not in the general row. Rejected: `targetInHand` in the general row, which on the page would list „Ucisk” with every weapon and „Uderz” with the bandage and the belt, since `playedMovements` counts every held thing as a target. A new weapon still needs no line. Cost if wrong: one helper of a few lines to move into the view.
- **„Załóż” and the pictures taken now**, with files outside *Change*. Rejected: leaving the character standing and naming the branch only. Cost if wrong: `equip`, `putOn`, three rows and three files to remove.
- **The hit of „Uderz” uses the slanted drawing**, pointing down and ahead, because the straight spear shows half its length. Rejected: a level thrust. Cost if wrong: one image.
- **In the kick the leg is drawn before the coat.** Rejected: the usual order, which hid half of the leg.
- **The empty-handed row „Uderz” stays on the page**: the list of slice 7 gives an entry for the empty hand and its test holds it.

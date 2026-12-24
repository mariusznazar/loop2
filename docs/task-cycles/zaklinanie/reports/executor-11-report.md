# Report — executor of slice 11

**Status:** done with concerns. The concerns are red checks that stand the same on the base `fe1b25cc`, and one file changed outside *Change*.

## Commits and files

`dab18e57` feat: :sparkles: tell in the paragraph of a fight the power of the weapon

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/creatures.ts` | 5 | 0 |
| `src/browser/view/combat-line.ts` | 15 | 3 |
| `tests/view/combat-line-powers.test.mjs` (new) | 151 | 0 |
| `tests/sim/fox.test.mjs` (outside *Change*) | 1 | 0 |

`tests/sim/fox.test.mjs` compares the whole row of the fox. The requirement "The creatures' data gain the accusative of the name" adds a key to that row, so the expected row gained `accusative: "lisa"`. The cause lies in the requirement.

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/view/combat-line-powers.test.mjs`, before the code | exit 1: the two tests of the sentences failed on the missing sentence. The third (waiting power) passed, as a negative case does on unchanged code. |
| same, after the code | exit 0, 3/3 |
| `npm test -- tests/view/combat-line.test.mjs` | exit 0, 13/13 |
| `npm test -- tests/view/combat-line-spells.test.mjs` | exit 0, 12/12 |
| `npm test -- tests/sim/fox.test.mjs` | exit 0, 4/4 |
| `npm test -- tests/view/gear-words.test.mjs` (touches `combatText`) | exit 0, 11/11 |
| `npm test -- tests/sim/data.test.mjs` | exit 1, 67/72. The same 5 tests fail on `fe1b25cc` (table below). |
| `npm run typecheck` | exit 0 |
| `npx prettier --check` and `npx eslint` on the 4 files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 1, 27 errors. The sorted output equals that of the base. None names a file of this slice. |
| `python -B .the-way/elements/common/foundation_check.py` (without the flag) | exit 1, 27 errors, none in the new test file. Its `decision:` lines raise nothing. |

Failing on both base and head (`tests/sim/data.test.mjs`):

- "each action names its group and each condition its group in the pick"
- "the items are the seven resources, the rope, the club, ..."
- "the character skills grow the listed pairs of verb and target, and the walks stand in none"
- "the elemental mage holds the shared trees and the eight spell trees"
- "every action and condition stands in exactly one row, and Zawsze and Eksploruj in none"

Not run: the full `npm test` (CI only), and Stryker (the reviewer's run; no line of simulation logic changed, only data).

During the first run of the new test, the waiting case also failed on an error in its own setup (nature energy was set on the character, not on the map run). The setup was corrected; the expected paragraph was not changed.

## Foundation entry left as it is

The *Verification* of D-147 says "No test holds yet the sentence of a weapon's power." `tests/view/combat-line-powers.test.mjs` now holds it, with `decision:` lines. The entry is unchanged, as the handoff says.

## Own-work check

The requirement most likely unmet was the order and the silence: the sentence right after the blow and before the break, and nothing for a power that waited, read from the record and not from the weapon. The checks are the second and third test of the new file (the third runs a real `resolveCombat` with a frost club that waits under „Zawierucha”) and the break case of the walk. All show what the *Goal* asks.

## Walk

The change alters what the player sees: the paragraph of a fight. Windows 11, headless Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:65090`, computer layout 1280×720 and phone layout 360×740 with touch. States were composed with the simulation's functions and sent by the ordinary save request: a map run one minute before an attack, then „Wznów”. The body was reset to that of the start.

| Case | By what | Verdict |
|---|---|---|
| „płomyk” (stone knife, wolf): „Płomyk z broni oślepia wilka” right after the blow, the next bite −3 in place of −7 | chronicle, both layouts | passed |
| „żar” (spear, bear): „Broń podpala niedźwiedzia”, then „Niedźwiedź płonie” turns | chronicle, both layouts | passed |
| „szron” (club, bear): „Broń mrozi niedźwiedzia” · „Niedźwiedź grzęźnie w szronie” · „Niedźwiedź otrząsa się ze szronu” | chronicle, both layouts | passed |
| The weapon breaks at the blow (club with 1 blow left): sentence, then „Tłuk pękł” in the paragraph, and „Tłuk pękł” as its own entry after the paragraph | chronicle, phone layout | passed |
| After a reload the paragraph keeps the sentence (end-of-run window) | screen, phone layout | passed |
| The paragraph is in one text colour, wraps, and nothing scrolls to the side | read of the page; `phone-measure.js` (all lists empty) | passed |
| Side observation: no `uncaught`, `saved-game-load` or `scene-not-drawn` line | saved console, both layouts | passed |

What I did not check:

- The last turn of the ember, „Niedźwiedź gaśnie”, after a weapon's burning: each walked fight ended before that turn. The sentence is unchanged and `combat-line-spells.test.mjs` covers it.
- A power that waits, in the browser: covered only by the test with the real simulation.
- The weakened blow was seen with „płomyk” only, which is the one power that weakens.
- The chronicle was not saved to a file beside the console; its text was read into this session. No error appeared.

The walk left to this slice by slice 3 (a fight with each weapon power) is in the first three rows. I read "a fight with each of the three weapons" as one weapon for each of the three powers and used three different weapons; four weapons in the data take an enchantment.

No requirement is left to a later slice. No error outside the task's scope was seen in the walk.

## Screenshot

The end-of-run window in the phone layout, with „Broń mrozi niedźwiedzia · Tłuk pękł”:

![End-of-run window with the paragraph of the fight, phone layout](https://github.com/mariusznazar/screenshots/blob/6aa8439116e1c1d21276a0af8b4f2479a284ef67/loop2/zaklinanie/slice11-fight-paragraph-phone.png?raw=true)

It was pushed to branch `loop2/zaklinanie` of `mariusznazar/screenshots`. The branch of this repository was not pushed.

## Choices

- The new data key is `accusative`, the name the items' data use. The way rejected was a key such as `nameAccusative` beside `nameWith`. Cost if wrong: a rename.
- The three phrases stand in a small table by power in `combat-line.ts`, as `BROKE` does for the break. The way rejected was to put them in the enchanting data. Cost if wrong: a move.
- The waiting case runs the real simulation; the other cases write the record out by hand.

## Reaches beyond the dispatch

- `tests/sim/fox.test.mjs` and `tests/sim/data.test.mjs`: they compare creature rows, searched for because of the new key.
- `tests/sim/weapon-powers.test.mjs` (parts) and `tests/view/combat-line.test.mjs` (parts): how to set up a fight.
- `src/browser/sim/saved-game.ts` (search for `power`): the walk needed to know that a load keeps the key.
- `src/browser/sim/data/enchanting.ts`, `items.ts`, `maps.ts` (parts): to compose the walk's states.
- `.the-way/task-cycle/change/walkthrough.md`, the scripts rules and the git rules of the user.

## Other places that state what changed

What changed is one new key in the creature rows and one new kind of sentence in the paragraph. Searched `foundations`, `guidelines`, `.claude/skills`, `src` and `AGENTS.md` for `nameWith`, "accusative of the creature", "form of that creature's name" and "name after „z”". Found D-147 (`foundations/decisions.md`, the sentence of a weapon's power), which already states the new behaviour, and the `nameWith` uses, which are unaffected. The only place that now says the old thing is the *Verification* sentence named above, in D-147, outside *Change*. It was named, not changed. No code was taken over from existing code.

## Working copies

All stood under `.runs/executor-11/` of the worktree: a worktree of the base (`base`, removed with `git worktree remove --force` and pruned), a clone of the screenshots repository (`screenshots`), the script composing the walk's states (`compose.mjs`), the walk script, composed states and logs. The directory was removed. The browser tool's `.playwright-cli/` in the worktree was removed. The browser is closed and the local start stopped. The console files `.runs/checks/slice11-desktop-console.txt` and `slice11-phone-console.txt` stay until the end of the cycle, as `loop2-play` gives.

## Unread material

none. The handoff's ranges were read; of `foundations/decisions.md`, only the named entries and D-791.

## Searches not found or unclear

- The *Goal* and the handoff say "a fight with each of the three weapons", but neither names three weapons; the data mark four weapons as enchantable. Read as the three powers.

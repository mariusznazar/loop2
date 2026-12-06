# Planner report 2 — repair of the plan, task cycle `sciany-drabiny`

- **Status:** done
- **Plan:** `.runs/task-cycles/sciany-drabiny/plan.md` — now 33 slices (Slice 19c added) and 28 rows of *Foundation entries* (rows 27 and 28 added); Choices C28 and C29 added
- **Size report:** `.runs/task-cycles/sciany-drabiny/plan-size.md` — every slice fits (seven by ranges of one file, as before); `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` exit 0

## Finding 1 — D-459 and the places of „Puste”

Held right. What I found in the files:
- `src/browser/sim/program.ts:269` `fittedPlaces()` reads the places from the items' rows, so once `hideCarrier` fits `back`, „Puste — Plecy” is a target by the data alone. D-459's binding sentence („a place gaining its target when the first item starts to fit it”) already says so and stays as it is. Its *Verification* goes stale twice: „the data of the game, which fit an item to each place of the gear” (still true) and the restricted data „on which no item fits the second hand, the head, the torso or the legs, the main hand and the pocket alone” (false once the back is fitted, unless the fixture also unfits the back). **New row 27** changes D-459's *Verification* only.
- `tests/sim/unfitted-fixture.mjs:21` `WORN_PLACES = ["secondHand", "head", "torso", "legs"]` is used by `tests/sim/gear-state.test.mjs:113`, `tests/sim/gear-condition.test.mjs`, `tests/view/gear-editor.test.mjs:87` and `tests/view/gear-rule-panel.test.mjs:115,141`. Once the item fits the back, each of those restricted-data cases would show three places instead of „Ręka główna” and „Kieszeń”. **Choice C29**: add `back` to `WORN_PLACES`. Then `tests/view/gear-rule-panel.test.mjs` needs no change (its two cells stay true), and the second case of `tests/view/gear-editor.test.mjs` passes as it stands.
- Owners:
  - **Slice 5** (tests first) now changes `tests/sim/unfitted-fixture.mjs`, `tests/sim/gear-condition.test.mjs` and the back in `tests/sim/gear-state.test.mjs`'s case at line 113. In `tests/sim/gear-condition.test.mjs` that is `GEAR_PLACES` plus `back`, its restricted-data case, its hand-built gears and its comments. Its *Checks* also run `tests/view/gear-rule-panel.test.mjs`.
  - `tests/sim/gear-condition.test.mjs` leaves Slice 9's *Change*, *Checks* and search.
  - **Slice 6**'s *Goal* names „Puste — Plecy” in its walk, and names `tests/view/gear-editor.test.mjs` as left failing (its case „the targets of „Puste” are the places some item fits, each place of the gear” lists six places), made to pass by Slice 19c. Its *Checks* run gear-condition and gear-rule-panel.
  - **New Slice 19c** changes `tests/view/gear-editor.test.mjs` to seven places, „Plecy” last.
- D-459 is now in the *Read* of Slices 5, 6 and 19c.

## Finding 2 — order of 19, 19b, 20

Held right; my earlier edit had set 19b to depend on itself. Now: 19 → 19b (Depends on Slice 19) → 19c (Depends on Slice 19b) → 20 (Depends on Slice 19c). `tests/view/character-gear.test.mjs`, which Slice 19 leaves failing, stands in the *Checks* of no slice before Slice 20.

## Finding 3 — D-318 and other decisions that list actions one by one

Held right for D-318. Its binding sentence lists the actions that lead the mage nowhere one by one (`foundations/decisions.md:12940-12943`), and „Wyrzuć” is not among them.
- **New row 28** adds D-318 a sentence of its own, so the quoted list stays word for word under C23: „Wyrzuć — {rzecz}” leads the mage nowhere and the mage stays (Choice C28). Its *Verification* gains Slice 24's case.
- Slices 24 and 25 now read row 28 and D-318. Slice 24's case quotes the added sentence. Slice 25 keeps the scene's default (`STAYS`, `src/browser/view/scene-picture.ts:143`) and names „Wyrzuć” where the function lists such actions.
- The list already omits „Załóż” and „Napraw”, which also lead nowhere. That gap is older than this change; I name it here and do not fix it.

The other decisions, read for whether they list actions one by one:
- **D-320** (`foundations/decisions.md:13020-13066`) speaks of „the icon of the current action” for every action. No change.
- **D-340** (`12302-12384`) starts with „The start of each action of the character gives an entry of the chronicle in the words in which „Teraz” names the action”, which is generic. Its later paragraphs list special entries (refill, break, loot), none of which concerns „Wyrzuć”. No change.
- **D-293** (`10248-10279`): the time of an action, with a fixed number for „Wyrzuć”. No change.
- **D-367** (`13202-13214`) reads „no action that takes pieces out of the backpack ended”, which is generic and already covers „Wyrzuć”. Slice 25 only puts it in the code's set. No change.
- **D-334 / D-335** (`11670-11758`): searched for lists of „Załóż”, „Opatrz”, „Zjedz”; none found. No change.

These conclusions also stand in a paragraph under the plan's *Foundation entries*.

## Finding 4 — Read lines

- D-179 (`9285-9306`), D-183 (`9370-9393`) and D-480 (`7475-7515`) are added to the *Read* of Slices 5 and 6, and D-65 (`6912-6926`) to Slice 5. Read word by word, none needs a change, because each names the backpack's cap, whose height row 6 sets:
  - D-179: „The backpack is the cap on both sides”.
  - D-480: „while the backpack has room under its cap”.
  - D-65: „while its backpack holds fewer pieces than its cap”.
  - D-183 names no cap.
- D-340 (`12302-12384`) is added to the *Read* of Slice 4.

## Working copies

`.runs/planner/` held the size reports of this repair; removed. No worktree or clone was made. `.runs/base/` was already absent at the end of my first pass; I did not touch it.

## Checks run

| Command | Exit code |
|---|---|
| `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` | 0 |

No test of the product was run.

**Unread material:**
- D-334 and D-335 were searched for lists of actions, not read whole.
- D-183 was searched for capacity wording, not read whole.
- `tests/view/gear-rule-panel.test.mjs` was read at lines 100–145 only.
- `tests/view/gear-editor.test.mjs` was read at lines 1–100 only.
- `tests/sim/gear-condition.test.mjs` was read at lines 75–140 only.

Otherwise as in `reports/planner-report.md`.

**Searches not found or unclear:** whether the scene's function that places the mage names the actions that stay by name or only by default. I saw `STAYS` returned by default at `src/browser/view/scene-picture.ts:201`, so Slice 24's second case may pass before Slice 25. Slice 24's *Goal* asks the report to say which.

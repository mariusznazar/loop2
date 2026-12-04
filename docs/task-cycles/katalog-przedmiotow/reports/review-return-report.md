PASS 7cf6f1a02ad4a682fa7502c275886c791f1632dd

# Review — the commits of the return step, task katalog-przedmiotow

Range `9e4b3e1d1f36014f1a5e4d4090c599086e674259..7cf6f1a02ad4a682fa7502c275886c791f1632dd`, one commit,
`7cf6f1a0`; `git rev-parse HEAD` in the worktree is the head given. Two files: `foundations/decisions.md`
(D-144, D-145, D-310, D-318, D-340, D-454 *Verification*; D-469 a binding sentence, *Rationale*,
*Verification*) and `tests/sim/catalog-loot-weapons.test.mjs:165` (the `decision:` line). No product code.

## Findings

### Critical

none

### Important

none

### Minor

1. `foundations/decisions.md:13687` — D-469 *Relations* stays `derives from D-18` alone, while the
   sentence this step adds (`:13683`, „The data mark for binding (D-379) only a weapon kept piece by
   piece.”) constrains the mark D-379 defines, and its *Rationale* (`:13691`) rests on D-473 („adds its
   blows to a piece at its making (D-473)”). The template puts a relation in the entry that depends on
   the other (`.the-way/elements/decisions/template.md:256-257`); an agent who later changes the mark
   of binding in D-379, or when D-473's branch acts, and follows the relations, does not reach D-469.
   The content agrees with the code, so by the rule on template form (WAY-364) this is Minor. Evidence:
   the diff of the range touches D-469's binding sentence, *Rationale* and *Verification* and leaves
   *Relations* as on the base.

### Out of scope of this range (all Minor; in the task's change, but not in the commits reviewed here)

2. `tests/sim/catalog-loot-weapons.test.mjs:172-174` — the case that now holds D-469's new sentence
   ends with `const counted = { ...ITEMS.wolfHide, binding: true };` and two asserts on that literal's
   own fields; they can fail on no rule of the product. The loop above them (`:166-171`) does hold the
   sentence (probes below), so the sentence is not left unheld; the three lines are dead weight. The
   return report names this itself (*Problems observed*). Outside this range: the range changes `:165`
   alone.
3. `tests/view/character-gear.test.mjs:163-164` — the comment says the case „Catches … a slot that
   nothing fits (the second hand, the head, the torso, the legs) standing only once an item for it
   exists”; the data now give every slot an item, so the case cannot catch that, which is exactly what
   D-454 *Verification* now says (`foundations/decisions.md:13469-13470`). Stale comment outside this
   range; named by the return report.
4. `tests/sim/shield.test.mjs:104` — the case is named „the dodge of 7 from a rank of „Zwinny odskok””
   and lays `agileDodge: 2`; D-144 *Verification* as rewritten here („as a dodge raised by ranks of
   „Zwinny odskok” does”, `:7215-7216`) reads right, the test name does not. Outside this range; named by
   the return report.

## What was checked, claim by claim

- **D-144** (`:7212-7220`): „the stone knife, the spear and the fang knife targets of „Uderz” beside the
  stick and the club” — held by `tests/sim/combat.test.mjs:551-557` (`itemTargets("strike")` equals
  the five) and the laid-weapon case `:509-547`. The shield parts — 7→5 with 2, 20→17 with 3, none from
  the backpack, dodge 5 + shield 2 → 0, the same with ranks of „Zwinny odskok”, shield 9 → 0, practice
  only where the dodge takes damage — match the cases of `tests/sim/shield.test.mjs:58-142`. The
  comparisons of numbers moved out stand in D-478 *Verification* (`:13822-13823`), held by
  `catalog-loot-weapons.test.mjs:139-148`. The unheld list (strike of the three weapons in a fight,
  their breaking, a creature's dodge, end of encounter, „Iskra” with three ranks) and the pair agree.
  No cycle-step wording remains.
- **D-145** (`:7261-7288`): „the club and the spear and not the stick” held by
  `tests/sim/actions.test.mjs:614-621`; the spear's two marks, one rope giving 10 blows as the club's,
  the knives with neither mark held by `catalog-loot-weapons.test.mjs:150-162`; „Odnów — Włócznia”
  added to the unheld list, as its pair's complies already named it. Agrees with the binding sentences
  (`:7236`, `:7240`).
- **D-310** (`:10820-10834`): „the world and the backpack coming before the nature energy” and the
  laid-thing case are held by `tests/sim/rule-signs.test.mjs:257-313` („light short of the target and
  of energy” → „brakuje 1 × próbka”) and `:341-354`; the pair is cut to the place of combat, which no
  test orders against another reason. Agrees with the binding sentence (`:10806-10808`).
- **D-318** (`:12844-12860`): the untrue „the only fuel … the only food” is gone; the held parts match
  `tests/view/scene-picture.test.mjs:146-166`; the unheld list (other fuels, things to light, foods,
  mushrooms and herbs) matches the pair and the binding sentence (`:12832-12839`).
- **D-340** (`:12240-12251`): the test path is gone (the template's `tests:` clause takes no path,
  `template.md:284-287`); the three forms and the count before a name only above one are held by
  `tests/view/chronicle-loot.test.mjs:62-110,154-233`; the paragraph naming no loot is not held (the
  tests compare the paragraph as `{ paragraph: 0 }` alone), so it stays in the pair; the old violates
  „an entry for each piece” is held (`:101-110`, „2 × skóra wilka” in one entry) and was rightly
  dropped. The new pair agrees with „Each list holds the names of its things in lower case” (`:12223`).
- **D-454** (`:13468-13474`): „which no test lays on the screen Postać” — the tests that lay data with
  no item for the worn places (`tests/sim/unfitted-fixture.mjs`, used by `gear-state`, `gear-condition`,
  `gear-editor`, `gear-rule-panel`) lay it for the program editor's „Puste” and the state, none for
  the screen Postać (`tests/view/character-gear.test.mjs` does not import it). True.
- **D-469** (`:13683`, `:13688`, `:13691`): the sentence carries the plan's choice C16 and the second
  bullet of task point 13; it agrees with D-379's binding sentence („a weapon the game's data mark for
  binding”, and „here it gives them to a weapon the data mark for binding alone” in its *Rationale*)
  and with D-473; D-379 *Verification* lays marked non-weapons in tests only, which the sentence about
  the game's data does not forbid. The sentence is held whole by the loop of
  `catalog-loot-weapons.test.mjs:166-171`, so no pair is due; the `decision:` line quotes it exactly
  and `foundation_check.py` accepts it.
- **Settlements to record**: none of the ten rows is touched by this range; the return report's table
  places each, and no binding sentence the range changes contradicts any row.
- Trust boundary: the range changes no product code; nothing to check at the boundary.

## Declined to judge

- The entries the return report says slices changed (D-293, D-333, D-337, D-450 *Verification*): not
  in this range.
- The return report's choices left alone (D-71, D-448's example, no glossary entry for „loot”, D-289):
  they change no file of this range; the whole-change review and the human judge them.

## Checks

| Command / method | Exit | Result |
|---|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | 0 | both `a1037baf` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` (builds, then runs) | 0 | 10 pass |
| probe: `node --import <preload> --test --test-name-pattern="mark of binding" tests/sim/catalog-loot-weapons.test.mjs`, preload setting `binding: true` on `ITEMS.stick` (a counted weapon) | 1 | fails, `AssertionError: stick` |
| the same probe on `ITEMS.rope` (counted, no weapon) | 1 | fails, `AssertionError: rope` |
| the same probe on `ITEMS.fiberCap` (kept piece by piece, no weapon) | 1 | fails, „fiberCap carries the mark of binding as a weapon” |
| manual: each changed *Verification* compared with the tests named above | — | as in *What was checked* |

Each preload was two lines: `import { ITEMS } from "../../dist/browser/sim/data/items.js";` and
`ITEMS.<id> = { ...ITEMS.<id>, binding: true };`. The probes show the test holds both parts of the new
sentence, so they back no finding and were not kept.

Not run: `npm test` with no file (the limit of the cycle); ESLint and the type check (the one code
line changed is a comment).

## Reaches beyond the dispatch

- D-379, `foundations/decisions.md:7872-7933`, read whole: the new D-469 sentence names it.
- `.the-way/elements/decisions/template.md:215-324` (changes, relations, *Verification*): to judge the
  `tests:` clauses, the pairs and *Relations*.
- Tests, by passage: `tests/sim/shield.test.mjs:58-142`, `tests/sim/combat.test.mjs:505-575`,
  `tests/sim/actions.test.mjs:610-640,780-800`, `tests/sim/rule-signs.test.mjs:257-354,448-503`,
  `tests/view/scene-picture.test.mjs:140-220,370-415,775-815`, `tests/view/chronicle-loot.test.mjs`
  (case names and `:117-235`), `tests/view/character-gear.test.mjs:150-175`,
  `tests/sim/unfitted-fixture.mjs` and the names of the cases of `tests/view/gear-editor.test.mjs`;
  `tests/sim/catalog-loot-weapons.test.mjs` whole — to verify the *Verification* claims.

## Working copies

`.runs/review-return/` held the three preload files of
the probes; removed with `rm -rf` by its full path. No worktree or clone was made. No remainder. The
build the focused `npm test` made in `dist/` is the product's own output.

## Unread material

- The task: *To do*, *Decisions in play* and *Settlements to record* read whole; the rest not read.

Everything else the dispatch names was read whole: the twelve decisions by their ranges,
`guidelines/testing.md` and `guidelines/coding.md`. Against the guidelines: the one code line the
range changes is a comment, which alters no assertion, so „Changing an existing test” is not reached;
the dead asserts of Minor 2 depart from the unit-test *Shape* („Bez … wybierania oczekiwania po
wyniku” — the expected value is the literal the case builds), outside the range.

## Searches not found or unclear

none

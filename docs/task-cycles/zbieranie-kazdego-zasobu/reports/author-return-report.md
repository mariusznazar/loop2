# Report of the author — the return step

**Status:** done

**Commit:** `d018ee625c1624e8cb5eb5ecdf94a36d0915f7a6` on `task/zbieranie-kazdego-zasobu`, not pushed. `foundations/decisions.md` +2 −2, both copies of `loop2-scene-art/SKILL.md` +1 −1 each. No code changed.

## What no longer matched and is corrected

1. **D-720**, the violating example. „a new resource that plays the movement of the sticks in other colours” is now caught by the test of `scene-picture-coverage`, so it left the pair. The pair stays for what no test holds, what a player tells apart at 1×. The added text, word for word: "violates: a new resource whose movement is that of the sticks at a beat a little slower, which a player takes for the sticks".
   - EN: The scene shows „Zbierz” and „Obchód” by the movement and the prop of the resource, so that a player tells them apart at 1×. PL: Scena pokazuje „Zbierz” i „Obchód” ruchem i rekwizytem zasobu, tak że gracz odróżnia je przy 1×.
   - Marked `the cycle's`, since the pair is not in the task's text. The other half of the pair, also for the request to quote: "complies: a new resource whose movement kneels and digs with both hands, unlike every other".
2. **D-318**, the *Verification*: „Wytwórz” and „Opatrz” with an item leave the mage "with no movement of a gathering, as „Zjedz” does", in place of "bending it no more than „Zjedz” does". Gathering bends no more, and the test already says it this way. The binding sentences are unchanged.
   - EN: The character walks to the place its action leads it to and stays where it stands at every other. PL: Postać idzie tam, dokąd prowadzi ją czynność, a przy każdej innej zostaje na miejscu.
   - Marked `the cycle's`.
3. **The skill of scene art**, both copies: `gathering-movements.test.mjs` also names another doing that plays a movement of gathering, which the fix of the review added.

## Where each settlement went

- Row 1 (with „Obchód” the character crosses to the other side of the prop and may cover a neighbour or the campfire): the second paragraph of D-364.
- Row 2 (gathering is described in the data and uses no bend sheet): the first paragraph of D-710.
- Projected: D-364, D-720, D-317, D-710, D-540 and the invariant `scene-picture-coverage`, all in the log and compared with the code again.
- Of the cycle: D-367 (the place of an effect with „Obchód”), D-318 and the pair of D-720 (above), and the part map (the trust-boundary line of the page's own pictures).

Both rows and the answers Q1–Q4 are still accepted by the day's advisor alone, not confirmed by Mariusz.

## Compared and left

- Decisions read against the code: D-271, D-316, D-317, D-319, D-364, D-365, D-367, D-540, D-552, D-600, D-710, D-711; the invariant `scene-picture-coverage`; the part-map entries of browser-view and simulation.
- **No environment fact:** the change rests on no new source outside the product. **No glossary term:** the words the code adds (a round, across) are names inside the scene's code. **No new decision or invariant:** the places on a round computed from time follow D-316, the data that say who walks follow D-18, and the length of a movement stands in the skill of scene art and in a test. D-850 to D-869 stay free.
- **D-316, for the task that rewrites its fight sentences:** its *Rationale* says the right edge is the only place where a creature stands on the left. The far side of the bush is now another. That reasoning stays as it is by the rule of this step, and the task leaves D-316 alone.

## Correction of my first report

Finding 1 of `author-report.md` called the animal that runs in through the character at the bush a defect to mend. **D-316 already accepts it:** "Accepted with it: at the right edge the creature runs in past the mage to its left". What this change adds is one more place where it is seen. The request should say it as an accepted effect seen more often; my proposal there, a run in from the left edge, would change an accepted decision and is Mariusz's choice.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 warnings |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 |

Not run again: the build, the view tests and the quality tests, which passed on 41e60ecb; since then only Markdown changed. The whole gate is CI's.

**Changes a user sees:** none in this step.

**Reaches beyond the dispatch:** D-552 and D-711, reached from the search for "described movement".

**Working copies:** none made.

**Other places that state what changed:** searched `bend`, `posture`, `trial`, `pictures/`, `own pictures`, `described movement`, `SCENE_PROPS`, `mageAt`, `movements.ts` and the places of the mage in foundations, guidelines, the skills, src, scripts, tests and README. Changed: the three above. Named only: D-316. True as they stand: the sentences on the bend sheets, which still exist. Code taken over: none.

**Unread material:** the decisions' `template.md` read only by search; the glossary only searched. The guideline of styles stays partly unread, as `author-report.md` says.

**Searches not found or unclear:** none

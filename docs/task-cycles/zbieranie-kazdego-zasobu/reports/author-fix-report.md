# Report of the author — the fix of the review's findings

**Status:** done

**Commit:** `41e60ecb3c8cf2035fb96c1bd24efb530dece6f6` on `task/zbieranie-kazdego-zasobu`, not pushed. All seven findings are fixed; none is contested.

## Findings

1. **Two warnings of the instruction check — fixed.** Both copies of `loop2-scene-art/SKILL.md` name `src/browser/sim/data/movements.ts`. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
2. **D-367 — fixed.** The statement now adds: with „Obchód”, which walks between the two sides of its prop (D-364), the effect stands at the place the character has reached, and the icon of D-365 goes on with a character whose „Obchód” goes on. Its *Relations* (derives from D-364), *Verification* and *Rationale* follow. The test of the icon in `scene-round.test.mjs` cites the sentence, and so does `gear-words.test.mjs`, which quoted the old one.
   - EN: An effect of a gathering stands where the character stood or was walking to, and with „Obchód” where the character has got to. PL: Efekt zbierania pojawia się tam, gdzie postać stała albo szła, a przy „Obchodzie” tam, dokąd postać już doszła.
   - Marked `the cycle's`. No entry derives from D-367 and no invariant names it.
3. **The test of scene-picture-coverage — fixed.** It now collects the movements of every row of `PLAYS`, of its `targets` and of both phases, except the rows of „Zbierz” and „Obchód”; plays of states that are no action are read too. Probe in the built data, each put back after: „Wytwórz — Opatrunek” with the movement of moss, „Wyrzuć” with the herb's on its way, and a third play, `rest`, with the stone's. `node --test tests/view/gathering-movements.test.mjs` exits 1 each time ("moss is gathered in the movement of craft", "herb … of drop", "stone … of rest"). On the real data: exit 0.
4. **The orphaned comment in `drawings-page.test.mjs` — fixed**, removed.
5. **`checkPicturesOfData` — fixed.** An address that does not begin with `/sprites/` stops the command. The finding was right by run as well: with the old script the new test fails on `pictures/forest-tree-snow.png`, with the new one it passes.
6. **The case of a name that differs only in its letters' case — fixed.** The new test `test_a_picture_the_list_names_where_none_lies_stops_the_command` checks `/sprites/Forest-tree-snow.png` and the address of finding 5. The code already refused the first, so only the second was seen failing.
7. **The doubled blank line after D-364 — fixed.**

## Own-work check

**The requirement most likely not met:** finding 2, that the new sentence of D-367 says what the scene does. It speaks of every „Obchód”, while the test that cites it holds one resource, at a few moments.

It was not made when this report was first written; it was made afterwards, on the built game of the branch, whose `src` is the same as at 54486d4f, 41e60ecb and 8708a2dd. The script was a working copy, `.runs/author/own.mjs`, now removed; it ran with `node`.

**The check:** the real simulation read every 200 ms, in 240 runs over two maps, both characters, five paces and 12 seeds, with „Obchód”, „Zbierz” and „Eksploruj” changing at random. The icon of each „Obchód” that ended had to land where the character had got to, and where the same „Obchód” went on, where it had gone since.

**What it showed:** the sentence holds, exit 0: 794 icons, 357 with the character between two places and 90 with an „Obchód” that went on. With the reached place taken out of the built code the check fails, exit 1, on 319 icons; the code was put back.

**Finding 3** was the other candidate, and its check was made with the fix: the three probes above. The third, a movement of gathering in the base row of a play whose key is no action of the data, is one the review did not have.

## Files

.agents and .claude `skills/loop2-scene-art/SKILL.md` (+1 −1 each) and:

```
4	5	foundations/decisions.md
2	0	scripts/drawings.mjs
10	0	tests/invariants/test_application_build_drawings.py
0	1	tests/view/drawings-page.test.mjs
13	6	tests/view/gathering-movements.test.mjs
1	1	tests/view/gear-words.test.mjs
1	0	tests/view/scene-round.test.mjs
```

## Checks

Through the shared queue, in at most 2 test processes:

| Command | Exit |
|---|---|
| `check_instructions.py` | 0, 0 warnings |
| `foundation_check.py` | 0, 0 errors |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on gathering-movements, `tests/view/scene*`, gear-words, `tests/view/drawings*`, `tests/drawing*` | 0 (577 passed) |
| `npm test -- tests/invariants/test_application_build_drawings.py`, with the old `scripts/drawings.mjs` | 1, the case of finding 5 |
| the same, with the new script | 0 |
| `npm run drawings -- --build-only` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 |

Not run: the whole gate, by the constraint for this computer. No look in the browser: the fix changes nothing the game shows. No check ran 15 minutes; the batch waited about 9 minutes for the queue.

**Changed invariant tests:** `gathering-movements.test.mjs` (scene-picture-coverage) and `test_application_build_drawings.py` (a case added; not one of its invariant).

**Reaches beyond the dispatch:** `tests/view/gear-words.test.mjs`, since it quotes the changed sentence.

**Working copies:** `.runs/author/` (two scripts, logs, two copies of files for the probes), removed.

**Other places that state what changed:** searched `D-367` and "previous reading" in foundations, src, tests, guidelines, scripts and the skill. Changed: the quotation in `gear-words.test.mjs`. The other quotations of D-367 use parts that did not change, and the comments of `scene-memory.ts` already say the new rule. Code taken over: none.

**Defects left uncorrected:** the animal that runs in through the character at the far side of the bush, finding 1 of `author-report.md` (D-316); nothing new.

**Unread material:** `decide_entry.md` and `read.md` beside the skill of decisions, and the decisions' `template.md`, not read.

**Searches not found or unclear:** none

# Foundation entries — report 3, five accepted remarks of the foundation review

- **Status:** `done with concerns` — citations and the restore instruction outside my files, below
- **Commit:** `312462eb50151d90f771dd8fa87b02d004b16840` on `task/zapisy-miedzy-wersjami`, not pushed
- **Files (added / removed):** `foundations/decisions.md` 18 / 53 · `foundations/invariants.md` 2 / 2 · `tests/sim/saved-game-archetypes.test.mjs` 2 / 2 · `tests/sim/saved-game.test.mjs` 1 / 1, comment lines only

## The five remarks

All five were made. None needed a new decision of the human.

| Remark | Made | Entry | Meaning | Po polsku |
| --- | --- | --- | --- | --- |
| F-38 | yes | D-234, *Rationale* and *Rejected* | An older save is carried, and a test holds the carrying, so a change of the save's version still asks for no trial restore. The binding sentences did not change. | Starszy zapis przechodzi do nowej wersji, a pilnuje tego test, więc po zmianie wersji próba odtworzenia dalej nie jest wymagana. |
| F-40 | yes | D-403 withdrawn, successor D-213 | The load still refuses an Understanding without „Zawsze” or „Eksploruj”; the rule, its reason, the parts its tests hold and the rejected way still in play stand in D-213, and what the reader adds in D-548. | Reguła zostaje w D-213, a D-403 znika. |
| F-41, part a | yes | `save-version` | The load takes only a well-formed save of the current version and refuses every other whole; data of a refused one enter only through the reader. Part b was not touched. | Wczytanie przyjmuje tylko dobrze zbudowany zapis bieżącej wersji, a dane z odrzuconego wchodzą tylko przez czytnik. |
| #183-5 | yes | D-206, a new paragraph | The version also rises when the shape stays but an older document describes a game the rules no longer make. | Wersja rośnie też wtedy, gdy kształt się nie zmienia, ale stary zapis opisuje grę, jakiej reguły już nie robią. |
| #195-10 | yes | D-386 | The load admits every game state the game makes, but for one with a death not yet settled, which is settled before the view holds or saves it (D-221). | Wczytanie przyjmuje każdy stan gry poza tym ze śmiercią jeszcze nierozliczoną. |

## The cycle's, beside the remarks

- D-213 now says „Zawsze” **or** „Eksploruj”; it said "and". D-403 and the code refuse where either is missing, so this is the same rule read without doubt.
- D-213 names `save-version` in its *Verification*, and the invariant derives from D-213 too.
- *Rationale* of D-386 and D-221 said that a refused save is discarded whole. That is no longer so (D-213), so both now say it goes through the reader. My first step had missed them.
- D-206 *Rationale* gives the price of a raise with no change of the shape: it ends the map runs and loops of every player.
- D-403's rejected way "raising the version of the shape" was not carried over: it weighed one past change.

## Concerns for the orchestrator

1. **`src/browser/sim/saved-game.ts:1682`**, a comment, names D-403. Slice 11, which looks committed, and Slice 12 have the file in their *Change*. Recommended: Slice 12.
2. **`guidelines/coding-saved-game.md:72, 98`** name D-403, and line 98 repeats "„Zawsze” i „Eksploruj”". Slice 32 has the file.
3. **`backup_and_restore.md`:** the dispatch gives it to a slice, but a search of the plan finds it in none. The copies are `.claude/skills/loop2-deploy/references/backup_and_restore.md` and the same path under `.agents/`; in each, lines 283-287, 302, 389-390 and 509 say that an older save starts a new game. The step at line 509 takes a new game with a warning for a correct result. Recommended: name it in the *Change* of a slice.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, before the change | 1 | 46 errors |
| the same, on the committed content | 1 | 49 errors; the three new are the citations of D-403 in concerns 1 and 2 |
| `git diff --check` | 0 | nothing |

No product test and no gate was run. The other 46 errors stood before this step.

**Test comments:** the line of D-403 in `tests/sim/saved-game.test.mjs` cites D-213 now, and the line of D-213 in `tests/sim/saved-game-archetypes.test.mjs` has the new words; the head comment of that file no longer names D-403. The first sentence of D-386, which many tests quote, was left word for word and the exception stands as a sentence after it.

**Own-work check:** binding text of D-206 is 477 words, D-213 432, D-386 362; no paragraph is over 300 words. No behaviour changes with this commit.

**Reaches beyond the dispatch:** *Rationale* of D-221.

**Working copies:** `.runs/foundation/`, removed before the return.

**Other places that state what changed:** searched for `D-403` in every tracked file and for "discarded whole" and "discards" in the decisions. Changed: the entries and comments above. Only named: the places in the concerns.

**Unread material:** of the review file only F-38, F-40, F-41 and the rows #183-5 and #195-10, as the dispatch gives.

**Searches not found or unclear:** no slice of the plan was found that changes `backup_and_restore.md`

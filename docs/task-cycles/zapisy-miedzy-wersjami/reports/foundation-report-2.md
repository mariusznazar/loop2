# Foundation entries — report 2, how long the notice stands

- **Status:** `done with concerns` — two readings of the ruling to confirm, below
- **Commit:** `011689f435372987b46bffd881816de03bcb041f` on `task/zapisy-miedzy-wersjami`, not pushed
- **Files:** `foundations/decisions.md` 12 / 16 (added / removed)

## Entries

| Entry | Mark | Meaning | Po polsku |
| --- | --- | --- | --- |
| D-286 | the ruling of 2026-12-22 | A sentence that says what the player has lost or has to fix stands above every screen until the player closes it with its own button; every other sentence leaves at the first change of screen. | Zdanie o tym, co gracz stracił albo ma poprawić, stoi nad każdym ekranem, aż gracz zamknie je jego przyciskiem; pozostałe znikają przy pierwszej zmianie ekranu. |
| D-96 | Foundation entries, row 3, and the ruling | The notice of a carried game and the sentence of a discarded save stand as D-286 gives. | Komunikat po przeniesieniu i zdanie o odrzuconym zapisie stoją tak, jak mówi D-286. |

Accepted, as the orchestrator passed the ruling on: "the notice of carrying stands until the player closes it, through changes of screen, with a close button of its own; the page's other sentences behave as today"; "A closed sentence does not come back after a reload; one not closed may be gone after a reload, and no new field of the save is added to keep it".

## Concerns: two readings of the ruling, both the cycle's

1. **The sentence leaves with its game.** D-286 says it stands until closed "or until the game it stands above is no longer on the page": at „Wyloguj”, a reset or a restore. Otherwise a notice about one game would stand above another. Cost if wrong: that clause, its example and its reason.
2. **A reload before any save was stored.** The page then opens the same old document anew, so its sentence stands again, even where the player had closed the earlier one. The spec says the same under *Opening of a save* ("If the save fails and the player reloads, the same old document is carried again and the notice stands again"). Taken literally, the ruling's "does not come back after a reload" would need memory outside the save. Cost if wrong: one sentence of D-286 and such a memory in the browser.

Left open for Slice 22: the name of the close button. The ruling gives none and D-286 fixes none; the report of the catch-up uses „Zamknij”.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, before the change | not recorded | 39 errors |
| the same, on the committed content | 1 | 40 errors; the one new is below, none is in `foundations/` |
| `git diff --check` | 0 | nothing |

New error: `tests/view/page-screens-by-address.test.mjs:1017`, the quotation of D-286. Its test expects the sentence of an older save to leave at the first change of screen, which D-286 now denies, so the line stays until Slice 23 rewrites the test. No other test comment quotes a changed sentence, so none was changed. No product test and no gate was run.

**Own-work check:** D-96 has 556 words of binding text, its longest paragraph 238; the diff holds only D-96 and D-286. No behaviour changes with this commit.

**Reaches beyond the dispatch:** none.

**Working copies:** `.runs/foundation/`, removed before the return.

**Other places that state what changed:** searched for `D-286`, "first change of screen" and "sentence above" in the foundation, guidelines, `.claude`, `src` and `tests`. Changed: D-96 and D-286. Only named, outside my files: comments in `src/browser/view/page-game-acts.ts:17, 70`, `src/browser/view/page-sentences.tsx:2, 19` and `src/browser/view/app.ts:390`, all in the *Change* of Slice 22; `src/browser/view/page-places.ts:61`, which says the sentences leave at the first change of screen and is not in that slice's *Change*; the comment and the test at `tests/view/page-screens-by-address.test.mjs:1012-1048`. `guidelines/styleguide-browser-view.md:1538` and `guidelines/coding-browser-module.md:412` only cite D-286.

**Unread material:** none

**Searches not found or unclear:** none

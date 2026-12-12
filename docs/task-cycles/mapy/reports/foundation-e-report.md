# Foundation agent E report — the fact `game-icons-padlock-title` and the line of `icon-credits`

**Status:** done
**Commit:** `ec610866` on `task/mapy` (after `c2862ec1`): `docs: :card_file_box: the fact game-icons-padlock-title, and icon-credits rests on it`
**Files:** `foundations/environment_facts.md` (+6, new entry after `game-icons-knapsack-title`), `foundations/invariants.md` (one line, *Rests on* of `icon-credits`).

## Entries

- `game-icons-padlock-title` — the cycle's.
  - English: The page of Lorc's icon `padlock` on game-icons.net names the icon "Padlock icon".
  - Polish: Strona ikony `padlock` autora Lorc w serwisie game-icons.net nazywa ikonę „Padlock icon”.
  - Source written: `https://game-icons.net/1x1/lorc/padlock.html` (archived: `https://web.archive.org/web/20260530222700/https://game-icons.net/1x1/lorc/padlock.html`, 2026-05-30) § heading — "Padlock icon"; read 2026-12-12. Verified by me: a plain GET of the page (HTTP 200) gives `<h1 id="icon-name" itemprop="name">Padlock icon</h1>`; the page carries the author name Lorc. The archived copy is the latest capture with status 200 in the Internet Archive's CDX index (checked 2026-12-12); I opened it and its `h1` is the same. The licence is not restated in this fact; `game-icons-licence` holds it.
- `icon-credits`, line *Rests on* — the cycle's.
  - English: The invariant `icon-credits` now rests also on `game-icons-padlock-title`, so the padlock icon's credit has a title fact; its rule, *Method*, *Derives from*, *Part* and *Violated* are unchanged.
  - Polish: Niezmiennik `icon-credits` opiera się teraz także na fakcie `game-icons-padlock-title`, więc kredyt ikony kłódki ma fakt o tytule; jego reguła i pozostałe pola nie zmieniły się.
  - Added: ` · game-icons-padlock-title` at the end of *Rests on*, after `game-icons-knapsack-title`.

Step 4.4 for the invariant: no decision's *Verification* changes (the invariant's identifier and `D-27` are unchanged). The fact has no further dependant to hand on to.

## Check

`python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 186 errors, all quotations of changed sentences in tests and one `listed` line for `design-token-contrast` (`foundations/invariants.md:498`); none names `game-icons-padlock-title` or `icon-credits` (searched the output for `padlock` and `icon-credits`: no hit). The count equals the executor's 186. Output kept at `.runs/foundation-e/check.txt` only until removal (not kept; see below).

## Unread material

- `elements/common/way_of_working.md` and `elements/common/rules.md` (the shared rules the two skills refer to) — not read; I followed the two `SKILL.md` files, their step files (`read.md`, `decide_entry.md`, `draft.md`, `write.md` of both elements) and the fact template, and copied the form of the neighbouring entries.
- `elements/invariants/template.md` — not read; the only change is one identifier in *Rests on*.
- `tests/invariants/test_icon_credits.py` — not read; its `TITLES` and `AUTHORS` tables are the executor's, as the handoff says.
- `foundations/environment_facts.md` and `foundations/invariants.md` — read around the neighbours and the entry only, not whole.
- The fetched page and the archived copy were only checked for the heading and the author name, not read whole.

## Searches not found or unclear

- none (`game-icons-padlock-title` was not in `foundations/` before: confirmed by a search of `foundations/` for `game-icons-`; the withdrawn identifiers list holds no entry of that name).

## Working copies

`.runs/foundation-e/` (padlock page, archived copy, check output) in the worktree: removed by its full path before return.

## For the executor

`tests/invariants/test_icon_credits.py` needs `"padlock.svg": "Padlock icon"` in `TITLES`, `"padlock.svg": "Lorc"` in `AUTHORS` and the fact in its list comment.

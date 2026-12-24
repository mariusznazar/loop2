# Report — executor of slice 13

## Status: done with concerns

Slice 13 is made and walked. The concerns are outside its *Change*: stale pick-order lists in five test places, and the Foundation entries rows 22 and 23 are not in the branch.

## Commit and files

`6971acd7` — feat: „Żar” and „Szron” have their own icons and credits (slice 13, D-27, D-290), on `task/skutki-w-walce-i-czary-slice-13`, base `8d514017`.

| File | added | removed |
|---|---|---|
| `assets/icons/burning-embers.svg` | 1 | 0 |
| `assets/icons/frozen-orb.svg` | 1 | 0 |
| `src/browser/sim/data/actions.ts` | 4 | 4 |
| `src/browser/view/credits.ts` | 10 | 0 |
| `tests/sim/spells-data.test.mjs` | 6 | 1 |
| `tests/view/icon-credits.test.mjs` | 4 | 0 |
| `tests/view/icons.test.mjs` | 4 | 0 |
| `tests/view/spells-pick.test.mjs` | 12 | 4 |

The tree is clean after the commit.

## Where the icon files come from

Both files are `lorc/burning-embers.svg` and `lorc/frozen-orb.svg` of https://github.com/game-icons/icons at the commit `ICON_SOURCE_COMMIT` (`82d948…`), so the sentence of `credits.ts` about that commit stays true. Preparation: the black background path removed, `#fff` set to `#f4f4f5`; the same steps applied to the source's `whirlwind.svg` give `assets/icons/whirlwind.svg` byte for byte. Both pages on game-icons.net were fetched on 2026-12-23: headings "Burning embers icon" and "Frozen orb icon", "by Lorc under CC BY 3.0". The download from the page differs from the repository file in the path data (burning-embers: length 2167 against 2168; frozen-orb: same length, other characters); I did not look further at the difference.

## Checks

Test first; the failing runs before the code (the tests edited, the code not):

| Command | Before the code | After |
|---|---|---|
| `npm test -- tests/view/spells-pick.test.mjs` | exit 1 (1 fail: the spells' icons) | exit 0, 10/10 |
| `npm test -- tests/view/icons.test.mjs` | exit 1 (14 fail) | exit 0, 51/51 |
| `npm test -- tests/sim/spells-data.test.mjs` | exit 1 (1 fail: icons and titles) | exit 0, 15/15 |
| `npm test -- tests/view/icon-credits.test.mjs` | exit 0 (the added rows have no file yet, so nothing to fail) | exit 0, 3/3 |
| `npm test -- tests/invariants/test_icon_file_content.py` | not run before | exit 0, 2 tests |

On the untouched base: `spells-pick` exit 1 (the order test lacked „Żar” and „Szron”; repaired here), `icons` exit 1 (2 fail: the shared stand-in icon; repaired here), `icon-credits` and `spells-data` exit 0.

Also run: `tests/quality/test_quality_invariants.py` exit 0 (8 tests, about 3 min), `tests/quality/test_function_and_file_size.py` exit 0, `tests/view/repair-pick`, `combat-line-spells`, `spell-trees`, `suppressed-pick` exit 0.

`python -B .the-way/elements/common/foundation_check.py`: exit 1, 4 errors, none in a file of this slice or caused by it:
- `tests/view/pressure-pick.test.mjs:74`, `tests/view/repair-pick.test.mjs:75` and `:139`: the quotation stands in no binding sentence of `D-290` (they quote the text before „Żar”, „Szron”);
- `foundations/invariants.md:1551`: `craftsman-first-maps` reads `test` and no test cites it.

I did not run the check in a separate checkout of the base; the three quoted files, `foundations/decisions.md` and `invariants.md` are unchanged by this slice.

Failing tests outside my *Change*, each failing the same way with `actions.ts` and `credits.ts` put back to `8d514017` for the run (then restored): all read pick lists without „Żar” and „Szron”.
- `tests/view/pressure-pick.test.mjs` — 1 fail („Ucisk” after the spells of combat);
- `tests/view/rule-pick-view.test.mjs` — 1 fail (the six groups of D-290);
- `tests/view/rule-picks.test.mjs` — 1 fail (the six named groups);
- `tests/view/program-editor.test.mjs` — 2 fail (the six named groups; "every program the editor builds passes setProgram").

`repair-pick`, named by the handoff as red before, passed here.

Not run: the full gate, `tests/sim` and `tests/view` whole, `progression` (handoff).

No check ran longer than 15 minutes.

## Own-work check

Requirement judged most at risk: the files are prepared as `whirlwind.svg` is and are the pictures of the named pages. Check: the preparation script run on the source's `whirlwind.svg` compared with the file in the game (identical), then the page headings, author and licence read; the two icons seen drawn in the pick and on Wiedza. Passed.

## Walk

Windows 11, Playwright CLI (Chromium), local start `https://127.0.0.1:60117`, made-up account `agent@example.test`; computer layout 1280×720, phone layout 360×740 with touch. State composed with a copy of `compose-state.mjs`: added an attack of the bear and a held bandage, and, by a direct write into the Understanding, „Ucisk” and the tree `tending` (the discovery steps did not bring them; the game loaded the document). So how „Ucisk” is discovered is not checked, only where the cells stand beside it.

| Case | By what | Verdict |
|---|---|---|
| Pick, group „Żywność i walka”: … „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Załóż” | computer, buttons read from the page | passed |
| Cells show „(15 energii natury)”, „(25 energii natury)” and their descriptions under them | computer and phone, cell text | passed |
| Each cell draws its own icon | mask of the cell and screenshot | passed |
| A rule with each spell: rows „Zawsze → Żar” and „Zawsze → Szron”, „tylko w walce” | computer and phone, rule list | passed |
| Both icons on Wiedza, the detail of „Żar” with description, time and price | computer and phone | passed |
| Both credits, with title, Lorc, page link, CC BY 3.0, „zmienione (bez tła, jasny kolor)” | the window of credits on Siedziba, both layouts | passed |
| Phone measure on the pick, Wiedza, the credits | `phone-measure.js` | pick: clean apart from the 4 px of the tab bar; see below |
| Side observation | console | computer: no errors; phone: one 401 for `/api/account` before sign-in, ordinary |

What I did not check: a fight in which the spells are cast (not this slice), the credits on the login card (the same component), motion, other browsers. Noticed, not from this slice (it changes no layout): on Wiedza at 360 px the fourth tab „Umiejętności” reaches past the window inside the scrolling tab bar; in the credits window the links are 17 px high (links inside running text, which D-396 exempts).

No case fell wrong.

## Screenshots (made-up account only)

Pushed to the branch `loop2/skutki-w-walce-i-czary` of `mariusznazar/screenshots`, commit `6a0651a3b3458caf04524eda1360ddcd0854b0c4`:

- ![Wybór czynności, komputer: „Zawierucha”, „Żar”, „Szron”](https://github.com/mariusznazar/screenshots/blob/6a0651a3b3458caf04524eda1360ddcd0854b0c4/loop2/skutki-w-walce-i-czary/slice13-pick-computer.png?raw=true)
- ![Wybór czynności, telefon](https://github.com/mariusznazar/screenshots/blob/6a0651a3b3458caf04524eda1360ddcd0854b0c4/loop2/skutki-w-walce-i-czary/slice13-pick-phone.png?raw=true)
- ![Wiedza, „Żar” i „Szron” z ikonami](https://github.com/mariusznazar/screenshots/blob/6a0651a3b3458caf04524eda1360ddcd0854b0c4/loop2/skutki-w-walce-i-czary/slice13-wiedza-1.png?raw=true)

## Reaches beyond the dispatch

- `src/browser/sim/understanding.ts` (discovery of trees) and `src/browser/sim/data/skills.ts` (`tending`), read in part, to compose the walk's state.
- `foundations/environment_facts.md` and `invariants.md`, searched for `whirlwind`, `burning-embers`, `frozen-orb`; D-290 found by search.
- `.claude/skills/loop2-play/compose-state.mjs`, `tests/view/spells-pick.test.mjs` whole.

## Working copies

All in the worktree `skutki-w-walce-i-czary-s13`, each removed by its full path:
- `.runs/executor-13/` (downloads, edit scripts, logs) — removed;
- `.runs/executor-13/base` (worktree of `8d514017`, unused since it had no `node_modules`) — removed with `git worktree remove --force` and `prune`;
- `.playwright-cli/` — removed;
- `.runs/screenshots/` (clone) — removed.

Left on purpose: `.runs/checks/slice13-console.txt` (the skill keeps it until the cycle ends; no chronicle saved, no error of the game occurred) and the product's own `.runs/local-start/`, `dist/`. The local start was stopped and the browser closed.

## Other places that state what changed

Searched: `whirlwind`, `burning-embers`, `frozen-orb` over `src`, `tests`, `foundations`; the D-290 sequence „Zawierucha”, „Ucisk” over `tests` and `src`.

- Changed, in *Change*: the icon and title of `ember` and `frost` in `actions.ts`; the hand-written lists in `icons`, `icon-credits`, `spells-data`, `spells-pick`.
- Named only, outside *Change*:
  - `foundations/environment_facts.md`: no `game-icons-burning-embers-title` and no `game-icons-frozen-orb-title` (Foundation entries, row 22);
  - `foundations/invariants.md:337` (`icon-credits`, *Rests on*): lacks the two facts (row 23). Row 20 (D-290) is in place. Evidence for row 22: source `https://game-icons.net/1x1/lorc/burning-embers.html` § heading "Burning embers icon", `https://game-icons.net/1x1/lorc/frozen-orb.html` § heading "Frozen orb icon", read 2026-12-23;
  - `tests/view/pressure-pick.test.mjs:74`, `tests/view/repair-pick.test.mjs:75` and `:139`: old quotation of D-290;
  - `tests/view/pressure-pick`, `rule-pick-view`, `rule-picks`, `program-editor`: pick lists without the two spells (failing tests above).
- Repeats taken over: none; a credit row per icon is the shape of that table.

## Choices

- Icon files from the source repository at the pinned commit, not the page's download. Rejected: the page's download, which would need the comment of `credits.ts` changed. Cost if wrong: two files replaced.
- The icon test of `spells-data` lists the two spells after `SPELLS`; the constant `SPELLS` stays as it was, since other tests of the file use it.

## Unread material

None of the passages the dispatch names; `.claude/skills/loop2-play/SKILL.md` and `guidelines/coding.md` read whole.

## Searches not found or unclear

- The facts `game-icons-burning-embers-title` and `game-icons-frozen-orb-title`: not found, though the slice's *Depends on* names Foundation entries rows 22 and 23.
- The plan says "fetched from its page", while the game's other icons of this kind come from the source repository; taken as above.

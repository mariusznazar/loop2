# Report 3 — the fix of the review's findings

**Status:** done. Fix range `fa0839a37..e7e1809ac`, pushed to `task/nowe-mapy-maga`.

**No number, no data of a map and no rule of a program changed.** The two files of the simulation that
changed (`map-rows-mage.ts`, `reference-programs.mjs`) changed in comments alone, so the measurement running
on `fa0839a37` stays valid for this head, and I ran no short check again.

| Commit | What |
| --- | --- |
| `47de21a1f` | D-1340 and the quotes of it in `tests/sim/land-bounds.test.mjs` (I1) |
| `cf4d15adc` | both copies of the skill for the scene (M1) |
| `e7e1809ac` | two comments (M2, M3) |

## Findings

- **I1 — fixed.** *Verification* of D-1340 now says that no invariant and no test checks that a journey does
  not take over a skill a map suppresses beyond its land, with one example that complies and one that
  violates. The two test lines that quoted the whole sentence now quote only up to what each test holds: the
  first up to "which neither its land", the second up to "others of its own". Shown by
  `tests/sim/land-bounds.test.mjs` (exit 0) and `foundation_check.py` (0 errors).
- **M1 — fixed** in both copies, which are identical (`cmp`): `slope12` belongs to „Zbocze — zamieć”, the pair
  `dusk` with `blizzard` is taken, and `map-rows-mage.ts` stands in the list of the files of the map rows. I
  compared the list of pairs with the rows of the data: the twelve pairs agree. The passage was wrapped anew.
- **M2 — fixed.** The comment says "a weapon, whose strike costs less, does".
- **M3 — fixed.** The comment no longer gives the untrue reason; it says that the program takes the blow that
  answers to keep one fight for every creature, and that a rule that dodges while the bear prepares its
  defence would solve a few more map runs of Las — trzy niedźwiedzie. The program is unchanged. I did not run
  `bears.mjs` again; the claim rests on the reviewer's numbers (94 % against 91 %, 94 % against 89 %).
- **M4 — done, no defect found.** I let the reference program solve each map in the running game (headless
  Chrome, 1280 × 720 and 360 × 740 with touch) and read the text on the line „Teraz” and in the window
  „Koniec przejścia”. The script read the same text in both places on all five maps and in both layouts:
  „Las — naganka rozwiązany”, „Las — trzy niedźwiedzie rozwiązany”, „Pustkowie — głusza rozwiązane”,
  „Las — łowisko rozwiązany”, „Zbocze — zamieć rozwiązane”. No console errors. I looked at screenshots of the
  window for two: głusza on the phone, where the title breaks into two lines and is whole, and trzy
  niedźwiedzie on the desktop. The other windows I know from their text alone. Script: `reports/probes/endtexts.mjs`.

## Foundation entries

- D-1340, corrected in *Verification* alone, `the cycle's`.
  - EN: A map may suppress more skills than its land, and the entry now says that no test checks that a
    journey does not take those over.
  - PL: Mapa może wyłączać więcej umiejętności niż jej kraina, a wpis mówi teraz, że żaden test nie sprawdza,
    czy wędrówka ich nie przejmuje.

## Checks

- Exit 0 on the final code: `tests/sim/land-bounds.test.mjs`, `tests/sim/map-landscapes.test.mjs`,
  `tests/sim/rule-faults-reference.test.mjs`, `tests/sim/data.test.mjs`.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- ESLint and Prettier: clean on the three code files. Prettier reports both copies of the skill for the scene;
  it reports the version before this fix too, so I left their format as it is.
- **Not run:** the full gate, `tests/browser/`, every other test file, the short check of the maps.

## Defects left uncorrected

none

## Unread material

- The full measurement on `fa0839a37`: I neither waited for it nor read it.
- `reports/probes/review-land-suppresses-mutation.txt`: named in I1, not opened.

## Searches not found or unclear

- In the lines the change adds, I searched for the wordings of M2 and M3 and for D-1340. They stand only in the
  places fixed above.

## Own-work check

I read the whole diff before the commits. Each change stays with its finding; the one addition is the new
wrapping of the passage in M1.

## Working copies

All stood in `.runs/author/` of the worktree: copies of the scripts of `reports/probes/`, test outputs,
screenshots and the log of the local start. The directory is removed and both local starts are stopped. The
script worth keeping is in `reports/probes/endtexts.mjs`.

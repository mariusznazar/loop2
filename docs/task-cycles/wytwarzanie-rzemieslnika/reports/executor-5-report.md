# Executor report — slice 5: four icons picked, and their titles recorded

**Status:** done with concerns

**Commits** (on top of slice base `704eff83`):
- `8c7505c1` docs: record the titles of the four icons of the craftsman's making
- `22e23049` docs: pick the stone wheel for sharpening, in place of the sharp axe

**Files changed (sum of both commits):**
- `foundations/environment_facts.md`: 1 entry block added per icon (four in total, one of them then replaced), plus one withdrawn row. Net: +31 lines, -0 lines of prose; `game-icons-sharp-axe-title` withdrawn in the table with successor `game-icons-stone-wheel-title`.
- `foundations/invariants.md`: `icon-credits` *Rests on* gains `game-icons-flint-spark-title`, `game-icons-sparkles-title`, `game-icons-stone-wheel-title`, `game-icons-sewing-needle-title`; its sentence is unchanged.

No SVG file was added to `assets/icons/`; that comes in slice 32.

## The four picks

Each title, author and page was read on the icon's own page; the archived copy from the Internet Archive CDX index holds the same heading.

| Use | File name | Title (heading) | Author | Page | Archived copy |
|---|---|---|---|---|---|
| item „krzesiwo” | `flint-spark` | "Flint spark icon" | Delapouite | https://game-icons.net/1x1/delapouite/flint-spark.html | 2025-10-11 |
| both „Skrzesaj” actions (shared) | `sparkles` | "Sparkles icon" | Delapouite | https://game-icons.net/1x1/delapouite/sparkles.html | 2025-11-13 |
| „Naostrz” | `stone-wheel` | "Stone wheel icon" | Delapouite | https://game-icons.net/1x1/delapouite/stone-wheel.html | 2025-07-20 |
| „Załataj” | `sewing-needle` | "Sewing needle icon" | Lorc | https://game-icons.net/1x1/lorc/sewing-needle.html | 2025-12-02 |

Identifiers in the environment facts: `game-icons-flint-spark-title`, `game-icons-sparkles-title`, `game-icons-stone-wheel-title`, `game-icons-sewing-needle-title`, each with a *Source* line (archived copy, § heading, read 2026-12-23).

Withdrawn: `game-icons-sharp-axe-title` (the first pick for Naostrz; withdrawn because it reads as the hatchet item; successor `game-icons-stone-wheel-title`). Nothing else rested on it.

## The picture

`.runs\task-cycles\wytwarzanie-rzemieslnika\reports\executor-5-icons.png` — a working file, ignored by `.gitignore` (`.runs/`), not committed. It shows the seven neighbours (hatchet, auto-repair, claw-hammer, campfire, match-tip, spark-spirit, knapsack) and the candidates, each at 24 px (the game's line height, via a CSS mask as the game draws icons, `src/browser/styles.css` `.icon-mask`), 48 px and 96 px, on a dark background. The text samples on the right of the picture were clipped by the page width and show only part of the words; the icon-beside-text strip is too small to judge the pick.

The picture was made from the game's own neighbour files in `assets/icons/` and the candidates from game-icons.net (transparent variant, as the mask needs).

## What the picture showed, and what changed

- `sharp-axe` (first pick for Naostrz): an axe with a round blade, reads as the hatchet item at every size. **Replaced** by `stone-wheel`.
- `stone-wheel` (replacement): a round grinding stone; no axe, no gear teeth, so it is not confused with `hatchet` or `auto-repair`. At 24 px it reads as a disc; it could be taken for a shield (`tribal-shield` is in the game). Kept, with that concern.
- `flint-spark` (krzesiwo): a chunky spark burst. At 24 px it is close in silhouette to `match-tip` (the „Zapal” icon). No flint-only icon was found: `flint`, `flint-stone`, `flint-shard`, `pyrite` returned 404 on game-icons.net under the author names tried; `stone-pile` (delapouite) exists but is stone, not flint. Kept, with the similarity concern.
- `sparkles` (shared Skrzesaj): a star cluster, distinct from `spark-spirit` (a flame-like spirit) and `match-tip`. Kept.
- `sewing-needle` (Załataj): a needle with a thread loop. Thin at 24 px, clear at 48 px; no shape of `auto-repair` (a gear with a wrench). Kept.
- Candidates weighed and not picked for Naostrz: `pointy-sword` (a blade with sparks; reads as a weapon, not sharpening), `knife-thrust` (a dagger; weapon), `stone-axe` (an axe with a stone head; too close to `hatchet`). Not picked for flint: `fire-gem` (a gem, not flint), `fire-ray` (a flame ray). Not picked for mending: `needle-drill` (a drill).

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, "0 errors" (run after the second commit's staging).
- `npm test -- tests/view/icon-credits.test.mjs` — exit 0; 3 of 3 pass (run after the second commit's staging; first run earlier also 3 of 3).
- Not run: the full `npm test` (binding words: not to be run); the foundation check with test citations (not named by the handoff).

## Concerns for the orchestrator

1. `flint-spark` and `match-tip` are similar spark bursts at 24 px. The item „krzesiwo” and the action „Zapal” may read alike. A human look at the picture decides it; no alternative flint icon was found.
2. `stone-wheel` at 24 px may read as a shield or disc. Its neighbours (`tribal-shield`) are in the same family of round shapes.
3. `sewing-needle` is thin at 24 px.
4. The author and title strings for the credits (slice 32) come from the pages as read here; the SVG download in slice 32 should re-check them.

## Working copies

- The `.runs/executor-5/` working directory (the neighbour and candidate SVG copies, the sheet HTML, the server log, test logs) was removed by full path. Nothing from it is kept in `reports/` except the picture above.
- The local HTTP server (`python -m http.server` on 127.0.0.1:8765) was stopped; port check returned 000.
- The browser was closed.
- The first picture attempt was a blank `about:blank` screenshot; it was deleted.

## Reach beyond the dispatch

- Read the environment-fact template in part (Source and the sentence rules) and the withdrawn-identifiers table in `foundations/environment_facts.md`.
- Read `src/browser/styles.css` lines 1640–1655 (the icon mask rule) and grepped the game's icon sizes, to draw the picture as the game draws icons.

## Searches not found or unclear

- `flint`, `flint-stone`, `flint-shard`, `pyrite` icon pages (game-icons.net, delapouite and lorc): not found.
- `whetstone`, `grindstone`, `sharpening-stone`, `sewing`, `patch`, `stitches`, `thread-needle`: not found under the author names tried.
- Whether the picks read well at the game's real cell size in the running game: not checked (the picture is a sheet, not the game).

## Other places that state what changed

- `icon-credits` is the only place that lists the four icons as *Rests on*; the change swapped one name for another, and the rest is unchanged.
- No other place in `foundations/` names the four icons (searched by identifier).
- The game's credits (SVG files, data icon names) are not changed in this slice.

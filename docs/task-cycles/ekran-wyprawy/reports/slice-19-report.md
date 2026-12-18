done

# Slice 19 report — the counter under „Kronika” and the description under „Teren” of the computer layout

Base: 5d0e76377aea7d2ed5391ff8b9ddaf4e0e89e65b. Commits: f1c2a5f5 (code and the tabs-area cases), 73eb69fe (lookups in two test files outside the plan's Change). Task branch, not pushed, tree clean.

## Files changed

- `src/browser/view/tabs-area.tsx` (+22 / −8 net with the doc comment): `TABS` became `computerTabs(newEntries)`; „Kronika” gets `counter: { text: "+{n} nowe" }` from `snapshot.newEntries` (Slice 16's memory), none at zero; „Teren” gets `counter: { description: "tabela odkrytych kafelków" }`. No stylesheet or control changed (the shared tab already draws `.tab-counter` in `text-label` and `.tab-description` in `text-secondary`).
- `tests/view/tabs-area.test.mjs` (+89 / −4): two new cases written first (seen failing), helpers `tabNamed`/`counterOf`/`descriptionOf`, and the three existing lookups of the tab pointed at `tabNamed`.
- **Changed outside the plan's Change because the orchestrator sent me back to it:** `tests/view/run-screen.test.mjs` (helper `tabNamed`; `buttonNamed(tabs(), picked)` ×3, `buttonNamed(area, "Teren")` ×2, `buttonNamed(tabs, "Teren")` now `tabNamed`; the `button.textContent === "Teren"` compare near the end now reads the first text) and `tests/view/chronicle-game.test.mjs` (helper `tabNamed`; six `buttonIn(runScreenOf(root), "Teren"/"Kronika")` calls now `tabNamed`; `tabsPressed` reads the first text of the pressed button). Lookups only; no expectation changed. Cause: the requirement changes what a tab holds under its name, so its whole `textContent` is no longer just its name.
- Other test files under `tests/view` naming „Kronika”/„Teren” (`git grep -n -E '"Teren"|"Kronika"' -- tests/view`): `run-screen-phone`, `run-screen-phone-acts`, `map-page`, `maps-screen`, `shared-controls`. All green unchanged (11/0, 8/0, 13/0, 5/0, 172/0); no lookup needed repair.
- Orchestrator's answer to Q2 followed: „+{n} nowe” for every n.

## Checks (command → exit code)

- `npm test -- tests/view/tabs-area.test.mjs` before the product change → 1 (the two new cases failed at their assertions: „Kronika picked: expected "tabela odkrytych kafelków", got null”, and a missing counter); after → 0 (18 pass).
- `npm test -- tests/view/run-screen.test.mjs` → base 0 (25/0); after the code, before the lookups were repaired, 1 (18 pass, 7 fail); after the repair 0 (25/0).
- `npm test -- tests/view/chronicle-game.test.mjs` → base 0 (4/0); before repair 1 (1/3); after 0 (4/0).
- `npm test -- tests/view/run-screen-phone.test.mjs`, `run-screen-phone-acts`, `map-page`, `maps-screen`, `shared-controls` → 0 each.
- `npx eslint src/browser/view/tabs-area.tsx tests/view/tabs-area.test.mjs tests/view/run-screen.test.mjs tests/view/chronicle-game.test.mjs` → 0; `npx prettier --check` on the same → 0.
- `python -B .../foundation_check.py` → 0 (0 errors). An earlier run gave 1 for two `decision:` lines I wrote that quoted a clause and not the start of a sentence of D-276; fixed to the whole first sentence, rerun 0.
- Full `npm test` not run (WAY-160).

## Own-work check (WAY-164)

Requirement most likely not met: the counter counts from the same memory as the phone's, stands at nothing at zero and does not appear while „Kronika” is shown; the description stands in `text-secondary`, not the counter grey. Checks: the test „under Kronika stands „+{n} nowe”…” records an entry while „Kronika” is picked (no counter), picks „Teren”, records 2 then 1 more („+2 nowe”, „+3 nowe”), picks „Kronika” (gone), and reads the `color` of the counter through the real stylesheet (`var(--text-label)`, not `--accent`); the test „under Teren stands the description…” checks the text with „Kronika”, „Teren”, „Kronika” picked, none under „Kronika”, and `var(--text-secondary)`. Both pass; the walk below read the same in the running game. Mutations considered: `+${n}` without „ nowe”, a counter at zero, `invites: true`, the description under the wrong tab or tied to the pick — each is caught. Not caught: a count read from another source that agrees with `snapshot.newEntries` in the tested sequences (the memory's own cases are in `chronicle-picks.test.mjs`).

## Walk (walkthrough.md)

The change alters what a user sees on the screen of a map run in the computer layout, so the walk was made. Where: Chromium through Playwright CLI 0.1.22, `npm run local` over HTTPS at `https://127.0.0.1:54093`, page area 1280 × 720 px (`innerWidth` and `clientWidth` 1280, `matchMedia('(width < 1280px)')` false), Windows 11; account made through the login card with a made-up address at `example.test`, character „Ala”, map „Skraj lasu”, one rule „Zawsze → Eksploruj”.

What changed for the user: the two tabs under the world carry words under their names. Shared code: `ReactTabBar`/`ReactButton` (other screens and the phone bar use them; the phone bar is drawn by `run-screen.tsx`, untouched).

What I did not check: the phone layout (not this slice's requirement; its counter is covered by `run-screen-phone.test.mjs`), Firefox and Edge, keyboard use of the tabs. Requirements left to a later slice: none named.

| Case | By what | Verdict |
|---|---|---|
| „Kronika” picked at the start: no counter, description under „Teren” | `eval` of the bar `.run-tabs-row`: Kronika counter null, Teren description „tabela odkrytych kafelków”; screenshot | passes |
| „Teren” picked, the run goes on: „+{n} nowe” grows under „Kronika” | `eval` after picking „Teren” and waiting to the pause at a discovery: „+2 nowe” (minute 49) | passes |
| Colours: counter `text-label`, description `text-secondary` | computed `color`: counter `rgb(163, 145, 124)` = `--text-label` `#a3917c`; description `rgb(184, 169, 150)` = `--text-secondary` `#b8a996` | passes |
| „Kronika” picked again: counter gone, description stays | `eval`: counter null, description present | passes |
| No jump of the bar of tabs | bounding boxes in the three states: bar 672 × 50 px and tabs 46 px high in all; „Kronika” 84.8 px selected, 83.3 px unselected with the counter (the bold name, as before the change); „Teren” 189.3 px; no sideways scroll (`scrollWidth` = `clientWidth` = 672); the description line is not clipped (screenshot) | passes |
| Console | `playwright-cli console`: one error, 401 on `/api/account` before sign-in (expected) | passes |
| side observation | the bar stands below the fold at 1280 × 720 px with the world and program above it; nothing wrong | none |

Nothing fell wrong, so nothing was corrected after the walk; no error outside the task's scope was seen.

Screenshots (pushed with `gh` to `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `4a21b9ad061ed9b7cbfd998096f16bbaa6811c0a`; only the made-up account is in the game, none shows an address):
- ![the tabs with „+2 nowe” under „Kronika” while „Teren” is picked](https://github.com/mariusznazar/screenshots/blob/4a21b9ad061ed9b7cbfd998096f16bbaa6811c0a/loop2/ekran-wyprawy/computer-counter.png?raw=true)
- ![the tabs with no counter and the description under „Teren”](https://github.com/mariusznazar/screenshots/blob/4a21b9ad061ed9b7cbfd998096f16bbaa6811c0a/loop2/ekran-wyprawy/computer-no-counter.png?raw=true)

## Other places that state what changed

Searched (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U`) for „tabela odkrytych kafelków” (`\s+` between words) and for „+{n}” beside „Kronika”. Found: `src/browser/kitchen-sink/run-control-samples.tsx` and `tests/view/shared-controls.test.mjs` (samples of the shared control, which this change does not touch), `foundations/decisions.md` (D-276, written by the foundation step), `src/browser/view/run-screen.tsx:160` (the phone's „+{n}”, correct as is). Changed by me: the module comment of `tabs-area.tsx`; outside my plan's Change, as sent back: the two test files above. No code taken over from elsewhere.

## Unread material

None of the named files. `tests/view/tabs-area.test.mjs` read from line 1 to 345 and the rest by grep. Reaches beyond the dispatch: `react-tab-bar.tsx` (whole), `react-button.tsx:55-80, 380-410`, `styles.css:556-580`, `chronicle.ts:20-90`, `run-screen.tsx:155-190`, `chronicle-picks.test.mjs:1-200`, `rule-reading.mjs:1-25`, D-276 whole, the `walkthrough.md` and `ui_check.md` files, and `loop2-play/SKILL.md` lines 1–160 and 404–625 (to start the game, operate it and push a screenshot); to write the tests and the code without guessing and to run the walk.

## Searches not found or unclear

None not found. The hook `rules-on-demand` stopped two shell calls and `pretooluse-guard` one (a `rm` with a star) until I read the rules or reworded; no effect on the work.

## Choices

- Tab lookup in tests by the first text node of the button (`tabNamed`); rejected: `startsWith` on the whole `textContent` (would match „Kronika +2 nowe” by accident of wording); cost if wrong: a test helper.
- No new CSS: the existing `.tab-counter`/`.tab-description` rules give the roles, verified in the real stylesheet by the new tests and in the running game by the walk.

## Working copies

`.runs/slice-19/` (test logs, a copy of `tabs-area.tsx`), `.playwright-cli/` (screenshots, measuring script), `.runs/screenshots/` (clone of the screenshots repository) and `.playwright-local.log` (output of `npm run local`) stood in the worktree root or `.runs/`; all removed. The browser was closed and `npm run local:stop` ended the start.

# Executor report — slice 2 of `czary-maga` (the six icon files and their credits)

**Status:** done

**Commit:** `a506dce8` (branch `task/czary-maga`, on top of the base `32ea4a970dae38ea9e19ebee90d8300005cb27bc`). Staged and committed by path only.

**One-line check result:** the invariant `icon-file-content` test passes (exit 0), typecheck passes (exit 0), the foundation check passes (exit 0, "0 errors"); `tests/invariants/test_icon_credits.py` fails with exit 1 as slice 1 planned (the six new titles are not yet in its table, slice 3).

## What the slice made

Files changed (commit `a506dce8`, 36 lines added, 0 removed):

| File | Lines |
|---|---|
| `assets/icons/heat-haze.svg` | +1 (new) |
| `assets/icons/spark-spirit.svg` | +1 (new) |
| `assets/icons/wind-slap.svg` | +1 (new) |
| `assets/icons/whirlwind.svg` | +1 (new) |
| `assets/icons/radar-sweep.svg` | +1 (new) |
| `assets/icons/glowing-hands.svg` | +1 (new) |
| `src/browser/view/credits.ts` | +30 (six entries added to `ICON_CREDITS`, after `auto-repair`) |

How the icons were made:

1. The sources were fetched from the game-icons repository at the commit in `ICON_SOURCE_COMMIT` (`82d948812bfe3f269ef8f731dcdb07b08160edc4`), path `lorc/<name>.svg`, with `curl` into `.runs/executor-2/src/`. All six exist there, so the page fallback was not needed.
2. Each source has two paths: the black background `<path d="M0 0h512v512H0z"/>` and the shape with `fill="#fff"`. The background path was removed and the shape's fill changed to `#f4f4f5`, the light colour the existing icons use.
3. The same transform, applied to `lorc/auto-repair.svg` from the same commit, reproduces the existing `assets/icons/auto-repair.svg` byte for byte (`cmp` said SAME). That is the evidence that the transform matches how the existing icons were made.
4. Each transformed file was scanned for `script`, `foreignObject`, `on*` attributes, `href`, `url(`, `@import`, DOCTYPE, ENTITY, processing instructions and extra namespaces: none found. The files were staged in `.runs/executor-2/out/` and copied into `assets/icons/` only after that scan, then tested with the invariant below.

Credits added to `ICON_CREDITS` (all `author: "Lorc"`, `changes: CHANGES`, `sourceUrl` = `https://game-icons.net/1x1/lorc/<name>.html`): `heat-haze`, `spark-spirit`, `wind-slap`, `whirlwind`, `radar-sweep`, `glowing-hands`. The author is Lorc for all six, as the task passage and the environment facts say.

## Checks

Each check, its command and exit code:

1. Before the change the icon-file test was not seen failing (the directory had no such files, so there was nothing to flag); a passing run was recorded first:
   `python -B scripts/test.py tests/invariants/test_icon_file_content.py` — exit 0, "Ran 2 tests ... OK" (after the six files were copied, before the commit).
2. The invariant seen failing: a probe file `assets/icons/zz-probe-break.svg` was made as a copy of `heat-haze.svg` with `onload="alert(1)"` added to the `<svg>` element; the same command then gave **exit 1**, "FAILED (failures=1)", with `assets/icons/zz-probe-break.svg holds the attribute onload on <svg>`. The probe file was deleted at once (`ls` count 0 afterwards). The test passes again on the real files (item 1).
3. `npm run typecheck` (runs `node scripts/build.mjs --check`) — exit 0.
4. `python -B .the-way/elements/common/foundation_check.py` — exit 0, output "0 errors".
5. Not in the slice's *Checks*, run for information: `python -B scripts/test.py tests/invariants/test_icon_credits.py` — exit 1, "FAILED (failures=1)". The failure: `glowing-hands.svg: no title is written out in the check, as no title fact names it` and the same for the other five new files; the six extra elements are exactly the six new icon files. This is the failure slice 1's goal planned ("stay failing until slice 3").
6. Not run: `tests/view/icons.test.mjs` (named in the plan as staying failing until slice 3; not in my *Checks*). Not run: the full gate (`npm test`), as the handoff forbids.

## Own-work check

- **Requirement judged weakest:** "each icon file holds nothing that runs and refers to nothing outside itself" (D-27, `icon-file-content`), because the six files were produced by my own transform and not by a tool. Check made: the invariant test on the real files (item 1) and the probe that shows the test catches an `onload` (item 2), plus my own grep scan before copying. Shown: the real files pass; the probe fails for the right reason.
- **Second requirement:** the credits section shows each new spell's icon with its title (`D-291`). Checked in the running game (walk below): all six lines appear with the titles "Heat haze icon", "Spark spirit icon", "Wind slap icon", "Whirlwind icon", "Radar sweep icon", "Glowing hands icon", and the author Lorc.

## Walk of `walkthrough.md`

The change alters what a user sees: the "Autorzy grafiki" section on the login card gains the six spell lines. (Before this change `creditLines()` throws `no credit for the icon ...` for these six actions, by reading the code; I did not run the base to see that.) So I made the walk.

How: `npm run local` (started in the worktree, local game at `https://127.0.0.1:54395`, Loop at `http://127.0.0.1:54394`), read with Playwright CLI 0.1.22: `playwright-cli open` on the game address, then `eval` reading the `<details>` whose summary is "Autorzy grafiki" after setting it open. Server stopped with `npm run local:stop` ("Local starts stopped: 1"); browser closed.

Plan of cases:

| Case | By what | Verdict |
|---|---|---|
| The login card's credits section lists "Otul", "Iskra", "Podmuch", "Zawierucha", "Wyczuj", "Odnów" with their titles, author Lorc, the game-icons.net link, CC BY 3.0 and "zmienione (bez tła, jasny kolor)" | playwright-cli on the login card, not signed in | pass: all six lines present, e.g. "Iskra: „Spark spirit icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)"; the section has 38 lines in total |
| The new icon files are served by the game | HTTP GET from the page: `/icons/glowing-hands.svg` | pass for one file: status 200, 1797 bytes, starts with `<svg xmlns=...`; `dist/public/icons/heat-haze.svg` exists after the build. The other five were not fetched over HTTP |
| The same section on Siedziba, for a signed-in account | needs an account made through the card | not checked: I did not make an account (it needs a made-up address through the card); the same data feeds it, as the login card shows |
| The icons drawn on screen (cells, the rows, the chronicle) | the walk's play route | not applicable: this slice adds only the files and the credit lines; the icons are not drawn on any screen yet (the slices that use them are later) |
| Side observation | console of the page | two errors, both expected or unrelated: `401` on `/api/account` (no one signed in) and `404` on `/favicon.ico` (no favicon in the product). Neither comes from this change |

What I did not check, and why: the Siedziba section (above); the phone layout (the credits lines are the same text in both layouts and this slice changes no layout rule); the screenshot of `ui_check.md` (no screenshot was taken for the human: the place the product's skill names for screenshots is a public repository, and publishing needs the human's yes; the verdict above rests on the page's own text, which is the reading `walkthrough.md` gives priority to).

No error outside the task's scope was found.

## Working copies

- `.runs/executor-2/` — holds the downloaded sources (`src/`), the transformed files (`out/`), the transform check file (`auto-repair.transformed.svg`), and the logs of the checks (`t_content.log`, `t_content_break.log`, `t_credits.log`, `typecheck.log`, `foundation.log`, `local-start.log`). It was removed with `rm -rf` by its full path after this report was written. Nothing in it is needed: the commands and results are in this report.
- The probe file `assets/icons/zz-probe-break.svg` (in the worktree) — removed at once (see Checks, item 2).
- Not removed, not mine to remove: `.playwright-cli/` (session files written by Playwright CLI; git ignores it) and `dist/` (build output of `npm run local`; git ignores it).
- No worktree was made: the work ran in the cycle's worktree.

## Unread material

- `.runs/task-cycles/czary-maga/task.md` — read only as the passages in the handoff (lines 37 and 96-101 as quoted there); the file itself not opened.
- `foundations/decisions.md` D-27 (4980-5034) and D-291 (10330-10363) — read whole.
- `foundations/invariants.md` icon-file-content (319-330) and icon-credits (331-342) — read whole.
- `foundations/part_map.md` (1-35) — read whole.
- `foundations/environment_facts.md` 205-318 (the wood-pile fact and the six new facts) — read whole. The earlier facts (1-204) not read; not named in the handoff.
- `src/browser/view/credit-lines.ts` — read whole.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` (all 2213 lines, read in six pieces), `src/browser/AGENTS.md` — read whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md` — read whole.
- `tests/invariants/test_icon_file_content.py` — the docstring and the first 80 lines read; the rest of the file (the test body) not read.
- `tests/invariants/test_icon_credits.py` — only its failure output read; the file itself not read.
- `tests/view/icons.test.mjs` — not read (not in my *Checks*).
- `.claude/skills/loop2-play/SKILL.md` — lines 1-100 read (start of the game, Playwright CLI, the way into a map run). The rest (the phone layout, motion, screenshot, the end of the check) not read, since the walk did not need them.

## Searches not found or unclear

- None of the names the handoff gave was missing. The source commit held all six icons under `lorc/`.
- The base was not run for the credits section (the claim that the base throws is read from the code, not measured).

## Choices and their costs

- **Source route:** raw files from the game-icons repository at the pinned commit, not the page downloads. Cost if wrong: none found, since the transform reproduces an existing icon exactly. Rejected: the page downloads, which the plan allows only where the commit lacks the icon.
- **Credit text:** the general `CHANGES` text ("zmienione (bez tła, jasny kolor)"), not the `COLOUR_CHANGED` text of `wood-pile`, because the background is removed and the colour changed, as the other icons. Rejected: a new text. Cost if wrong: a wording the human may want to change later; it is one constant.
- **Position in `ICON_CREDITS`:** after `auto-repair`, at the end. The order of the object does not decide the order of the section (`credit-lines.ts` takes the order from the data), so no visible change from it. Rejected: alphabetical order. Cost: none.
- **Slice's failing test:** `test_icon_credits.py` left failing, as the plan says. Rejected: adding the titles to the test here, which is slice 3's work.

## Problems observed

- None in the product. The only observed errors are the `401` and `404` lines in the console (see the walk).

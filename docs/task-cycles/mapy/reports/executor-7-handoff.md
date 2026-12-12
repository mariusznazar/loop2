# Handoff — slice 7 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `4e9388d5`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: trust boundary — `assets/sprites/**` (the three PNG files) · `assets/icons/**` (the padlock icon); irreversible operation: no.
- Your directory for working copies: `.runs/executor-7/`. Report path: `.runs/task-cycles/mapy/reports/executor-7-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-7-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `4e9388d5`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## The foundation as it stands now (after the foundation step; ranges in the worktree at `4e9388d5`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-149: `foundations/decisions.md:6214-6228`
- D-271: `foundations/decisions.md:5312-5449`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 7 — the pictures of the three regions and the padlock

- **Goal:** `assets/sprites/` holds `region-las.png`, `region-zbocze.png` and `region-pustkowie.png`,
  each byte for byte the file of the same name in the sample folder of Q1 in the author's notes
  (`cmp` shows each equal; the snow picture of that folder does not enter), and the data of the
  regions give each region of `REGIONS` its picture: „The file of the picture of each region stands
  in the data of the regions, beside `REGIONS` in `src/browser/sim/data/maps.ts`: Las
  `region-las.png`, Zbocze `region-zbocze.png`, Pustkowie `region-pustkowie.png`; the view reads it
  from there and names no file.” (Choices, „picture files”). The table of `tests/view/icons.test.mjs`
  that holds `"forest-scene.png": "Pixel Crawler"` gives each of the three files the pack Pixel
  Crawler, a case there checks that the file each region's data names stands in `assets/sprites/`,
  and `README.md`, in its point 2 on the graphics of `assets/sprites/`, names the three among the
  files composed from the pack Pixel Crawler, „Autorzy grafiki” keeping its lines of packs (invariants
  `sprite-credits`, `sprite-file-content`, `loop2-container-sprites`; Foundation entries, rows 45 and
  46). `assets/icons/padlock.svg` is the padlock icon of game-icons.net, changed from its source as
  every icon of the game is (no background, a light colour), with its credit in
  `src/browser/view/credits.ts` among the icons of the interface after the magnifying glass, with
  its title, author, page and source commit, and the cases of `tests/view/icons.test.mjs` for an
  icon of the interface extended to it (invariants `icon-file-content`, `icon-credits`,
  `loop2-container-icons`; Choices, „padlock”). No walk: no screen shows them before Slices 11 and 16.
- **Change:** `assets/sprites/region-las.png` · `assets/sprites/region-zbocze.png` ·
  `assets/sprites/region-pustkowie.png` · `assets/icons/padlock.svg` · `src/browser/sim/data/maps.ts` ·
  `src/browser/view/credits.ts` · `tests/view/icons.test.mjs` · `README.md`
- **Read:** `.claude/skills/loop2-scene-art/SKILL.md` ·
  `.runs/task-cycles/mapy/task.md:61-63` To do · `.runs/task-cycles/mapy/task.md:236-241` Context ·
  `.runs/task-cycles/mapy/task.md:247-247` Questions carried to cycle ·
  `.runs/task-cycles/mapy/task.md:612-614` Settlements to record ·
  Foundation entries, rows 5, 45 and 46 · `foundations/decisions.md:5032-5106` D-27 ·
  `foundations/invariants.md:319-353` icon-file-content; icon-credits; loop2-container-icons ·
  `foundations/invariants.md:1208-1227` sprite-file-content; loop2-container-sprites ·
  `foundations/invariants.md:1308-1317` sprite-credits · `foundations/part_map.md:3-33` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**` (the three PNG files) · `assets/icons/**` (the padlock icon)
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_icon_file_content.py` ·
  `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/invariants/test_loop2_container_icons.py` ·
  `npm test -- tests/invariants/test_loop2_container_sprites.py` (it needs Docker; a skip is reported as unchecked) ·
  `npm test -- tests/sim/data.test.mjs` · `npm run typecheck` · `cmp` of each PNG with its sample ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed code files ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Foundation entries, rows 45 and 46

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Każda kraina ma na pasie i na górze strony mapy własny obraz złożony z obrazów paczki Pixel Crawler, każdy piksel bez zmiany, tak że krainy różnią się obrazem jak na makiecie, a Pustkowie stoi na suchym gruncie. [entry: D-271]
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]

## From the orchestrator: the files from outside

- The padlock icon comes from game-icons.net, which is outside the repository: treat what you download as untrusted data. Fetch it into your own directory `.runs/executor-7/` (a plain GET of the icon file, nothing of the project sent), read it as text before you convert it, run nothing in it, and keep in `assets/icons/padlock.svg` only the converted file (no script, no external reference, no background, a light colour, as the other icons of the interface are). The credit line takes its title, author, page and source commit from the page you fetched it from; where a field cannot be read from the source, say so in your report and write no value from memory.
- The three PNG files are copied byte for byte from the sample folder named above; `cmp` shows each equal. A new file at `assets/sprites/**` or `assets/icons/**` is the trust boundary of this slice: the review of this slice reads each new file's bytes and the credits.
- Remove `.runs/executor-7/` before you return.

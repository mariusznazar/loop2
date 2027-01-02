# Handoff: foundation — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/foundation/`. Report path: `.runs/task-cycles/obraz-obozu/reports/foundation-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
- `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- Commit your work on the branch, by paths; do not push the branch. Commit messages in English, in the form of the repository's history, ending with the attribution line your session gives, if any. The repository is public: no absolute path and no title of a private note in a commit or a tracked file.
- Machine limits: before tests or a build check that at least 5 GB of memory is free (PowerShell `Get-CimInstance Win32_OperatingSystem`, FreePhysicalMemory); tests in at most 2 processes; wait for a result with a loop that reads the state, not a fixed sleep; `tests/quality`, `npm ci` and larger packs of tests always in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`; break code on trial only with the test meant to catch it; never run the whole test command nor the whole directories `tests/sim` or `tests/view` (the full run is CI's); one browser at a time, headless, with at least 6 GB free. A fresh worktree may need `npm ci` through the queue.

Working copies (copied word for word): "An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## Your stage

You are the agent of the plan's *Foundation entries* (the plan's Slice 1, below, is that step). Read `.the-way/task-cycle/change/SKILL.md` (`make-change`) and `.the-way/task-cycle/skill/foundation_step.md`, each whole; the element skills as `foundation_step.md` gives. Read what the *Read* of the section names; its ranges are current. Number new decisions from D-1690. In your report give each entry its row of the table "Foundation entries" and its identifier.

## Your section of the plan, copied word for word

### Slice 1 — The foundation says what the camp picture is

- **Goal:** Write the entries of "Foundation entries, rows 1-13" through the project skills `the-way-record-decision`, `the-way-record-glossary-term` and `the-way-record-invariant`, and make the two copies of the skill `loop2-scene-art` name the camp picture in place of „the picture band at the top of Siedziba”.
  The content of each entry is that of the rows of the task's *Settlements to record* and the passages of the task it names, with these choices of the plan, which the entries give where they bind: the picture is 336 × 160 pixels of drawing; at most 24 pixels of the page from a figure choose it; the page keeps, outside the game state, the previous reading of the state, where a walking character stands, which place each character takes (D-1690) and the chosen character (D-1691). D-1691 says that each figure is reached by the keyboard as a control of its own that the page draws nothing on, and that it is an exception to D-396's touch target and to the shared controls of D-44; ‹, ›, „Postać →” and ✕ are shared controls.
  D-389 from now on speaks of the picture of the tutorial's windows alone: the clearing with a fire that burns always, the chest and characters in their starting clothes. D-272 keeps that window's picture as it is and no longer calls it the middle of a band of Siedziba. D-271 keeps the old clearing for those windows and says that the camp picture is put together from pictures the game has and from own drawings, with no new pack. D-396 takes its exception as a new sentence, and D-532 its memories as a new sentence or member after the words now there, so that the sentences tests quote stay word for word. First read whether the branch `task/nieaktualne-opisy-fundamentu` is on `origin/main`: if it is, leave D-532 as `main` has it. Keep each paragraph at no more than 3 sentences and 300 words and each entry at no more than 600 binding words. Every entry a new decision narrows or derives from is named in its *Relations*.
  The sentence of the invariant names the camp picture's drawing beside the drawing of the band; the header of its Python test quotes the sentence and follows it. That test changes in no line of code.
  The slice leaves the foundation check failing, only by quotations in tests that no longer stand in D-389, D-502, D-272, D-445 and, where its sentence changes, D-540 and D-271; the report lists each `path:line`. They are repaired where the tests change: `tests/view/waiting-character.test.mjs` by Slice 4, `tests/view/scene-picture.test.mjs` by Slice 5, `tests/view/character-screen.test.mjs` by Slice 6, `tests/view/headquarters-screen.test.mjs` by Slice 7, `tests/view/camp-picture.test.mjs`, `tests/view/tutorial-picture.test.mjs` and `tests/view/tutorial-skills-window.test.mjs` by Slice 8. Where another file's quotation would break, word the entry so that it does not.
- **Change:** `foundations/decisions.md` · `foundations/glossary.md` · `foundations/invariants.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `tests/invariants/test_loop2_container_sprites.py`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:22-61` Need, To do, Acceptance criteria · `.runs/task-cycles/obraz-obozu/task.md:63-126` Questions to settle · `.runs/task-cycles/obraz-obozu/task.md:153-206` Decisions in play, Settlements to record · `foundations/decisions.md:444-460` D-532 · `foundations/decisions.md:5238-5257` D-445 · `foundations/decisions.md:5643-5791` D-271 · `foundations/decisions.md:5792-5887` D-272 · `foundations/decisions.md:6034-6054` D-396 · `foundations/decisions.md:7171-7191` D-54 · `foundations/decisions.md:13515-13603` D-389, D-502 · `foundations/decisions.md:15753-15775` D-540 · `foundations/glossary.md:111-115` at the camp · `foundations/invariants.md:1268-1276` loop2-container-sprites · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/decisions/skill/decide_entry.md` · `.the-way/elements/decisions/template.md` · `.the-way/elements/glossary/skill/SKILL.md` · `.the-way/elements/glossary/skill/decide_entry.md` · `.the-way/elements/glossary/skill/write.md` · `.the-way/elements/glossary/template.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/decide_entry.md` · `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/invariants/template.md` · `.the-way/elements/common/rules.md` · `.agents/skills/loop2-scene-art/SKILL.md:1-20` the head of the skill · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** same — the wording of thirteen entries has to keep quotations of many tests and the limits of an entry
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` reports nothing but the quotations listed in the report · `python -B .the-way/instruction-files/check_instructions.py` · the two copies of the skill are equal byte for byte · the test of the invariant needs Docker; only its header changes, so its run is left to CI
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Na górze Siedziby, w miejscu paska, stoi cały obóz na jednym obrazie, na polanie w lesie.
- Settlements to record, row 2 — Ognisko na obrazie pali się, przygasa i gaśnie razem z ogniskiem obozu.
- Settlements to record, row 3 — Każda postać w obozie pokazuje ruchem, co robi, a ta, której praca stoi, siedzi z wykrzyknikiem.
- Settlements to record, row 4 — Kliknięcie postaci pokazuje ją z bliska obok obrazu, a na telefonie pod nim.
- Settlements to record, row 5 — Okna samouczka zachowują dawny pasek z ogniskiem, które pali się zawsze.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1690 (new) — D-1690
- Foundation entries, row 2 — D-1691 (new) — D-1691
- Foundation entries, row 3 — D-389 — D-389
- Foundation entries, row 4 — D-502 — D-502
- Foundation entries, row 5 — D-272 — D-272
- Foundation entries, row 6 — D-271 — D-271
- Foundation entries, row 7 — D-540 — D-540
- Foundation entries, row 8 — D-445 — D-445
- Foundation entries, row 9 — D-396 — D-396
- Foundation entries, row 10 — D-532, unless the condition of the task beside this one already stands on `main` — D-532
- Foundation entries, row 11 — D-54, one clause of its *Verification* — D-54
- Foundation entries, row 12 — „at the camp”
- Foundation entries, row 13 — `loop2-container-sprites`; its check is `tests/invariants/test_loop2_container_sprites.py`, with the case on the files the data name in `tests/view/scene-picture.test.mjs`


## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-1690 (new) | decision | Settlements, row 1, row 2 and row 3; To do 1–4 and 6; questions 1, 3–6, 8, 9, 11–13 | Slices 3–7 and 9 |
| D-1691 (new) | decision | Settlements, row 4; To do 5 and 6; questions 2, 3, 8, 10, 13 | Slices 6, 7 and 9 |
| D-389 | decision | Settlements, row 5; question 7; „Decisions in play” | Slices 5, 7 and 8 |
| D-502 | decision | „Decisions in play”; To do 1 | Slice 7 |
| D-272 | decision | „Decisions in play”; To do 1 and 7 | Slices 6 and 8 |
| D-271 | decision | „Decisions in play”; question 4 | Slices 2 and 5 |
| D-540 | decision | „Decisions in play”; To do 4 | Slice 4 |
| D-445 | decision | „Decisions in play” | Slice 6 |
| D-396 | decision | „Decisions in play”; question 10 | Slices 6 and 9 |
| D-532, unless the condition of the task beside this one already stands on `main` | decision | „Decisions in play”, „Wspólne z zadaniami obok” | Slices 4 and 7 |
| D-54, one clause of its *Verification* | decision | consequence: it names the picture band of Siedziba | none |
| „at the camp” | glossary term | „Decisions in play” | Slice 4 |
| `loop2-container-sprites`; its check is `tests/invariants/test_loop2_container_sprites.py`, with the case on the files the data name in `tests/view/scene-picture.test.mjs` | invariant | „Decisions in play” | Slice 5 |

D-421 and D-04 do not change: the animation of the frames still serves the band, which stands in the windows of the tutorial.


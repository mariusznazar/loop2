# Handoff: executor of slice 35 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: f2ac8589, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-35-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-35/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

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

## Your section of the plan

### Slice 35 — the skill loop2-scene-art and the README describe the new scene

- **Goal:** `.claude/skills/loop2-scene-art/SKILL.md` and its copy under `.agents/`, the same byte for byte, follow the new scene where they speak of the forest, of the layers and of judging an effect: the maker judges and the merge does not wait (the three places the task's *Context* names), the light falls on what the canvas draws, and how to make the still picture anew after a change of the forest, of the far scale or of the sky's colour — `npm run build`, then `node scripts/forest-scene.mjs`. `preview.mjs` and the commands of the skill take `forest-scene.png`, 336 × 152 px, as the ground as before; each command is run once and works. `README.md`: the description of the pictures says what `forest-scene.png` now is and which script draws it, and the description of the build says that the still picture stands in `main.js` and that the licence of three.js is served.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `README.md`
- **Read:** `guidelines/coding.md` · `.claude/skills/loop2-scene-art/preview.mjs` · `.runs/task-cycles/scena-na-three-js/task.md:69-74` To do, item 19 · `.runs/task-cycles/scena-na-three-js/task.md:152-155` Context, the places that repeat D-415 · `.runs/task-cycles/scena-na-three-js/spec.md:234-236` The still picture · `foundations/decisions.md:14007-14020` D-415 · Foundation entries, rows 7, 9 and 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git diff --no-index .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md`: no difference · `npm test -- tests/agent_workflow/test_scene_art_preview.py` · `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `npm test -- tests/view/icons.test.mjs` · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 33 · Foundation entries, rows 7, 9 and 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-271 — D-271
- Foundation entries, row 9 — D-315 — D-315
- Foundation entries, row 12 — D-415 — D-415

## Current ranges, where they differ from the plan's

none: the plan's ranges hold

## Foundation entries of your *Read*

- row 7: D-271, `foundations/decisions.md:5536-5674`
- row 9: D-315, `foundations/decisions.md:13514-13552`
- row 12: D-415, `foundations/decisions.md:14121-14137`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 69-74 — To do, item 19

19. Teksty dla agentów i opisy opisują nową scenę:
    - `guidelines/styleguide-browser-view.md`, rozdział „The screen of a map run”: punkty, które zaczynają się od „Warstwy sceny od dołu”, „Odcień miesza się trybem”, „Poświata Otuliny to dwa pasma”, „Szron buduje CSS” i „Ostatni obraz chwili”;
    - tabela plików w `guidelines/coding-browser-module.md`;
    - skill `loop2-play`: jak zatrzymać i przesunąć zegar oraz jak dowieść, że ogląda się scenę narysowaną przez kartę graficzną;
    - skill `loop2-scene-art` tam, gdzie mówi o lesie, warstwach i ocenie efektu, razem z tym, jak zrobić od nowa nieruchomy obraz po zmianie lasu albo skali; jego skrypt `preview.mjs` i polecenia w `SKILL.md` biorą dziś `forest-scene.png` o wymiarach 336 × 152 px za tło i dalej mają działać; oba skille w `.claude/skills/` i w kopii w `.agents/skills/`;
    - `README.md`, opis obrazków z `assets/sprites/`.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 152-155 — Context, the places that repeat D-415

- Miejsca, które powtarzają dzisiejszą D-415 i zmieniają się razem z nią:
  - `guidelines/styleguide-browser-view.md`: zdanie „czy efekt z tą wartością wygląda dobrze, ocenia człowiek na tych zrzutach przy prośbie o scalenie” (około linii 754) i słowa „jej kontrast ocenia człowiek (D-415)” w punkcie o poświacie Otuliny (około linii 1702);
  - skill `loop2-scene-art`: „D-415 (the human judges the colour of an effect against its prop…” na początku (około linii 17), „the human judges them (D-415)” pod „The three checks” (około linii 86) i pod „Who judges, and the reviewer” (około linii 180);
  - `src/browser/tokens.css`, komentarz przy `--scene-otulina-glow`: „D-415 leaves the colour against the ground and the prop to the human at the request” (około linii 304).

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 234-236 — The still picture

**The still picture.** A script in `scripts/` draws `assets/sprites/forest-scene.png`, 336 × 152 px, from the built game: the data of the forest and `scene-depth.ts`, and the colour of the sky from the token file. It takes the nearest pixel of each source picture and adds no light, shadow, fog, tint, prop or fire. The name and size stay, so `preview.mjs` of the skill `loop2-scene-art` keeps working. After a change of the forest, of the scale or of the sky's colour the script runs again; a test fails while the file differs from the data. The six trees and the tile of snow come unchanged from the predecessor game into `assets/sprites/`.

The request shows a screenshot of the scene at equal scale. It is made by changing the one setting and running the script, and is not committed.


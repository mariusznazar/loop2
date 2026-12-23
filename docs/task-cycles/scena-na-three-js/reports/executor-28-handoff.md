# Handoff: executor of slice 28 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 2e16d1e0, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-28-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-28/`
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

### Slice 28 — the skill loop2-play tells how to hold the clock and prove the graphics card

- **Goal:** `.claude/skills/loop2-play/SKILL.md` and its copy under `.agents/`, kept the same byte for byte, say how to hold and advance the clock of the browser with the tool that drives it, that the picture is taken 200 ms after the last reading because of the badge's bar, how to start a browser that draws with the graphics card, how to read the renderer name from the game's own canvas and which names are no proof, that the still picture must be absent, how to cause a loss of drawing and blocked pictures, and that `scene-not-drawn` is a line of the game's own. The commands are those that worked in Slice 27, taken from its report and run once more here; nothing is written that was not run. Where the skill reads motion or animations of the scene from CSS, it follows the canvas.
- **Change:** `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md`
- **Read:** `guidelines/coding.md` · `.runs/task-cycles/scena-na-three-js/spec.md:85-109` How tests check the scene · `.runs/task-cycles/scena-na-three-js/task.md:65-67` To do, item 17 · `.runs/task-cycles/scena-na-three-js/task.md:69-74` To do, item 19 · `foundations/decisions.md:1706-1770` D-417 · Foundation entries, row 5
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git diff --no-index .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md`: no difference · `npm test -- tests/agent_workflow/test_loop2_play_skill.py` · `python -B .the-way/instruction-files/check_instructions.py` · the commands of the changed passages, run as they stand
- **Depends on:** Slice 27 · Foundation entries, row 5

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Testy automatyczne sprawdzają, co scena ma pokazać, a jej wygląd ogląda agent w prawdziwej przeglądarce; gra nie ma przełącznika do sprawdzania, a zrzutów sceny nie porównuje się z zapisanymi wzorami. — D-554

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — How is the scene checked? — D-554

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:1745-1810` D-417 (the plan gives 1706-1770)

## Foundation entries of your *Read*

- row 5: D-554, `foundations/decisions.md:1284-1298`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 85-109 — How tests check the scene

### 2. How tests check the scene

Four levels, none of which draws:

1. **The description over time.** Tests give a game state, the events and times in milliseconds, and read who stands where, which picture and frame, which way it faces, what is grey, the strength of tint, cold layer and frost, and when a walk, an effect or a moment ends. Most of today's cases of the scene move here.
2. **The life of the scene.** The host (decision 3) runs with a recording stand-in for the drawing side, a hand-made clock and a hand-made loader of pictures. These are arguments of the factory, as the game's other factories take theirs. Tests check attaching, frames asked for and not asked for, loss and regain, the retry, the wait of the window, and the lines in the console.
3. **The page.** Tests on jsdom check the badge, the plaques, the flying icon, the still picture, the sentence and the attributes. jsdom gives no WebGL, so with nothing replaced the game really takes the path "the browser cannot draw", and one case checks it from the run screen to the open end-of-run window.
4. **Data.** The rules of decision 5 at both scales, the still picture against the data (an integration test that runs the script into a temporary directory and compares pixels, as `tests/craftsman-sprites.test.mjs` does), and the contrast of the frost.

The stand-in proves what the scene is told to show, never that three.js draws it. The drawing side therefore holds no decision about the game: it receives places, frames and strengths.

What each old test becomes: a case that checks a requirement is kept and moved to the level above that can hold it; a case that checks only an element, a CSS rule or an animation event of the old scene is removed, with that reason in the commit. The plan lists every case of `tests/view/scene*.test.mjs` with its fate.

Appearance, checked by an agent in a real browser:

- The agent holds the clock with the browser tool before entering the screen, advances it to the wanted moment and takes the picture twice. The two files must be equal byte for byte. If holding the clock does not hold the scene, the maker returns with a question (To do 17).
- The scene takes time only from the page's `performance.now`, `requestAnimationFrame` and timers, and uses no random number.
- Proof of the graphics card: the renderer name read through the tool from the context of the game's own canvas, together with the still picture being absent from the page. The skill `loop2-play` describes both.

Rejected:

- *A software WebGL in Node* — it would test the drawing on a renderer no player has, and would add a binary dependency.
- *Reading objects of three.js in tests* — it ties tests to the library, and a green test would still not show the picture.

Cost if wrong: a fault in the drawing side alone passes the gate and is found only by the look in the browser. The task accepts this (Q3).

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 65-67 — To do, item 17

17. Testy automatyczne sprawdzają to, co scena ma pokazać: kto gdzie stoi, która klatka ruchu, kiedy kończy się chwila i co widać, gdy rysowania nie ma. Wygląd ogląda agent w prawdziwej przeglądarce, a ten sam obraz tej samej chwili dostaje na tym samym komputerze, zatrzymując zegar przeglądarki narzędziem, którym ją prowadzi. Gdy zatrzymanie zegara nie zatrzymuje sceny, wykonawca wraca z pytaniem i nie dodaje do gry żadnego przełącznika.
    - Dowodem karty graficznej jest nazwa, którą podaje płótno samej gry, odczytana narzędziem prowadzącym przeglądarkę. Nazwa rysowania programowego (SwiftShader, llvmpipe, Microsoft Basic Render Driver) dowodem nie jest.
    - Gdy przeglądarka na komputerze wykonawcy nie używa karty graficznej, wygląd zostaje niesprawdzony: wykonawca wraca z tym i nie scala.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 69-74 — To do, item 19

19. Teksty dla agentów i opisy opisują nową scenę:
    - `guidelines/styleguide-browser-view.md`, rozdział „The screen of a map run”: punkty, które zaczynają się od „Warstwy sceny od dołu”, „Odcień miesza się trybem”, „Poświata Otuliny to dwa pasma”, „Szron buduje CSS” i „Ostatni obraz chwili”;
    - tabela plików w `guidelines/coding-browser-module.md`;
    - skill `loop2-play`: jak zatrzymać i przesunąć zegar oraz jak dowieść, że ogląda się scenę narysowaną przez kartę graficzną;
    - skill `loop2-scene-art` tam, gdzie mówi o lesie, warstwach i ocenie efektu, razem z tym, jak zrobić od nowa nieruchomy obraz po zmianie lasu albo skali; jego skrypt `preview.mjs` i polecenia w `SKILL.md` biorą dziś `forest-scene.png` o wymiarach 336 × 152 px za tło i dalej mają działać; oba skille w `.claude/skills/` i w kopii w `.agents/skills/`;
    - `README.md`, opis obrazków z `assets/sprites/`.


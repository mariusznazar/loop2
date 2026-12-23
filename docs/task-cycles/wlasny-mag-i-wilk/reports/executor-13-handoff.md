# Handoff — executor of slice 5 of plan-2.md (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-13-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-13/`.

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

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## Answers of the start of the cycle

- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**` (files from outside). Irreversible operation: no.
- Run no full test gate and no browser; focused checks only, one Node test run at a time (memory is short, nine sessions work). Node and mutation tests in at most 3 processes side by side (--test-concurrency=3, Stryker --concurrency 3); a background command killed for lack of memory is no test failure, run it again later; before any run of a browser or the whole test set check free memory and below 6 GB wait. Run long commands in the background rather than letting them time out.
- Commit by path (`git add <file> ...`, never `-A` or `.`), message in English in the form of the repository's commits (type, gitmoji, text). Do not push.

## Notes

- The human chose mage 2 and wolf 3, both as seen; no correction of a drawing.
- A browser is part of this slice: only with at least 6 GB of memory free (check before each start, wait and check every minute below that), one at a time, closed right after use.
- A read-only review of the previous slice (5761feb9) runs beside you in this worktree; it changes no file.
- Two things earlier work left for you. (1) The review of the mage's slice: the glow of a mage lying dead at the right edge, facing left, passes the frame of 336 columns by one column (x 271, width 66). Look at that state and judge it; the numbers of the plan agree with the drawing. (2) The wolf's slice saw the lying dead mage's hat cover the tip of the standing wolf's muzzle, by a few art pixels, with the wolf on either side, at 1280 px (reports/executor-12-report.md, "What fell wrong", which you may read). Mend it where a number of the data for the mage cures it and nothing else moves, the craftsman included, and the living mage keeps its places; where it cannot, leave it and say why. Never change a drawing.
- Also yours, besides the plan's Change: the comments that say "columns 20 to 44" in `tests/view/scene-picture.test.mjs` and `tests/view/scene-archetype.test.mjs`, where they no longer say what holds; no assertion changes.
- Once your commit is made, another cycle waits for its number: name it first in your report.


## Your section of the plan (word for word)

### Slice 5 — the view's numbers and credits fit the new drawings

- **Goal:** The glow of Otulina stands around the character that is drawn, the mage and the craftsman each with boxes of their own, and the credits name no pack the game does not use. The slice starts from two failing test files, `tests/view/scene-timeline-moments.test.mjs`, whose expected boxes Slice 3 wrote, and `tests/view/icons.test.mjs`, whose expected credits Slice 4 wrote, and makes both pass without a change to either. The boxes become data of each archetype beside its sheets in `src/browser/sim/data/scene.ts`, because no file outside `src/browser/sim/data/` may name an archetype; the drawing carries the box of its character to the timeline, which no longer holds one box for all. The mage: standing, right 8, left 8, under 12, 48 by 58; lying, right 2, left -4, under 12, 66 by 46. The craftsman, unchanged: standing, right 7, left 6, under 12, 51 by 56; lying, right 9, left -13, under 12, 68 by 40. All other numbers *To do* 6 lists were compared with the chosen mage and wolf and stay: the places at the props and the fire, the gap to a creature and to a met character, the line of feet, the height of the badge, the point an icon flies to, the crop of the small pictures and the wolf's depth. The entry of the wolf's pack leaves the credits, and with it what its comment says of the pack. The comments of `scene.ts` that describe the mage of Pixel Crawler, the pack's death sheet or the wolf of LPC Wolf, or that give the old mage's columns as the reason of a number, say what holds now: the standing mage takes columns 21 to 42 and rows 30 to 63 of its frame, so at the right edge its last column is 317; the shared envelope of columns 20 to 44 holds both characters. No drawing changes. The walk covers the glow of the mage and of the craftsman, standing, walking and facing left, in a fight and lying dead on either side, in both sizes of the scene, the section „Autorzy grafiki” on the login card, and once more the craftsman's place, feet, badge and small pictures as before; it takes over the glow of *To do* 6 and the credits of *To do* 8 from the slices before. The browser runs only while no other slice or cycle uses one and at least 6 GB of memory are free; Node tests run at most three processes, one run at a time.
- **Change:** `src/browser/sim/data/scene.ts` · `src/browser/view/scene-timeline.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/credits.ts`
- **Read:** `src/browser/sim/data/scene.ts:20-190` the places, the sheets and the fight · `src/browser/sim/data/scene.ts:365-393` the last constants · `src/browser/view/scene-timeline.ts:55-75` GLOW · `src/browser/view/scene-timeline.ts:600-699` glowOf and its caller · `src/browser/view/scene-picture.ts:30-60` the drawing of the mage · `src/browser/view/scene-picture.ts:255-289` where the drawing is built · `src/browser/view/credits.ts:36-100` PACK_CREDITS · `tests/view/scene-timeline-moments.test.mjs:478-531` the glow of Otulina · `docs/task-cycles/wlasny-mag-i-wilk/task.md:52-60` To do 6 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:73-76` To do 8 and 9 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:1337-1345` sprite-credits · `foundations/decisions.md:14110-14125` D-415 · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md:23-107` Start the game; Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:380-454` Compose a game state · `.claude/skills/loop2-play/SKILL.md:470-629` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:740-756` End the check · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-timeline-moments.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm run typecheck` · `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -Un '[Ww]olf\s+Animation|LPC\s+Wolf|mage\s+of\s+Pixel\s+Crawler'` prints no place that says the game uses them · the walk in a real browser
- **Depends on:** Slices 3 and 4

## Passages of the task and the spec that your Read names

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:52-60` — To do 6

6. Wybrany mag i wybrany wilk zastępują obecnych wszędzie, gdzie gra rysuje ich z plików sceny:
   - mag: scena, pasek obrazków na górze Siedziby, postać na ekranie Postać, małe obrazki postaci na karcie w Siedzibie, w nagłówku ekranu Postać i na kafelku karty „Wyślij na wyprawę”, a także obrazek na górze okna samouczka, które otwiera nową część gry;
   - wilk: scena.

   Wszystkie te miejsca pokazują tego samego maga, z tych samych plików. Nowy rysunek ma własne wymiary i liczbę klatek, więc dopasowuje się do niego to, co dziś liczy się od starego: gdzie postać staje przy każdym rekwizycie i przy ognisku, odstęp od zwierzęcia i od spotkanej postaci, linia stóp, wysokość plakietki nad głową, poświata Otuliny, punkt, do którego leci ikona, i wycinek na małych obrazkach postaci. Zapisane gry pokazują nowego maga od razu, bo zapis nie trzyma rysunku.

   Gdy zadanie 6 weszło wcześniej i jego broń ma wielkość, która nie pasuje do wybranego maga, poprawia ją to zadanie, nie zadanie 9 (Q10). Jeśli tą samą bronią uderza rzemieślnik, po poprawce dalej pasuje i do niego. Broń, która nie pasuje do przyszłego własnego rzemieślnika, poprawia zadanie 5 (Q13).

   Rzemieślnik stoi i wygląda po tej zmianie tak jak dotąd: w tych samych miejscach, na tej samej linii stóp, z plakietką na tej samej wysokości i z tym samym wycinkiem na małych obrazkach. Gdy nowy mag potrzebuje innych liczb niż dzisiejszy, dostaje własne.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:73-76` — To do 8 and 9

8. Gdy wchodzi własny mag, znikają pliki `mage-*.png` z paczki. Gdy wchodzi własny wilk, znikają pliki `wolf-*.png`, a jeśli nie zostaje żaden inny obrazek paczki LPC Wolf, znika też jej wiersz z listy autorów w grze i wszystko, co w fundamencie, czyli w spisie decyzji i faktów w `foundations/`, i w opisie obrazków mówi, że gra jej używa. Ikona wilka na listach (`wolf-head`) to inny obrazek innego autora i zostaje.
9. Opisy i teksty dla agentów mówią o nowych rysunkach: opis obrazków w `README.md`, tabela przypisań obrazków w `tests/view/icons.test.mjs`, skill `loop2-scene-art` w `.claude/skills/` i w kopii w `.agents/skills/`, którego przykłady i testy biorą dziś `mage-idle.png` i `wolf-idle.png`, oraz komentarze w `src/browser/sim/data/scene.ts`. Przewodnik wyglądu (`guidelines/styleguide-browser-view.md`) opisuje styl wybranego maga i styl wybranego wilka: proporcje, kontur, paletę i liczbę odcieni, tak żeby zadanie 5 narysowało rzemieślnika w stylu maga, a niedźwiedzia i lisa w stylu wilka. Opisuje tylko rysunek, który wszedł do gry.

   Test kolorów stroju rzemieślnika („each colour of the outfit layers is held by a picture of the packs” w `tests/craftsman-sprites.test.mjs`) dalej sprawdza kolory paczek. Dziś zbiera je z każdego obrazka gry poza `craftsman-*`, więc policzyłby też kolory własnego maga i wilka; to zadanie wyłącza z niego własne rysunki. Zdania D-271, które ten plik cytuje w liniach `decision:`, idą za jej nowym brzmieniem.

## The other things your Read names (read them in the worktree)

- `src/browser/sim/data/scene.ts:20-190` the places, the sheets and the fight
- `src/browser/sim/data/scene.ts:365-393` the last constants
- `src/browser/view/scene-timeline.ts:55-75` GLOW
- `src/browser/view/scene-timeline.ts:600-699` glowOf and its caller
- `src/browser/view/scene-picture.ts:30-60` the drawing of the mage
- `src/browser/view/scene-picture.ts:255-289` where the drawing is built
- `src/browser/view/credits.ts:36-100` PACK_CREDITS
- `tests/view/scene-timeline-moments.test.mjs:478-531` the glow of Otulina
- `foundations/invariants.md:236-245` content-identifiers
- `foundations/invariants.md:1337-1345` sprite-credits
- `foundations/decisions.md:14110-14125` D-415
- `src/browser/AGENTS.md`
- `.claude/skills/loop2-play/SKILL.md:23-107` Start the game; Operate the game with Playwright CLI
- `.claude/skills/loop2-play/SKILL.md:380-454` Compose a game state
- `.claude/skills/loop2-play/SKILL.md:470-629` Check the look of the scene
- `.claude/skills/loop2-play/SKILL.md:740-756` End the check
- `.the-way/task-cycle/change/walkthrough.md`
- `.the-way/task-cycle/change/ui_check.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/coding-content-data.md`
- `guidelines/styleguide-browser-view.md`

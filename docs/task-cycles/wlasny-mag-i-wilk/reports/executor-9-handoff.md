# Handoff — executor of slice 1 of plan-2.md (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-9-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-9/`.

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

- The human chose mage 2 and wolf 3, both as seen; no correction of a drawing. The craftsman follows the mage, the bear and the fox follow the wolf. Another cycle (craftsman, bear, fox), started from 8bc47261, waits for your commit: make it first and on its own.
- Another agent of this cycle may be at work in this worktree on other files (the foundation and four test files). Commit only your own files by path, and do not read a status of theirs as a fault of yours.


## Your section of the plan (word for word)

### Slice 1 — the style of the chosen mage and wolf in the texts for agents

- **Goal:** The style guide describes the style of the mage and the style of the wolf the human chose, so that another cycle, which already waits for this commit, can draw the craftsman in the mage's style and the bear and the fox in the wolf's. The human chose the second mage and the third wolf, both as they are seen. For each figure the description gives proportions, outline, palette and number of shades, read from the committed picture files and measured there, not remembered; it says that the craftsman follows the mage and that the bear and the fox follow the wolf (Foundation entries, row 2). It describes these two drawings only and names no variant number, because the numbers leave the repository. It says that the wolf is not darkened and gets no outline for the sake of the snow. The rule of silhouettes that tell figures apart belongs to another task and is not written. The figures are described as they stand after this change: `assets/sprites/mage-*.png` and `assets/sprites/wolf-*.png`, which Slices 3 and 4 put there under today's names; the materials of the mage lie in `assets/sprite-sources/mage/` and are joined by `node scripts/mage-sprites.mjs`. The skill for the scene's pictures, in both copies kept byte for byte equal, says three things anew: a picture of the game is its own drawing and no further pack comes in, in place of the step on bringing a pack in; a frame of the mage is changed in its materials and joined by the script, never in the finished file; the check of scale compares a new drawing with the mage or the wolf. It names the fact `lpc-wolf-licence` nowhere, since Slice 2 withdraws it. The steps on cutting and comparing sheets stay, since the craftsman, the bear and the fox still come from packs.
- **Change:** `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md`
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/task.md:74-76` To do 9 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:252-271` D-271 in Decisions in play · `docs/task-cycles/wlasny-mag-i-wilk/task.md:299-311` Settlements to record · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:152-167` 7. The three styles · `.claude/skills/the-way-maintain-styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/template.md` · `foundations/decisions.md:14110-14125` D-415 · `foundations/decisions.md:456-471` D-550 · `foundations/decisions.md:6032-6047` D-539 · `assets/sprite-sources/mage-2/parts.json`
- **Model:** same — the description is the pattern from which another cycle draws three figures, so what it leaves vague is guessed there.
- **Risk:** none
- **Checks:** `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/characters/elementalMage/2/idle.png assets/sprite-variants/creatures/wolf/3/idle.png --frame 64` and the numbers of the text agree with it · `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `python -B .the-way/elements/common/foundation_check.py` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'A\s+new\s+pack'` prints no match in either copy of the skill
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Rzemieślnik powstaje w stylu wybranego maga, a niedźwiedź i lis w stylu wybranego wilka; styl obojga opisuje przewodnik wyglądu. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. The style of the mage and of the wolf; the craftsman in the mage's, the bear and the fox in the wolf's — no entry

## Passages of the task and the spec that your Read names

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:74-76` — To do 9

9. Opisy i teksty dla agentów mówią o nowych rysunkach: opis obrazków w `README.md`, tabela przypisań obrazków w `tests/view/icons.test.mjs`, skill `loop2-scene-art` w `.claude/skills/` i w kopii w `.agents/skills/`, którego przykłady i testy biorą dziś `mage-idle.png` i `wolf-idle.png`, oraz komentarze w `src/browser/sim/data/scene.ts`. Przewodnik wyglądu (`guidelines/styleguide-browser-view.md`) opisuje styl wybranego maga i styl wybranego wilka: proporcje, kontur, paletę i liczbę odcieni, tak żeby zadanie 5 narysowało rzemieślnika w stylu maga, a niedźwiedzia i lisa w stylu wilka. Opisuje tylko rysunek, który wszedł do gry.

   Test kolorów stroju rzemieślnika („each colour of the outfit layers is held by a picture of the packs” w `tests/craftsman-sprites.test.mjs`) dalej sprawdza kolory paczek. Dziś zbiera je z każdego obrazka gry poza `craftsman-*`, więc policzyłby też kolory własnego maga i wilka; to zadanie wyłącza z niego własne rysunki. Zdania D-271, które ten plik cytuje w liniach `decision:`, idą za jej nowym brzmieniem.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:252-271` — D-271 in Decisions in play

### D-271 — Where do the scene's pictures come from?

Z definicji. To zadanie wpisuje trzy pierwsze akapity poza częściami innych zadań: słowa „what they wear” dokłada zadanie 9, zdania o krajobrazach zadanie 3, zdanie o ruchu dorysowanym do postaci z paczki zadanie 6, a słowa o własnych rysunkach rzeczy zadanie 6, które rysuje broń (Q10), gdy wejdzie przed tym zadaniem. Ostatni akapit, o tym, co widok rysuje bez pliku, wpisało już zadanie 1, a słowo o pogodzie dokłada w nim zadanie 3. Kto scala jako drugi, bierze brzmienie po pierwszym. Nazwa paczki LPC Wolf stoi we wpisie tylko wtedy, gdy gra dalej ma jej obrazek.

> The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the things, the plants and the landscapes, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack; only a movement a kept figure of a pack lacks is drawn from that figure. A picture of a pack the game already uses — Pixel Crawler, LPC Wolf, „[LPC] bears, deer, lions and more” and Smoke & Fire Animated Particle [16x16] — stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.
>
> Every picture is kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built, and a sprite file holds pixels alone. The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game.
>
> The picture of each region on the screen Mapy and at the top of the page of a map, the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are, composed of the pictures of Pixel Crawler, the regions differing by their pictures and Pustkowie standing on dry ground.

Z obecnej D-271 znikają zdania, które przestają być prawdą, także w jej *Verification* i *Rationale*, między innymi te, i tylko gdy wchodzi rysunek, o którym mówią:

> […] the game takes the pack LPC Wolf under its licence CC BY 3.0 […] and the mage of the scene is the mage of Pixel Crawler.

Akapit obecnej D-271 o rzemieślniku zostaje, dopóki zadanie 5 nie wprowadzi własnego, ale w nowym brzmieniu. Dotychczasowe przeczyłoby zdaniu, że do postaci z paczki dorysowuje się tylko brakujący ruch. Wpisuje je to z zadań 4 i 6, które wejdzie pierwsze (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: propozycja R2 przyjęta). Zmienia się tylko początek i koniec pierwszego zdania:

> Until the human chooses the craftsman's own drawing, the craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running, gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of the palettes of the packs, the one exception to the rule that only a missing movement is drawn from a figure of a pack. A script joins the body and the outfit into the craftsman's sprite files before the game takes them (D-539), so that the game draws them as it draws the mage's, and each frame stands in the frame of the scene as the mage's does.

Drugie zdanie porównuje rzemieślnika z magiem z paczki. Gdy wchodzi własny mag, cykl sprawdza oba porównania („as it draws the mage's”, „as the mage's does”) i usuwa to, które przestało być prawdą.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:299-311` — Settlements to record

## Settlements to record

Candidates: 9 shown, 4 accepted — 2026-12-23

Wiersze 1 i 4 powtarzają wybór między pokazanymi drogami. Wiersze 2 i 3 to propozycje agentów. Wszystkie cztery przyjął doradca dnia za Mariusza, 2026-12-23; Mariusz żadnego jeszcze nie potwierdził.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Własny mag jest złożony z części, które ruch przesuwa, a ubranie rysuje się na nie raz, w kilku ułożeniach; własny wilk ma gotowe klatki, a pozę, której w nich brakuje, dorysowuje się. | decision | Q1, z *Not chosen* | Narysowałby maga klatka po klatce, a każde ubranie do każdej klatki od nowa. |
| 2 | Rzemieślnik powstaje w stylu wybranego maga, a niedźwiedź i lis w stylu wybranego wilka; styl obojga opisuje przewodnik wyglądu. | guidelines: styleguide | *To do* 9; Q2, ostatnie zdanie odpowiedzi; propozycja M2 z drugiej listy | Opisałby jeden wspólny styl albo żadnego, a zadanie 5 odgadywałoby go z obrazka. |
| 3 | Dopóki Mariusz nie wybierze własnego rzemieślnika, ręcznie dorysowany strój obecnego jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch. | sentence of D-271 | *Decisions in play*, D-271, akapit o rzemieślniku; propozycja R2 z drugiej listy | Zostawiłby stary akapit, a D-271 przeczyłaby sama sobie. |
| 4 | Ruch dorysowany postaci albo zwierzęciu, których rysunek Mariusz już wybrał, wchodzi do gry bez ponownego pytania; prośba o scalenie pokazuje go w ruchu, a Mariusz może kazać go zmienić. | sentence of D-415 | Q11, z *Not chosen* | Zasada zostałaby tylko w tym dokumencie, a każde późniejsze zadanie z nowym ruchem pytałoby Mariusza albo zgadywało, że nie musi. |

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:152-167` — 7. The three styles

### 7. The three styles

Proportions, outline and amount of detail all differ between any two styles. Mage and wolf of one number share the outline and shading rule and lean the same way in proportions.

| | 1 | 2 | 3 |
|---|---|---|---|
| Proportions | stocky: large head, short limbs; the wolf low, with a large head and thick neck | slender: small head, long limbs; the wolf long-legged, with a narrow muzzle | between the two, broadened by clothing and fur; the wolf shaggy, with a mane and a full tail |
| Outline | full, one pixel, near black | one pixel, in a dark shade of the colour it encloses | none; the edge is the darkest shade of its own material |
| Shades of a material | two | three | four or more |
| Detail | large plain areas | a few accents: belt, clasp, a line of fur | folds, trim, texture of cloth and fur |

- The mage reads as a mage of the elements at first sight. Its silhouette, with the colours removed, differs from the craftsman's, a narrow figure 15 pixels wide with a small cap. The wolf's differs from the bear's and the fox's.
- The kaftan is the same garment in all three: undyed plant fibre, straw-coloured, to the hip, with long sleeves and a cord at the waist, drawn in each style's own manner. It differs in colour from each mage's starting clothes.
- No drawing holds a shadow on the ground, a glow or a time of day.
- **Not traced.** No pixel is taken, moved or recoloured from a picture of a pack, today's mage and wolf included. Today's files are used only to measure and to compare.
- *Rejected: three colourings of one figure,* which the task excludes. *Rejected: one shared set of proportions,* which would make the materials cheaper but show less difference than Q2 asks for.

## The other things your Read names (read them in the worktree)

- `.claude/skills/the-way-maintain-styleguide/SKILL.md`
- `.the-way/product-guidelines/styleguide/SKILL.md`
- `.the-way/product-guidelines/styleguide/template.md`
- `foundations/decisions.md:14110-14125` D-415
- `foundations/decisions.md:456-471` D-550
- `foundations/decisions.md:6032-6047` D-539
- `assets/sprite-sources/mage-2/parts.json`

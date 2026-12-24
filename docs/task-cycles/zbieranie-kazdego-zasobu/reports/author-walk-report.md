# Report of the author — the two cases left unchecked

**Status:** done. No fault found. One thing seen, named below, and not changed.

Code looked at: the build of 41e60ecb, whose code is the same as that of the head d018ee62 (only Markdown differs). The branch now stands at 8708a2dd, a merge of `main` that is not mine; in `src`, `scripts` and `assets` it changes `scripts/test.py` alone, so what I saw holds for it. Windows, headless Chromium of the pinned playwright-core on the graphics card (ANGLE, NVIDIA RTX 3070 Ti, D3D11), one browser at a time, with 6.2 to 6.9 GB of memory free before the starts.

## 1. The drawings page — good

The page of `dist/drawings/`, made by `npm run drawings -- --build-only`, served by the command's own `serveDrawings`. I did not run the bare `npm run drawings`, since it also opens the default browser of the computer.

| Case | Verdict |
|---|---|
| The trial movement | gone: no row, no label, no empty gap |
| The rows of the new movements | good: seven for the mage and seven for the craftsman, each „Zbierz · <zasób>, Obchód · <zasób>”, each drawn at both sizes and facing both ways, in motion; no cell says a drawing is missing |
| The rest of the page | good: standing, running, bending and dying of both characters, the three animals, the seven props, the campfire, the dust, the forest and the credits all stand |
| 1280 × 900 and 360 × 740 | good: the whole page walked through at both; nothing scrolls to the side |
| Reduced motion, the mage's rows at 1280 × 900 | good: the pictures stand still over 1.5 s, each on the image its description names |
| The switch „Passa” | good: the required streak warms the light, the craftsman's rows keep moving through it |
| Console and requests | no error, no failed request |

The bend stands on the page under „schylanie”, as Q3 keeps its sheets. A cell draws only once it is scrolled near, so a picture of the whole page at once shows empty cells below; that is no fault.

Not tried: the switch „Mapa”, which offers other maps.

## 2. „Zbierz” in the phone layout, scene 336 × 152 — good

The running game (`scripts/local-start.mjs`), page area 360 × 740 with touch, at 1×, on states composed as before, 24 moments 160 ms apart for each of 14 cases. The clock of the page was held between them.

| Resource | Mage | Craftsman |
|---|---|---|
| stick: bends, comes up with a bundle | good | good |
| berry: stands and plucks with both hands in turn | good, the smallest movement of the seven, told by the standing body at the bush | good |
| moss: on one knee, the hands crawl | good | good |
| fibre: astride, pulls back | good | good |
| stone: down on the ground, rises with a weight | good | good |
| mushroom: squats and twists | good | good |
| herb: bends, then holds it up to the light | good, with the note below | good |

With the badge covered no two are mistaken. The character stays at its spot through the action, and every prop is partly seen. The console held no line of the game's errors.

**Seen, not a fault of a requirement:** in the phone layout the badge covers the tip of the mage's hat when the mage stands upright with the head back: at the herb, and by a few pixels at the fibre and the stick. The body, the face and the hands stay in sight. The place of the badge is older than this task. Left as it is, it costs nothing in telling the movements apart; a badge a few pixels higher would mend it and is a change of the badge for every action.

## Pictures

Commit `4d6a857e4ea2dee94ffb7d222772471b28b05ccf` of `mariusznazar/screenshots`, branch `loop2/zbieranie-kazdego-zasobu`; both looked at, they hold no personal data.

![Strona przeglądu rysunków: wiersze nowych ruchów maga](https://github.com/mariusznazar/screenshots/blob/4d6a857e4ea2dee94ffb7d222772471b28b05ccf/loop2/zbieranie-kazdego-zasobu/przeglad-rysunkow.png?raw=true)

![„Zbierz” w układzie telefonu: siedem zasobów, mag i rzemieślnik, osiem kolejnych chwil](https://github.com/mariusznazar/screenshots/blob/4d6a857e4ea2dee94ffb7d222772471b28b05ccf/loop2/zbieranie-kazdego-zasobu/zbierz-telefon.png?raw=true)

**Tracked files:** none changed, no commit in loop2, the branch not switched.

**Working copies:** `.runs/author/` (scripts, states, frames, the clone of the screenshots), removed; the database of the local start under `.runs/local-start/`, removed. The browsers are closed, and the page's server and the local game are stopped.

**Unread material:** none; the handoff of this step was the message itself.

**Searches not found or unclear:** none

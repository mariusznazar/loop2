# Report — pictures for the request

**Status:** done with concerns (one rendering observation, below). No tracked file changed, nothing committed in the worktree. The change to `foundations/decisions.md` that `git status` shows is not mine.

All pictures are in `github.com/mariusznazar/screenshots`, branch `loop2/wydobycie-rzemieslnika`, commit `37ef7671a88010844ed610b27b345ede1d416b7b`. I looked at each before the push. Base of every URL below: `https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/`

## Choices

1. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/wybor-kilof-w-rece.png?raw=true
   Held pickaxe, „w grze” beside „druga propozycja” (variant `B`): both frames enlarged, in the hand standing, in the hand at „Odłup”/„Rozłup”. The drawings page shows variant `B` only loose, so the in-hand `B` pictures come from a local copy of the built page with `B` put in place of the game's file (the copy is removed).
2. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/wybor-skala-z-ruda.png?raw=true
   Rock with ore: „w grze” (orange veins), „druga propozycja” (`A`, green), „trzecia propozycja” (`B`, gold), enlarged and on the scene of the gully.
3. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/wybor-ikony.png?raw=true
   Five icons, „w grze” beside „druga propozycja”, at 96 px and 24 px: ruda `ore` / `stone-pile`; kilof `mining` / `stone-crafting`; osełka `stone-block` / `stone-wheel`; „Odłup” `chisel` / `edge-crack`; „Rozłup” `hammer-break` / `hammer-drop`.

The pickaxe and the rock are the only new drawn stand-ins of the change, and both have a second proposal. The movements of chipping, splitting and sharpening are movements with no new picture and no second proposal (task, *Pictures*).

## The gully in the game (composed state, checked by `loadSavedGame`; the card drew: ANGLE, NVIDIA RTX 3070 Ti, D3D11)

4. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/zleb-mapa-komputer.png?raw=true
   Page of „Zbocze — żleb”, 1280 px wide, whole page.
5. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/zleb-mapa-telefon.png?raw=true
   The same page on the phone (360 px, touch), the window made tall so that the whole page fits.
6. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/zleb-odlupywanie-komputer.png?raw=true
   Running map, 1280 × 720: the craftsman at the ore with the pickaxe, the bar „Wydobyte tutaj: ruda 1/8”, the program.
7. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/zleb-odlupywanie-zblizenie.png?raw=true
   Two frames of the chipping enlarged: pickaxe raised, and struck.
8. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/zleb-odlupywanie-telefon.png?raw=true
   The same run on the phone, 360 × 740. `phone-measure.js`: no sideways scroll, no text over its frame, no small touch area.
9. https://github.com/mariusznazar/screenshots/blob/37ef7671a88010844ed610b27b345ede1d416b7b/loop2/wydobycie-rzemieslnika/zleb-II-scena.png?raw=true
   The scene of „Zbocze — żleb II” (sunset, overcast) at the chipping.

**Observation:** in the struck frame (picture 7, right) the head of the pickaxe is not visible, it goes behind the rock or the figure, and the handle lies across the face. What shows is a handle at the mouth, not a blow with a pickaxe. In the raised frame the pickaxe reads well. I changed nothing.

## The shortest path to the gully (read from the data and the code)

1. **Maps to solve, in order:** „Skraj lasu” → „Las” → „Las — głębiej” → „Zbocze”. Solving „Zbocze” opens „Zbocze — żleb”; „żleb II” opens after „żleb”.
2. **Character:** a craftsman, met on „Zbocze”. Only the craftsman chips ore.
3. **Item:** a pickaxe in „Ręka główna” (it cannot be taken in the backpack; ore cannot either). Recipe: 2 kamień, 1 patyk, 1 sznur, 40 minutes, craftsman only. „Kilof” and its recipe appear after a stone is gathered. Sznur is made of 3 włókno, which grows in Las and not on Zbocze.
   - Shortest: on „Zbocze” take 1 sznur from the chest, gather 2 kamień and 1 patyk, „Wytwórz — Kilof”, „Załóż — Kilof”, then „Zakończ”. What is in the hand stays with the character; the backpack is lost.
   - Also possible: bring kamień, patyk and sznur into the gully and make it there (the gully keeps out only ruda and kilof).
4. **Branches:** none is needed to chip. Solving the map (8 ore) in practice needs „Naostrz — Kilof”, the branch „Ostrzenie” of „Wytwarzanie narzędzi” (level 4, 3 points), and kamień in the backpack: a first-level pickaxe holds 27–33 uses, a try takes 10 and hits 7 times in 10. The alternative, more pickaxes made on the spot, is weak.
5. **A save from before this change:**
   - On load, a map run in progress and earning loops end, and their things go back to the chest.
   - Solved maps stay, so with „Zbocze” solved the gully is open at once.
   - The craftsman gets the skill „Wydobycie” at 0.
   - It does not know „kilof”, even if stones were gathered before: gather a stone once more. It has no pickaxe.
   - „Odłup” and the tree „Wydobycie” appear only when the first tile with ore is revealed, in the gully; „osełka” after the first ore gathered.

## The program

Because „Odłup” is unknown before the first ore is seen, enter with „Eksploruj”; the game stops at the discovery, then add the rules above it. In the order of the pick of rules:

1. Zawsze → Odłup — Ruda
2. Zawsze → Idź — Ruda
3. Zawsze → Eksploruj

With „Ostrzenie” bought, put „Zawsze → Naostrz — Kilof” first (it is passed over until the pickaxe has lost 20 uses). This program only chips: it does not feed or warm the character, so it is not a program that solves the map.

## Kept and removed

Kept: `reports/screens-evidence/compose.mjs` (the composed states) and `sheets.py` (the sheets). Removed: `.runs/screens/` (with the clone of the screenshots repository) and the files my browser sessions wrote in `.playwright-cli/`. Local start and the two page servers stopped. `dist/` holds the build output.

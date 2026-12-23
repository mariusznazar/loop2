## Findings

### 1. The forest does not stand "as in the trial": the camera looks from above

- **Spec:** decision 5, "Camera" and "Why not the trial's lower camera" — the horizon on the top edge of the frame, the camera 136 scene pixels above the ground and 136 in front of the characters.
- **Against:** To do 4, "Las stoi w scenie w perspektywie, jak w próbie"; Q1, whose answer is "perspektywa z próby" and whose source is "Wzorem w zatwierdzonej definicji jest próba, w którą grał. … Zrzuty obejrzałem."
- **What differs:** the trial's camera stands 56 scene pixels above the ground and 240 from the characters (`stage.ts:16`, `DIST = 15, EYE = 3.5` in units of 16), so its horizon is at line 80, and its picture is a dense wall of tall trees at eye level with fog behind (`full-1440-1.png`). The spec's camera gives a plane of snow up to the top edge with small trees strewn on it, as the designer's own perspective picture shows. The designer names the difference in the report only as a risk to compare on the first screenshot.
- **Why the build changes:** the camera, the data of every tree, the places of plaques and specks, the still picture and the fog all rest on this number. Built as written, the request may show a forest that is not the one approved, and all of these are redone. The spec calls the horizon "one number", but adds that the data must then pass the conditions again.
- **The spec's reasons are real:** open snow for the specks, no tree in front of the bush, no picture of a sky. They do not settle that the approved look may change.
- **To settle (orchestrator):** does "jak w próbie" bind the height of the camera and the density of the forest, or only "drzewa osobno, bliżej i dalej, a dalsze są mniejsze" with fog, shadows, glow and blur? If only the second, the spec should say that this was decided and by whom. If the first, decision 5 needs another camera, with fog filling what lies above the horizon, and conditions 1 and 5 looked at again.

### 2. The flying icon on the canvas contradicts D-43, D-365 and the styleguide, and the spec lists none of them for change

- **Spec:** decision 1, "The flying icon on its plaque is drawn on the canvas, at its own size of 24 CSS px"; *Foundation entries* and "Texts that change with the entries".
- **Against:**
  - D-43 says that the content of an icon file "is drawn as a mask and takes its colour from … `text-strong`", naming "the plaque of the icon flying to the mage". Its *Verification* demands tests of an icon "drawn as a mask of its file and no picture of it in … the plaque of the icon flying to the mage … in `text-strong` through the real stylesheet".
  - D-365, *Verification*: tests of the icon "as a mask on a plaque … the icon on its plaque in `text-strong`".
  - `guidelines/styleguide-browser-view.md:153`: the size of the icon on the plaque of the flight "jest wymiarem układu w `src/browser/run-screen.css`". The same file's rule on icons names a mask as the one way, this plaque included.
- **Why the build changes:** on a canvas there is no mask, no stylesheet and no element, so the required tests (today `tests/view/scene.test.mjs`, from line 999) cannot exist. The builder must break two decisions in force, change them without being told to, or put the icon back in the page, where it would escape the light that the new D-315 puts on it. Neither the task's *Decisions in play* nor the spec opens D-43 or D-365 for a change of this sentence.
- **To settle:** either list D-43, D-365 (text and *Verification*) and the styleguide passages for change, with what a test then holds (the description names the icon and the tokens `panel` and `text-strong`; an agent looks at the drawing), or keep the icon a page element and say how it gets the light.

### 3. The glow of Otulina is taken out of the light, though the task lets nothing but four things out

- **Spec:** decision 7, "Everything of groups 1 and 2 is lit, except the glow of Otulina, which is a light itself".
- **Against:** To do 7, "Światło sceny pada na wszystko, co scena rysuje", followed by what stays outside: the badge, the plaques of a discovery, the specks and the frost. The new D-315 names the same four. The spec itself reads that list as complete: in decision 1 it puts the flying icon under the light because "D-315 names what stays outside the light, and this icon is not on the list". Otulina's glow is not on the list either.
- **Why the build changes:** the builder writes D-315 with an exhaustive list and code that has a fifth exception, and a reviewer of the change must refuse one of them.
- **To settle:** is the glow lit as everything else, or does D-315 get this exception (then say so under *Foundation entries*, and the task's wording is changed knowingly)?

### 4. An empty place of the scene is accepted, though the task forbids it

- **Spec:** decision 6, "Known limit": at a first opening straight on the run screen the still picture has to arrive, and "If this one file fails, the place stays empty until the scene is drawn, and the file is asked for again at the next entry".
- **Against:** To do 13, "gracz nigdy nie widzi pustego miejsca".
- **Why the build changes:**
  - With this file failed and a browser that cannot draw, the place stays empty for the whole entry, with the sentence under nothing. The other pictures get a retry after 3 seconds; this one, which stands in for all of them, gets none.
  - What a reader would do to meet the requirement — put the picture inside what arrives with the page, or retry it as the others — changes the build and the page's code size.
- **To settle:** may the place be empty in these cases (the orchestrator's ruling, recorded as a departure from To do 13), or must the still picture come with the code? If it may, does the file get the same 3-second retry?

### 5. Fog "begins at the plane of the characters", yet props and the fire stand behind that plane and must keep their colours

- **Spec:** decision 7, "Fog begins at the plane of the characters and thickens with distance, so figures and props keep their colours"; against decision 5, "A prop stands on a line above 136 and thus farther away, and its card is enlarged", and decision 1, where fog works on groups 1 and 2, props and fire included.
- **Why the build changes:** with real depth every prop and the fire get fog, so the second half of the sentence is false; with fog kept off group 2 the props keep their colours but are not in the fog that the ground under them has. The builder picks one, and the result also enters the measurement of the snow at the edge of the frame (To do 10).
- **To settle:** does fog start behind the farthest prop, or are the things of group 2 left out of it? Either is one sentence.


# Styles the variants follow

The authority is the section "The style of the mage and of the wolf" of
`guidelines/styleguide-browser-view.md` (task 4's commit 2b5ba7a0, merged into this branch). Read it
whole: proportions, outline, shades, detail and the palette of mage 2 and wolf 3. Where the notes
below or a slice's *Goal* say otherwise (for one: a material has its darkest edge colour and three
shades over it, and the mage keeps large plain areas with a few accents), the styleguide holds. Its
paths `assets/sprites/mage-*.png` and `wolf-*.png` are where the chosen drawings will stand; today
read them as `assets/sprite-variants/characters/elementalMage/2/` and `creatures/wolf/3/`.

## What the human said (2026-12-23), word for word

"1. b, bo a wygląda jakby za bardzo infantylnie / 2. 1 wygląda jak rekin - nie podoba mi się, 2
wygląda jakby mało czytelnie, 3 mimo tego, że najmniej widoczna na śniegu podoba mi się
najbardziej, czyli c"

So: mage 2 over mage 1, which looked too infantile; wolf 3 over wolf 1, which looked like a shark,
and wolf 2, which read poorly. No variant may be childish (a large head on short limbs, round soft
shapes, big eyes), no animal may read as another kind of animal, and every figure reads at a glance.

## The craftsman follows mage 2

- Proportions: slender and adult: a small head, long limbs; a standing figure about four heads.
- Outline: one pixel, in a dark shade of the colour it encloses; never near black all round.
- Shades of a material: the darkest edge colour and three over it.
- Detail: large areas with a few accents (belt, clasp, a line of trim).
- The kaftan: the garment of mage 2's kaftan — the same cut and colours (straw-coloured plant fibre,
  to the hip, long sleeves, a cord at the waist), redrawn on the craftsman's build.

## The bear and the fox follow wolf 3

- Proportions: broadened by fur: shaggy, a full tail, fur breaking the outline.
- Outline: none; every edge pixel takes the darkest shade of its own material.
- Shades of a material: four or more (wolf 3: five for fur, mane and pale fur, four for far legs).
- Detail: tufts of fur shade the body and move with it from frame to frame; a paler muzzle, chest and
  paws; far legs darker.
- Method and code of wolf 3, for reference only: `.runs/style-reference/wolf-3/` (copied, ignored).
  The drawing code opens no picture of a pack.

## Mage drawing code, for reference only

`.runs/style-reference/mage-2/` (copied, ignored).

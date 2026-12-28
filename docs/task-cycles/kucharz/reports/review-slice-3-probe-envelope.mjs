import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
for (const who of ["mage", "craftsman", "cook"])
  for (const layer of ["body","start-head","start-torso","start-legs","fiber-cap","fiber-tunic","leather-tunic","fur-tunic","fiber-leggings","hide-shield","hide-carrier"]) {
    const p = readPicture(`assets/sprites/${who}-${layer}.png`);
    let l = 99, r = -1, out = 0;
    for (let i = 0; i < p.data.length / 4; i++) {
      const c = i % p.width, x = c % 64;
      if (!p.data[i*4+3] || c >= 256) continue;
      l = Math.min(l, x); r = Math.max(r, x); if (x < 20 || x > 44) out++;
    }
    console.log(who, layer, "standing x", l, r, "outside20-44", out);
  }

// Which offsets behind the craftsman's straight far arm the script accepts (dy 4: the forearm).
import { readFigure } from "../../../../scripts/mage-materials.mjs";
import { joinFigure } from "../../../../scripts/mage-sprites.mjs";
for (const c of ["mage", "craftsman"]) {
  const fig = readFigure(`../../../../assets/sprite-sources/${c}`);
  const d = fig.drawings.get("farArm").get("straight");
  const [px, py] = d.points.pivot;
  const own = d.layers.get ? d.layers.get("hide-shield") : d.layers["hide-shield"];
  for (let dx = 0; dx >= -8; dx--) {
    const data = Buffer.alloc(own.data ? own.data.length : 0);
    const w = own.width ?? 48;
    data.set([1, 254, 3, 255], ((py + 4) * w + px + dx) * 4);
    const saved = own.data;
    own.data = data;
    try { joinFigure(fig, ["hide-shield"]); console.log(c, dx, "joins"); }
    catch (e) { console.log(c, dx, e.message.slice(0, 110)); }
    own.data = saved;
  }
}

// For the craftsman's (or mage's) last frames of dying: how far ahead of the straight far arm's pivot
// must a shield pixel lie to be seen, and how far ahead the standing envelope (column <= 44) allows.
import { readFigure } from "../../../../scripts/mage-materials.mjs";
import { joinFigure } from "../../../../scripts/mage-sprites.mjs";
const base = ["body", "start-legs", "start-torso", "start-head"];
for (const c of ["mage", "craftsman"]) {
  const fig = readFigure(`../../../../assets/sprite-sources/${c}`);
  const straight = fig.drawings.get("farArm").get("straight");
  const [px, py] = straight.points.pivot;
  const n = fig.sheets.death.length;
  const body = joinFigure(fig, base).sheets.death;
  const idle = fig.sheets.idle[0];
  // probe one offset (dx ahead of the pivot, dy below it) at a time through a moved pivot
  const seen = {};
  for (let dx = 0; dx <= 14; dx++)
    for (let dy = -2; dy <= 14; dy++) {
      const colour = Buffer.from([1, 254, 3, 255]);
      const data = Buffer.alloc(48 * 48 * 4);
      data.set(colour, ((py + dy) * 48 + px + dx) * 4);
      const key = Object.keys(straight).find((k) => k !== "points");
      const saved = straight[key];
      straight[key] = saved instanceof Map ? new Map([...saved, ["hide-shield", { width: 48, height: 48, data }]])
        : { ...saved, "hide-shield": { width: 48, height: 48, data } };
      let joined;
      try { joined = joinFigure(fig, ["hide-shield", ...base]).sheets; } catch { straight[key] = saved; continue; }
      straight[key] = saved;
      const vis = (s, f) => { let v = 0; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
        const i = (y * joined[s].width + f * 64 + x) * 4; if (joined[s].data[i] === 1 && joined[s].data[i + 1] === 254) v = x; } return v; };
      const col = vis("idle", 0);
      for (const f of [n - 3, n - 2, n - 1]) if (vis("death", f)) (seen[f + 1] ??= []).push(`${dx},${dy},col${col}`);
    }
  console.log(c, "keys", Object.keys(straight));
  for (const [f, list] of Object.entries(seen)) {
    const ok = list.filter((s) => { const col = +s.split("col")[1]; return col && col <= 44; });
    console.log(" frame", f, "visible offsets", list.length, "of them inside standing column 44:", ok.length, ok.slice(0, 12).join(" "));
    console.log("   min dx", Math.min(...list.map((s) => +s.split(",")[0])));
  }
}

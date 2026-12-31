import { play, line, P, N, n, hides } from "./hides.mjs";
const run = (label, seeds, h, c, extra = []) => line(label, play({ map: "forestHides", program: P.forestHidesCarrier, branches: [...n.branches, ...extra], enchanted: n.enchanted, gear: n.gear.filter((i) => c || i !== "hideCarrier"), seeds, over: h ? hides(h) : {} }));
for (const s of [100, 500]) for (const h of [12, 15]) { run(`${s} h${h} carrier`, s, h, true); run(`${s} h${h} none`, s, h, false); }
run("100 h15 none+strongBack", 100, 15, false, ["strongBack"]); run("100 h12 none+strongBack", 100, 12, false, ["strongBack"]); run("100 h18 none+strongBack", 100, 18, false, ["strongBack"]);

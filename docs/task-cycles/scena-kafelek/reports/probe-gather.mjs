import { passRealTime } from "./head/dist/browser/sim/game.js";
import { sceneDrawing } from "./head/dist/browser/view/scene-picture.js";
import { sent, onTile, sceneOf, fileOf, characterOf, withRun } from "./head/tests/view/scene-timeline-fixture.mjs";
const FILE = { stick: "sticks.png" };
for (const kind of ["gather", "patrol"])
  for (const pace of [1, 4, 16])
    for (const pieces of [1, 2, 3]) {
      let state = { ...onTile(sent({ kind, resource: "stick" }), { stick: pieces }), pace };
      const scene = sceneOf(state);
      const n = { withProp: 0, vanishing: 0, gone: 0, bad: 0, kinds: new Set() };
      for (let ms = 50; ms <= 120_000 / pace + 2000; ms += 50) {
        const passed = passRealTime(state, 50);
        state = { ...passed.state, paused: false, discovery: null };
        if (state.run?.death || state.run?.completion) break;
        scene.read(ms, state, passed.events);
        const shown = scene.at(ms);
        n.kinds.add(state.run.current?.activity.action?.kind ?? state.run.current?.activity.kind);
        const works = fileOf(characterOf(shown)) === "mage-parts";
        const has = sceneDrawing(state).props.some((p) => p.resource === "stick");
        const visible = shown.things.some((t) => fileOf(t) === FILE.stick);
        if (has) n.withProp += works; else { if (works) n.bad++; visible ? n.vanishing++ : n.gone++; }
      }
      console.log(kind, pace, pieces, JSON.stringify({ ...n, kinds: [...n.kinds] }));
    }

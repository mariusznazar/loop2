import { sceneOf, doing, withRun, fileOf } from "./head/tests/view/scene-timeline-fixture.mjs";
const s = doing({ kind: "explore" });
const lit = withRun(s, { campfires: [{ at: s.run.character.at, minutesLeft: 42 }] });
const scene = sceneOf(s).read(1000, lit);
for (const t of [1000, 1075, 1300])
  console.log(t, scene.at(t).things.filter((x) => fileOf(x).startsWith("fire")).map((x) => x.opacity ?? 1));

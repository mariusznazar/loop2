const R="file:///";
const L=await import(R+"tests/view/layout-rules.mjs"),D=await import(R+"dist/browser/sim/data/scene-landscape.js");
console.log(L.landscapeFaults(D.SCENE_KINDS,D.SCENE_LAYOUTS).map(f=>JSON.stringify(f)).join("\n")||"no faults");

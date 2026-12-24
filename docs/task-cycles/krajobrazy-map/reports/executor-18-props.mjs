const R="file:///";
const {SCENE_PROPS,SCENE_FIRE}=await import(R+"dist/browser/sim/data/scene.js"); const {MAPS}=await import(R+"dist/browser/sim/data/maps.js");
const o={}; for(const m of ["forestLair","deadZone","deadZone2","deadZone3"]) o[MAPS[m].layout]=[...MAPS[m].resources.map(({id})=>SCENE_PROPS[id]),SCENE_FIRE].map(s=>[s.picture.file,s.place.x,s.place.y,s.picture.width,s.picture.height]);
(await import("node:fs")).writeFileSync("props.json",JSON.stringify(o));

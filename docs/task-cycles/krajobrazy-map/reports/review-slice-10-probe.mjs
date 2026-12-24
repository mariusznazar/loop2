const u=(p)=>new URL("../../../../"+p,import.meta.url);
const { SCENE_KINDS:K, SCENE_LAYOUTS:L } = await import(u("dist/browser/sim/data/scene-landscape.js"));
const { layoutFaults:f } = await import(u("tests/view/layout-rules.mjs"));
const m=(k,o)=>({...L[k],marks:L[k].marks.map(x=>({...x,...o}))});
for (const k of ["ravine1","ravine2","ravine3"]) console.log(k,"near",L[k].marks[0].near,"faults at near 152:",JSON.stringify(f(m(k,{near:152}),K.ravine)));
// the rules bite on the ravine's own data
const t=(n,l)=>console.log(n,[...new Set(f(l,K.ravine).map(x=>x.rule))].join());
t("wall lowered to 140",{...L.ravine1,walls:L.ravine1.walls.map(w=>({...w,y:140}))});
t("slide at 126",{...L.ravine1,things:L.ravine1.things.map(w=>({...w,y:126}))});
t("plaque on sky",{...L.ravine1,plaques:{...L.ravine1.plaques,left:{x:165,y:10}}});

import { game, play, P, write, G, MAPS } from "./lib.mjs";
const all=["forestEdge","forest","forestDeep","forestCrossroads","slopeHut","forestPack","wastelandWreck"];
const T=Date.now();
const go=P.program({groups:[{name:"Droga",rules:a note of the author's backlog}]});
// shots: the cook at those fed, fed and hungry
for (const [mapId,sets] of Object.entries({
  slopeHut:{fed:[90,75,60],hungry:[62,45,18]}, wastelandWreck:{fed:[90,70],hungry:[24,65]},
  forestCrossroads:{fed:[80,80],hungry:[20,80]}, forestUprooted:{fed:[80,80],hungry:[20,80]} })) { if(!(mapId in MAPS)) continue;
  const s=game({gear:["fiberCap","fiberTunic","fiberLeggings"],chest:{stick:10},programs:{"Do podopiecznych":go},solved:all.filter(m=>m in MAPS)});
  let st=G.send(s,{mapId,characterId:1},1798790000000).state;
  const at={q:1,r:2};
  while(!(st.run.character.at.q===at.q&&st.run.character.at.r===at.r)){ st=G.advanceMinutes(st,1).state; if(st.paused) st=G.setPaused(st,false).state; if(st.run.death||st.run.minute>200) throw new Error(mapId+JSON.stringify(st.run.death)+st.run.minute); }
  for(const [k,v] of Object.entries(sets)){ const x={...st,run:{...st.run,body:{...st.run.body,temperature:36.4,satiety:80,health:100},fed:v.map(satiety=>({satiety,dish:null}))}};
    console.log(mapId,k,st.run.minute,write(`${mapId}-${k}`,G.setPaused(x,true).state).kind); }
}
if(!('slopeHut' in MAPS)) process.exit(0);
// six dishes and a berry
const dishes=["berrySoup","mossBrew","mushroomsWithBerries","stew","pemmican","herbBroth"];
const six=P.program({take:[...dishes.map(d=>[d,1]),["berry",1],["driedBerry",1],["mushroom",1],["meat",1],["stick",2]],groups:[{name:"Handlarze",rules:[...dishes.map(d=>[P.always,P.feed(d)]),[P.always,P.walkToWanderers]]}]});
const s6=game({chest:{...Object.fromEntries(dishes.map(d=>[d,1])),berry:3,driedBerry:1,mushroom:1,meat:1,stick:4},without:[],programs:{"Wóz — sześć potraw":six},solved:all.filter(m=>m in MAPS)});
console.log("six",write("six",s6).kind);
// broth in and after a fight
const fight=P.program({take:[["herbBroth",1],["stick",6]],groups:[{name:"Walka",rules:[[P.always,P.dodge],[P.staminaAtLeast(50),P.strikeWith("fangKnife")],[P.always,P.kick]]},{name:"Polewka",rules:[[P.healthBelow(90),P.eatItem("herbBroth")],[P.always,P.explore],[P.always,P.gather("stick")],[P.always,P.wander]]}]});
const sf=game({gear:["fangKnife","fiberCap","leatherTunic","fiberLeggings"],chest:{herbBroth:1,stick:10},without:[],programs:{"Polewka w walce":fight},solved:all.filter(m=>m in MAPS)});
let pick=null;
for(let i=0;i<300&&!pick;i++){ let st=G.send(sf,{mapId:"forestPack",characterId:1},1798790000000+i*1000).state; st={...st,run:{...st.run,body:{...st.run.body,health:50}}};
  const start=st; const line=[]; let ev=[];
  for(let m=0;m<70;m++){const r=G.advanceMinutes(st,1);st=r.state;ev.push(...r.events.map(e=>[st.run.minute,e.kind]));line.push([st.run.minute,+st.run.body.health.toFixed(2),st.run.dish?.minutesLeft??"-",st.run.activity?.kind??"?",!!st.run.fight]);if(st.run.death||st.run.completion)break;if(st.paused)st=G.setPaused(st,false).state;}
  const a=ev.filter(e=>e[1]==="attacked").map(e=>e[0]);
  if(!st.run.death&&a.length===1&&a[0]>=15&&a[0]<=40){pick=i;console.log(i,a,line.map(l=>l.join("/")).join("  "));write("fight",G.setPaused(start,true).state);} }
console.log("fight",pick);

import { game, P, G, write } from "./lib.mjs";
const all=["deadZone","forestRavine","forestLair","forestClearcut","wastelandDen","forestEdge","forest","forestDeep","forestCrossroads","slopeHut","forestPack","wastelandWreck"];
const fight=P.program({take:[["herbBroth",1],["stick",6]],groups:[{name:"Walka",rules:[[P.always,P.dodge],[P.staminaAtLeast(50),P.strikeWith("fangKnife")],[P.always,P.kick]]},{name:"Polewka",rules:[[P.healthBelow(90),P.eatItem("herbBroth")],[P.always,P.explore],[P.always,P.gather("stick")],[P.always,P.wander]]}]});
const sf=game({gear:["fangKnife","fiberCap","leatherTunic","fiberLeggings"],chest:{herbBroth:1,stick:10},without:[],programs:{"Polewka w walce":fight},solved:all});
const stat={};
for(let i=0;i<400;i++){ let st=G.send(sf,{mapId:"deadZone",characterId:1},1798790000000+i*1000).state; st={...st,run:{...st.run,body:{...st.run.body,health:50,satiety:65}}};
  const start=st,line=[],ev=[];
  for(let m=0;m<70;m++){const r=G.advanceMinutes(st,1);st=r.state;for(const e of r.events)ev.push([st.run.minute,e.kind]);line.push([st.run.minute,+st.run.body.health.toFixed(2),st.run.dish?.minutesLeft??"-",+st.run.body.temperature.toFixed(1)]);if(st.run.death||st.run.completion)break;if(st.paused)st=G.setPaused(st,false).state;}
  const a=ev.filter(e=>/attack/i.test(e[1])).map(e=>e.join());
  const k=(st.run.death?.cause??"alive")+" "+a.length; stat[k]=(stat[k]??0)+1;
  if(i<2) console.log(JSON.stringify(st.run.seed), st.run.minute, line.slice(0,8).join(" "), [...new Set(ev.map(e=>e[1]))].join());
  if(!st.run.death&&a.length>=1){const m=+a[0].split(",")[0]; if(m>=12&&m<=70){console.log(i,a,ev.filter(e=>/fight|dish|broth|eat|died|lost/i.test(e[1])).join(" "));console.log(line.map(l=>l.join("/")).join("  "));console.log(write("fight",G.setPaused(start,true).state).ok);break;}}
}
console.log(stat);

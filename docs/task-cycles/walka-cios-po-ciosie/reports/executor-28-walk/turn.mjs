import {make,show,r,A} from "./lib.mjs";
const noLoot=u=>({...u,items:u.items.filter(i=>!["wolfHide","wolfFang","bearFur"].includes(i))});
console.log(show("turn",make("turn",{knows:noLoot,write:true,rules:[r(A,"spark"),r(A,"explore")],activity:{kind:"rule",ruleId:2,action:{kind:"explore"}}})).split("\n")[0]);

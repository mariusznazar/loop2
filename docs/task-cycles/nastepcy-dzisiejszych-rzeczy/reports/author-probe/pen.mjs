// A small pen that fills grids of letters, one to a pixel; art.mjs draws with it, grid.mjs makes the PNG.
import {mkdirSync,writeFileSync} from "node:fs";
export class Grid{
  constructor(w,h){this.w=w;this.h=h;this.c=Array.from({length:h},()=>Array(w).fill("."));}
  get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.c[y][x]:".";}
  set(x,y,k){if(x>=0&&y>=0&&x<this.w&&y<this.h)this.c[y][x]=k;}
  // lays a shape (Map "x,y" -> key) with an outline of one pixel under it
  lay(shape,outline,only){
    if(outline)for(const at of shape.keys()){const [x,y]=at.split(",").map(Number);
      for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(!shape.has(`${x+a},${y+b}`))this.set(x+a,y+b,outline);}
    for(const [at,k] of shape){const [x,y]=at.split(",").map(Number);if(!only||only(x,y))this.set(x,y,k);}
    return this;}
  rows(r,ox=0,oy=0){r.forEach((row,y)=>[...row].forEach((k,x)=>{if(k!=="."&&k!==" ")this.set(x+ox,y+oy,k==="_"?".":k);}));return this;}
  copy(){const g=new Grid(this.w,this.h);g.c=this.c.map(r=>[...r]);return g;}
  text(){return this.c.map(r=>r.join(""));}
}
export const join=(gs)=>gs[0].c.map((_,y)=>gs.map(g=>g.c[y].join("")).join(""));
export const noise=(x,y,s=0)=>{let n=(x*374761393+y*668265263+s*982451653)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296;};
// a stick: a segment of the given thickness, light on its upper side
export function stick(x0,y0,x1,y1,r,[light,mid,dark],s=0){
  const m=new Map(),dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy);let nx=-dy/l,ny=dx/l;if(ny<0||(ny===0&&nx<0)){nx=-nx;ny=-ny;}
  for(let y=Math.floor(Math.min(y0,y1)-r-1);y<=Math.max(y0,y1)+r+1;y++)for(let x=Math.floor(Math.min(x0,x1)-r-1);x<=Math.max(x0,x1)+r+1;x++){
    const t=((x-x0)*dx+(y-y0)*dy)/l,d=(x-x0)*nx+(y-y0)*ny;
    if(t<-0.3||t>l+0.3||Math.abs(d)>r)continue;
    let k=d<-r*0.3?light:d>r*0.35?dark:mid;if(noise(x,y,s)<0.13)k=k===light?mid:dark;
    m.set(`${x},${y}`,k);}
  return m;}
// a rounded lump lit from the upper left; keys from the lightest to the darkest
export function lump(cx,cy,rx,ry,keys,{s=0,rough=0,bias=0,grain=0.18}={}){
  const m=new Map();
  for(let y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){
    const u=(x-cx)/rx,v=(y-cy)/ry,d=Math.hypot(u,v)+rough*(noise(x,y,s)-0.5);
    if(d>1)continue;
    const f=(u*0.45+v*0.85+1.1)/2.2+(noise(x>>1,y,s+7)-0.5)*grain+bias;
    m.set(`${x},${y}`,keys[Math.max(0,Math.min(keys.length-1,Math.floor(f*keys.length)))]);}
  return m;}
export function save(file,rows,palette){
  const used=new Set(rows.join(""));used.delete(".");
  for(const k of used)if(!palette[k])throw new Error(`${file}: ${k}`);
  mkdirSync(file.replace(/\/[^/]*$/,""),{recursive:true});
  writeFileSync(file,[...used].sort().map(k=>`${k} ${palette[k]}`).join("\n")+"\n---\n"+rows.join("\n")+"\n");}

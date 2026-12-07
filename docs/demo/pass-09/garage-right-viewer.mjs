const folder="candidate";
const {mount}=await import("./garage-right-mount.mjs");
const stage=document.querySelector("#stage"),status=document.querySelector("#status"),signal=new AbortController();
let active=true;
window.addEventListener("pagehide",()=>{active=false;signal.abort()},{once:true});
const fail=err=>{status.textContent=String(err);window.problem=String(err);};
try{
 const wall=await mount({stage,signal:signal.signal,isCurrent:()=>active,onFatal:fail,onFrame:s=>{window.frame=s;}});
 window.wall=wall;
 const controls={front:()=>wall.axis("front"),side:()=>wall.axis("iso"),close:()=>{wall.axis("iso");wall.zoom(.66);},fx:()=>{const now=wall.readback().fxMode;wall.fx(now==="off"?"play":"off");document.querySelector("#fx").textContent=now==="off"?"Pause":"Play";}};
 for(const [id,fn] of Object.entries(controls))document.querySelector("#"+id).onclick=fn;
 status.textContent=wall.readback().pass09?"Pass 09 preview | linked glass, gauge housings and fasteners":folder==="stock"?"C187 source control":"Compact private draft · original steam and sparks · animated lamps and gauges";
 document.querySelector("#fx").textContent=wall.readback().fxMode==="off"?"Play":"Pause";
}catch(err){fail(err);}

// Driveway V3 artistic preview, optional lamp fade patterned over real native gain.
// No new geometry, material, flash, color, halo shader, camera, or effect source.
export const PROFILE=Object.freeze({
  id:'driveway-v3-slow-staggered-blink-v1',cycle:14400,starts:Object.freeze([1600,4800,8000,11200]),
  fadeDown:650,holdDim:420,fadeUp:850,minGain:.12
});
const ok=(p,m)=>{if(!p)throw Error('Driveway slow-blink held: '+m)};
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=Math.min(1,Math.max(t,0));return t*t*(3-2*t)};
export function gateAt(ms,i){
 ok(Number.isFinite(ms)&&ms>=0&&Number.isInteger(i)&&i>=0&&i<4,'invalid lamp timeline');
 const phase=(ms%PROFILE.cycle)-PROFILE.starts[i];
 if(phase<0)return 1;
 const {fadeDown,holdDim,fadeUp,minGain}=PROFILE;
 if(phase<fadeDown)return mix(1,minGain,smooth(phase/fadeDown));
 if(phase<fadeDown+holdDim)return minGain;
 if(phase<fadeDown+holdDim+fadeUp)return mix(minGain,1,smooth((phase-fadeDown-holdDim)/fadeUp));
 return 1;
}
export function installDrivewaySlowBlink({bridge,lenses,preference=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')}){
 ok(bridge?.families?.length===4&&lenses?.length===4&&lenses.every((o,i)=>bridge.families[i].proxy===o),'expected exact four native owner anchors');
 const g=bridge.bulb.geometry.getAttribute('mkV3StockLampGain');
 const halos=lenses.map(o=>o.getObjectByName('MachineEffects_LampHalo'));
 ok(g?.count===4&&halos.every((x,i)=>x?.parent===lenses[i]),'missing original optical outputs');
 let enabled=true, clock=0, reduced=preference?.matches===true, disposed=false;
 let history=halos.map(h=>h.material.opacity);
 let state={profile:PROFILE.id,enabled,reduced,clock,nativeGains:[1,1,1,1],gates:[1,1,1,1],visualGains:[1,1,1,1],
            nativeHaloOpacity:[...history],visualHaloOpacity:[...history],manualOn:[true,true,true,true]};
 function restoreRawHalos(){
  ok(!disposed,'stale owner');
  for(let i=0;i<4;i++)halos[i].material.opacity=history[i];
 }
 function applyAfterNativeTick(delta=0,lampOn=state.manualOn){
  ok(!disposed&&Number.isFinite(delta)&&delta>=0&&delta<=80&&lampOn.length===4&&lampOn.every(k=>typeof k==='boolean'),'invalid tick');
  const live=enabled&&!reduced;
  if(live)clock+=delta;
  const ng=bridge.sync().slice();
  const gates=ng.map((power,i)=>live&&lampOn[i]?gateAt(clock,i):1);
  const out=ng.map((power,i)=>Math.fround(power*gates[i]));
  history=halos.map(h=>h.material.opacity);
  for(let i=0;i<4;i++){
   if(out[i]!==g.getX(i))g.setX(i,out[i]); 
   halos[i].material.opacity=history[i]*gates[i];
  }
  // Original shader attribute: only existing production bulb gain is affected; no new draw.
  g.needsUpdate=true;
  state={profile:PROFILE.id,enabled,reduced,clock,nativeGains:ng,gates,visualGains:out,
    nativeHaloOpacity:[...history],visualHaloOpacity:halos.map(h=>h.material.opacity),manualOn:lampOn.slice()};
  return state;
 }
 function configure(on,nextReduced=reduced){
  ok(!disposed&&typeof on==='boolean'&&typeof nextReduced==='boolean','invalid viewer preference');
  restoreRawHalos();
  if(nextReduced!==reduced||on!==enabled)clock=0; // resume from a gentle unmodified plateau, not a sharp phase jump.
  reduced=nextReduced;enabled=on;
  return applyAfterNativeTick(0);
 }
 function resetClock(){
  ok(!disposed,'stale owner');
  clock=0;return applyAfterNativeTick(0);
 }
 function media(e){if(!disposed)configure(enabled,e.matches===true);}
 preference?.addEventListener?.('change',media);
 function dispose(){
  if(disposed)return;
  restoreRawHalos();bridge.sync();preference?.removeEventListener?.('change',media);disposed=true;
 }
 return {beforeNativeTick:restoreRawHalos,afterNativeTick:applyAfterNativeTick,configure,resetClock,dispose,state:()=>state};
}


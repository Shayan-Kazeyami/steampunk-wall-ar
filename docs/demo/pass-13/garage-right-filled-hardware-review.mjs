const stage=document.querySelector('#stage'),status=document.querySelector('#status'),button=document.querySelector('#fx');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const signal=new AbortController();
let wall, active=true, manuallyPaused=false, failed=false;
const fail=err=>{
  if(!active)return;
  failed=true;
  window.problem=String(err);
  status.textContent='Unable to start this preview. Reload to try again.';
  button.disabled=true;
};
const describe=()=>{
  if(!active||failed||!wall)return;
  const playing=wall.readback().fxMode==='play';
  button.disabled=reduce.matches;
  button.textContent=reduce.matches?'Motion off':playing?'Pause':'Play';
  button.setAttribute('aria-label',reduce.matches?'Motion off':playing?'Pause motion':'Play motion');
  button.setAttribute('aria-pressed',String(playing));
  status.textContent=reduce.matches?'Motion is off because this device prefers reduced motion.':
    playing?'Motion and effects playing.':manuallyPaused?'Motion paused. Select Play to resume.':'Motion paused while hidden.';
};
const reconcile=()=>{
  if(!active||failed||!wall)return;
  try{
    const shouldPlay=!manuallyPaused&&!reduce.matches&&!document.hidden;
    const playing=wall.readback().fxMode==='play';
    if(shouldPlay!==playing)wall.fx(shouldPlay?'play':'off');
    describe();
  }catch(err){fail(err);}
};
// The renderer also handles visibility and reduced-motion changes; reconcile
// after its listener so that a deliberate user pause doesn't get overwritten.
const syncLater=()=>queueMicrotask(reconcile);
document.addEventListener('visibilitychange',syncLater);
reduce.addEventListener('change',syncLater);
window.addEventListener('pageshow',syncLater);
window.addEventListener('pagehide',ev=>{
  if(ev.persisted){
    if(wall&&!failed&&wall.readback().fxMode==='play')wall.fx('off');
    return;
  }
  active=false;
  signal.abort();
  document.removeEventListener('visibilitychange',syncLater);
  reduce.removeEventListener('change',syncLater);
  window.removeEventListener('pageshow',syncLater);
});
try{
  const {mount}=await import('./garage-right-filled-hardware-mount.mjs');
  wall=await mount({stage,signal:signal.signal,isCurrent:()=>active,onFatal:fail,onFrame:s=>{window.frame=s;}});
  window.wall=wall;
  document.querySelector('#front').onclick=()=>wall.axis('front');
  document.querySelector('#side').onclick=()=>wall.axis('iso');
  document.querySelector('#close').onclick=()=>{wall.axis('iso');wall.zoom(.66);};
  button.onclick=()=>{
    if(reduce.matches||failed)return;
    manuallyPaused=wall.readback().fxMode==='play';
    reconcile();
  };
  reconcile();
  const badge=document.querySelector('#hardware-review');
  const h=wall.readback().hardware;
  badge.textContent=h.active?'40 instanced':h.unavailable?'Stock fallback':'Stock hardware';
  if(h.unavailable)badge.title='Hardware review unavailable; showing stock.';
}catch(err){fail(err);}

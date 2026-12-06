// Standalone offline House key-pose diagnostic. No asset requests, source edits, camera, AR, or VFX.
const PIN='e3f11e157951c313a02a5f7bf8e188475458bffb40ba8c80510572ca1e9f028a';
const CLIP='PRIVATE_PROPOSED_ONE_GEAR_PLUS_MINUS_15_NOT_AUTHORED';
const pivotName='PRIVATE_PROPOSED_HOUSE_GEAR_PIVOT';
const P=[.30079593187841347,-.185065772996403,.13115490272882102];
const Times=[0,1,2,3];
const Keys=[-0,0,0,1,-2.091455453268054e-9,7.783959432572374e-8,.13052618503570557,.9914448857307434,2.091455453268054e-9,-7.783959432572374e-8,-.13052618503570557,.9914448857307434,-0,0,0,1];
const same=(a,b)=>a&&a.length===b.length&&b.every((v,i)=>a[i]===v);
const fail = reason => Object.freeze({ready:false,reason});
/** verifiedContainerSha256 must come from your detached host's strict exact-byte loader, never a self-declared URL or clip name. */
export async function mountHouseGearKeyPose({gltf,verifiedContainerSha256,scope,reducedMotion=true}={}){
 if(scope!=='offline-house-diagnostic'||verifiedContainerSha256!==PIN)return fail('exact_detached_asset_required');
 const json=gltf?.parser?.json,n=json?.nodes||[];
 const clip=json?.animations?.[0],chan=clip?.channels?.[0];
 if(json?.animations?.length!==1||clip.name!==CLIP||clip?.channels.length!==1||chan.target.node!==886||chan.target.path!=='rotation')return fail('clip_topology_changed');
 if(!same(n[886]?.children,[887])||!same(n[887]?.children,[7])||!same(n[886]?.translation,P)||!same(n[887]?.translation,P.map(x=>-x))||n[7]?.mesh!==7)return fail('exact_stock_pivot_required');
 const [pivot,offset,gear]=await Promise.all([886,887,7].map(i=>gltf.parser.getDependency('node',i)));
 if(pivot?.name!==pivotName||offset?.parent!==pivot||gear?.parent!==offset)return fail('exact_runtime_hierarchy_required');
 const track=gltf.animations?.[0]?.tracks?.[0];
 if(gltf.animations?.length!==1||gltf.animations[0].name!==CLIP||gltf.animations[0].tracks.length!==1||
   track?.name!==pivotName+'.quaternion'||!same(track.times,Times)||!same(track.values,Keys)||!same(pivot.quaternion.toArray(),[0,0,0,1]))return fail('exact_keys_and_neutral_baseline_required');
 const home=pivot.quaternion.clone();const interpolant=track.createInterpolant(new Float32Array(4));
 let visible=false,armed=false,reduced=reducedMotion!==false,removed=false;
 const reset=()=>{pivot.quaternion.copy(home);pivot.updateWorldMatrix(true,true);};
 return Object.freeze({ready:true,scope,notNative:true,
   show(value){if(removed)return;visible=value===true;if(!visible){armed=false;reset();}},
   arm(){if(!removed&&visible&&!reduced){armed=true;return true;}return false;},
   motionPreference(allow){if(removed)return;reduced=allow!==true;if(reduced){armed=false;reset();}},
   sample(t){if(removed||!armed||!visible||reduced||!Number.isFinite(t))return false;if(t<=0||t>=3){reset();return true;}
     pivot.quaternion.fromArray(interpolant.evaluate(t));pivot.updateWorldMatrix(true,true);return true;},
   stop(){if(!removed){armed=false;reset();}},
   dispose(){if(!removed){armed=false;visible=false;reset();removed=true;}},
   inspect(){return {armed,visible,reduced,removed,pivotQuaternion:pivot.quaternion.toArray()};},
 });
}
export const HOUSE_GEAR_PROOF=Object.freeze({containerSha256:PIN,clip:CLIP,keysSeconds:Times,quaternionKeys:Keys,sourcePivot:P,nodeChain:[886,887,7]});
export const MODEL_PIN=HOUSE_GEAR_PROOF.containerSha256;
export const DURATION_MS=3000;
const PROJECT_ORIGIN='https://shayan-kazeyami.github.io';
const ROUTE='/steampunk-wall-ar/preview/';
const BASE_PATH='/steampunk-wall-ar/walls/stage/Models/delivery-wave-2026-10-26/reconstruction/continuation-44/house-native-pbr-v2-unreachable-external-v1/house-v2-dormant-externalized.glb.part';
const parts=Object.freeze([
 {url:PROJECT_ORIGIN+BASE_PATH+'1',bytes:59956090,sha256:'ceb06831032ea84f0cb81a9efd4262e3971c5d089f73aae089edc419c6efa554'},
 {url:PROJECT_ORIGIN+BASE_PATH+'2',bytes:59956090,sha256:'b103f67a768d051337dad93d44b80402e78bf51d53a150b64a80b67506080f07'},
]);
const HEX=x=>Array.from(new Uint8Array(x),v=>v.toString(16).padStart(2,'0')).join('');
const previewFail=reason=>Object.freeze({ready:false,reason});
export function isHousePreviewMotionOptIn(location){
 const names=['127.0.0.1','localhost','[::1]'];
 if(!location||![ROUTE,ROUTE+'index.html'].includes(location.pathname))return false;
 if(location.origin!==PROJECT_ORIGIN&&!(names.includes(location.hostname)&&['http:','https:'].includes(location.protocol)))return false;
 const q=new URLSearchParams(location.search);
 return q.getAll('wall').length===1&&q.get('wall')==='house'&&q.getAll('house-preview-motion').length===1&&q.get('house-preview-motion')==='1';
}
function exactModel(model,wallId){
 return wallId==='house'&&model?.kind==='split-glb'&&model?.bytes===119912180&&model?.sha256===MODEL_PIN&&model?.parts?.length===2&&
 parts.every((v,i)=>v.url===model.parts[i]?.url&&v.bytes===model.parts[i]?.bytes&&v.sha256===model.parts[i]?.sha256);
}
export async function verifyHousePreviewPin({wallId,model,data,signal,current=()=>false,crypto=globalThis.crypto}={}){
 if(!exactModel(model,wallId))return previewFail('not_exact_stock_house_manifest');
 if(!(data instanceof ArrayBuffer)||data.byteLength!==119912180||!crypto?.subtle)return previewFail('exact_joined_bytes_required');
 if(signal?.aborted||!current())return previewFail('aborted_or_stale_before_digest');
 const t=performance.now();
 try{
  const sha=HEX(await crypto.subtle.digest('SHA-256',data)), digestMs=performance.now()-t;
  if(signal?.aborted||!current())return previewFail('aborted_or_stale_after_digest');
  if(sha!==MODEL_PIN)return previewFail('wrong_joined_stock_sha');
  return Object.freeze({ready:true,sha,digestMs});
 }catch{return previewFail('joined_digest_failed');}
}
export async function prepareHousePreviewMotion(
 {wallId,model,data,gltf,root,signal,current=()=>false,invalidate=()=>{},reduced=()=>true,visible=()=>false,now=()=>performance.now(),crypto=globalThis.crypto}={}){
 function alive(){return !signal?.aborted&&current()===true&&root===gltf?.scene&&root?.parent===parent;}
 const parent=root?.parent;
 if(!parent||!alive())return previewFail('stock_house_not_currently_mounted');
 const proof=await verifyHousePreviewPin({wallId,model,data,signal,current:alive,crypto});
 if(!proof.ready)return proof;
 const gear=await mountHouseGearKeyPose({gltf,verifiedContainerSha256:proof.sha,scope:'offline-house-diagnostic'});
 if(!gear.ready)return gear;
 if(!alive()){gear.dispose();return previewFail('stale_after_key_validation');}
 let dead=false,state='neutral',epochTime=NaN,last=NaN,elapsed=0;
 const syncNote=()=>{try{invalidate();}catch{}};
 const restore=(why='restore')=>{
   if(dead)return false;
   const changed=state==='playing'||gear.inspect().pivotQuaternion.some((x,i)=>x!==[0,0,0,1][i]);
   gear.stop();gear.show(false);state=why;epochTime=NaN;last=NaN;elapsed=0;
   if(changed)syncNote();return changed;
 };
 const play=()=>{
   if(dead||!alive()||reduced()||!visible())return false;
   if(state==='playing')return false;
   const t=now();if(!Number.isFinite(t)||t<0)return false;
   gear.motionPreference(true);gear.show(true);
   if(!gear.arm()){restore('held');return false;}
   if(!gear.sample(0)){restore('held');return false;}
   epochTime=t;last=t;elapsed=0;state='playing';syncNote();return true;
 };
 const step=(t=now())=>{
  if(dead||state!=='playing')return false;
  if(!alive()||reduced()||!visible())return restore('view-ended');
  if(!Number.isFinite(t)||t<last)return restore('clock-invalid');
  last=t;elapsed=Math.max(0,t-epochTime);
  if(elapsed>=DURATION_MS)return restore('finished-neutral');
  if(!gear.sample(elapsed/1000))return restore('sample-held');
  return true;
 };
 const remove=()=>{
  if(dead)return;
  restore('disposed');gear.dispose();dead=true;state='disposed';signal?.removeEventListener('abort',abort);
 };
 const abort=()=>remove();
 signal?.addEventListener('abort',abort,{once:true});
 return Object.freeze({ready:true,play,restore,step,remove,status:()=>Object.freeze({state,elapsed,projection:'camera-free-only',pivot:886,
  visual:7,track:'stock House proposal, not Garage Right',quaternion:gear.inspect().pivotQuaternion,stockSha:proof.sha,digestMs:proof.digestMs})});
}
export async function mountHousePreviewMotion(
 {host,location=globalThis.location,document=globalThis.document,window=globalThis.window, ...opts}={}){
 if(!isHousePreviewMotionOptIn(location)||!host||!document||typeof window?.matchMedia!=='function')return previewFail('not_explicit_preview_opt_in');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const visible=()=>!document.hidden;
 const ctl=await prepareHousePreviewMotion({...opts,reduced:()=>reduced.matches,visible});
 if(!ctl.ready)return ctl;
 if(opts.signal?.aborted||!opts.current()){ctl.remove();return previewFail('stale_before_controls');}
 const group=document.createElement('div');group.className='group';group.dataset.housePreviewGear='stock';group.title='One proposed three-second House stock gear clip; not Garage Right effects.';
 const btn=document.createElement('button');btn.type='button';btn.textContent='Play House gear';btn.disabled=reduced.matches;
 const stop=document.createElement('button');stop.type='button';stop.textContent='Restore';
 const msg=document.createElement('span');msg.className='sr-only';msg.setAttribute('role','status');msg.setAttribute('aria-atomic','true');
 group.append(btn,stop,msg);host.append(group);
 let lastStatus='',removed=false;
 const sync=()=>{const st=ctl.status().state;if(st===lastStatus)return;lastStatus=st;
  btn.setAttribute('aria-pressed',String(st==='playing'));
  msg.textContent=st==='playing'?'House gear playing once.':st==='finished-neutral'?'House gear finished and restored.':'House gear at its original pose.';
 };
 const start=e=>{if(e.isTrusted&&ctl.play())sync();};
 const restore=()=>{ctl.restore('restore');sync();};
 const reduce=()=>{btn.disabled=reduced.matches;if(reduced.matches)restore();};
 const hide=()=>{if(!visible())restore();};
 const remove=()=>{if(removed)return;removed=true;ctl.remove();btn.removeEventListener('click',start);stop.removeEventListener('click',restore);
  reduced.removeEventListener?.('change',reduce);document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',remove);opts.signal?.removeEventListener('abort',remove);group.remove();};
 btn.addEventListener('click',start);stop.addEventListener('click',restore);
 reduced.addEventListener?.('change',reduce);document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',remove);opts.signal?.addEventListener('abort',remove,{once:true});sync();
 return Object.freeze({ready:true,step:t=>{const d=ctl.step(t);sync();return d;},remove,status:ctl.status});
}

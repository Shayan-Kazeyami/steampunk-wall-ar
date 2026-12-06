// Camera-free Driveway only. Authored amber lens textures and existing optical geometry are not replaced.
// Timing transcribed from exact Driveway historical controller UTF-8 SHA256 71a25712f8a29307fe4dd22403916b3f09a7e268f0cd1f7ae0424accb0f51dbf.
// Uses the original normal-cadence (not overdrive) gain; header marks this as a preview-specific binding.
const PIN='4ed8086fd426cae2e5b57349367459b77a5b5ccfbc901b2514fef65d85f63534';
const SIZE=27154392, R=158, OWNERS=new WeakMap();
const ROWS=[{"node":22,"name":"mobile_Bulkhead light - ship's lamp.014_Lens","indexCount":8232,"vertices":1711,"sha":["d8b7b47406fbc6fce663704ba556f8f6f29af9dd4bb1558b501cbf47ac022aa4","ff23f96cbb3eefe5a5ca53f3b32b5041af8d71c388f1d408597254cfcfeb2852","377ba03e3fcf79bd53c268cae42ed0910c275a0580e3997c0f2e9ae2c6f229a8"]},{"node":23,"name":"mobile_Bulkhead light - ship's lamp.015_Lens","indexCount":9087,"vertices":1911,"sha":["3a898a39f2ecf7f7ee73f17441cb85a55ccb9d4c579016ac0f69f80767edc49b","e4feb986a0efadd6abaf6e03ef273daff1f275e8420632043a8d43aff7f9f530","c62864bd173d0a1b9f9ef8aa8f0eb383db1a84e1299709744cb440e74044bc7d"]},{"node":24,"name":"mobile_Bulkhead light - ship's lamp.016_Lens","indexCount":8886,"vertices":1854,"sha":["7f412010a33d986fd94720b1560d2eb3ef24c2d2fbf717fe5442c3db860ad945","08fd591274173208e9674333d33777a7c255a6a0b6180af02d89f632a37e5eb4","11b1d5d704f006fb2643d5b1c8ab574ebec2817726569c47a0cce6adde370967"]},{"node":25,"name":"mobile_Bulkhead light - ship's lamp.017_Lens","indexCount":9360,"vertices":1964,"sha":["40bc73977d054a9942e5084432dd5727eb72cc537a39a5247a59566787c5e8ea","f92ef2d9b27359f93e5eff0d718425a8896067627b0c5aa9e312b4fce2382e15","216e3d97960cbd7276f7c6fb56db9dd8a8da7e6104cb33798820c0b8db5f8e23"]}];
export const LAMP_CUE_WALLS=Object.freeze(['driveway']);
const insist=(yes,why)=>{if(!yes)throw new Error(why);};
const bytes=x=>x instanceof ArrayBuffer?new Uint8Array(x):ArrayBuffer.isView(x)?new Uint8Array(x.buffer,x.byteOffset,x.byteLength):null;
async function digest(x){
 const d=await globalThis.crypto.subtle.digest('SHA-256',x);
 return Array.from(new Uint8Array(d),n=>n.toString(16).padStart(2,'0')).join('');
}
// Original normal Driveway timing and easing. No invented lighting geometry, shader or source color.
export function nativeDrivewayLampGain(time,index,gain,dt){
 const s=Math.min(.1,Math.max(0,dt)), theta=time*(.59+.073*index)+2.399*index;
 const envelope=Math.pow(.5+.5*Math.sin(theta+.65*Math.sin(.43*theta+index)),10);
 const target=.95-.67*envelope;
 return gain+(target-gain)*(1-Math.exp(-s/.22));
}

export async function mountLampBlink({T,gltf,data,model,wallId,signal,current,invalidate,
 visibility=globalThis.document,reducedMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
 page=globalThis.window,enabled=true}={}){
 if(wallId!=='driveway')return null;
 if(model?.sha256!==PIN||model?.bytes!==SIZE||+T?.REVISION!==R)return null;
 if(!signal?.addEventListener||typeof current!=='function'||typeof invalidate!=='function'||
    globalThis.isSecureContext===false||!globalThis.crypto?.subtle)return null;
 const fresh=()=>!signal.aborted&&current()===true;
 const admitted=()=>fresh()&&visibility?.hidden===false&&reducedMotion?.matches===false;
 const buf=bytes(data);
 if(!fresh()||buf?.byteLength!==SIZE||await digest(buf)!==PIN||!fresh())return null;
 const root=gltf?.scene, parser=gltf?.parser, refs=parser?.associations, J=parser?.json;
 if(!root?.isObject3D||!refs||!J)return null;
 const matches=new Map();
 root.traverse(o=>{
  const id=refs.get(o)?.nodes;
  if(ROWS.some(r=>r.node===id)){
   if(matches.has(id))matches.set(id,null);else matches.set(id,o);
  }
 });
 const records=[];
 for(const r of ROWS){
   const x=matches.get(r.node), k=refs.get(x), src=J.nodes?.[r.node];
   const p=J.meshes?.[r.node]?.primitives, m=x?.material;
   if(!x?.isMesh||x.isInstancedMesh||x.isSkinnedMesh||x.parent!==root||x.visible!==true||
      k?.nodes!==r.node||k?.meshes!==r.node||k?.primitives!==0||
      src?.name!==r.name||src.mesh!==r.node||src.extras?.animation_role!=='lamp'||
      p?.length!==1||p[0].material!==1||
      Array.isArray(m)||!m?.isMeshStandardMaterial||m.name!=='Driveway_Mobile_Atlas'||
      refs.get(m)?.materials!==1||m.emissiveIntensity!==1.5||m.emissiveMap?.name!=='driveway-emission-mobile'||
      m.emissive.r!==1||m.emissive.g!==1||m.emissive.b!==1||
      Object.hasOwn(m,'onBeforeCompile')||Object.hasOwn(m,'customProgramCacheKey'))return null;
   const g=x.geometry,pos=g?.getAttribute('position'),uv=g?.getAttribute('uv');
   if(!g?.isBufferGeometry||!g.index||g.index.count!==r.indexCount||pos?.itemSize!==3||uv?.itemSize!==2||
      pos.count!==r.vertices||uv.count!==r.vertices||!Number.isFinite(m.emissiveIntensity)||
      Math.abs(x.position.x-src.translation[0])>1e-8||Math.abs(x.position.y-src.translation[1])>1e-8||
      Math.abs(x.position.z-src.translation[2])>1e-8||x.quaternion.angleTo(new T.Quaternion())>1e-8||
      x.scale.distanceTo(new T.Vector3(1,1,1))>1e-8)return null;
   const sha=await Promise.all([digest(bytes(Uint32Array.from(g.index.array))),digest(bytes(pos.array)),digest(bytes(uv.array))]);
   if(!fresh()||sha.some((h,i)=>h!==r.sha[i])||x.material!==m||x.geometry!==g)return null;
   records.push({x,material:m,geometry:g,index:r.node-22});
 }
 if(!fresh()||records.length!==4||OWNERS.has(root))return null;
 const timerOwner={};OWNERS.set(root,timerOwner);
 let wanted=enabled===true,active=false,closed=false,elapsed=0,last=null,reason='paused';
 const handlers=[];
 const listen=(target,name,fn)=>{
  if(!target?.addEventListener)return;
  target.addEventListener(name,fn);
  handlers.push(()=>target.removeEventListener(name,fn));
 };
 function reset(why){
  const redraw=active;active=false;elapsed=0;last=null;reason=why;
  for(const r of records){
   if(r.clone){
    // Leave a later authorized adopter's owner alone rather than overwriting its material.
    if(r.x.material===r.clone)r.x.material=r.material;
    r.clone.dispose();r.clone=null;
   }
   r.gain=1;
  }
  if(redraw)invalidate();
  return redraw;
 }
 function attach(){
  if(closed||!wanted||!admitted()||OWNERS.get(root)!==timerOwner)return false;
  if(records.some(r=>r.x.parent!==root||r.x.geometry!==r.geometry||r.x.material!==r.material||r.x.visible!==true)){reason='owner_changed';return false;}
  try{
   for(const r of records){
    const clone=r.material.clone();
    insist(clone.emissiveMap===r.material.emissiveMap&&clone.map===r.material.map&&clone.normalMap===r.material.normalMap,'lamp_clone_maps_changed');
    r.gain=1;r.clone=clone;
   }
   for(const r of records)r.x.material=r.clone;
   active=true;reason='active';invalidate();return true;
  }catch(error){reset(error?.message??'lamp_binding_failed');return false;}
 }
 function remove(){
  if(closed)return;closed=true;
  reset('removed');
  if(OWNERS.get(root)===timerOwner)OWNERS.delete(root);
  for(const f of handlers.splice(0))f();
 }
 function policy(){
  if(!admitted())reset('document_hidden_or_reduced_motion');
 }
 listen(visibility,'visibilitychange',policy);
 listen(reducedMotion,'change',policy);
 listen(signal,'abort',remove);
 listen(page,'pagehide',remove);
 return Object.freeze({
  /** Shared viewer passes its existing requestAnimationFrame clock, once per frame. */
  step(nowMs){
   if(closed)return false;
   if(!fresh()){remove();return false;}
   if(!wanted||!admitted())return reset(wanted?'document_hidden_or_reduced_motion':'off');
   if(!Number.isFinite(nowMs)||nowMs<0||(last!==null&&nowMs<last))return reset('invalid_clock');
   if(!active&&!attach())return false;
   if(records.some(r=>r.x.parent!==root||r.x.geometry!==r.geometry||r.x.material!==r.clone))return reset('owner_changed');
   const dt=last!==null?Math.min(.1,Math.max(0,(nowMs-last)/1000)):0;
   last=nowMs;elapsed+=dt;
   let dirty=false;
   for(const r of records){
    r.gain=nativeDrivewayLampGain(elapsed,r.index,r.gain,dt);
    const e=r.material.emissiveIntensity*r.gain;
    if(Math.abs(e-r.clone.emissiveIntensity)>=.006){r.clone.emissiveIntensity=e;dirty=true;}
   }
   return dirty;
  },
  setEnabled(on){if(closed)return false;wanted=on===true;if(!wanted)reset('off');return wanted;},
  stop(){if(!closed){wanted=false;reset('off');}},
  remove,
  readback:()=>({wallId:'driveway',active,wanted,reason,noNewLights:true,elapsed,emitters:records.map(r=>({node:r.index+22,gain:r.gain??1}))}),
 });
}

// Detached preview route adapter. Source model/lifecycle checks retained.
/* Detached camera-off stock Driveway mesh motion only. Recipes are transcribed from
 * exact Driveway source SHA 71a25712f8a29307fe4dd22403916b3f09a7e268f0cd1f7ae0424accb0f51dbf
 * (role discovery/drive graph 169460-172300, clock and wheel 174350-176800,
 * calibrated needles 179750-181000/186800-187820). Original Garage Right R38
 * profile 1a0eed4e… establishes the same three motion types, not Driveway rates.
 * No particles, lamp materials, pipes, clock, world transforms, or source bytes change. */
export const PIN='4ed8086fd426cae2e5b57349367459b77a5b5ccfbc901b2514fef65d85f63534';
const clip=(x,l,h)=>Math.min(h,Math.max(l,x));
export function createDrivewayMotion(T, raw, nodes){
 if(raw.length!==34||nodes.length!==34)throw Error('Expected exact 34-node stock');
 const axis=new T.Vector3(0,0,1),q=new T.Quaternion();
 const set=(r,angle)=>{r.angle=angle;r.object.quaternion.copy(r.base).multiply(q.setFromAxisAngle(axis,angle));};
 const roles=Array.from({length:34},(_,index)=>{
   const o=nodes[index],meta=raw[index].extras??{}, tag=meta.animation_role;
   if(!o?.isObject3D||raw[index].mesh!==index)throw Error('Pinned node index/mesh unavailable '+index);
   return {index,object:o,meta,tag,base:o.quaternion.clone(),p:o.position.clone(),s:o.scale.clone(),parent:o.parent,angle:0,turn:0};
 });
 const g=roles.slice(1,21),needles=roles.slice(26,29),valves=roles.slice(29,33),protectedRoles=roles.filter(e=>!g.includes(e)&&!needles.includes(e)&&!valves.includes(e));
 if(g.some(x=>x.tag!=='gear')||needles.some(x=>x.tag!=='pressure_needle')||valves.some(x=>x.tag!=='valve_wheel'))throw Error('Pinned role mismatch');
 const heldWheel=new Set([29,31]); // W-D-A02 central contact not attributed.
 const moving=[...g,...needles,...valves.filter(x=>!heldWheel.has(x.index))];
 function dimensions(x){
   if(!x.object.geometry?.attributes.position)throw Error('Expected independent authored mesh '+x.index);
   if(x.tag!=='pressure_needle'&&JSON.stringify(x.meta.animation_axis)!=='[0,0,1]')throw Error('Unsupported source pivot axis '+x.index);
   if(x.object.position.distanceTo(new T.Vector3().fromArray(raw[x.index].translation))>1e-9)throw Error('Authored pivot was changed '+x.index);
   if(x.base.angleTo(new T.Quaternion())>1e-8||x.s.distanceTo(new T.Vector3(1,1,1))>1e-8)throw Error('Unexpected root rotation or scale '+x.index);
   const geom=x.object.geometry;geom.computeBoundingBox();const b=geom.boundingBox;
   const pos=geom.attributes.position;let rad=0;
   for(let i=0;i<pos.count;i++)rad=Math.max(rad,Math.hypot(pos.getX(i),pos.getY(i)));
   return {outer:rad,native:.25*((b.max.x-b.min.x)+(b.max.y-b.min.y)),minZ:b.min.z+x.p.z,maxZ:b.max.z+x.p.z,vertices:pos.count};
 }
 for(const x of [...moving,...valves.filter(v=>heldWheel.has(v.index))])x.d=dimensions(x);
 const edges=g.map(()=>[]),inferred=[],swept=[],hold=new Set();
 const pairGeometry=(a,b)=>({d:Math.hypot(a.p.x-b.p.x,a.p.y-b.p.y),zOverlap:Math.min(a.d.maxZ,b.d.maxZ)-Math.max(a.d.minZ,b.d.minZ),rad:a.d.outer+b.d.outer});
 for(let i=0;i<20;i++)for(let j=i+1;j<20;j++){
   const a=g[i],b=g[j],p=pairGeometry(a,b),r=a.d.native+b.d.native,ratio=p.d/r;
   if(ratio>=.9&&ratio<=1.065&&p.zOverlap>=-.06*Math.min(a.d.native,b.d.native)){
      inferred.push({a:a.index,b:b.index,ratio,source:'exact authored runtime inference, not proven meshing'});edges[i].push(j);edges[j].push(i);
   }
   if(p.zOverlap>0&&p.d<=p.rad){
      swept.push({a:a.index,b:b.index,xyGap:p.d-p.rad,zOverlap:p.zOverlap});hold.add(a.index);hold.add(b.index);
   }
 }
 // Conservative extra proof: keep any gear whose rotational envelope touches a separate
 // authored needle/wheel in the same depth. Those overlaps are not displaced or disguised.
 const crossRoleSweeps=[];
 for(const a of g)for(const b of [...needles,...valves]){const p=pairGeometry(a,b);if(p.zOverlap>0&&p.d<=p.rad){crossRoleSweeps.push({a:a.index,b:b.index,xyGap:p.d-p.rad,zOverlap:p.zOverlap});hold.add(a.index);}}
 // Added release gate from exact 11-phase triangle probes on pinned stock.
 const observedStaticCrossings=[1,2,5,6,7,10,11,13,16];
 for(const id of observedStaticCrossings)hold.add(id);
 const drives=[],components=[];
 for(let e=0;e<20;e++){
   if(g[e].comp!==undefined)continue;
   const ids=[e],id=components.length;g[e].comp=id;g[e].sign=1;let conflict=false;
   for(let i=0;i<ids.length;i++)for(const n of edges[ids[i]]){
     const a=g[ids[i]],b=g[n];if(b.comp===undefined){b.comp=id;b.sign=-a.sign;ids.push(n);}else if(a.sign===b.sign)conflict=true;
   }
   for(const i of ids){
     const w=g[i],s=conflict?0:w.sign*.38*g[e].d.native/w.d.native;
     if(conflict)hold.add(w.index);
     w.speed=s;drives.push({id:w.index,name:raw[w.index].name,originalSpeed:s,component:id,sign:w.sign});
   }
   components.push({id,ids:ids.map(i=>g[i].index),conflict});
 }
 for(const x of needles){
   const m=x.meta,V=m.gauge_tick_values,Y=m.gauge_tick_angles;
   if(!Array.isArray(V)||V.length!==7||Y.length!==7||!Number.isFinite(m.gauge_source_angle_degrees))throw Error('Missing original needle calibration '+x.index);
   x.values=V;x.degrees=Y;x.source=m.gauge_source_angle_degrees;x.idle=m.gauge_idle_value;x.boost=m.gauge_boost_value;x.response=m.gauge_response_seconds;
 }
 let enabled=false,tracked=true,visible=true,reduced=false,disposed=false,ms=0,elapsed=0,startup=0,phase=0,release=0,overdriveUntil=-1,sim=0;
 const accepted=[],rejected=[];
 function restore(){ms=0;elapsed=0;startup=0;phase=0;release=0;overdriveUntil=-1;sim=0;
   for(const x of moving){x.object.quaternion.copy(x.base);x.turn=0;x.angle=0;if(needles.includes(x)){x.value=x.values.at(-1);x.target=x.value;x.dialDegrees=x.source;}}
 }
 function active(){return enabled&&tracked&&visible&&!reduced&&!disposed;}
 function event(kind,id){
   const x=roles[id];
   if(!['valve','release','gear'].includes(kind)||!active()||(kind==='valve'&&(!valves.includes(x)||heldWheel.has(id)))||(kind==='release'&&!needles.includes(x))||(kind==='gear'&&(!g.includes(x)||hold.has(id)))){rejected.push({kind,id,ms,reason:'disabled or wrong role'});return false;}
   if((kind==='valve'&&x.turn>1e-9)||(kind==='release'&&release>1e-9)||(kind==='gear'&&ms<overdriveUntil)){rejected.push({kind,id,ms,reason:'one-shot already active'});return false;}
   if(kind==='valve'){x.turn=2.4;release=1.8;}else if(kind==='release')release=1.8;else overdriveUntil=ms+3000;
   accepted.push({kind,id,ms});return true;
 }
 function step(deltaMS){
   if(!active())return status();
   const dt=Number.isFinite(deltaMS)?clip(deltaMS,0,100)/1000:0;
   ms+=dt*1000;const boost=ms<overdriveUntil;
   elapsed+=dt*(boost?3:1);startup=Math.min(1,startup+dt/2.4);release=Math.max(0,release-dt);
   const eased=startup*startup*(3-2*startup);
   phase+=dt*(boost?3:1)*(.12+.88*eased)*(release>0?.65:1)*(1+.13*Math.sin(2.1*elapsed)+.055*Math.sin(4.2*elapsed));
   for(const x of g)if(!hold.has(x.index))set(x,phase*x.speed);
   for(let i=0;i<4;i++){
     const x=valves[i];if(heldWheel.has(x.index))continue;x.turn=Math.max(0,x.turn-dt);
     const one=x.turn>0?Math.sin((1-x.turn/2.4)*Math.PI)*Math.PI*.6:0;
     const a=eased*(Math.sin(.85*elapsed+1.4*i)+.16*Math.sin(1.7*elapsed+.8*i))*(30*Math.PI/180)+one;
     x.one=one;set(x,a);
   }
   for(let i=0;i<3;i++){
     const x=needles[i],vv=x.values,ang=x.degrees;
     if(sim===0)x.value=vv[0];
     x.target=clip((boost?x.boost:x.idle+1.65*Math.sin(.83*(sim+dt)+1.7*i)+.65*Math.sin(.31*(sim+dt)+.9*i))*(release>0?.35:.35+.65*startup),vv[0],vv.at(-1));
     x.value+=(x.target-x.value)*(1-Math.exp(-dt/x.response));
     const value=clip(x.value,vv[0],vv.at(-1));
     let n=0;while(n<vv.length-2&&value>vv[n+1])n++;
     const s=(value-vv[n])/(vv[n+1]-vv[n]);
     x.dialDegrees=ang[n]+s*(ang[n+1]-ang[n]);set(x,(x.dialDegrees-x.source)*Math.PI/180);
   }
   sim+=dt;return status();
 }
 function status(){
  const changed=(x)=>x.object.position.distanceTo(x.p)>1e-10||x.object.scale.distanceTo(x.s)>1e-10||x.object.parent!==x.parent;
  const stamp=r=>({id:r.index,angle:r.angle,pivot:r.p.toArray(),locked:hold.has(r.index),baseExact:r.object.quaternion.toArray().every((v,i)=>v===r.base.toArray()[i]),axis:[0,0,1]});
  return {active:active(),tracked,visible,reduced,enabled,disposed,ms,elapsed,startup,release,gearPhase:phase,
   gears:g.map(stamp),needles:needles.map(r=>({...stamp(r),value:r.value,target:r.target,dialDegrees:r.dialDegrees,response:r.response,gaugeRadius:r.meta.gauge_radius,outerRadius:r.d.outer})),
   valves:valves.map(r=>({...stamp(r),turnRemaining:r.turn,oneShotAngle:r.turn>0?r.one:0})),
   movedPivots:moving.filter(changed).map(x=>x.index),mutatedProtected:protectedRoles.filter(r=>changed(r)||r.object.quaternion.toArray().some((x,i)=>x!==r.base.toArray()[i])).map(x=>x.index),
   accepted:accepted.slice(),rejected:rejected.slice()};
 }
 function gate(name,val){if(name==='enabled')enabled=!!val;else if(name==='tracked')tracked=!!val;else if(name==='visible')visible=!!val;else if(name==='reduced')reduced=!!val;else throw Error('Unknown gate');if(!active()){enabled=false;restore();}return status();}
 restore();
 return {status,step,event,gate,restore,dispose(){enabled=false;disposed=true;restore();},
  provenance:{gearGraph:'authored receiver AABB ratio/depth inference and opposite signs; mechanical collisions not inferred solely from sign',
   historicalRoleTypes:['gear spin','pressure needle return/sweep','valve wheel turn'],
   drives,inferred,components,gearPairRiskHolds:swept,crossRoleRisks:crossRoleSweeps,heldIds:[...hold].sort((a,b)=>a-b),observedStaticCrossings,phaseWitness:'gear-phase-receipt.json',
   pivots:moving.map(r=>({index:r.index,name:raw[r.index].name,pivot:r.p.toArray(),d:r.d,tag:r.tag})),
   scope:'exact pinned raw Driveway. Synchronized one-shot host rejects duplicate commands while active; native receiver would overwrite/rearm. Native wheel idle formula and 2.4s one-shot; native 1.8s release and 0.9/1.2/1.5s needles; no VFX or lamp changes.'}};
}

/* Camera-free receiver only. The mechanics above are the unchanged sealed scanner recipe.
 * The host has already SHA-verified the model and loaded it exactly once. */
const canonicalOrigin='https://shayan-kazeyami.github.io';
const heldIds=Object.freeze([1,2,3,4,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20]);
const YES='1';
export function drivewayPreviewRequested(href,wallId) {
  const u=new URL(href);
  const q=u.searchParams;
  return wallId==='driveway'&&u.origin===canonicalOrigin&&
    /^\/steampunk-wall-ar\/preview\/(index\.html)?$/.test(u.pathname)&&
    q.getAll('wall').length===1&&q.get('wall')==='driveway'&&
    q.getAll('driveway-motion').length===1&&q.get('driveway-motion')===YES;
}
export async function prepareDrivewayPreview({T,gltf,wallId,modelSha,body,href,signal,isCurrent,scope}) {
  const guard=()=>{signal.throwIfAborted();if(!isCurrent())throw Error('Driveway review ownership expired');};
  guard();
  if(modelSha!==PIN||!(scope==='camera-free-review'&&wallId==='driveway'||drivewayPreviewRequested(href,wallId))||!(body instanceof ArrayBuffer)||body.byteLength!==27154392)throw Error('Driveway preview body identity');
  const d=new DataView(body);
  if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||d.getUint32(8,true)!==body.byteLength||
     d.getUint32(16,true)!==0x4e4f534a)throw Error('Driveway preview GLB header');
  const raw=JSON.parse(new TextDecoder().decode(new Uint8Array(body,20,d.getUint32(12,true))));
  if(raw.nodes?.length!==34||raw.meshes?.length!==34||raw.scenes?.[raw.scene]?.nodes?.length!==34||
     raw.buffers?.some(x=>x.uri)||raw.images?.some(x=>x.uri))throw Error('Driveway preview inventory');
  const sign=n=>[n.mesh,n.name,n.translation??null,n.rotation??null,n.scale??null,n.children??null,n.extras??null];
  if(JSON.stringify(raw.nodes.map(sign))!==JSON.stringify(gltf.parser.json.nodes.map(sign)))throw Error('Driveway preview parser identity');
  const roots=await Promise.all(raw.nodes.map((_,i)=>gltf.parser.getDependency('node',i)));
  guard();
  if(new Set(roots).size!==34||roots.some(o=>o.parent!==gltf.scene))throw Error('Driveway preview independent pivots');
  const motion=createDrivewayMotion(T,raw.nodes,roots);
  if(motion.provenance.heldIds.join(',')!==heldIds.join(',')){motion.dispose();throw Error('Driveway motion clearance hold changed');}
  // Do not play under hidden/reduced-motion or until a direct Play action.
  let playing=false,disposed=false,last=null;
  function stop() {
    playing=false;last=null;
    if(!disposed)motion.gate('enabled',false);
  }
  return {
    play({visible,reduced}) {
      if(disposed||!isCurrent()||signal.aborted||!visible||reduced)return false;
      stop();motion.gate('enabled',true);playing=true;return true;
    },
    paint(now,{visible,reduced}) {
      if(!playing)return false;
      if(disposed||!isCurrent()||signal.aborted||!visible||reduced){stop();return true;}
      const dt=last===null?0:now-last;
      last=now;motion.step(dt);return dt>0;
    },
    stop,
    dispose(){if(!disposed){stop();motion.dispose();disposed=true;}},
    get playing(){return playing;}
  };
}

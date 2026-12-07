import {attachHouseReturns} from './house-outer-returns.mjs';

// Exact translation-only port of the detached, owner-reviewed House corner depth rows.
// Renderer page only; not a mesh, camera, crop, or AR target change.
const MODEL='c2a3b50a55e19ceb23418447bd25be42a97022c925a555f26cb1f4156504e6f3';
const D=Object.freeze({12:-.07053544,13:-.07038645,14:-.07053544,15:-.07053584});
const PACK=Object.freeze({
 'HS09-P8-001':13,'HS09-P8-002':13,'HS09-P8-003':13,
 'HS09-P8-004':15,'HS09-P8-005':15,'HS09-P8-006':15,
 'HS09-P9-001':13,'HS09-P9-002':15
});
const isIdentity=m=>m.elements.every((x,i)=>x===(i%5===0?1:0));

export async function mountHouseFlushAndReturns(T,gltf,loader,pin){
 if(pin!==MODEL)throw Error('House corner binding rejected by model pin');
 const root=gltf.scene;root.updateMatrixWorld(true);
 const nodeNames={12:'capture_Boundary.055',13:'capture_Boundary.058',14:'capture_Boundary.059',15:'capture_Boundary.069'};
 const originals=new Map();
 for(const n of [12,13,14,15]){
  const node=await gltf.parser.getDependency('node',n);
  if(node.parent!==root||gltf.parser.json.nodes[n]?.name!==nodeNames[n]||!node.matrixAutoUpdate)throw Error('House corner owner changed '+n);
  originals.set(n,node);
 }
 if(originals.get(12).visible||originals.get(14).visible||!originals.get(13).visible||!originals.get(15).visible)
  throw Error('House setup is not on the exact packed-render path');
 const inst=[];root.traverse(o=>{if(o.isInstancedMesh&&o.visible)inst.push(o);});
 if(inst.length!==17||inst.reduce((n,o)=>n+o.count,0)!==896)throw Error('House instance graph changed');
 const anchors=[];
 const witness=(mesh,i,n,id)=>{
  if(!isIdentity(mesh.matrix)||mesh.frustumCulled)throw Error('House corner instance mount changed');
  const posed=new T.Matrix4();mesh.getMatrixAt(i,posed);
  if(!posed.elements.every(Number.isFinite)||!Number.isFinite(D[n]))throw Error('Invalid corner matrix');
  anchors.push({mesh,i,n,id,before:posed});
 };
 const whole=inst.filter(o=>o.name==='House linked source 12 / 2 placements');
 if(whole.length!==1||whole[0].count!==2||whole[0].parent!==root)throw Error('Whole House corner batch changed');
 [12,14].forEach((n,i)=>{
  // Instance position must map to the signed quadrant of this original seat.
  const m=new T.Matrix4();whole[0].getMatrixAt(i,m);
  const base=originals.get(n).matrix; if(!base.elements.every((v,k)=>Math.abs(v-m.elements[k])<2e-7))throw Error('Whole House corner sequence changed: '+n);
  witness(whole[0],i,n,'house:n'+n);
 });
 const seen=new Set();
 for(const o of inst){
  const ids=o.userData.pass09Ids;
  if(!Array.isArray(ids))continue;
  ids.forEach((id,i)=>{
   if(!Object.hasOwn(PACK,id))return;
   if(seen.has(id)||o.parent?.parent!==root||o.parent.name!=='Pass 09 native-confirmed shared parts'||!isIdentity(o.parent.matrix))throw Error('Packed House corner parent does not match');
   seen.add(id);witness(o,i,PACK[id],id);
  });
 }
 if(seen.size!==8||anchors.length!==10)throw Error('Wrong packed House corner placement count');
 const retained=[13,15].map(n=>({n,original:originals.get(n),before:originals.get(n).position.clone()}));
 const returns=await attachHouseReturns(T,gltf,loader,pin);returns.visible=false;
 // At two near-coincident stock seams the recessed side walls and sleeve are coplanar.
 // Bias only the additive sleeve's depth tests. Leave its stock PBR maps/sampling,
 // wall vertices, hardware depths and all renderer/AR coordinates untouched.
 returns.material=returns.material.clone();
 returns.material.polygonOffset=true;returns.material.polygonOffsetFactor=1;returns.material.polygonOffsetUnits=8;
 let mode='stock';
 function set(next){
  if(!['stock','filled','candidate','rollback'].includes(next))return false;
  const moved=next==='candidate';returns.visible=next==='filled'||moved;
  for(const a of anchors){
   const matrix=a.before.clone();
   if(moved)matrix.elements[14]+=D[a.n];
   a.mesh.setMatrixAt(a.i,matrix);a.mesh.instanceMatrix.needsUpdate=true;
  }
  for(const a of retained){a.original.position.copy(a.before);if(moved)a.original.position.z+=D[a.n];}
  root.updateMatrixWorld(true);mode=next;return true;
 }
 function status(){
  const offsets={};let translationOnly=true;
  for(const a of retained){
   const p=a.original.position;offsets['carrier:n'+a.n]=p.z-a.before.z;
   translationOnly&&=(p.x===a.before.x&&p.y===a.before.y);
  }
  for(const a of anchors){
   const m=new T.Matrix4();a.mesh.getMatrixAt(a.i,m);
   offsets[a.id]=m.elements[14]-a.before.elements[14];
   translationOnly&&=m.elements.every((v,k)=>k===14||v===a.before.elements[k]);
  }
  return {mode,returns:returns.visible,returnTriangles:returns.geometry.index.count/3,returnsMaterial:returns.material.name,moving:mode==='candidate'?12:0,translationOnly,offsets,pins:{model:MODEL,sourceSeatDelta:D}};
 }
 return Object.freeze({set,status});
}


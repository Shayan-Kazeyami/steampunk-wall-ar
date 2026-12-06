import {isRightMultiPrimitiveTarget,resolveRightMultiPrimitiveR2} from './right-multi-primitive-r2.mjs';
const PIN='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
const DIGEST='98c53f113037daf219865a4f7595afdb846fcdb9d166e91ccdc5ce86b10420d6';
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
const ok=(value,message)=>{if(!value)throw Error(message)};
export async function prepareRightSourceBase({T,loaded,stockBytes,ledgerBytes,ownerPreviewOptIn=false}){
 ok(T.REVISION==='158'&&ownerPreviewOptIn&&await hash(stockBytes)===PIN&&await hash(ledgerBytes)===DIGEST,'exact private Right scope');
 const parsed=x=>JSON.parse(new TextDecoder().decode(x));
 const doc=parsed(stockBytes),ledger=parsed(ledgerBytes),root=loaded.scene,active=new Set(doc.scenes[doc.scene??0].nodes);
 root.updateMatrixWorld(true);const all=new Set(),records=[],bySource=new Map();
 root.traverse(o=>{if(o.isMesh)all.add(o);});
 for(const q of ledger.targets){
  const n=doc.nodes[q.node],p=doc.meshes[q.mesh].primitives[q.primitive],slot=p.extras;
  ok(active.has(q.node)&&n.mesh===q.mesh&&n.name===q.name&&p.material===(q.stockMaterial??0)&&slot.source_material_identity===q.source&&slot.source_slot_index===q.slot,'exact material source slot '+q.node);
  const owner=await loaded.parser.getDependency('node',q.node),candidates=[];
  if(isRightMultiPrimitiveTarget(q.node)) candidates.push(await resolveRightMultiPrimitiveR2({T,parser:loaded.parser,doc,root,activeMeshes:all,owner,target:q}));
  else owner.traverse(o=>{
   if(!o.isMesh||!all.has(o))return;
   const a=loaded.parser.associations.get(o);if((a?.meshes===q.mesh&&a.primitives===q.primitive)||((!a||a.meshes===undefined)&&o===owner&&doc.meshes[q.mesh].primitives.length===1))candidates.push(o)
  });
  ok(candidates.length===1,'live source primitive '+q.node);
  const [o]=candidates,g=o.geometry,m=o.material;
  ok(o.isMesh&&Boolean(o.isInstancedMesh)===Boolean(n.extensions?.EXT_mesh_gpu_instancing)&&(!o.isInstancedMesh||o.count===q.n)&&g.index?.count===q.corners&&!m.transparent&&!m.alphaTest,'exact controls and draw '+q.node);
  // Never displace an existing texture/base layer. A mapped material is distinctly reported.
  if(m.map){records.push({q,o,g,m,patched:null});continue;}
  ok(m.name===q.source&&!m.normalMap,'only stock/temporary Bronze fallback '+q.node);
  let reused=bySource.get(m);if(!reused){reused=new Map();bySource.set(m,reused)}
  if(!reused.has(q.donor)){
   const a=m.clone(),rgb=ledger.donors[q.donor].rgb;
   a.name=q.source+' · source-derived temporary swatch';
   a.color.setRGB(...rgb.map(x=>x/255),T.SRGBColorSpace);reused.set(q.donor,a);
  }
  records.push({q,o,g,m,patched:reused.get(q.donor)});
 }
 ok(new Set(records.map(r=>r.o)).size===records.length,'duplicate material target');
 const snapshots=[...all].map(o=>[o,o.geometry,o.material,o.parent,o.visible,o.matrixWorld.elements.slice(),o.isInstancedMesh?o.instanceMatrix.array.slice():null]);
 const M=new Map(records.map(x=>[x.o,x]));let on=false,dead=false;
 const verify=()=>snapshots.every(([o,g,m,p,v,w,ins])=>o.geometry===g&&o.material===(on&&M.get(o)?.patched?M.get(o).patched:m)&&o.parent===p&&o.visible===v&&w.every((x,i)=>Object.is(x,o.matrixWorld.elements[i]))&&(!ins||ins.every((x,i)=>Object.is(x,o.instanceMatrix.array[i]))));
 function set(v){ok(!dead&&verify(),'material overlay scope drift');if(v===on)return;for(const r of records)if(r.patched)r.o.material=v?r.patched:r.m;on=v;ok(verify(),'geometry or transforms touched');}
 return {affectedObjects:()=>records.filter(r=>r.patched).map(r=>r.o),records:records.map(({q,patched})=>({...q,applied:!!patched})),verify,apply(){set(true)},revert(){set(false)},dispose(){if(dead)return;set(false);for(const map of bySource.values())for(const m of map.values())m.dispose();dead=true}};
}

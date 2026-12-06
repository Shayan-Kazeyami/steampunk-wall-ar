// Camera-free Garage Left C44 wheel comparison and optional timed review. No camera or tracker.
export const C44_WHEEL = Object.freeze({
  wallId:'garage-left',
  assetSHA:'889f80d1f2817a29d3ea01ad9395379fd5833890bc1d2f1598ba57154bc7ffb9', assetBytes:43745404,
  sourceIndexSHA:'88c527c17b5dae56bcff74896323a0179819bca9c88cc3e5c329c7493faf4ae3',
  stationaryIndexSHA:'c35d8e0410251988af20d0c05793b9823cc3860cd5880618e51571e050620780',
  handwheelIndexSHA:'0250541ec4389c0c6226966bad8c1517ffa44f4a921710e3efbec6448a6bd090',
  positionSHA:'93fb361f7eb34460a6bcdc9be2d418f637272208abd4a58c8a120023698db2d1',
  normalSHA:'8eb2e5ddbd6a0e2319b50f674d5fe2a1378badc7de9e2de394a4268cdae1a39d',
  uvSHA:'a8c44fa0bd636b4742ebeef83a693a78e0d7f17639d15be585d5db9fc8bd5ba6',
  parent:83,node:84,mesh:8,primitive:0,material:8,stationaryTriangles:53854,handwheelTriangles:26952,
});
const FACE_RUNS=[[2586,25650],[76522,76538],[76546,77746],[78114,78482],[78502,80806]];
const LOCAL84=[
  .4144219160079956,1.0936927134383458e-16,1.7095418136658935e-10,0,
  -1.0969651256818246e-23,-.41442176699638367,2.651295858413505e-7,0,
  1.7095423687774058e-10,-2.651295858413505e-7,-.41442176699638367,0,
  .38079824582249067,.15941373090015099,.2529508962534477,1,
];
const OWNERS=new WeakMap();
const insist=(yes,code)=>{if(!yes)throw Object.assign(new Error(code),{code});};
const view=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
const bytes=a=>a instanceof ArrayBuffer?new Uint8Array(a):
  ArrayBuffer.isView(a)&&a.buffer instanceof ArrayBuffer?view(a):null;
const sameMat=(a,b,e=1e-8)=>a?.elements?.every((x,i)=>Number.isFinite(x)&&Math.abs(x-b[i])<=e);
async function digest(a){
 const d=await globalThis.crypto.subtle.digest('SHA-256',a);
 return Array.from(new Uint8Array(d),x=>x.toString(16).padStart(2,'0')).join('');
}
async function validate(T, packet, isFresh){
 const k=C44_WHEEL;
 const alive=()=>insist(isFresh(),'stale_or_cancelled');
 alive();
 insist(packet.wallId===k.wallId&&packet.verifiedHash===k.assetSHA,'wrong_preview_model_pin');
 insist(T.REVISION==='158','wrong_preview_renderer');
 const b=bytes(packet.modelBytes);
 insist(b?.byteLength===k.assetBytes,'wrong_asset_bytes');
 insist(globalThis.isSecureContext!==false&&globalThis.crypto?.subtle,'secure_digest_unavailable');
 const pinned=async(a,expected,what)=>{alive();const h=await digest(a);alive();insist(h===expected,what);};
 await pinned(b,k.assetSHA,'wrong_asset_hash');
 const root=packet.gltf?.scene, lookup=packet.gltf?.parser?.associations;
 insist(root?.isObject3D&&typeof lookup?.get==='function','unproven_loader_associations');
 const source=[], parents=[];
 root.traverse(a=>{
  const link=lookup.get(a);
  if(link?.nodes===k.node)source.push(a);
  if(link?.nodes===k.parent)parents.push(a);
 });
 insist(source.length===1&&parents.length===1,'duplicate_or_missing_node');
 const src=source[0],parent=parents[0], link=lookup.get(src);
 insist(src.isMesh&&!src.isSkinnedMesh&&!src.isInstancedMesh&&src.children.length===0&&
   link?.meshes===k.mesh&&link?.primitives===k.primitive&&src.parent===parent&&parent.parent===root,'wrong_n84_m8_p0_or_n83_parent');
 const parsedNodes=packet.gltf.parser.json?.nodes;
 insist(parsedNodes?.[84]?.name==='capture_Valve.003'&&parsedNodes?.[83]?.name==='Garage left AR orientation','wrong_node_metadata');
 const g=src.geometry, m=src.material;
 insist(!Array.isArray(m)&&m?.name==='Valve.003 baked PBR'&&lookup.get(m)?.materials===k.material,'wrong_material_owner');
 insist(g?.isBufferGeometry&&g.index?.array instanceof Uint32Array&&g.index?.itemSize===1&&
  g.index.count===242418&&g.groups.length===0&&Object.keys(g.morphAttributes).length===0&&
  g.drawRange.start===0&&(g.drawRange.count===Infinity||g.drawRange.count===242418),'wrong_index_layout');
 const specs=[['position',3,k.positionSHA],['normal',3,k.normalSHA],['uv',2,k.uvSHA]];
 insist(Object.keys(g.attributes).sort().join(',')==='normal,position,uv','wrong_attribute_set');
 for(const [name,size,h] of specs){
  const a=g.getAttribute(name);
  insist(a?.count===75346&&a.itemSize===size&&a.normalized===false&&a.array instanceof Float32Array&&!a.isInterleavedBufferAttribute,'wrong_'+name+'_layout');
  await pinned(view(a.array),h,'wrong_'+name+'_hash');
 }
 const si=g.index.array;
 await pinned(view(si),k.sourceIndexSHA,'wrong_ordered_index_hash');
 const selected=new Uint8Array(80806);
 for(const [a,z] of FACE_RUNS){for(let i=a;i<z;i++){insist(!selected[i],'duplicate_face');selected[i]=1;}}
 insist(selected.reduce((a,b)=>a+b,0)===k.handwheelTriangles,'bad_partition');
 const shards=[new Uint32Array(k.stationaryTriangles*3),new Uint32Array(k.handwheelTriangles*3)], off=[0,0];
 for(let i=0;i<selected.length;i++){const q=selected[i];shards[q].set(si.subarray(i*3,i*3+3),off[q]);off[q]+=3;}
 await pinned(view(shards[0]),k.stationaryIndexSHA,'wrong_stationary_partition');
 await pinned(view(shards[1]),k.handwheelIndexSHA,'wrong_rotary_partition');
 alive();
 insist(src.parent===parent&&parent.parent===root&&src.geometry===g&&src.material===m&&g.index.array===si,'stock_changed_during_load');
 if(src.matrixAutoUpdate)src.updateMatrix();
 if(parent.matrixAutoUpdate)parent.updateMatrix();
 insist(sameMat(src.matrix,LOCAL84)&&sameMat(parent.matrix,new T.Matrix4().makeRotationX(Math.PI/2).elements),'wrong_authored_local_pose');
 const rest=src.matrix.clone(), pivot=new T.Vector3().setFromMatrixPosition(rest);
 const axis=new T.Vector3(0,-1,0).transformDirection(rest); // native -Y, expressed in parent n83 space
 const signedModelAxis=axis.clone().transformDirection(parent.matrix);
 insist(signedModelAxis.dot(new T.Vector3(0,0,1))>.999999&&axis.y>.999999,'wrong_signed_axis');
 insist(!OWNERS.has(src),'leaf_already_owned');
 const token={};OWNERS.set(src,token);
 let forks=[], active=false, disposed=false, originalVisible;
 try{
  for(let i=0;i<shards.length;i++){
   const g1=new T.BufferGeometry();
   for(const [name,a] of Object.entries(g.attributes))g1.setAttribute(name,a);
   g1.setIndex(new T.BufferAttribute(shards[i],1));
   g1.boundingBox=g.boundingBox?.clone()??null;g1.boundingSphere=g.boundingSphere?.clone()??null;
   const o=new T.Mesh(g1,m);
   o.name=i===0?'C44 stationary Valve.003 geometry':'C44 independent Valve.003 handwheel';
   o.matrixAutoUpdate=false;o.matrix.copy(rest);
   o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;o.renderOrder=src.renderOrder;
   o.layers.mask=src.layers.mask;o.frustumCulled=src.frustumCulled;
   forks.push(o);
  }
 }catch(err){if(OWNERS.get(src)===token)OWNERS.delete(src);for(const o of forks){for(const n in o.geometry.attributes)o.geometry.deleteAttribute(n);o.geometry.dispose();}throw err;}
 const P=new T.Matrix4().makeTranslation(pivot.x,pivot.y,pivot.z);
 const Pneg=new T.Matrix4().makeTranslation(-pivot.x,-pivot.y,-pivot.z);
 const R=new T.Matrix4();
 function owns(){
  if(src.matrixAutoUpdate)src.updateMatrix();
  return !disposed&&OWNERS.get(src)===token&&src.parent===parent&&parent.parent===root&&
    src.geometry===g&&src.material===m&&sameMat(src.matrix,rest.elements);
 }
 function deactivate(){
  if(!active)return;
  active=false; for(const o of forks)o.removeFromParent();
  // Restore the actual stock visibility that this binding took ownership of on acquisition.
  src.visible=originalVisible;
 }
 return {
  activate(){
   if(active||!owns()||src.visible!==true||forks.some(o=>o.parent))return false;
   originalVisible=src.visible;
   active=true;
   try{
    for(const o of forks){o.matrix.copy(rest);o.matrixWorldNeedsUpdate=true;parent.add(o);}
    src.visible=false;return true;
   }catch(e){deactivate();throw e;}
  },
  step(angle){
   if(!active||!owns()||src.visible!==false||forks.some(o=>o.parent!==parent))return false;
   // All transforms here are relative to n83. Never cache/cancel any outer tracking world pose.
   R.makeRotationAxis(axis,angle);
   forks[1].matrix.copy(P).multiply(R).multiply(Pneg).multiply(rest);
   forks[1].matrixWorldNeedsUpdate=true;
   return true;
  },
  deactivate,
  dispose(){
   if(disposed)return;deactivate();disposed=true;
   for(const o of forks){
    // Attributes still belong to the original geometry; avoid disposing their WebGL buffers.
    for(const name of Object.keys(o.geometry.attributes))o.geometry.deleteAttribute(name);
    o.geometry.dispose();
   }
   if(OWNERS.get(src)===token)OWNERS.delete(src);
   forks=[];
  },
  state:()=>({active,stockVisible:src.visible,pivotParent:pivot.toArray(),axisParent:axis.toArray(),signedModelAxis:signedModelAxis.toArray()}),
 };
}


// Explicit comparison only. Fixed original authored peak; caller never forwards AR or tracker authority.
export async function prepareGarageLeftWheelPreview({T,gltf,modelBytes,verifiedHash,wallId,
  signal,current}={}){
 if(typeof current!=='function'||!signal?.addEventListener)throw Error('missing_preview_owner');
 const fresh=()=>!signal.aborted&&current()===true;
 const binding=await validate(T,{gltf,modelBytes,verifiedHash,wallId},fresh);
 if(!fresh()){binding.dispose();throw Error('stale_preview_owner');}
 const peak=Math.PI*.56;
 let moved=false,removed=false;
 function compare(on){
  if(!fresh()||removed)throw Error('stale_preview_owner');
  if(on===true){
   if(moved)return true;
   if(!binding.activate())throw Error('stock_original_unavailable');
   try{if(!binding.step(peak))throw Error('guarded_pose_change_failed');moved=true;}
   catch(err){binding.deactivate();throw err;}
  }else{binding.deactivate();moved=false;}
  return moved;
 }
 return Object.freeze({compare,readback:()=>({moved,angleDegrees:moved?100.8:0,...binding.state()}),remove(){
  if(removed)return;removed=true;moved=false;binding.dispose();
 }});
}

const RIGHT=0, LAST_UNTRIGGERED=-Infinity;
// Direct scalar restriction of full R38 X slot #0 (right); preserve time, .56π peak, and cooldown.
function donorRightValve(){
 let A=LAST_UNTRIGGERED,E=3.4,previous=-Infinity,turns=0,angle=0;
 return {
  trigger(now){if(!Number.isFinite(now)||!(now-A>2.4))return false;A=now;turns++;return true;},
  step(u){if(!Number.isFinite(u)||u<previous)throw Error('Non-monotonic donor replay');previous=u;
   if(u>=E){if(u-A>5){A=u;turns++;}E=u+9.4;}
   const r=RIGHT,t=1,n=(u-A)/2.4,a=t*(.36*Math.sin(u*(0===r?1.45:1.13)+1.4*r)+.08*Math.sin(.73*u+.6*r)),o=n>=0&&n<1?Math.pow(Math.sin(n*Math.PI),2):0;
   angle=a*(1-o)+t*Math.PI*.56*o;return {time:u,angle,turns};
  }
 };
}

// This new entry is review-only and intentionally not called by the compare control or AR.
export async function prepareGarageLeftWheelMotion({T,gltf,modelBytes,verifiedHash,wallId,signal,current,scope}={}){
 if(scope!=='camera-free-review'||typeof current!=='function'||!signal?.addEventListener)
  throw Error('missing_timed_review_owner');
 const fresh=()=>!signal.aborted&&current()===true;
 const binding=await validate(T,{gltf,modelBytes,verifiedHash,wallId},fresh);
 if(!fresh()){binding.dispose();throw Error('stale_timed_review_owner');}
 let curve=null,epoch=null,last=null,dead=false;
 function stop(){
  const restored=curve!==null;
  curve=null;epoch=null;last=null;binding.deactivate();
  return restored;
 }
 function dispose(){
  if(dead)return;
  dead=true;signal.removeEventListener('abort',dispose);
  stop();binding.dispose();
 }
 signal.addEventListener('abort',dispose,{once:true});
 return Object.freeze({
  play(s={}){
   if(dead)return false;
   if(!fresh()){dispose();return false;}
   if(s.visible!==true||s.reduced!==false||s.explicit!==true)return false;
   stop();
   if(!binding.activate())return false;
   curve=donorRightValve();
   return true;
  },
  paint(ms,s={}){
   if(dead)return false;
   if(!fresh()){dispose();return true;}
   if(!curve)return false;
   if(s.visible!==true||s.reduced!==false||!Number.isFinite(ms)||(last!==null&&ms<last))return stop();
   epoch??=ms;last=ms;
   try{
    if(binding.step(curve.step((ms-epoch)/1000).angle))return true;
   }catch(err){stop();throw err;}
   return stop();
  },
  stop,dispose
 });
}

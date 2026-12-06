// Detached camera-off draft, exact Left Side stock. No camera, UI, timers, particles, or scanner callbacks.
export const LEFT_PREVIEW_SHA256='83006bac4179870e51536febd642243e15754afdb6e689b28bf31eb0f5b31c86';
const FILE_BYTES=7416480;
const LEASES=new WeakMap();
export const LEFT_STOCK_BUFFERS=Object.freeze(
  [[27754556,"e15fc4f9ddcf0b68c4b908b9472ee1e005543a9b2bee8340f91f4822a3d2f53f"],[7452836,"f3ffde52c45e2f209dd58cfb387aa374d8faaf5ea795295829a90c5a0ddaa254"],[237120,"92a94acde0224ca2826ece31fff85b7cd44fc8654fd362a02ffb7bd54795840a"],[700848,"231363d8d87df39e94ecc1df0d980137c5b2f1d60ce47b3a7daa30600f28d903"],[756,"2909fcb95e8f41ae5ad09319693ed72e88f8aad5bd7a917e045ee9d3065ca428"],[48,"ba0b187304efbfcfe977b15788984f7f9cc17249388e939802ffabbad68a0309"],[10614424,"fdfd9a9ba9ef214e8b9e4cfb62ed8c1f67aad1bd1800afde69cc9d93eba06825"]].map(Object.freeze));
export const QUALIFIED_LEFT_ROTORS=Object.freeze([
 {id:'LS-G14',node:6047,mesh:0,instance:2,radiansPerSecond:.32,positionCount:13617,indexCount:67686},
 {id:'LS-G29',node:25,mesh:2,instance:null,radiansPerSecond:-.40,positionCount:10739,indexCount:57438},
 {id:'LS-G30',node:27,mesh:2,instance:null,radiansPerSecond:.44,positionCount:10739,indexCount:57438}
].map(Object.freeze));
const rawView=b=>b instanceof ArrayBuffer?new Uint8Array(b):ArrayBuffer.isView(b)?new Uint8Array(b.buffer,b.byteOffset,b.byteLength):null;
const octets=(a,b,tol)=>a.length===b.length&&a.every((v,i)=>Number.isFinite(v)&&Number.isFinite(b[i])&&Math.abs(v-b[i])<=tol);
const belongs=(o,r)=>{for(let p=o;p;p=p.parent)if(p===r)return true;return false;};
const sameIdentity=(p)=>p.node.geometry===p.geometry&&p.node.material===p.material&&
 p.node.geometry.attributes.position===p.position&&p.node.geometry.index===p.index&&
 p.position.version===p.positionVersion&&p.index.version===p.indexVersion;
function matchesStream(doc,buffers,number,attr,components){
 const a=doc.accessors[number],v=doc.bufferViews[a.bufferView],b=buffers[v.buffer],width=({5126:4,5125:4,5123:2})[a.componentType];
 if(!width||a.sparse||a.normalized||attr.normalized||attr.itemSize!==components||attr.count!==a.count)return false;
 const view=new DataView(b.buffer,b.byteOffset,b.byteLength),stride=v.byteStride??(components*width),offset=(v.byteOffset??0)+(a.byteOffset??0);
 const method=({5126:'getFloat32',5125:'getUint32',5123:'getUint16'})[a.componentType],map=['getX','getY','getZ'];
 for(let i=0;i<a.count;i++)for(let j=0;j<components;j++){
  if(attr[map[j]](i)!==view[method](offset+i*stride+j*width,true))return false;
 }
 return true;
}


/** Owner supplies the existing draft gate; this function does not start motion itself. */
export async function prepareLeftSidePreviewMotion({wallId,T,gltf,bytes,modelSha,signal,isCurrent,review=false}={}){
 const root=gltf?.scene,parser=gltf?.parser;
 const current=()=>review===true&&wallId==='left'&&!signal?.aborted&&isCurrent?.()===true;
 const need=(ok,code)=>{if(!ok)throw Error('Left draft motion: '+code);};
 if(!current()||modelSha!==LEFT_PREVIEW_SHA256||!root?.isObject3D||!T?.Matrix4||
    !globalThis.crypto?.subtle||typeof parser?.getDependency!=='function')return null;
 const data=rawView(bytes), sha=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
 const fresh=()=>need(current(),'stale owner');
 need(data?.byteLength===FILE_BYTES,'unexpected model size');
 need(await sha(data)===LEFT_PREVIEW_SHA256,'model bytes differ');fresh();
 const doc=JSON.parse(new TextDecoder().decode(data));
 need(await parser.getDependency('scene',doc.scene)===root,'foreign parser scene');fresh();
 need(doc.buffers.length===LEFT_STOCK_BUFFERS.length,'wrong buffer count');
 const buffers=await Promise.all(LEFT_STOCK_BUFFERS.map(async ([n,h],i)=>{
  const a=rawView(await parser.getDependency('buffer',i));fresh();
  need(a?.byteLength===n&&doc.buffers[i]?.byteLength===n&&await sha(a)===h,'geometry buffer '+i+' differs');fresh();
  return a;
 }));
 const rawMatrix=node=>node.matrixAutoUpdate?new T.Matrix4().compose(node.position,node.quaternion,node.scale):node.matrix.clone();
 const slot=(node,i)=>{const m=new T.Matrix4();node.getMatrixAt(i,m);return m;};
 const plans=await Promise.all(QUALIFIED_LEFT_ROTORS.map(async spec=>{
  const def=doc.nodes[spec.node], node=await parser.getDependency('node',spec.node);fresh();
  need(def?.mesh===spec.mesh&&doc.scenes[doc.scene].nodes.includes(spec.node)&&
       node?.isMesh&&!node.isSkinnedMesh&&node.parent===root&&
       Boolean(node.isInstancedMesh)===(spec.instance!==null),'wrong node, mesh or root for '+spec.id);
  const assoc=parser.associations?.get(node);
  if(assoc){
   const direct=assoc.nodes===spec.node;
   // r158 shares Mesh 2 primitive 0 association metadata across cloned node instances.
   // Only the observed stock clone case may use the exact pinned scene-child ordinal.
   const stockClone=String(T.REVISION)==='158'&&(spec.node===25||spec.node===27)&&
    assoc.nodes===32&&assoc.meshes===2&&assoc.primitives===0&&doc.nodes[32]?.mesh===2&&
    root.children[doc.scenes[doc.scene].nodes.indexOf(spec.node)]===node&&
    node.name===T.PropertyBinding.sanitizeNodeName(def.name);
   need((direct||stockClone)&&(assoc.meshes===undefined||assoc.meshes===spec.mesh)&&
    (assoc.primitives===undefined||assoc.primitives===0),'foreign loader association '+spec.id);
  }
  need(Array.isArray(def.matrix)&&octets(rawMatrix(node).elements,def.matrix,2e-7),'wrong exported pivot '+spec.id);
  const prim=doc.meshes[spec.mesh].primitives[0], geometry=node.geometry,position=geometry?.attributes?.position,index=geometry?.index;
  need(position?.count===spec.positionCount&&index?.count===spec.indexCount&&
       matchesStream(doc,buffers,prim.attributes.POSITION,position,3)&&matchesStream(doc,buffers,prim.indices,index,1),'wrong runtime streams for '+spec.id);
  let rows=null;
  if(spec.instance!==null){
   const attr=def.extensions?.EXT_mesh_gpu_instancing?.attributes;
   const a=doc.accessors[attr?.TRANSLATION],v=doc.bufferViews[a?.bufferView];
   need(attr&&Object.keys(attr).length===1&&a?.count===3&&node.count===3&&
        a?.type==='VEC3'&&a.componentType===5126&&!a.sparse,'unexpected instanced layout');
   const b=buffers[v.buffer], dv=new DataView(b.buffer,b.byteOffset,b.byteLength), step=v.byteStride??12,
         begin=(v.byteOffset??0)+(a.byteOffset??0);
   rows=Array.from({length:3},(_,j)=>new T.Matrix4().makeTranslation(...[0,4,8].map(k=>dv.getFloat32(begin+j*step+k,true))).elements);
   need(rows.every((r,i)=>octets(slot(node,i).elements,r,5e-8)),'unexpected instance transform');
  }
  return {spec,node,geometry,material:node.material,position,index,positionVersion:position.version,indexVersion:index.version,
          nodeExport:def.matrix,rows};
 }));
 fresh();
 if(LEASES.has(root))return null;
 const owner={};LEASES.set(root,owner);
 const mat=new T.Matrix4(),rot=new T.Matrix4();
 let active=null, dead=false;
 const ours=()=>LEASES.get(root)===owner;
 const intact=p=>p.node.parent===root&&sameIdentity(p)&&(!p.rows||(
  p.node.count===p.rows.length&&octets(rawMatrix(p.node).elements,p.nodeExport,2e-7)&&
  p.rows.every((r,i)=>i===p.spec.instance||octets(slot(p.node,i).elements,r,5e-8))));
 const rest=p=>intact(p)&&(p.rows?octets(slot(p.node,p.spec.instance).elements,p.rows[p.spec.instance],5e-8):
  octets(rawMatrix(p.node).elements,p.nodeExport,2e-7));
 function stop(){
  if(!active)return false;
  const was=active;active=null;
  if(!was.changed||!ours())return false;
  for(const p of was.items){
   if(p.rows){p.node.setMatrixAt(p.spec.instance,p.off);p.node.instanceMatrix.needsUpdate=true;}
   else{p.node.matrix.copy(p.offRaw);p.node.matrixAutoUpdate=p.auto;p.node.matrixWorldNeedsUpdate=true;}
  }
  return true;
 }
 function dispose(){
  if(dead)return;stop();dead=true;signal?.removeEventListener('abort',dispose);
  if(ours())LEASES.delete(root);
 }
 signal?.addEventListener('abort',dispose,{once:true});
 if(!current()){dispose();return null;}
 return Object.freeze({
  count:plans.length,
  play(){
   if(dead||!ours()||!current()){dispose();return false;}
   stop();
   if(!plans.every(rest))return false;
   active={items:plans.map(p=>({...p,off:p.rows?slot(p.node,p.spec.instance):rawMatrix(p.node),
     offRaw:p.node.matrix.clone(),auto:p.node.matrixAutoUpdate})),start:null,last:null,changed:false};
   return true;
  },
  paint(ms){
   if(dead)return false;
   if(!ours()||!current()){const changed=!!active?.changed;dispose();return changed;}
   if(!active)return false;
   if(!Number.isFinite(ms)||(active.last!==null&&ms<active.last)||!plans.every(intact))return stop();
   if(active.start===null){active.start=active.last=ms;return false;}
   if(ms===active.last)return false;
   const elapsed=(ms-active.start)/1000;
   active.last=ms;active.changed=true;
   try{
    for(const p of active.items){
     const angle=(elapsed*p.spec.radiansPerSecond)%(2*Math.PI);
     mat.multiplyMatrices(p.off,rot.makeRotationZ(angle));
     if(p.rows){p.node.setMatrixAt(p.spec.instance,mat);p.node.instanceMatrix.needsUpdate=true;}
     else{p.node.matrixAutoUpdate=false;p.node.matrix.copy(mat);p.node.matrixWorldNeedsUpdate=true;}
    }
    return true;
   }catch(_){return stop();}
  },
  stop,dispose
 });
}

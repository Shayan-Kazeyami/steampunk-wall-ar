/* Same REC-0840 verified geometry batch implementation; Pages mount and optical guard below. */

export const MODEL_SHA='889f80d1f2817a29d3ea01ad9395379fd5833890bc1d2f1598ba57154bc7ffb9';
const K={plastic:{mesh:1,start:1,faces:5160},silver:{mesh:3,start:33,faces:1200}};
const invariant=(ok,msg)=>{if(!ok)throw Error('Opaque lamp scope rejected: '+msg)};
function vecMaxDiff(a,b){return Math.max(...a.map((v,i)=>Math.abs(v-b[i])))}
function rotationError(mat,T){
 const [x,y,z]=[0,1,2].map(i=>new T.Vector3().setFromMatrixColumn(mat,i).normalize());
 return Math.max(Math.abs(x.dot(y)),Math.abs(x.dot(z)),Math.abs(y.dot(z)));
}
// Static EXACT Garage Left V10 only. Nothing mounts or hides by default.
export function prepareGarageLeftOpaqueInstances({T,loaded,checkedSHA,transmissionProxy,ownerOptIn=false}){
 if(ownerOptIn!==true)return null;
 invariant(T.REVISION==='158'&&checkedSHA===MODEL_SHA,'version or model SHA');
 const root=loaded?.scene,refs=loaded?.parser?.associations;
 invariant(root?.isObject3D&&refs instanceof Map&&(loaded.animations??[]).length===0,'not the exact static scene');
 invariant(transmissionProxy?.isInstancedMesh&&transmissionProxy.parent===root&&transmissionProxy.userData.transmissionProxy===true&&transmissionProxy.count===16,'missing exact pre-existing transmission adapter proxy');
 root.updateWorldMatrix(true,true);
 // GLTFLoader r158 shares primitive association records across node clones. 
 // Resolve each occurrence from independently verified raw node role+component+name, not the mutable association.nodes.
 const raw=loaded.parser.json.nodes;
 const byNode=new Map(),rawFor=new Map(Object.entries(K).flatMap(([role,s])=>Array.from({length:16},(_,i)=>{
   const n=s.start+i,j=raw[n];invariant(j?.mesh===s.mesh&&j.extras?.source_family===role&&j.extras?.ar_source_subset==='historical_source_material:'+role,'raw glTF exact node absent');
   return [j.extras.ar_source_subset+'@'+j.extras.ar_source_component,[n,j]];
 })));
 invariant(rawFor.size===32,'non-unique raw fixture refs');
 root.traverse(o=>{
  if(!o.isMesh)return;
  const key=o.userData.ar_source_subset+'@'+o.userData.ar_source_component;
  if(rawFor.has(key)){
    const [n,j]=rawFor.get(key);invariant(!byNode.has(n)&&o.name===T.PropertyBinding.sanitizeNodeName(j.name),'ambiguous named fixture occurrence n'+n+' '+o.name);
    byNode.set(n,o);
  }
  for(const i of [0,81])if(refs.get(o)?.meshes===raw[i].mesh&&o.name===T.PropertyBinding.sanitizeNodeName(raw[i].name)){invariant(!byNode.has(i),'ambiguous protected part');byNode.set(i,o);}
 });
 const pane=byNode.get(81);
 invariant(pane?.material?.transmission===1&&pane.material.name==='Garage window source response','pane shader changed');
 const inputs={}, snapshots=new Map();
 const sourceParent=byNode.get(1)?.parent,parentSpec=raw.find(n=>n.children?.includes(1));
 invariant(sourceParent?.isObject3D&&sourceParent.name===T.PropertyBinding.sanitizeNodeName(parentSpec.name)&&[...rawFor.values()].every(([i])=>parentSpec.children.includes(i)),'exact original orientation parent');
 const arr=(...args)=>Array.from(...args);
 for(const [role,s] of Object.entries(K)){
  const nodes=arr({length:16},(_,i)=>byNode.get(s.start+i));
  const g=nodes[0]?.geometry,m=nodes[0]?.material;
  invariant(g?.index?.count===s.faces*3&&m?.isMaterial&&m.name===role&&m.transmission===0&&!m.transparent&&m.opacity===1&&m.depthTest&&m.depthWrite&&m.side===T.DoubleSide,'material/primitive mismatch '+role);
  const labels=new Set();
  const defects=[];
  for(const [i,o] of nodes.entries()){
    const where=(s.start+i)+'/'+o?.name;
    if(!o?.isMesh){ defects.push(where+' missing exact Mesh');continue; }
    if(o.children.length)defects.push(where+' children');
    if(o.parent!==sourceParent)defects.push(where+' parent '+o.parent?.name);
    if(o.isInstancedMesh)defects.push(where+' already instanced');
    if(o.geometry!==g||o.material!==m)defects.push(where+' source geometry/material');
    if(o.userData.ar_source_subset!=='historical_source_material:'+role||o.userData.ar_source_component?.indexOf('Left bulb.')!==0)defects.push(where+' source role label');
    if(o.visible!==true||refs.get(o)?.meshes!==s.mesh)defects.push(where+' vis or mesh ref '+JSON.stringify(refs.get(o)));
    if(o.castShadow||o.receiveShadow)defects.push(where+' shadows '+[o.castShadow,o.receiveShadow]);
    if(o.layers.mask!==nodes[0].layers.mask||o.renderOrder!==nodes[0].renderOrder)defects.push(where+' layers/renderOrder');
    if(o.onBeforeRender!==T.Object3D.prototype.onBeforeRender||o.onAfterRender!==T.Object3D.prototype.onAfterRender)defects.push(where+' hooks');
    labels.add(o.userData.ar_source_component);
  }
  invariant(defects.length===0&&labels.size===16,'wrong node scope '+role+' defects '+defects.slice(0,6).join(';'));
  inputs[role]={nodes,m,g,labels};
 }
 invariant([...inputs.plastic.labels].every(x=>inputs.silver.labels.has(x)),'placement labels do not match between roles');
 const exempt=new Set(Object.values(inputs).flatMap(v=>v.nodes));
 const m0=byNode.get(0);
 invariant(m0?.isMesh,'missing body');
 root.traverse(o=>{if(o.isMesh)snapshots.set(o,{visible:o.visible,geometry:o.geometry,material:o.material,world:o.matrixWorld.toArray()});});
 const inv=sourceParent.matrixWorld.clone().invert(),batches={};
 const identity={};
 for(const [role,q] of Object.entries(inputs)){
  const batch=new T.InstancedMesh(q.g,q.m,16);batch.name='GLEFT V10 OPAQUE INSTANCE '+role;
  batch.layers.mask=q.nodes[0].layers.mask;batch.renderOrder=q.nodes[0].renderOrder;
  batch.visible=false;batch.frustumCulled=true;
  let maxPose=0,maxAxis=0, minDet=Infinity;
  for(const [id,o] of q.nodes.entries()){
   const local=inv.clone().multiply(o.matrixWorld);
   const det=local.determinant(),e=rotationError(local,T);
   invariant(det>0&&e<1e-6,'unsupported handedness/shear '+role);
   minDet=Math.min(minDet,det);maxAxis=Math.max(maxAxis,e);
   batch.setMatrixAt(id,local);
   const read=new T.Matrix4();batch.getMatrixAt(id,read);
   maxPose=Math.max(maxPose,vecMaxDiff(o.matrixWorld.toArray(),sourceParent.matrixWorld.clone().multiply(read).toArray()));
  }
  invariant(maxPose<2.5e-7,'position rounding exceeds threshold '+role);
  batch.computeBoundingBox();batch.computeBoundingSphere();batch.instanceMatrix.needsUpdate=true;
  batches[role]=batch;
  identity[role]={mesh:K[role].mesh,nodes:Array.from({length:16},(_,i)=>K[role].start+i),geometryUUID:q.g.uuid,materialUUID:q.m.uuid,meshFaces:K[role].faces,instances:16,maxWorldMatrixElementError:maxPose,maxNormalizedAxisDot:maxAxis,minDet,localBounds:{min:batch.boundingBox.min.toArray(),max:batch.boundingBox.max.toArray()}};
 }
 let live=true,modes=new Set(),attached=false,compacted={plastic:null,silver:null};
 function check(){
  if(!live)return false;
  root.updateWorldMatrix(true,true);
  for(const [o,s] of snapshots){
   if(o.material!==s.material||o.geometry!==s.geometry||vecMaxDiff(o.matrixWorld.toArray(),s.world)!==0)return false;
   if(!exempt.has(o)&&o.visible!==s.visible)return false;
  }
  for(const [role,q] of Object.entries(inputs)){
   const b=batches[role],want=modes.has(role);
   if(b.geometry!==q.g||b.material!==q.m||b.visible!==(want&&b.count>0)||q.nodes.some(o=>o.visible===want)||b.parent!==(attached?sourceParent:null))return false;
  }
  return true;
 }
 function set(request=[]){
  invariant(live&&Array.isArray(request)&&request.every(x=>x in K)&&new Set(request).size===request.length,'wrong requested mode');
  invariant(check(),'protected originals changed');
  if(request.length&&!attached){for(const b of Object.values(batches))sourceParent.add(b);attached=true;}
  modes=new Set(request);
  for(const [role,q] of Object.entries(inputs)){
   const on=modes.has(role);for(const o of q.nodes)o.visible=on?false:snapshots.get(o).visible;
   batches[role].visible=on&&batches[role].count>0;
  }
  if(!request.length&&attached){for(const b of Object.values(batches))b.removeFromParent();attached=false;}
  invariant(check(),'verification after toggle');
  return [...modes];
 }

 function prepareCamera(camera){
  invariant(live&&camera?.isPerspectiveCamera&&camera.coordinateSystem===T.WebGLCoordinateSystem,'same perspective WebGL camera required');
  invariant(check(),'scope changed before camera cull');
  camera.updateMatrixWorld(true);
  const clip=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const f=new T.Frustum().setFromProjectionMatrix(clip,camera.coordinateSystem);
  for(const [role,q] of Object.entries(inputs)){
   if(!modes.has(role))continue;
   const batch=batches[role], all=q.nodes;
   const indices=all.map((o,i)=>camera.layers.test(o.layers)&&(!o.frustumCulled||f.intersectsObject(o))?i:-1).filter(i=>i>=0);
   if(!compacted[role]||indices.length!==compacted[role].length||indices.some((n,i)=>n!==compacted[role][i])){
    indices.forEach((j,i)=>batch.setMatrixAt(i,inv.clone().multiply(all[j].matrixWorld)));
    batch.count=indices.length;batch.instanceMatrix.needsUpdate=true;
    compacted[role]=indices;
   }
   batch.frustumCulled=false; // already checked against same stock camera/frustum per native source
   batch.visible=batch.count>0;
  }
  invariant(check(),'scope changed during camera cull');
  return Object.fromEntries([...modes].map(k=>[k,{count:batches[k].count,modelNodeIDs:compacted[k].map(i=>K[k].start+i)}]));
 }
 function dispose(){
  if(!live)return;
  try{set()}finally{for(const [role,q] of Object.entries(inputs)){for(const o of q.nodes)o.visible=snapshots.get(o).visible;batches[role].removeFromParent();batches[role].dispose();}live=false;}
 }
 invariant(check(),'scope construction');
 return {identity,check,set,prepareCamera,dispose,batches};
}


export function mountGarageLeftOpaquePublicReview({T,gltf,renderer,verifiedHash}){
 const root=gltf?.scene;
 const query=new URL(location.href).searchParams.getAll('garage-left-opaque');
 const approved=(query.length===0||(query.length===1&&query[0]==='1'));
 const previewPath=['/steampunk-wall-ar/preview/','/steampunk-wall-ar/preview/index.html'].includes(location.pathname);
 if(!root?.isObject3D||T.REVISION!=='158'||verifiedHash!==MODEL_SHA||
    !window.isSecureContext||location.origin!=='https://shayan-kazeyami.github.io'||!previewPath||!approved)
  throw Error('Garage Left opaque preview admission failed');
 const proxies=root.children.filter(o=>o.isInstancedMesh&&o.userData.transmissionProxy===true&&o.count===16);
 let pane=null;root.traverse(o=>{if(o.isMesh&&gltf.parser.associations.get(o)?.nodes===81)pane=o;});
 if(proxies.length!==1||!pane?.isMesh||pane.geometry.index.count!==96)throw Error('Validated exact V10 authored optics are absent');
 const kit=prepareGarageLeftOpaqueInstances({T,loaded:gltf,checkedSHA:verifiedHash,transmissionProxy:proxies[0],ownerOptIn:true});
 const tmp=new T.Vector4(),mat=new T.Matrix4(),xy=()=>[Infinity,-Infinity,Infinity,-Infinity];

    function largestVisiblePane(camera){
     camera.updateMatrixWorld(true);
     mat.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(pane.matrixWorld);
     const pos=pane.geometry.attributes.position,indices=pane.geometry.index;
     let max=0;
     for(let i=0;i<96;i+=6){
      const box=xy();let valid=0;
      for(let j=i;j<i+6;j++){
       const ix=indices.getX(j);tmp.set(pos.getX(ix),pos.getY(ix),pos.getZ(ix),1).applyMatrix4(mat);
       if(tmp.w<=0)continue;
       valid++;const x=tmp.x/tmp.w,y=tmp.y/tmp.w;
       box[0]=Math.min(box[0],x);box[1]=Math.max(box[1],x);box[2]=Math.min(box[2],y);box[3]=Math.max(box[3],y);
      }
      if(valid===0)continue;
      if(valid!==6)return Infinity;
      if(box[1]<-1||box[0]>1||box[3]<-1||box[2]>1)continue;
      max=Math.max(max,(box[1]-box[0])*renderer.domElement.width/2,(box[3]-box[2])*renderer.domElement.height/2);
     }
     return max;
    }

 const maxCoverage=54;
 const dest=document.documentElement.dataset;
 let active=false,closed=false;
 function update(k,v){if(dest[k]!==v)dest[k]=v;}
 return {beforeDraw(camera){
   if(closed)throw Error('Garage Left opaque review is closed');
   const width=largestVisiblePane(camera),shouldBatch=width<=maxCoverage;
   if(active!==shouldBatch){kit.set(shouldBatch?['plastic','silver']:[]);active=shouldBatch;}
   const rows=active?kit.prepareCamera(camera):{};
   update('garageLeftOpaque',active?'active':'stock-close');
   update('garageLeftOpaqueScope',JSON.stringify({visiblePaneSpanPx:width,limitPx:maxCoverage,batchInstances:Object.fromEntries(Object.entries(rows).map(([n,row])=>[n,row.count]))}));
  },remove(){if(closed)return;closed=true;kit.dispose();}};
}

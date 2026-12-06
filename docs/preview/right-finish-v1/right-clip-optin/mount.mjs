const pin='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
const sidecar='f9fbafc5d79c0ac4c31fc4d788204e8dd8a28420899c5503b526a7db105becc5';
const bodyHash='0e5226ba24d7a15ad437b37ccf409760aa8baeb5fcd3cd90c073db5698f065e9';
const donorHash='d1870032b9247c0b333aaa38eeefe5d5cb0616916c5b6dfaabaa1b627d83e0ea';
const secondHash='fb2e25016a615d43ae970476a7191a6a0a5b96bc1ce74f87bee905de9915d049';
const secondMatrix=Object.freeze([1.6884742493061822e-08,0.2224297672510147,-1.4230120370939403e-07,0.0,2.988541680792878e-08,-1.4230120370939403e-07,-0.2224297672510147,0.0,-0.22242985665798187,1.688471762406607e-08,-2.988541680792878e-08,0.0,0.4835127592086792,-2.6199351850664243e-05,0.030711131170392036,1.0]);
const secondStreams=Object.freeze({"POSITION":"5d9efb9700ce9f895f93566d2ceeec1b1f1bbc2000e2d2eb07f9772dd84fe841","NORMAL":"18cb0e6d48ceaccb1ad3ca5ba4c3a1d8f238ed4f2eb3e1bc36bc5ecb3a8e92cb","TEXCOORD_0":"f622f61a769b245005cbdf649d8f1ad9c132518e57f0bd9d50b2f5a3831f00f4"});
const sh=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const ok=(v,m)=>{if(!v)throw Error(m);};
const eq=(a,b)=>a?.length===b?.length&&a.every((q,i)=>Object.is(q,b[i]));
const sort=x=>Array.isArray(x)?x.map(sort):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,sort(x[k])])):x;
const sameJSON=(a,b)=>JSON.stringify(sort(a))===JSON.stringify(sort(b));
const leaves=root=>{const y=[];root.traverse(o=>{if(o.isMesh)y.push(o)});return y;};
const state=o=>[o,o.geometry,o.material,o.parent,o.visible,o.matrixWorld.elements.slice(),o.isInstancedMesh?o.instanceMatrix.array.slice():null];
const staticOnly=([o,g,m,p,v,w,i])=>o.parent===p&&o.visible===v&&eq(o.matrixWorld.elements,w)&&(!i||eq(o.instanceMatrix.array,i));
const untouched=s=>staticOnly(s)&&s[0].geometry===s[1]&&s[0].material===s[2];
function co(g,a){
 const t=g.getAttribute(a);ok(t&&t.array.constructor===Float32Array,'runtime typed '+a);
 const u=new Float32Array(g.index.count*t.itemSize),t0=new Uint32Array(t.array.buffer,t.array.byteOffset,t.array.length);
 const m=new Uint32Array(u.buffer);
 for(let k=0;k<g.index.count;k++)m.set(t0.subarray(g.index.array[k]*t.itemSize,(g.index.array[k]+1)*t.itemSize),k*t.itemSize);
 return m;
}
const labels={position:'POSITION',normal:'NORMAL',uv:'TEXCOORD_0'};
const resourcesOf=m=>[m,...Object.values(m).filter(x=>x?.isTexture)];
function freeMaterial(m){for(const a of new Set(resourcesOf(m)))a.dispose();}
function clean(src,keep=null){
 const v=new Set(),save=new Set(keep?resourcesOf(keep):[]);
 src?.traverse(o=>{if(o.isMesh)for(const q of [o.geometry,...resourcesOf(o.material)])if(!save.has(q))v.add(q);});
 for(const q of v)q.dispose();
}
export async function mountRightClipFinish({T,GLTFLoader,gltf,data,root,renderer,current,signal,ownerPreviewOptIn,baseline,draw}){
 const gl=renderer.getContext();
 const privateLoopback=location.origin==='https://shayan-kazeyami.github.io'&&/^\/steampunk-wall-ar\/preview\/(index\.html)?$/.test(location.pathname)&&window.isSecureContext;
 const live=()=>current()&&!signal?.aborted&&!gl.isContextLost();
 const baselineOK=()=>{try{return baseline?.ready()===true;}catch{return false;}};
 ok(ownerPreviewOptIn===true&&privateLoopback&&T.REVISION==='158'&&root===gltf.scene&&live()&&baselineOK()&&typeof draw==='function','right clip private scope/prerequisites unavailable');
 ok(await sh(data)===pin,'right clip source pin');
 const load=async(file,h,size)=>{
  const u=new URL(file,import.meta.url);
  ok(u.origin===location.origin&&live()&&baselineOK(),'private right clip resource');
  const r=await fetch(u,{signal,credentials:'same-origin',redirect:'error'});
  ok(r.ok&&(!r.url||new URL(r.url).origin===location.origin),'right clip asset unavailable '+file);
  const a=await r.arrayBuffer();ok(a.byteLength===size&&await sh(a)===h,'right clip asset hash '+file);return a;
 };
 const [sideFile,donorFile,bodyFile]=await Promise.all([
  load('./scope.json',sidecar,7809),load('./plate.glb',donorHash,603488),load('./body.glb',bodyHash,803016)]);
 ok(live()&&baselineOK(),'right clip baseline changed while files loaded');
 const side=JSON.parse(new TextDecoder().decode(sideFile)),d=JSON.parse(new TextDecoder().decode(data)),r=d.scenes[d.scene??0].nodes, nodes=d.nodes;
 ok([5623,5624,5663,25,29,30,31].every(k=>r.includes(k))&&[5656,5657,5619,5620,5621,5622].every(k=>!r.includes(k)),'protected source reachability');
 ok(sameJSON(nodes[5663],side.active_desc)&&sameJSON(nodes[5624],side.ordinary.node)&&
   side.legacy.every(q=>sameJSON(q.node,nodes[q.legacyNode])&&q.node.extras.source_reference_sha256===side.sharedSourceRef&&q.node.extras.source_material_slot_links.join(',')==='DATA,DATA'),'right p1 prototype or sidecar mismatch');
 const bx=(await gltf.parser.getDependency('accessor',side.translation_accessor));
 ok(bx.count===4&&await sh(bx.array)===side.translation_f32le_sha,'wrong translations');
 const [ordinary,batch,detailed]=await Promise.all([5624,5663,5623].map(k=>gltf.parser.getDependency('node',k)));
 root.updateMatrixWorld(true);
 const primitive=d.meshes[29].primitives[1], ix=await gltf.parser.getDependency('accessor',primitive.indices);
 const primal=d.meshes[29].primitives[0], ixBody=await gltf.parser.getDependency('accessor',primal.indices);
 const forHost=o=>[leaves(o).find(a=>a.geometry.index===ixBody),leaves(o).find(a=>a.geometry.index===ix)];
 const [N,B,A]=[forHost(ordinary),forHost(batch),forHost(detailed)];
 ok(A.every(Boolean)&&N.every(Boolean)&&B.every(Boolean)&&N[1].isMesh&&!N[1].isInstancedMesh&&B[1].isInstancedMesh&&B[1].count===4,'wrong independently verified mesh placement cardinality');
 ok(eq(B[0].instanceMatrix.array,B[1].instanceMatrix.array),'body and plate batch row mismatch');
 ok(detailed.parent===root&&nodes[5623].name==='capture_Plane.028'&&nodes[5623].mesh===29&&nodes[5623].extras.source_reference_sha256===side.sharedSourceRef,'precise n5623 binder scope');
 for(const a of [N[1],B[1],A[1]]){
  const ass=gltf.parser.associations.get(a);
  ok((a.isInstancedMesh||ass?.meshes===29&&ass.primitives===1)&&a.geometry.index===ix&&a.material.name==='Dark Metal Marked'&&!a.material.map&&a.geometry.index.count===12,'wrong live Dark Metal Marked p1 slot '+JSON.stringify([a.isInstancedMesh,ass,a.material.name,Boolean(a.material.map)]));
  for(const [k,name] of Object.entries(labels))ok(await sh(co(a.geometry,k))===side.geometry_ordered_triangle_corners[name],'runtime chart/order changed '+k);
 }
 const bw=B[1].matrixWorld, product=new T.Matrix4(), m=new T.Matrix4();
 const dt=new T.Vector3(),qa=new T.Quaternion(),sa=new T.Vector3();
 const errors=side.legacy.map((q,j)=>{
   B[1].getMatrixAt(j,m);product.multiplyMatrices(bw,m);const ref=new T.Matrix4().fromArray(q.node.matrix);
   ref.decompose(dt,qa,sa);ref.compose(dt,qa,sa);
   const err=Math.max(...product.elements.map((v,i)=>Math.abs(v-ref.elements[i])));
   ok(err<3e-8&&product.determinant()>0,'ordinal transform no longer matches source');
   return err;
 });
 let donor=null,mat=null,bodyGLTF=null,body=null;
 try{
  donor=await new GLTFLoader().parseAsync(donorFile,'');
  const allDonor=leaves(donor.scene), p=allDonor[1];
  ok(allDonor.length===2&&p.geometry.index.count===12&&p.geometry.getAttribute('uv1')&&p.material.map?.channel===1&&!p.material.normalMap&&p.material.metalness===0&&p.material.roughness===1&&p.material.color.equals(N[1].material.color),'exact object-local dark base only');
  for(const k of Object.keys(labels))ok(eq(co(N[1].geometry,k),co(p.geometry,k))&&eq(co(B[1].geometry,k),co(p.geometry,k)),'ordered geometry source changed');
  mat=p.material;
  bodyGLTF=await new GLTFLoader().parseAsync(bodyFile,'');const b=leaves(bodyGLTF.scene);
  ok(b.length===2&&bodyGLTF.parser.json.nodes[0].extras.source_reference_sha256===side.sharedSourceRef,'explicit n5623 native body only');
  body=b[0];
  ok(A[0].geometry.index===ixBody&&A[0].material.name==='Bronze procedural'&&!A[0].material.map&&body.geometry.index.count===772*3&&body.geometry.attributes.uv1&&
    body.material.map?.channel===1&&body.material.normalMap?.channel===1&&body.material.roughnessMap?.channel===1&&body.material.metalnessMap?.channel===1,'exact n5623 bronze slots/UV');
  for(const k of Object.keys(labels))ok(eq(co(A[0].geometry,k),co(body.geometry,k))&&eq(co(A[1].geometry,k),co(p.geometry,k)),'paired native overlay changed ordered source streams');
 }catch(e){clean(donor?.scene);clean(bodyGLTF?.scene);throw e;}
 const g=leaves(donor.scene)[1].geometry,targets=[N[1],B[1],A[1],A[0]],src=targets.map(state);
 const replacements=[{geometry:g,material:mat},{geometry:g,material:mat},{geometry:g,material:mat},{geometry:body.geometry,material:body.material}];
 const protectedBatch=state(B[0]);
 const protectedOrdinary=state(N[0]);
 const siblings=leaves(root).filter(a=>!targets.includes(a));
 let on=false,dead=false;
 let second=null,admission=0;
 const secondStatus=()=>({
  prepared:Boolean(second),active:Boolean(second?.active),
  sameGeometryAs028:Boolean(second?.active&&N[0].geometry===A[0].geometry),
  verified:!dead&&phaseOK(on)&&(!second?.active||(baselineOK()&&second.ready())),
  scope:second?Object.freeze([5624,29,0]):null,
  counts:second?.counts??null
 });
 const secondExpected=()=>second?.active?on&&staticOnly(protectedOrdinary)&&
  N[0].geometry===body.geometry&&N[0].geometry===A[0].geometry&&N[0].material===second.material&&
  N[0].material!==A[0].material:untouched(protectedOrdinary);
 function restoreSecond(){
  if(!second?.active)return;
  if(N[0].geometry===body.geometry)N[0].geometry=protectedOrdinary[1];
  if(N[0].material===second.material)N[0].material=protectedOrdinary[2];
  second.active=false;
 }
 function suspendSecond(){++admission;restoreSecond();}
 function changeSecond(next){
  ok(!dead&&live()&&on&&second&&typeof next==='boolean','Right .029 controls stale');
  const currentSecond=second;
  // Disabling must not require an operational corner controller: restore first
  // if a previously usable prior layer has failed.
  if(!next&&!currentSecond.ready()){restoreSecond();return null;}
  ok(currentSecond.ready()&&baselineOK()&&phaseOK(true),'Right .029 prior scope changed');
  const drawSecond=()=>{
   ok(live()&&currentSecond.ready(),'Right .029 draw is stale');
   const q=currentSecond.draw();
   ok(q&&Number.isInteger(q.calls)&&Number.isInteger(q.triangles)&&q.calls>0&&q.triangles>0&&
    !gl.isContextLost(),'Right .029 renderer draw invalid');
   return {calls:q.calls,triangles:q.triangles};
  };
  if(currentSecond.active===next)return drawSecond();
  const prior=leaves(root).filter(o=>o!==N[0]).map(state);
  try{
   const a=drawSecond();
   if(next){
    N[0].geometry=body.geometry;
    N[0].material=currentSecond.material;
    currentSecond.active=true;
   }else restoreSecond();
   const b=drawSecond();
   ok(currentSecond.active===next&&phaseOK(true)&&baselineOK()&&prior.every(untouched)&&sameDraws(a,b),
    'Right .029 changed outside scope or altered draw counts');
   currentSecond.counts={before:a,after:b};
   return b;
  }catch(error){restoreSecond();throw error;}
 }
 async function prepareSecond({ownerSecondOptIn,ready,draw:drawSecond}){
  const key=++admission;
  const permitted=()=>ownerSecondOptIn===true&&key===admission&&!dead&&live()&&on&&
   baselineOK()&&phaseOK(true)&&typeof ready==='function'&&ready()===true&&typeof drawSecond==='function';
  ok(!second&&permitted(),'Right .029 prior clip/corner scope not active');
  const data029=await load('./body-029.glb',secondHash,807784);
  ok(permitted(),'Right .029 cancelled or prior scope changed after fetch');
  let candidate=null,keep=null;
  try{
   candidate=await new GLTFLoader().parseAsync(data029,'');
   ok(permitted(),'Right .029 cancelled or prior scope changed after decode');
   const h=leaves(candidate.scene),q=h[0],a=gltf.parser.associations.get(N[0]);
   const p=candidate.parser.json.nodes?.[0],stock=nodes[5624];
   ok(ordinary.parent===root&&stock.name==='capture_Plane.029'&&stock.mesh===29&&eq(stock.matrix,secondMatrix)&&
    p?.name===stock.name&&p.extras?.source_reference_sha256===side.sharedSourceRef&&
    a?.meshes===29&&a?.primitives===0&&!N[0].isInstancedMesh&&N[0].geometry.index===ixBody&&
    N[0].material.name==='Bronze procedural'&&!N[0].material.map&&h.length===2&&
    q.geometry.index.count===2316&&q.geometry.attributes.uv1&&
    q.material.name==='MK private Plane.029 p0 | source C9 bronze'&&
    [q.material.map,q.material.normalMap,q.material.metalnessMap,q.material.roughnessMap].every(t=>t?.channel===1),
    'Wrong n5624 .029 recipient or exact PBR roles');
   for(const [k,n] of Object.entries(labels)){
    const original=co(N[0].geometry,k),overlay=co(q.geometry,k);
    ok(eq(original,overlay)&&await sh(original)===secondStreams[n]&&eq(co(body.geometry,k),overlay),
     'Right .029 changed pinned original streams '+k);
   }
   ok(eq(co(body.geometry,'uv1'),co(q.geometry,'uv1'))&&permitted(),'Right .029 cannot share pinned .028 bake UVs');
   keep=q.material;
   clean(candidate.scene,keep);
   candidate=null;
   second={active:false,material:keep,ready,draw:drawSecond,counts:null};
   changeSecond(true);
   return secondStatus();
  }catch(error){
   restoreSecond();
   if(candidate)clean(candidate.scene);
   else if(keep)freeMaterial(keep);
   if(second?.material===keep)second=null;
   throw error;
  }
 }
 const admittedCounts={before:null,after:null};
 const phaseOK=flag=>src.every((s,i)=>staticOnly(s)&&s[0].geometry===(flag?replacements[i].geometry:s[1])&&s[0].material===(flag?replacements[i].material:s[2]))&&
    untouched(protectedBatch)&&secondExpected()&&B[1].count===4;
 const shape=x=>[x.calls,x.triangles];
 const sameDraws=(a,b)=>eq(shape(a),shape(b));
 const checkDraw=()=>{
  ok(live(),'right clip draw is stale');
  const q=draw();
  ok(q&&Number.isInteger(q.calls)&&Number.isInteger(q.triangles)&&q.calls>0&&q.triangles>0&&!gl.isContextLost(),'right clip renderer draw invalid');
  return q;
 };
 function restore(){
   ++admission;restoreSecond();
   for(const [i,s] of src.entries()){
    if(s[0].geometry===replacements[i].geometry)s[0].geometry=s[1];
    if(s[0].material===replacements[i].material)s[0].material=s[2];
   }
   on=false;
 }
 function set(next){
   ok(!dead&&live()&&typeof next==='boolean','right clip controls stale');
   if(next===on){ok(phaseOK(on),'right clip controls were externally changed');return checkDraw();}
   if(!next){
    ++admission;restoreSecond();
    const b=checkDraw(), untouchedNow=siblings.map(state);
    restore();
    const after=checkDraw();
    ok(phaseOK(false)&&baselineOK()&&untouchedNow.every(untouched)&&sameDraws(b,after),'right clip disabled; baseline draw / scope changed');
    return after;
   }
   ok(phaseOK(false)&&baselineOK(),'right clip protected baseline is not active');
   const b=checkDraw(), untouchedNow=siblings.map(state);
   try{
    for(const [i,s] of src.entries()){
      s[0].geometry=replacements[i].geometry;s[0].material=replacements[i].material;
    }
    on=true;
    const a=checkDraw();
    ok(phaseOK(true)&&live()&&untouchedNow.every(untouched)&&sameDraws(b,a),'right clip changed outside scope or draw counts');
    admittedCounts.before=b;admittedCounts.after=a;
    return a;
   }catch(e){restore();throw e;}
 }
 function dispose(){if(dead)return;restore();dead=true;if(second){const m=second.material;second=null;freeMaterial(m);}clean(donor.scene);clean(bodyGLTF.scene);}
 try{
  ok(live()&&baselineOK()&&phaseOK(false),'right clip baseline changed during private setup');
  set(true);
 }catch(e){dispose();throw e;}
 return {set,dispose,prepareSecond,changeSecond,suspendSecond,readback(){return {
  active:on,verified:!dead&&phaseOK(on),secondBody:secondStatus(),
  plates:6,body:1,batchRows:B[1].count,preservedMeshes:siblings.length,
  scope:[[5623,29,0],[5623,29,1],[5624,29,1],[5663,29,1,[0,1,2,3]]],
  maxTranslationMatrixRoundtrip:Math.max(...errors),counts:{...admittedCounts}
 };}};
}

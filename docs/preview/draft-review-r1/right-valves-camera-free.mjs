// Detached derivation of pinned V3. No tracker events. Only the original manual turn envelope.
/**
 * Detached exact-source Right Side valves-only adapter, v2. Host-owned AR lifecycle
 * only. No camera, fetch, XR, UI, locator or publish code in this module.
 */
export const RIGHT_SCANNER_PINS_SHA='9209c0ebb46d68a4f1df3cfd6b49b144db99143c9ae987073008e7944449d697';
const LIVE='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
const RAW_DONOR='1a0eed4ea649ea99fe7091a13f42a11737d1657d9b8525c3bace186801746206';
const little=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;
const fail=(msg)=>{throw Error(msg);};
const same=(p,q)=>p.length===q.length&&p.every((v,i)=>Object.is(v,q[i]));
const near=(p,q,e)=>p.length===q.length&&p.every((v,i)=>Number.isFinite(v)&&Math.abs(v-q[i])<=e);
function bytes(v){if(v instanceof ArrayBuffer)return new Uint8Array(v);if(ArrayBuffer.isView(v))return new Uint8Array(v.buffer,v.byteOffset,v.byteLength);fail('Missing verified bytes');}
async function sha(v){return [...new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',bytes(v)))].map(q=>q.toString(16).padStart(2,'0')).join('');}
async function checkBytes(v,d,size,who){const a=bytes(v);if(a.byteLength!==size||await sha(a)!==d)fail('Pin mismatch: '+who);return a;}
function attrCanonical(a){
 const n=a.count*a.itemSize, result=new Float32Array(n);
 if(a.normalized||!((a.array instanceof Float32Array)||(a.isInterleavedBufferAttribute&&a.data.array instanceof Float32Array)))fail('Unsupported source attribute sampler');
 for(let i=0;i<a.count;i++)for(let q=0;q<a.itemSize;q++)result[i*a.itemSize+q]=a.isInterleavedBufferAttribute?a.data.array[i*a.data.stride+a.offset+q]:a.array[i*a.itemSize+q];
 return result;
}
function indexCanonical(a){
 if(!a||a.itemSize!==1||a.normalized||![Uint8Array,Uint16Array,Uint32Array].some(T=>a.array instanceof T))fail('Unsupported source index sampler');
 return Uint32Array.from(a.array);
}
function faces(idx,p){
 const on=new Uint8Array(idx.length/3);
 let last=0;
 for(const q of p.faceRanges){
  if(q.length!==2||!q.every(Number.isSafeInteger)||q[0]<last||q[1]<=q[0]||q[1]>on.length)fail('Corrupt moving face partition');
  on.fill(1,q[0],q[1]);last=q[1];
 }
 const move=new Uint32Array(p.movingTriangleCount*3),stay=new Uint32Array(p.staticTriangleCount*3);
 let m=0,s=0;
 for(let i=0;i<on.length;i++)for(let k=0;k<3;k++)if(on[i])move[m++]=idx[i*3+k];else stay[s++]=idx[i*3+k];
 if(m!==move.length||s!==stay.length||(m+s)!==idx.length)fail('Corrupt face partition count');
 return {move,stay};
}
function sourceBody(n){return n.isMesh?[n]:n.children.filter(x=>x.isMesh);}
// Never update an original node matrix: stock gears are read-only, including
// during bind and rollback. The scanner owns source scene/world updates.
function getLocal(T,o){return o.matrixAutoUpdate?new T.Matrix4().compose(o.position,o.quaternion,o.scale):o.matrix;}
const GEAR_IDS=Object.freeze(['n0','n1','n5655/i0','n5655/i1','n5655/i2','n5655/i3']);
function noSubsetGeometry(g,T,a){
 const v=g.clone();
 v.setIndex(new T.BufferAttribute(a,1,false));v.clearGroups();v.setDrawRange(0,a.length);
 return v;
}
export async function prepareRightCameraFreeValvesOnly(opt){
 if(opt?.scope!=='camera-free-review'||typeof opt?.current!=='function'||!opt?.signal)fail('Detached review authority only');
 const T=opt?.THREE,loaded=opt?.gltf,root=opt?.receiver;
 if(!T?.Group||!T?.Matrix4||!T?.Mesh||!little||!loaded?.parser?.getDependency||!root?.isObject3D||loaded.scene!==root||!root.parent)fail('Exact full scanner receiver and its real mounting parent required');
 const manifest=bytes(opt.manifestBytes);if(await sha(manifest)!==RIGHT_SCANNER_PINS_SHA)fail('Unverified mechanical partition manifest');
 const book=JSON.parse(new TextDecoder().decode(manifest)),pin=book.identity;
 if(book.version!==2||pin.receiverSHA!==LIVE||pin.historicalDonorSHA!==RAW_DONOR||pin.wallKey!=='right-wall'||pin.wallId!==2||pin.targetName!=='steampunk-right-wall-candidate')fail('Wrong Right Side protocol');
 if(opt.receiverUrl!==pin.receiverUrl)fail('Wrong preview receiver URL');
 const got=await checkBytes(opt.receiverBytes,pin.receiverSHA,pin.receiverBytes,'full receiver glTF');
 const raw=JSON.parse(new TextDecoder().decode(got)),p=loaded.parser,mountParent=root.parent;
 if(!p.json||raw.scene!==pin.receiverScene||p.json.scene!==pin.receiverScene||!same(p.json.scenes[pin.receiverScene]?.nodes??[],raw.scenes[pin.receiverScene].nodes))fail('Wrong assembled scanner scene');
 await Promise.all(pin.sidecars.map(async q=>checkBytes(await p.getDependency('buffer',q.index),q.decodedSHA,q.decodedBytes,'decoded geometry buffer '+q.index)));
 const checked=await Promise.all(raw.scenes[pin.receiverScene].nodes.map(async i=>[i,await p.getDependency('node',i)]));
 if(root.parent!==mountParent||checked.some(([i,n])=>!n?.isObject3D||n.parent!==root||raw.nodes[i].mesh!==p.json.nodes[i]?.mesh)||new Set(checked.map(r=>r[1])).size!==76)fail('Full live scene membership changed');
 const byIndex=new Map(checked),guards=new Map();
 for(const r of book.nodes){
  const n=byIndex.get(r.sourceNode),stock=raw.nodes[r.sourceNode];
  if(!n||!n.visible||stock.mesh!==r.sourceMesh||stock.name!==r.sourceName||!near(getLocal(T,n).elements,r.restMatrix,2e-7))fail('Selected source identity/pivot mismatch n'+r.sourceNode);
  const clean=T.PropertyBinding?.sanitizeNodeName?.(r.sourceName);
  if(!clean||n.name!==clean)fail('Selected source name mismatch n'+r.sourceNode+' ('+n.name+')');
  const m=p.associations?.get(n);if(m?.meshes!==undefined&&m.meshes!==r.sourceMesh)fail('Wrong source mesh association n'+r.sourceNode);
  const list=sourceBody(n);
  if(list.length!==r.primitiveCount||(!n.isMesh&&(list.length!==n.children.length||list.some(q=>q.parent!==n))))fail('Primitive layout mismatch n'+r.sourceNode);
  const prim=[];
  for(let i=0;i<list.length;i++){
   const mesh=list[i],proof=r.primitives[i],g=mesh.geometry,ass=p.associations?.get(mesh);
   if(!mesh.visible||!g?.isBufferGeometry||Array.isArray(mesh.material)||mesh.material?.name!==proof.sourceMaterialName)fail('Wrong source material/geometry n'+r.sourceNode+'/'+i);
   if(ass?.primitives!==undefined&&ass.primitives!==i)fail('Wrong source primitive association');
   if(n!==mesh&&!near(getLocal(T,mesh).elements,new T.Matrix4().elements,1e-8))fail('Unexpected child pose in valve group');
   if(g.drawRange.start!==0||g.drawRange.count<proof.indexedCount||g.groups.length>1||(g.groups.length===1&&(g.groups[0].start!==0||g.groups[0].count!==proof.indexedCount)))fail('Unexpected draw range');
   const idx=indexCanonical(g.index);
   if(idx.length!==proof.indexedCount||await sha(idx)!==proof.indexSHA32le)fail('Source triangle order changed n'+r.sourceNode+'/'+i);
   if(!same(Object.keys(g.attributes).sort(),Object.keys(proof.attributes).sort()))fail('Source vertex stream layout changed');
   for(const [key,v] of Object.entries(proof.attributes)){
    const attribute=g.getAttribute(key);
    if(!attribute||attribute.itemSize!==v.itemSize||attribute.count!==v.count||await sha(attrCanonical(attribute))!==v.shaFloat32LE)fail('Source vertex bytes changed: '+r.sourceNode+'/'+i+'/'+key);
   }
   let split=null;
   if(proof.motionPartition){
     split=faces(idx,proof.motionPartition);
     if(await sha(split.move)!==proof.motionPartition.movingIndexSHA32le||await sha(split.stay)!==proof.motionPartition.staticIndexSHA32le)fail('Exact moving or static complement changed');
   }
   const streams=[g.index,...Object.values(g.attributes)].map(a=>[a,a.isInterleavedBufferAttribute?a.data.version:a.version]);
   prim.push({mesh,material:mesh.material,g,split,streams,local:getLocal(T,mesh).clone(),expectedParent:mesh.parent});
  }
  const rec={n,base:getLocal(T,n).clone(),auto:n.matrixAutoUpdate,vis:n.visible,prim,instance:null};
  if(r.translation){
   if(!n.isInstancedMesh||n.count!==4||n.instanceMatrix.count!==4||n.instanceMatrix.itemSize!==16||!(n.instanceMatrix.array instanceof Float32Array)||n.instanceColor)fail('Expected four exact gear instances');
   const mat=new T.Matrix4();
   for(let i=0;i<4;i++){
    n.getMatrixAt(i,mat);
    if(!same(mat.elements,Float32Array.from(new T.Matrix4().makeTranslation(...r.translation[i]).elements)))fail('Changed stock gear instance pivot');
   }
   rec.instance={attribute:n.instanceMatrix,version:n.instanceMatrix.version,byteCopy:bytes(n.instanceMatrix.array).slice()};
  }else if(n.isInstancedMesh)fail('Unexpected instanced valve or gear');
  guards.set(r.sourceNode,rec);
 }
 if(root.parent!==mountParent)fail('Scanner parent swapped during verification');
 const held=book.heldGearOccurrences.map(q=>'n'+q.sourceNode+(q.sourceInstance===null?'':'/i'+q.sourceInstance));
 const V=book.valveRoles.slice().sort((a,b)=>b.sign-a.sign);
 if(!same(held,GEAR_IDS)||!same([...guards.keys()],[0,1,5655,49,5630])||V.length!==2||
  V[0].side!=='right'||V[0].sourceNode!==5630||V[1].side!=='left'||V[1].sourceNode!==49)fail('Wrong valves-only role ledger');
 const motion=new Map(V.map(q=>[q.sourceNode,guards.get(q.sourceNode)])); // Only these may be hidden/cloned.
 for(const [id,g] of guards)if(g.prim.some(p=>!!p.split!==motion.has(id)))fail('Unexpected source motion partition');
 let token=null, tracked=null, lastSeq=-1, lastEventAt=-Infinity, lastSignal=-Infinity, lastTime=-Infinity,
  first=null, shots=0, stopped=false, mounted=false, hidden=false, reduced=false, visuals=[];
 const phase=[0,0], manual=[-Infinity,-Infinity], auto=[3.4,7.5];
 function descriptorMatches(ev){
  return ev?.wallKey===pin.wallKey&&ev?.wallId===pin.wallId&&ev?.mode==='ar'&&ev?.receiver===root&&ev?.receiverSHA===pin.receiverSHA;
 }
 function pinnedTree(){
  if(root.parent!==mountParent)return false;
  for(const [id,o] of guards){
   if(o.n.parent!==root||o.n.matrixAutoUpdate!==o.auto||
      o.n.visible!==(motion.has(id)&&mounted?false:o.vis)||!same(getLocal(T,o.n).elements,o.base.elements))return false;
   for(const q of o.prim){
    if(q.mesh.parent!==q.expectedParent||q.mesh.material!==q.material||q.mesh.geometry!==q.g||
       (q.mesh!==o.n&&(!q.mesh.visible||!same(getLocal(T,q.mesh).elements,q.local.elements))))return false;
    const refs=[q.g.index,...Object.values(q.g.attributes)];
    if(refs.length!==q.streams.length||q.streams.some(([a,v],i)=>refs[i]!==a||(a.isInterleavedBufferAttribute?a.data.version:a.version)!==v))return false;
   }
   if(o.instance&&(o.n.instanceMatrix!==o.instance.attribute||o.n.count!==4||o.n.instanceColor||
      o.instance.attribute.version!==o.instance.version||!same(bytes(o.instance.attribute.array),o.instance.byteCopy)))return false;
  }
  return true;
 }
 function stopPose(){
  if(mounted){
   for(const o of motion.values())o.n.visible=o.vis;
   for(const q of visuals){q.group.removeFromParent();for(const g of q.geos)g.dispose();}
   visuals=[];
  }
  mounted=false;first=null;lastTime=-Infinity;
  for(let i=0;i<2;i++){phase[i]=0;manual[i]=-Infinity;auto[i]=i===0?3.4:7.5;}
 }
 function suspend(){stopPose();tracked=null;lastSignal=-Infinity;}
 function clearSession(){suspend();token=null;lastSeq=-1;lastEventAt=-Infinity;}
 function admission(s,reliable=true){
   return token===s&&s!==null&&!stopped&&!hidden&&!reduced&&pinnedTree()&&(!reliable||tracked!==null);
 }
 function install(){
  if(mounted)return;
  mounted=true;  // makes rollback transactional even if a source clone fails.
  try{
   for(const row of V){
    const source=motion.get(row.sourceNode), group=new T.Group(),wheel=new T.Group(),body=new T.Group(),geos=[];
    visuals.push({group,wheel,body,geos,row});
    group.name='__rightValvesOnlyV2_'+row.side;group.matrixAutoUpdate=false;group.matrix.copy(source.base);
    group.matrixWorldNeedsUpdate=true;group.layers.mask=source.n.layers.mask;
    group.add(wheel,body);wheel.matrixAutoUpdate=false;
    for(const part of source.prim){
     if(!part.split)fail('Missing witnessed moving/stock complement');
     for(const [subset,parent] of [[part.split.move,wheel],[part.split.stay,body]]){
      if(!subset.length)continue;
      const z=noSubsetGeometry(part.g,T,subset),o=new T.Mesh(z,part.material);
      geos.push(z);o.matrixAutoUpdate=false;
      if(part.mesh!==source.n)o.matrix.copy(part.local);
      o.castShadow=part.mesh.castShadow;o.receiveShadow=part.mesh.receiveShadow;
      o.frustumCulled=part.mesh.frustumCulled;o.renderOrder=part.mesh.renderOrder;o.layers.mask=part.mesh.layers.mask;
      parent.add(o);
     }
    }
    source.n.visible=false;root.add(group);
   }
  }catch(x){suspend();throw x;}
 }

 let reviewStart=null, reviewLast=null;
 const ready=()=>opt.current()===true&&!opt.signal.aborted&&pinnedTree();
 function stop(){stopPose();reviewStart=null;reviewLast=null;}
 return Object.freeze({
   play(){if(!ready())return false;stop();install();return true;},
   paint(now){
     if(!mounted)return false;
     if(!ready()||!Number.isFinite(now)||(reviewLast!==null&&now<reviewLast)){stop();return true;}
     reviewStart??=now;reviewLast=now;const age=(now-reviewStart)/1000;
     if(age>=2.4){stop();return true;}
     const f=Math.pow(Math.sin(age/2.4*Math.PI),2);
     for(const v of visuals){v.wheel.matrix.makeRotationAxis(new T.Vector3(...v.row.axis),v.row.sign*Math.PI*.56*f);v.wheel.matrixWorldNeedsUpdate=true;v.group.updateMatrixWorld(true);}
     return true;
   }, stop,dispose:stop
 });
}

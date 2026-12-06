export const STOCK='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
export const TRIAL='387326f96cf2e6f09a35e349f586b9ef0da04f5b7b568dfa8c1eab3b2574071d';
const C=68400;
const H=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
const ok=(b,m)=>{if(!b)throw Error(m)};
const eq=(a,b)=>a.length===b.length&&b.every((v,i)=>Object.is(v,a[i]));
const meshes=o=>{const a=[];o.traverse(n=>{if(n.isMesh)a.push(n);});return a;};
function cleanup(d){const a=new Set();for(const o of meshes(d.scene)){a.add(o.geometry);for(const m of [].concat(o.material)){a.add(m);for(const t of Object.values(m))if(t?.isTexture)a.add(t);}}for(const x of a)x.dispose();}
const cornerBytes=(indices,attr,dims)=>{const a=new Float32Array(C*dims);for(let i=0;i<C;i++)for(let j=0;j<dims;j++)a[i*dims+j]=attr[['getX','getY','getZ'][j]](indices.getX(i));return a;};
function snapshot(leaf){return [leaf,leaf.geometry,leaf.material,leaf.parent,leaf.visible,leaf.matrixWorld.elements.slice(),leaf.isInstancedMesh?leaf.instanceMatrix.array.slice():null];}
const matches=([o,g,m,p,v,w,i])=>o.geometry===g&&o.material===m&&o.parent===p&&o.visible===v&&eq(o.matrixWorld.elements,w)&&(!i||eq(o.instanceMatrix.array,i));
const slots=['map','roughnessMap','metalnessMap'];
const textureState=(t)=>t&&Object.freeze({source:t.source,shape:[t.channel,t.wrapS,t.wrapT,t.minFilter,t.magFilter,t.flipY,t.generateMipmaps,t.colorSpace,t.anisotropy,t.rotation,t.matrixAutoUpdate,...t.offset.toArray(),...t.repeat.toArray(),...t.center.toArray(),...(t.matrixAutoUpdate?[]:t.matrix.toArray())]});
const noEdit=(t,s)=>t?Boolean(s&&t.source===s.source&&eq(textureState(t).shape,s.shape)):s===null;
const captureMaps=m=>slots.map(key=>[key,m[key]??null,textureState(m[key]??null)]);
const mapsOK=(m,q)=>q.every(([k,t,v])=>(m[k]??null)===t&&noEdit(t,v));
export async function activateRightPipeR2({T,GLTFLoader,loaded,stockBytes,trialBytes,signal}){
 const live=()=>ok(!signal?.aborted,'Right pipe load aborted');live();
 ok(T.REVISION==='158'&&loaded?.parser&&loaded?.scene&&trialBytes.byteLength===1371316&&await H(stockBytes)===STOCK&&await H(trialBytes)===TRIAL,'Right exact desktop asset/stock gate');
 const j=JSON.parse(new TextDecoder().decode(stockBytes)),m=j.meshes[19],r=j.nodes[4525],p=m.primitives[0];live();
 ok(j.scenes[j.scene??0].nodes.includes(4525)&&r.mesh===19&&r.name==='capture_Pipe-30mm.027'&&m.primitives.length===1&&m.extras.source_reference_sha256==='c36aa98c142c0170c9d44b855ac05ad5d3aaa20363748c5c234227975badb6d6'&&p.indices===78&&p.attributes.POSITION===76&&p.attributes.NORMAL===77&&!('TEXCOORD_0' in p.attributes)&&p.material===0,'Exact Right source node/primitive');
 const root=loaded.scene;root.updateMatrixWorld(true);
 const host=await loaded.parser.getDependency('node',4525), scope=meshes(host),all=meshes(root);
 ok(scope.length===1&&all.includes(scope[0])&&!scope[0].isInstancedMesh,'Right unique render object'); const [leaf]=scope;const before=snapshot(leaf),[oldG,oldM]=before.slice(1,3);
 ok(oldG.index?.count===C&&oldG.attributes.position&&oldG.attributes.normal&&oldM.map&&oldM.opacity===1&&!oldM.transparent,'Existing scoped R6 base required for rollback');
 const donor=await new GLTFLoader().parseAsync(trialBytes,'');
 try{
  live();
  const q=donor.parser.json, q0=q.nodes[0], qp=q.meshes[0].primitives[0], material=q.materials[0].pbrMetallicRoughness;
  ok(q.nodes.length===1&&q.meshes.length===1&&q.meshes[0].primitives.length===1&&q0.extras.sourceNode===4525&&eq(q0.matrix,r.matrix)&&qp.attributes.TEXCOORD_0===2&&qp.attributes.TEXCOORD_1===3&&material.baseColorTexture.texCoord===1&&material.metallicRoughnessTexture.texCoord===1,'Source placement and independent UV bind');
  const candidate=meshes(donor.scene);ok(candidate.length===1,'Donor unique render object');const g=candidate[0].geometry, mm=candidate[0].material;
  ok(g.index.count===C&&g.attributes.uv&&g.attributes.uv1&&mm.map?.channel===1&&mm.roughnessMap?.channel===1&&mm.metalnessMap?.channel===1&&mm.map.colorSpace===T.SRGBColorSpace&&!mm.normalMap&&!mm.aoMap,'Only Base and RM on baked UV1');
  ok([mm.map,mm.roughnessMap,mm.metalnessMap].every(t=>t.wrapS===T.ClampToEdgeWrapping&&t.wrapT===T.ClampToEdgeWrapping&&t.magFilter===T.LinearFilter&&t.minFilter===T.LinearMipmapLinearFilter&&!t.flipY),'Exact original sampler');
  for(const [attr,k,h] of [['position',3,'90aa49b48f76c82e455c73d605b963dbcf8301b4a47b8553637476cc571cfbbf'],['normal',3,'6fe5fa8267f99e2bc4583d88ff2b961da5ff9baf38d0706791ba18f3ccde11e1']]){
   ok(await H(cornerBytes(g.index,g.attributes[attr],k))===h&&await H(cornerBytes(oldG.index,oldG.attributes[attr],k))===h,'Exact ordered original and donor '+attr);
  }
  for(const [attr,h] of [['uv','4c38df1267ac6aa613c0a8cf633f88bef40207e96a0b880155e75aaafa8141e1'],['uv1','a5588ce27151621dce8b0cd8568d22fbe62e3b0773a539747c42e0ee24030cd5']])ok(await H(cornerBytes(g.index,g.attributes[attr],2))===h,'Independent '+attr+' corner pin');
  live();
  const neighbor=all.find(o=>o!==leaf&&o.material?.map&&!Array.isArray(o.material));
  ok(neighbor,'Expected protected mapped Right solid');
  const oldMaps=captureMaps(oldM),donorMaps=captureMaps(mm),neighborMaps=captureMaps(neighbor.material),neighborMat=neighbor.material;
  const textureReadback=()=>({active:enabled?'r2':'prior',current:slots.map(k=>({slot:k,mapId:leaf.material[k]?.uuid??null,sourceId:leaf.material[k]?.source?.uuid??null,texture:leaf.material[k]?textureState(leaf.material[k]).shape:null})),protected:slots.map(k=>({slot:k,mapId:neighbor.material[k]?.uuid??null,sourceId:neighbor.material[k]?.source?.uuid??null,texture:neighbor.material[k]?textureState(neighbor.material[k]).shape:null})),unchangedReferences:mapsOK(oldM,oldMaps)&&mapsOK(mm,donorMaps)&&neighbor.material===neighborMat&&mapsOK(neighbor.material,neighborMaps)});
  let enabled=false,closed=false;
  const verify=()=>leaf.geometry===(enabled?g:oldG)&&leaf.material===(enabled?mm:oldM)&&leaf.parent===before[3]&&leaf.visible===before[4]&&eq(leaf.matrixWorld.elements,before[5])&&textureReadback().unchangedReferences;
  function set(on){
   if(closed||!verify())throw Error('Right pipe scope drift '+JSON.stringify({closed,enabled,geometry:leaf.geometry===(enabled?g:oldG),material:leaf.material===(enabled?mm:oldM),parent:leaf.parent===before[3],visible:leaf.visible===before[4],world:eq(leaf.matrixWorld.elements,before[5]),priorMaps:mapsOK(oldM,oldMaps),donorMaps:mapsOK(mm,donorMaps),protectedMaps:mapsOK(neighbor.material,neighborMaps)}));
   const unaffected=all.filter(o=>o!==leaf).map(snapshot);
   leaf.geometry=on?g:oldG;leaf.material=on?mm:oldM;enabled=on;
   ok(verify()&&unaffected.every(matches),'Unrelated Right mesh/material/pivot touched');
  }
  return {scope:[4525,19,0],uvChannels:[0,1],textureReadback,leaf,verify,set,dispose(){if(!closed){if(leaf.geometry===g&&leaf.material===mm){leaf.geometry=oldG;leaf.material=oldM;}closed=true;cleanup(donor);}}};
 }catch(e){cleanup(donor);throw e;}
}
export async function mountRightPipeReview({T,GLTFLoader,gltf,data,assetsURL='./right-r2/right-pipe-n4525-r2.glb',signal,pinChecked,draw,renderer,scene,camera,current}){
 const trialBytes=await pinChecked(assetsURL,signal,1371316,TRIAL);
 ok(current(),'Right stale build before scoped apply');
 // This is the live loader handoff; fixture exercises this exact wrapper.
 const layer=await activateRightPipeR2({T,GLTFLoader,loaded:gltf,stockBytes:data,trialBytes,signal});
 let valid=false;
 try{
  ok(current(),'Right stale build after scoped apply');
  const before=draw();layer.set(true);const after=draw();
  ok(before.calls===after.calls&&before.triangles===after.triangles&&layer.verify(),'Right pipe pilot changed draw/triangle count');
  valid=true;
 }finally{if(!valid)layer.dispose();}
 return {
  scope:layer.scope,uvChannels:layer.uvChannels,textureReadback:layer.textureReadback,dispose:()=>layer.dispose(),
  set(on){ok(current(),'Right stale screenshot');layer.set(on===true);return draw();},
  capture({on=false,pose='current',mask=null}={}){
   ok(current(),'Right stale screenshot');
   ok(!(window.parent!==window&&window.parent.__previewEffectsStatus?.().mounted),'Disarm effects first');
   layer.set(on===true);
   const cam=camera.clone();
   if(pose!=='current'){
    const box=new T.Box3().setFromObject(layer.leaf,true),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),a=(pose==='oblique'?new T.Vector3(.44,.11,1):new T.Vector3(0,0,1)).normalize();
    const d=Math.max(size.x/cam.aspect,size.y)*.85/Math.tan(T.MathUtils.degToRad(cam.fov/2))+size.z*.7;
    cam.position.copy(center).addScaledVector(a,d);cam.near=Math.min(camera.near,d*.004);cam.far=Math.max(camera.far,d*5);cam.lookAt(center);cam.updateProjectionMatrix();
   }
   cam.updateMatrixWorld();
   const prior=layer.leaf.material,temp=mask===null?null:new T.MeshBasicMaterial({color:mask?0xffffff:0,toneMapped:false,side:prior.side,depthTest:prior.depthTest,depthWrite:prior.depthWrite});
   if(temp)layer.leaf.material=temp;
   try{
    renderer.render(scene,cam);
    const gl=renderer.getContext(),w=renderer.domElement.width,h=renderer.domElement.height, pixels=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;const ctx=cv.getContext('2d'),p=ctx.createImageData(w,h);for(let j=0;j<h;j++)p.data.set(pixels.subarray(j*w*4,(j+1)*w*4),(h-1-j)*w*4);ctx.putImageData(p,0,0);
    return {png:cv.toDataURL('image/png'),stats:{calls:renderer.info.render.calls,tris:renderer.info.render.triangles,gl:gl.getError()},projection:cam.projectionMatrix.toArray(),world:cam.matrixWorld.toArray(),w,h};
   }finally{if(temp){layer.leaf.material=prior;temp.dispose();}ok(layer.verify(),'Protected pipe scope changed');}
  }
 };
}

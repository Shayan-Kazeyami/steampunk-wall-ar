const PIN='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
const NODES=[24,26,27,28], TARGET=[26,27,28], PRIM=0;
const hash=async a=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',a))].map(x=>x.toString(16).padStart(2,'0')).join('');
const ok=(a,m)=>{if(!a)throw Error(m);};
const STREAMS=Object.freeze({
 position:['04ae6137d507b0262e8385880baa2e2ea98a5356e873667d5f50ae86e2a03b1c',433740,3],
 normal:['67eeb255bce3c9258ab4412fe3ae4bf628ef8220e15d1f2175275061bb8c5a08',433740,3],
 uv:['6a9d1c75efab3a691cfee998cbb2d9b8ffded31bdfbd5d9f8805644c39859797',289160,2],
 index:['aaf2193a76ac1ddfa1590d471299d74066b44b8a8234cdd34259cda5884d8927',317592,1],
});
function packed(a,k){
 ok(a&&!a.normalized&&a.itemSize===k,'unexpected Right corner attribute layout');
 if(!a.isInterleavedBufferAttribute)return a.array;
 const {array,stride}=a.data,out=new array.constructor(a.count*k);
 for(let i=0;i<a.count;i++)out.set(array.subarray(i*stride+a.offset,i*stride+a.offset+k),i*k);
 return out;
}
async function sourceStreams(g){
 const entries=await Promise.all(Object.entries(STREAMS).map(async ([n,[pin,bytes,k]])=>{
  const array=packed(n==='index'?g.index:g.getAttribute(n),k);
  ok(array.byteLength===bytes&&(n==='index'?array.constructor===Uint16Array:array.constructor===Float32Array),'Right corner '+n+' type/length');
  const digest=await hash(array);ok(digest===pin,'Right corner '+n+' stream does not match canonical bytes');
  return [n,digest];
 }));
 return Object.freeze(Object.fromEntries(entries));
}
const eq=(a,b)=>a?.length===b?.length&&a.every((v,i)=>Object.is(v,b[i]));
const meshes=o=>{const out=[];o.traverse(a=>{if(a.isMesh)out.push(a);});return out;};
const pose=o=>({geometry:o.geometry,material:o.material,world:o.matrixWorld.elements.slice(),parent:o.parent,visible:o.visible,cast:o.castShadow,receive:o.receiveShadow,count:o.count,instance:o.isInstancedMesh?o.instanceMatrix.array.slice():null});
const matches=(o,x)=>o.geometry===x.geometry&&o.material===x.material&&o.parent===x.parent&&eq(o.matrixWorld.elements,x.world)&&o.castShadow===x.cast&&o.receiveShadow===x.receive&&o.count===x.count&&(!x.instance||eq(o.instanceMatrix.array,x.instance));
function setupSourceMatrix(T,template,rows){
 const n=rows.length;
 const mat=template.material.clone();
 const MV=rows.map(()=>new T.Matrix4()),NW=rows.map(()=>new T.Matrix3()), W=rows.map(()=>new T.Matrix4());
 const strip=s=>s.replace(/#ifdef USE_INSTANCING[\s\S]+?#endif/,'');
 const normal=strip(T.ShaderChunk.defaultnormal_vertex).replaceAll('normalMatrix','mkNorm[gl_InstanceID]').replaceAll('modelViewMatrix','mkMV[gl_InstanceID]');
 const project=strip(T.ShaderChunk.project_vertex).replaceAll('modelViewMatrix','mkMV[gl_InstanceID]');
 const world=strip(T.ShaderChunk.worldpos_vertex).replaceAll('modelMatrix','mkWorld[gl_InstanceID]');
 ok(!normal.includes('instanceMatrix')&&!project.includes('instanceMatrix')&&!world.includes('instanceMatrix'),'r158 shader chunks did not resolve exact source row');
 mat.customProgramCacheKey=()=> 'MK-right-order-exact-r158-m28-p0';
 mat.onBeforeCompile=sh=>{
   sh.uniforms.mkMV={value:MV};sh.uniforms.mkNorm={value:NW};sh.uniforms.mkWorld={value:W};
   const replacements=Object.entries({project_vertex:project,defaultnormal_vertex:normal,worldpos_vertex:world});
   for(const [k,s] of replacements){const t='#include <'+k+'>';ok(sh.vertexShader.split(t).length===2,'expected one '+k);sh.vertexShader=sh.vertexShader.replace(t,s);}
   sh.vertexShader='uniform mat4 mkMV['+n+'];\nuniform mat3 mkNorm['+n+'];\nuniform mat4 mkWorld['+n+'];\n'+sh.vertexShader;
 };
 const inst=new T.InstancedMesh(template.geometry,mat,n);
 inst.onBeforeRender=(_,__,cam)=>{
   for(const [i,p] of rows.entries()){
    MV[i].multiplyMatrices(cam.matrixWorldInverse,p.o.matrixWorld);NW[i].getNormalMatrix(MV[i]);W[i].copy(p.o.matrixWorld);
   }
 };
 return inst;
}
export async function mountRightCornerP0({T,root,gltf,data,renderer,current,ready,signal}){
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info'),dev=ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
 ok(T.REVISION==='158'&&renderer.capabilities.isWebGL2&&await hash(data)===PIN&&current()&&ready()&&!signal.aborted&&root===gltf.scene,'require exact Right source and active original scope');
 const d=JSON.parse(new TextDecoder().decode(data)),r=d.scenes[d.scene??0].nodes;
 ok(!d.animations?.length&&NODES.every(i=>r.includes(i))&&[25,29,30,31].every(i=>r.includes(i))&&[5656,5657].every(i=>!r.includes(i)),'Right scene/rivet restore pin');
 const parts=d.meshes[28].primitives;
 ok(parts.length===2&&parts[0].material===0&&parts[1].material===9,'exact m28 slot source');
 const [idx0,idx1]=await Promise.all(parts.map(q=>gltf.parser.getDependency('accessor',q.indices)));
 root.updateMatrixWorld(true);
 const rows=[],protectedCorners=[];
 for(const [i,k] of NODES.entries()){
  const j=d.nodes[k];
  ok(j.mesh===28&&!j.children?.length&&!j.skin&&!j.extensions&&j.name==='capture_Boundary'+['.007','.009','.010','.011'][i],'specific corner node contract');
  const host=await gltf.parser.getDependency('node',k),leaves=meshes(host),body=leaves.find(o=>o.geometry.index===idx0),panel=leaves.find(o=>o.geometry.index===idx1);
  ok(host.parent===root&&leaves.length===2&&body&&panel&&body.geometry.index.count===52932*3&&panel.geometry.index.count===136*3&&[body,panel].every(o=>o.visible&&!o.isInstancedMesh&&o.matrixWorld.determinant()>0),'exact source body + panel refs');
  protectedCorners.push({id:k,o:panel,slot:1,p:pose(panel)});
  if(TARGET.includes(k))rows.push({id:k,o:body,slot:0,p:pose(body)});
  else protectedCorners.push({id:k,o:body,slot:0,p:pose(body)});
 }
 ok(eq(rows.map(a=>a.id),TARGET)&&rows.length===3&&protectedCorners.length===5&&parts.every(q=>!q.targets),'p0 singleton/secondary safety');
 const template=rows[0].o, unique=protectedCorners.find(x=>x.id===24&&x.slot===0).o;
 ok(unique.material!==template.material&&unique.material.map&&!template.material.map&&template.material.name==='Bronze procedural · source-derived temporary swatch','keep n24 distinct live finish');
 ok(template.material.isMeshStandardMaterial&&!template.material.transparent&&!template.material.alphaTest&&!template.material.transmission&&!template.material.clippingPlanes?.length&&
    !template.geometry.attributes.tangent&&template.geometry.drawRange.start===0&&template.geometry.drawRange.count===Infinity,'no special shader/geometry activity');
 ok(rows.every(p=>p.o.geometry===template.geometry&&p.o.material===template.material&&p.o.onBeforeRender===T.Object3D.prototype.onBeforeRender&&!p.o.customDepthMaterial&&!p.o.customDistanceMaterial&&!p.o.castShadow&&p.o.receiveShadow===template.receiveShadow&&p.o.renderOrder===template.renderOrder&&p.o.layers.mask===template.layers.mask&&p.o.frustumCulled===template.frustumCulled),'one exact same source geometry/material/prototype required');
 const verifiedStreams=await sourceStreams(template.geometry);
 ok(current()&&ready()&&!signal.aborted&&rows.every(p=>matches(p.o,p.p)&&p.o.visible)&&protectedCorners.every(p=>matches(p.o,p.p)&&p.o.visible===p.p.visible),'source changed during readback');
 const inst=setupSourceMatrix(T,template,rows), inv=root.matrixWorld.clone().invert(); 
 inst.name='MK owner Right m28 p0 only';inst.visible=false;
 inst.renderOrder=template.renderOrder;inst.receiveShadow=template.receiveShadow;inst.layers.mask=template.layers.mask;inst.frustumCulled=template.frustumCulled;
 for(const [i,t] of rows.entries())inst.setMatrixAt(i,inv.clone().multiply(t.o.matrixWorld));

 inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();
 const fr=new T.Frustum(),vp=new T.Matrix4(),sphereCenter=new T.Vector3();
 let state=true,closed=false,failed=null,drawn=false,last={active:false,reason:'awaiting first full view'},compiled=false;
 const baseScope=()=>current()&&ready()&&!signal.aborted&&!closed&&root===gltf.scene;
 function sameReference(){return rows.every(t=>matches(t.o,t.p)&&t.o.visible===true)&&protectedCorners.every(t=>matches(t.o,t.p)&&t.o.visible===t.p.visible);}
 function sourceZ(cam){
  const g=template.geometry;if(!g.boundingSphere)g.computeBoundingSphere();
  return sphereCenter.copy(g.boundingSphere.center).applyMatrix4(template.matrixWorld).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix).z;
 }
 function eligible(cam){
  if(!baseScope())return 'Right materials or wall no longer verified';
  if(!renderer.sortObjects||renderer.shadowMap.enabled||renderer.localClippingEnabled||renderer.clippingPlanes?.length||renderer.xr.enabled||renderer.getRenderTarget()!==null||!cam.isPerspectiveCamera)return 'render mode differs from private preview';
  if(!sameReference())return 'Right source identity or transform changed';
  fr.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  if(rows.some(p=>!cam.layers.test(p.o.layers)||(p.o.frustumCulled&&!fr.intersectsObject(p.o))))return 'some corners outside the stock frustum';
  return null;
 }
 function draw(scene,cam){
  const stock=(reason)=>{renderer.render(scene,cam);last={active:false,reason,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles};return last;};
  if(closed||!state||failed)return stock(failed??'owner turned shared corners off');
  // The stock renderer will update both before computing render-list depth. Keep
  // the same order here; nothing in the original hierarchy is edited.
  scene.updateMatrixWorld();if(cam.parent===null)cam.updateMatrixWorld();
  const reason=eligible(cam);if(reason)return stock(reason);
  const z=sourceZ(cam);
  const cmp=(a,b)=>{
   const m1=a.object===inst,m2=b.object===inst;
   return a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||
    (m1?template.material.id:a.material.id)-(m2?template.material.id:b.material.id)||
    (m1?z:a.z)-(m2?z:b.z)||(m1?template.id:a.id)-(m2?template.id:b.id);
  };
  // Attach only during the synchronous draw. Normal root bounds, FX anchor
  // reconciliation, other proof draws and post-draw state see original meshes.
  const old=renderer.debug.onShaderError;
  let shaderFailed=false,err=null;
  try{
   if(!compiled)renderer.debug.onShaderError=(...a)=>{shaderFailed=true;old?.(...a);};
   for(const p of rows)p.o.visible=false;
   root.add(inst);inst.visible=true;
   renderer.setOpaqueSort(cmp);
   renderer.render(scene,cam);
   if(!compiled){const gl=renderer.getContext();if(shaderFailed||gl.getError()||gl.isContextLost())throw Error('Shared Right corner preflight failed');compiled=true;}
   last={active:true,reason:'exact stock source order',draws:renderer.info.render.calls,triangles:renderer.info.render.triangles};drawn=true;
  }catch(e){err=String(e);}
  finally{
   renderer.setOpaqueSort(null);
   root.remove(inst);inst.visible=false;
   for(const p of rows)p.o.visible=true;
   renderer.debug.onShaderError=old;
  }
  if(err){failed=err;return stock(failed);}
  return last;
 }
 return Object.freeze({draw,readback:()=>({enabled:state&&!closed,drawn,failed,last:{...last},streams:verifiedStreams,prototype:'m28/p0',nodes:[...TARGET],protectedCorners:protectedCorners.map(q=>[q.id,q.slot]),source:PIN,
                        originalsRestored:!inst.parent&&sameReference(),renderer:dev??null,compiled}),
  set(on){if(closed||!current())throw Error('Wrong active Right review');if(on===true&&(!baseScope()||failed))throw Error(failed??'Prior material scopes lost');state=on===true;return state;},
  dispose(){if(closed)return;closed=true;state=false; if(inst.parent)inst.parent.remove(inst);inst.dispose();inst.material.dispose();}});
}

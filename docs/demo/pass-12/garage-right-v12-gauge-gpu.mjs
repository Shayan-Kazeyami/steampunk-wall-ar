// Garage Right V12. Exact same source C150 housings; true HW GPU instance draw, original UV1 per seat.
export const modelSHA='2bc7b6f2426732c8180572ca95145aaea0d03d596301d77772b2236c3b7a66bb';
const pin={
 index:'e8248901554ceb54f6eaad7d45720fa784bf8517bef620e61c845fc56d053b2b',
 position:'cac9f49d15c9b5ebff250bad64d069f8eb59f31aed34892944d406da0ee87c0e',
 normal:'a65650b2f59f0c9115b40bf6bdeedcf5e606a039c633c3cbf627ea39fadd4c9d',
 tangent:'3759b114b57952ce518e0026f6aa58698ed09683e143d0b78b8a9042285fd38f',
 uv:'2fd076f5302b90e5f61e91d52516732b4a3c7b376e15cc7e42407baac26a09e2',
 uv1:'a5a6b2c0e86e02358870cd1b3e8d54a7dc1034b54988df7b2d03668f7328f4ea',
 pass09Uv1OtherGauge:'e980f12f46bfd9fbf451e1dfcf81d4414b94810818d4adeb18a09c1d4ad949d1',
};
const ids=[8,9],names=['C150_gauge_housing_019','C150_gauge_housing_020'];
const need=(a,b)=>{if(!a)throw Error('V12 Garage Right GPU pair: '+b);};
const hash=async ba=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',ba))].map(x=>x.toString(16).padStart(2,'0')).join('');
const abc=a=>new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength);
export async function prepareGaugeHousingBatch({T,gltf,root,verifiedHash,renderer,signal}){
 need(T.REVISION==='158'&&verifiedHash===modelSHA&&gltf.scene===root&&renderer.capabilities.isWebGL2,'scope');
 const prior=names.map(n=>root.getObjectByName(n)),[a,b]=prior;
 need(prior.every(o=>o?.isMesh&&o.visible&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.children.length)&&a.parent===b.parent,'original topology');
 need(prior.every((o,i)=>gltf.parser.associations.get(o)?.nodes===ids[i]),'saved node IDs');
 const g=a.geometry, parent=a.parent, ma=a.material,mb=b.material;
 need(g===b.geometry&&g.index.count===10752&&g.getAttribute('position').count===1984&&
   !Object.keys(g.morphAttributes).length&&g.groups.length<=1,'exact Pass09 shared geometry');
 need(ma!==mb&&ma.name==='C150 source gauge housings'&&mb.name===ma.name&&ma.side===T.FrontSide&&ma.isMeshStandardMaterial&&!ma.isMeshPhysicalMaterial&&
  !ma.transparent&&ma.depthWrite&&ma.colorWrite&&ma.opacity===1&&ma.map.channel===1&&ma.normalMap.channel===0&&
  Object.keys(ma).every(k=>!ma[k]?.isTexture||mb[k]===ma[k]),'original optical bindings');
 need(ma.customProgramCacheKey().includes('c152-reduced-rim-neutral-post-srgb-v1')&&mb.customProgramCacheKey().includes('pass09-gauge-second-uv1-v1'),'original rim hooks/seat chart');
 const tags=['renderOrder','castShadow','receiveShadow','frustumCulled','onAfterRender','customDepthMaterial','customDistanceMaterial'];
 need(tags.every(k=>a[k]===b[k])&&a.layers.mask===b.layers.mask&&!a.castShadow,'shared opaque draw policy');
 const exact=await Promise.all(Object.keys(pin).map(k=>hash(abc(k==='index'?g.index:g.getAttribute(k)))));
 signal?.throwIfAborted();
 need(exact.every((x,i)=>x===Object.values(pin)[i]),'decoded stock buffers');
 for(const o of prior)need(o.matrix.determinant()>0,'no mirrored original');
 const newMat=ma.clone(), prev=ma.onBeforeCompile, rim=ma.customProgramCacheKey();
 const model=prior.map(()=>new T.Matrix4()),mv=prior.map(()=>new T.Matrix4()),normal=prior.map(()=>new T.Matrix3());
 const patch=(s,from,to)=>{need(s.vertexShader.split(from).length===2,'shader slot '+from);s.vertexShader=s.vertexShader.replace(from,to);};
 newMat.onBeforeCompile=(s,r)=>{
  prev.call(ma,s,r);
  Object.assign(s.uniforms,{grModel:{value:model},grMV:{value:mv},grNormal:{value:normal}});
  s.vertexShader='uniform mat4 grModel[2];\nuniform mat4 grMV[2];\nuniform mat3 grNormal[2];\n'+
    '#undef USE_INSTANCING\n#define modelMatrix grModel[gl_InstanceID]\n#define modelViewMatrix grMV[gl_InstanceID]\n#define normalMatrix grNormal[gl_InstanceID]\n'+s.vertexShader;
  patch(s,'#include <common>','#include <common>\nattribute vec2 pass09Uv1OtherGauge;');
  patch(s,'#include <uv_vertex>','vec2 grSeatUV1=(gl_InstanceID==0)?uv1:pass09Uv1OtherGauge;\n#define uv1 grSeatUV1\n#include <uv_vertex>\n#undef uv1');
 };
 newMat.customProgramCacheKey=()=>rim+'|gr-v12-exact-gauge-matrices-and-per-instance-uv1';
 const mesh=new T.InstancedMesh(g,newMat,2);
 mesh.name='Garage Right V12 two C150 gauge housings';
 for(const k of ['renderOrder','castShadow','receiveShadow'])mesh[k]=a[k];
 mesh.layers.mask=a.layers.mask;mesh.frustumCulled=false;
 prior.forEach((o,i)=>mesh.setMatrixAt(i,o.matrix));mesh.instanceMatrix.needsUpdate=true;
 mesh.onBeforeRender=function(...args){
  const camera=args[2];
  a.onBeforeRender.apply(a,args);
  prior.forEach((o,i)=>{o.updateWorldMatrix(true,false);model[i].copy(o.matrixWorld);mv[i].multiplyMatrices(camera.matrixWorldInverse,model[i]);normal[i].getNormalMatrix(mv[i]);});
 };
 let enabled=false,disposed=false;
 function set(on){
  need(!disposed&&a.parent===parent&&b.parent===parent&&a.geometry===g&&b.geometry===g&&a.material===ma&&b.material===mb,'object ownership');
  if(!!on!==enabled){
   if(on){parent.add(mesh);prior.forEach(o=>o.visible=false);}
   else {mesh.removeFromParent();prior.forEach(o=>o.visible=true);}
   enabled=!!on;
  }
  return state();
 }
 function state(){return {family:'GR-C150',enabled,sourceSeats:2,sharedGeometry:true,sourceIndexCount:10752,perSeatTriangles:3584,
  originalUV1SHA:[pin.uv1,pin.pass09Uv1OtherGauge],retainsOriginalTextureRefs:Object.keys(ma).every(k=>!ma[k]?.isTexture||ma[k]===newMat[k]),
  matrices:prior.map(o=>o.matrixWorld.toArray()),realGPUExpectedDraws:enabled?1:0};}
 return {set,state,dispose(){if(disposed)return;set(false);mesh.dispose();newMat.dispose();disposed=true;}};
}



import cert from './driveway-original-lens-owner-data.mjs';
export {cert};
const expect=(p,why)=>{if(!p)throw new Error('V3 Driveway scope rejected: '+why);};
const sha=async bytes=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function checkedBytes(url,size,pin,signal,fetcher=fetch){
 const u=new URL(url,location.href);expect(u.origin===location.origin,'non-local candidate resource');
 if(signal.aborted)throw signal.reason||new DOMException('Canceled','AbortError');
 const r=await fetcher(u,{signal,cache:'no-store'});
 expect(r.ok,'HTTP '+r.status);
 const b=await r.arrayBuffer();
 expect(b.byteLength===size && await sha(b)===pin,'exact response identity');
 if(signal.aborted)throw signal.reason||new DOMException('Canceled','AbortError');
 return b;
}
export async function verifiedDecoder(url,signal,read=checkedBytes){
 const bytes=await read(url,cert.meshoptBytes,cert.meshoptPin,signal);
 expect(bytes.byteLength===cert.meshoptBytes && await sha(bytes)===cert.meshoptPin,'decoder identity');
 const blob=URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}));
 try{
  const {MeshoptDecoder}=await import(blob);
  expect(MeshoptDecoder?.supported===true,'Meshopt decoder unavailable');
  await MeshoptDecoder.ready;
  if(signal.aborted)throw signal.reason||new DOMException('Canceled','AbortError');
  expect(typeof MeshoptDecoder.decodeGltfBuffer==='function','unknown Meshopt API');
  return MeshoptDecoder;
 }finally{URL.revokeObjectURL(blob);}
}
const stageTag='mkV3DrivewayExactStockLensOwners';
const gainName='mkV3StockLampGain';
const vals=(m,n)=>m.every((x,i)=>x===n[i]);
const sameBox=(a,b)=>a.min.equals(b.min)&&a.max.equals(b.max);
export function prepareStage(T,model){
 expect(model?.isObject3D&&model.userData[stageTag]===undefined,'missing model or ownership already active');
 const ph=cert.lensOwners.map(l=>{
  const matches=[];
  model.traverse(o=>{ if(o.name===l.runtimeName)matches.push(o); });
  expect(matches.length===1,'missing/bad original lens owner '+l.index);
  const o=matches[0];
  expect(!o.isMesh&&!o.children.length&&o.parent===model&&o.visible&&
   vals(o.position.toArray(),l.translation)&&vals(o.quaternion.toArray(),[0,0,0,1])&&vals(o.scale.toArray(),[1,1,1])&&
   o.userData.animation_role==='lamp'&&o.userData.lamp_emission_unmapped===true,'non-exact placeholder '+l.index);
  expect(model.children.indexOf(o)>=0,'unexpected model parent order');
  return o;
 });
 const stageMeshes=[];
 model.traverse(o=>{ if(o.isInstancedMesh&&['Weathered bronze | measured casting','Lens | pale clear single surface','Bulb | warm envelope'].includes(o.material?.name))stageMeshes.push(o);});
 expect(stageMeshes.length===3,'missing or duplicated complete V3 bulkhead');
 const expectedTris=new Map([['Weathered bronze | measured casting',4172],['Lens | pale clear single surface',1996],['Bulb | warm envelope',430]]);
 const matri=new T.Matrix4();
 for(const q of stageMeshes){
  expect(q.count===4&&q.geometry.index?.count===3*expectedTris.get(q.material.name),'portable 4/3 fixture footprint');
  for(let i=0;i<4;i++){
   q.getMatrixAt(i,matri);
   expect(matri.elements.every((x,j)=>Math.abs(x-cert.visibleFixture.matrices[i][j])<2e-7),'exact ordered original V3 fixture placement');
  }
 }
 expect(new Set(stageMeshes.map(o=>o.parent)).size===1,'non-atomic four-fixture owner');
 const bulb=stageMeshes.find(q=>q.material.name===cert.visibleFixture.nativeBulbMaterial);
 expect(bulb.material.isMeshPhysicalMaterial&&bulb.material.emissiveIntensity===cert.visibleFixture.nativeBulbEmissiveStrength&&
       !Array.isArray(bulb.material)&&!bulb.geometry.hasAttribute(gainName),'unexpected V3 artistic bulb material');
 let bulbOwners=0;model.traverse(o=>{if(o.isMesh&&o.material===bulb.material)bulbOwners++;});
 expect(bulbOwners===1,'bulb shader would touch another model part');
 const prior=bulb.material, oldAmp=prior.emissiveIntensity, origCompile=prior.onBeforeCompile, origKey=prior.customProgramCacheKey;
 const gains=new T.InstancedBufferAttribute(new Float32Array(4).fill(1),1);
 const families=cert.lensOwners.map((spec,i)=>{
   const place=ph[i],j=model.children.indexOf(place);
   const geom=new T.BufferGeometry(), [min,max]=spec.exactLoaderEffectBounds;
   // Native interaction tests the original AABB, not a triangle raycast.
   // Empty render index; numeric extrema only retain the existing stock halo and hit geometry bounds.
   geom.setAttribute('position',new T.Float32BufferAttribute([...min,...max],3));
   geom.setDrawRange(0,0);geom.computeBoundingBox();geom.computeBoundingSphere();
   expect(vals(geom.boundingBox.min.toArray(),min)&&vals(geom.boundingBox.max.toArray(),max),'exact proxy bound drift');
   const mat=new T.MeshStandardMaterial({name:'Local non-rendered stock lamp state '+spec.index,emissive:0xffaa60,emissiveIntensity:1.1,
    colorWrite:false,depthWrite:false,side:T.DoubleSide});
   const proxy=new T.Mesh(geom,mat);proxy.position.copy(place.position);proxy.quaternion.copy(place.quaternion);proxy.scale.copy(place.scale);
   proxy.name=place.name;proxy.userData={...place.userData};proxy.visible=place.visible;proxy.layers.disableAll();
   return {place,proxy,mat,geom,j,spec};
 });
 const bounds=new T.Box3().setFromObject(model), shaderFn=function(shader,renderer){
  origCompile.call(this,shader,renderer);
  const v='#include <begin_vertex>', frag='#include <emissivemap_fragment>';
  expect(shader.vertexShader.includes(v)&&shader.fragmentShader.includes(frag),'lamp shader chunks missing');
  shader.vertexShader='attribute float '+gainName+'; varying float mkV3DrivewayGain;\n'+shader.vertexShader.replace(v,v+'\nmkV3DrivewayGain = '+gainName+';');
  shader.fragmentShader='varying float mkV3DrivewayGain;\n'+shader.fragmentShader.replace(frag,frag+'\ntotalEmissiveRadiance *= mkV3DrivewayGain;');
 };
 let placed=false, hooked=false, disposed=false;
 function mountBeforeNativeController(){
  expect(!placed&&!disposed&&model.userData[stageTag]===undefined,'duplicate preparation or stale owner');
  for(const f of families)expect(model.children[f.j]===f.place,'placeholder ownership changed before commit');
  for(const f of families){
    model.children[f.j]=f.proxy;f.proxy.parent=model;f.place.parent=null;
  }
  placed=true;model.userData[stageTag]=true;model.updateWorldMatrix(true,true);
  expect(sameBox(bounds,new T.Box3().setFromObject(model)),'stock virtual hit bounds would change V3 scene fit');
 }
 function enableOptics(){
  expect(placed&&!hooked&&!disposed,'wrong lamp adapter lifecycle');
  for(const f of families){
   const halo=f.proxy.getObjectByName('MachineEffects_LampHalo');
   expect(f.proxy.material!==f.mat&&f.proxy.material?.isMeshStandardMaterial&&f.proxy.material.emissiveIntensity===1.1&&halo?.parent===f.proxy,
    'existing stock controller did not register exact lamp '+f.spec.index);
  }
  bulb.geometry.setAttribute(gainName,gains);prior.onBeforeCompile=shaderFn;
  prior.customProgramCacheKey=()=>origKey.call(prior)+'|driveway-v3-exact-stock-lamp-gain';prior.needsUpdate=true;hooked=true;
  return sync();
 }
 function sync(){
  expect(placed&&hooked&&!disposed&&bulb.material===prior&&prior.emissiveIntensity===oldAmp&&bulb.geometry.getAttribute(gainName)===gains,'scope changed after attach');
  let dirty=false;
  for(let i=0;i<4;i++){
    const o=families[i].proxy, nominal=Number.isFinite(o.userData.lamp_intensity)?o.userData.lamp_intensity:1.1;
    const v=Math.fround(o.material.emissiveIntensity/nominal);
    expect(Number.isFinite(v)&&v>=0&&v<=2,'non-finite/invalid stock original parameter');
    if(v!==gains.getX(i)){gains.setX(i,v);dirty=true;}
  }
  if(dirty)gains.needsUpdate=true;
  return [...gains.array];
 }
 function rollbackBeforeNativeDispose(){
  if(hooked){
   bulb.geometry.deleteAttribute(gainName);prior.onBeforeCompile=origCompile;prior.customProgramCacheKey=origKey;prior.needsUpdate=true;hooked=false;
  }
 }
 function disposeAfterNative(){
  if(disposed)return;
  expect(!hooked,'rollback optical hook before native effects disposal');
  for(const f of families){
   if(placed&&f.proxy.parent===model){
    expect(model.children[f.j]===f.proxy,'foreign model child order mutation');
    model.children[f.j]=f.place;f.place.parent=model;f.proxy.parent=null;
   }
   f.geom.dispose();f.mat.dispose();
  }
  delete model.userData[stageTag];disposed=true;placed=false;
 }
 return {mountBeforeNativeController,enableOptics,sync,rollbackBeforeNativeDispose,disposeAfterNative, bulb,fixtureMeshes:stageMeshes,families,
   opticalState:()=>({placed,hooked,values:[...gains.array],oldAmp})};
}


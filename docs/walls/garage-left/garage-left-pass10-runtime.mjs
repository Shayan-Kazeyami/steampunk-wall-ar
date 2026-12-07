import {mountGarageLeftLightBlink} from './garage-left-compact-panel-blink.mjs';
export const PIN='f39c62a770e4ea31338b2be04748ed80e7d3a2b89cac6b86e2face96246e73c1';
const BYTES=9280768, WALL='garage-left', ROLES=Object.freeze({plastic:82560,Emission:38400,silver:19200,glass:34816,bulb:18944});
const BATCHES=Object.freeze({'GLeft Bolt placements':2976,'GLeft Connector placements':248,'GLeft Chamber placements':4});
const QUALIFIED_PATH='/steampunk-wall-ar/walls/garage-left/pass10-opt-in.html';
const QUALIFIED_SEARCH='?wall=garage-left&pass10-model=1';
const SLOT_REQUIREMENTS=['EXT_mesh_gpu_instancing','EXT_texture_webp','KHR_draco_mesh_compression'];
const req=(v,m)=>{if(!v)throw new Error('Garage Left Pass 10 pre-camera: '+m);};
export function eligibleGarageLeftCompact(input=location){
 return globalThis.isSecureContext===true&&input.origin==='https://shayan-kazeyami.github.io'&&
   input.pathname===QUALIFIED_PATH&&input.search===QUALIFIED_SEARCH&&input.hash==='';
}
const tri=(o)=>(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);
function disposeRoot(root){
 const g=new Set(),m=new Set(),t=new Set();
 root.removeFromParent();
 root.traverse(o=>{if(o.geometry)g.add(o.geometry);for(const a of (Array.isArray(o.material)?o.material:[o.material])){
   if(!a)continue;m.add(a);for(const v of Object.values(a))if(v?.isTexture)t.add(v);
 }});
 for(const q of g)q.dispose();for(const q of m)q.dispose();for(const q of t)q.dispose();
}
async function fetchExactModel(url,signal){
 const response=await fetch(url,{signal});
 req(response.ok,'compact model HTTP '+response.status);
 const b=await response.arrayBuffer();
 req(b.byteLength===BYTES,'compact model byte count changed');
 const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),n=>n.toString(16).padStart(2,'0')).join('');
 req(h===PIN,'compact model SHA-256 changed');
 signal?.throwIfAborted();return b;
}
function validateModel(gltf){
 const {scene,parser}=gltf;
 const required=(parser.json.extensionsRequired??[]).slice().sort();
 req(JSON.stringify(required)===JSON.stringify(SLOT_REQUIREMENTS),'required GLB extensions changed');
 req(gltf.animations.length===0,'unexpected embedded clip');
 const isRole=/^historical_source_material:(.+)$/;
 const lamps=new Map(),registry=new Map(),roles={},gears=[],clock=[],panes=[];
 for(const x of Object.keys(ROLES))roles[x]={count:0,triangles:0};
 let triangles=0,meshes=0;
 scene.traverse(o=>{
  if(o.isMesh){
   meshes++;triangles+=tri(o);
   const r=o.userData.ar_source_subset?.match(isRole)?.[1];
   if(r){
    req(ROLES[r]>0&&!Array.isArray(o.material),'unexpected source lamp role');
    const source=o.userData.ar_source_component;
    req(/^Left bulb\.0(?:3[2-9]|4[0-7])$/.test(source),'unknown original lamp source');
    if(!lamps.has(source))lamps.set(source,new Set());
    req(!lamps.get(source).has(r),'duplicate lamp role');
    lamps.get(source).add(r);roles[r].count++;roles[r].triangles+=tri(o);
   }
   if(o.isInstancedMesh){
    const name=o.name.replaceAll('_',' ');
    req(BATCHES[name]===o.count&&!registry.has(name),'wrong native hardware instancing count');
    registry.set(name,o.count);
   }
   if(o.material?.name==='Garage window source response')panes.push(o);
   const gear=o.name.match(/^GLeft[ _]+gear[ _]+(\d{2})/i);
   if(gear)gears.push([o,Number(gear[1]),o.matrix.clone()]);
  }
  const k=o.name.match(/^Clock[ _]+wheel[ _]+pivot[ _]+(\d{2})$/i);
  if(k&&o.children.length>=2)clock.push([o,Number(k[1]),o.matrix.clone()]);
 });
 req(triangles===640938&&meshes===145&&registry.size===3,'compact authored geometry count changed');
 req(lamps.size===16&&[...lamps.values()].every(x=>x.size===5),'16 complete lamps required');
 for(const [name,total] of Object.entries(ROLES))
  req(roles[name].count===16&&roles[name].triangles===total,'lamp ' + name + ' triangle contract changed');
 req(panes.length===1&&panes[0].geometry.index?.count===96&&panes[0].material.transmission===1&&!panes[0].material.emissiveMap,
  'expected 16 genuine transmissive panes, not baked panel emission');
 req(gears.length===14&&clock.length===9,'exact gear/clock rigs missing');
 return {gears,clock,contract:{triangles,meshes,hardware:Object.fromEntries(registry),sourceLampRoles:roles,sourceLampCount:lamps.size,required}};
}
function compileFrame(sceneEl,group,T){
 const r=sceneEl.renderer,old=r.getRenderTarget();
 req(old===null&&!r.xr?.isPresenting,'native renderer is not in a pre-camera screen pass');
 try {
  group.visible=true;
  const warmScene=new T.Scene();warmScene.environment=sceneEl.object3D.environment;
  warmScene.add(group);
  // This compiles base and transmission-capable materials but does not draw or sample a camera.
  const cohort=r.compile(warmScene,sceneEl.camera);
  group.removeFromParent();
  req(cohort.size>10,'compact shader cohort unavailable');
  return cohort.size;
 } finally {
  group.removeFromParent();group.visible=false;
  if(r.getRenderTarget()!==old)r.setRenderTarget(old);
 }
}
export async function prepareGarageLeftCompactNative({T,sceneEl,environmentUrl,createEnvironmentLighting,signal,
 diagnostic=false,publicBase=new URL('../../demo/pass-09/',import.meta.url)}){
 // Diagnostic entry is camera-free only; it cannot be enabled from the signed host.
 const loopback=['127.0.0.1','localhost','[::1]'].includes(location.hostname);
 req(eligibleGarageLeftCompact()||(diagnostic&&loopback),'opt-in route not admitted');
 req(T?.REVISION==='158'&&sceneEl.renderer?.capabilities.isWebGL2&&typeof createEnvironmentLighting==='function','native renderer or environment provider missing');
 req(publicBase.origin===location.origin,'compact model must stay on the same host');
 const loaderSystem=sceneEl.systems['gltf-model'];
 req(loaderSystem?.getDRACOLoader,'native A-Frame Draco decoder not available');
 const modelURL=new URL('garage-left-f39c62a770.glb',publicBase);
 const data=await fetchExactModel(modelURL.href,signal);
 const gltf=await new T.GLTFLoader().setDRACOLoader(loaderSystem.getDRACOLoader()).parseAsync(data,publicBase.href);
 const model=gltf.scene, group=new T.Group();
 group.name='Garage Left Pass 10 native compact assembly';group.visible=false;group.add(model);
 let proxy,blink,overlay,environment,r38,tracked=false,disposed=false,time=0,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,cohort=null;
 let contract,gears=[],clock=[];
 const rr=new T.Matrix4();
 const neutral=()=>{time=0;for(const [o,,m] of [...gears,...clock]){o.matrixAutoUpdate=false;o.matrix.copy(m);o.matrixWorldNeedsUpdate=true;}};
 const handleReduced=e=>{reduced=e.matches;applyMotionMode();};
 const mq=matchMedia('(prefers-reduced-motion: reduce)');
 function applyMotionMode(){
  blink?.setReducedMotion(reduced);
  const show=tracked&&!reduced&&!document.hidden;
  blink?.setMode(show?'play':'off');
  r38?.setReducedMotion(!show);r38?.setVisible(show);r38?.setEnabled(show);
  if(!show)neutral();
 }
 function dispose(){
  if(disposed)return;disposed=true;tracked=false;mq.removeEventListener('change',handleReduced);
  neutral();group.removeFromParent();overlay?.rollback();blink?.dispose();proxy?.remove();r38?.dispose();
  environment?.dispose();disposeRoot(group);
 }
 try {
  signal?.throwIfAborted();
  ({contract,gears,clock}=validateModel(gltf));
  const [{mountGarageLeftV10},{installGarageLeft09}]=await Promise.all([
   import(/* webpackIgnore:true */ new URL('garage-left-garage-left-optics-private.mjs',publicBase)), 
   import(/* webpackIgnore:true */ new URL('garage-left-09-overlay.mjs',publicBase))]);
  signal?.throwIfAborted();
  overlay=await installGarageLeft09({T,root:model,renderer:sceneEl.renderer,verifiedHash:PIN});
  req(overlay.count===12&&overlay.mask===960&&overlay.returnTriangles===2,'existing clock stud/upper return overlay did not qualify');
  proxy=mountGarageLeftV10({T,gltf,wallId:WALL,verifiedHash:PIN});
  blink=mountGarageLeftLightBlink({T,root:model,renderer:sceneEl.renderer,wallId:WALL,verifiedHash:PIN,nativeCompact:true,mode:'off',reducedMotion:reduced});
  req(blink.readback().boundOriginalEmitterCount===16&&blink.readback().originalReferences,'exact optical source cohort missing');
  const fill=new T.HemisphereLight(0xffe2b7,0x565f69,.45),key=new T.DirectionalLight(0xffd49b,2);
  key.position.set(-.8,1.7,1.5);group.add(fill,key,key.target);
  environment=createEnvironmentLighting({THREE:T,scene:sceneEl.object3D,renderer:sceneEl.renderer,url:environmentUrl,intensity:.8,manageMaterialIntensity:false});
  await environment.ready;signal?.throwIfAborted();
  req(environment.state.status==='ready','original HDR did not load');
  if(diagnostic){
   const engine=await import(/* webpackIgnore:true */ new URL('garage-left-r38.mjs',publicBase));
   r38=engine.createWallEffects({THREE:T,modelRoot:model,wall:WALL,
    assetHash:PIN,profile:engine.draftFXProfiles[WALL],mode:'camera-off-preview',reducedMotion:true});
  }
  // Keep the low-device path lazy without weakening any original C44 prewarm.
  if(navigator.deviceMemory>=4||!navigator.deviceMemory)cohort=compileFrame(sceneEl,group,T);
  mq.addEventListener('change',handleReduced);
  return {
   object3D:group,model,ready:Promise.resolve(true),
   setMatchEnabled(v){req(v===false,'compact branch has no print-color calibration approval');},
   setTracked(v){if(disposed)return;tracked=v===true;group.visible=tracked;blink.syncPanelFrame();applyMotionMode();},
   update(now,delta){
    if(disposed||!tracked)return;
    blink.tick(now,true);if(reduced||document.hidden)return;
    const dt=Math.min(.055,Math.max(0,(Number(delta)||0)/1000));time+=dt;r38?.update(dt);
    for(const [o,i,m] of gears){o.matrix.copy(m).multiply(rr.makeRotationZ(time*(i%2===0?-1:1)*(.33+(i%5)*.073)));o.matrixWorldNeedsUpdate=true;}
    for(const [o,i,m] of clock){o.matrix.copy(m).multiply(rr.makeRotationZ(time*(i%2===0?-1:1)*(.52+(i%3)*.035)));o.matrixWorldNeedsUpdate=true;}
   },
   getDiagnostics(){const o=blink.readback();return {asset:PIN,...contract,
    environment:{...environment.state},tracked,modelVisible:group.visible,
    nativeDraco:true,shaderPrewarmMaterials:cohort,
    motion:{active:tracked&&!reduced&&!document.hidden,time,gears:gears.length,clock:clock.length},
    optics:o,overlays:{clockStuds:overlay.count,upperReturnTriangles:overlay.returnTriangles},r38:r38?.inspect()??{
      mounted:false,reason:'Garage Left exact R38 profile is approved for camera-off review only'}};
   },
   dispose
  };
 } catch(e){dispose();throw e;}
}


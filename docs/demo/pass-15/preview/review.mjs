import {digest,mountExactN3Right} from './side-effects/right-n3-r1-fx.mjs';
import {mountExactN3Amber} from './side-effects/n3-r1-amber-cues.mjs';
const EXPECTED_MANIFEST='f9fb5b64985bf3433a78d457052efa5158871cfa98ca994aca41b8d8844a18c3';
import * as T from 'three';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {DRACOLoader} from './vendor/DRACOLoader.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
const $=id=>document.getElementById(id), stage=$('stage'), choose=$('wall'), button=$('load'), status=$('status');
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=T.SRGBColorSpace;stage.append(renderer.domElement);
const scene=new T.Scene();scene.background=new T.Color('#252a30');const pmrem=new T.PMREMGenerator(renderer);const room=new RoomEnvironment();scene.environment=pmrem.fromScene(room).texture;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight(0xfff4e8,0x637187,1.2));const sun=new T.DirectionalLight(0xffedd7,2);sun.position.set(4,6,7);scene.add(sun);
const camera=new T.PerspectiveCamera(35,1,.01,10000);
const draco=new DRACOLoader().setDecoderPath("./vendor/draco/").setWorkerLimit(2);const loader=new GLTFLoader().setDRACOLoader(draco); let baseDoc, manifestDigest, particle=null, lamps=null, effectOn=false, effectClock=0, effectLast=null; let model=null, center, size, mix, clips=[], running=false, last=null, summary=null;
const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
function setRunning(value){running=Boolean(value && clips.length);last=null;$('play').textContent=running?'Pause motion':'Play motion';$('play').setAttribute('aria-pressed',String(running));}
const effectsButton=$('effects'), effectsStatus=$('effects-status');
function updateEffectsControl(){
  const count=(particle?5:0)+(lamps?lamps.inspect().length:0);
  effectsButton.disabled=count===0||motionPref.matches;
  effectsButton.textContent=effectOn?'Stop effects':'Play effects';
  effectsButton.setAttribute('aria-pressed',String(effectOn));
  effectsStatus.textContent=motionPref.matches&&count?'Effects paused by reduced motion.':count?count+' effects available for this wall.':'No timed effects available for this wall.';
}
function stopEffects(){
  effectOn=false;effectClock=0;effectLast=null;particle?.stop();lamps?.reset();updateEffectsControl();
}
function disposeEffects(){stopEffects();particle?.dispose();lamps?.dispose();particle=lamps=null;updateEffectsControl();}
async function registry(file){
 const response=await fetch(new URL('./side-effects/'+file,import.meta.url));
 if(!response.ok)throw Error('Effect registry unavailable');
 return response.json();
}
async function mountEffects(id,data){
 if(!['left-side','right-side'].includes(id)||manifestDigest!==EXPECTED_MANIFEST) return;
 if(id==='right-side')try{
   particle=await mountExactN3Right(T,data,await registry('right-n3-r1-fx-binding.json'),{manifestDigest});
 }catch(error){console.warn('Particle effects unavailable:',error.message);}
 try{
   lamps=await mountExactN3Amber(data,await registry('n3-r1-amber-cue-receiver-census.json'),{manifestDigest,wall:id});
 }catch(error){console.warn('Lamp effects unavailable:',error.message);}
 updateEffectsControl();
}
effectsButton.onclick=()=>{
 if(effectOn){stopEffects();draw();return;}
 if(!(particle||lamps)||motionPref.matches)return;
 particle?.start();effectOn=true;effectClock=0;effectLast=null;updateEffectsControl();draw();
};
function resetMotion(){setRunning(false);stopEffects();if(mix){mix.stopAllAction();mountClips();mix.update(0);draw();}}
function mountClips(){for(const a of clips){const action=mix.clipAction(a);if(a.name==='DW | Signed n14 stock idle sweep at 24 fps'){action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;}action.play();}}
motionPref.addEventListener('change',e=>{if(e.matches){setRunning(false);stopEffects();draw();}else updateEffectsControl();});
document.addEventListener('visibilitychange',()=>{last=null;if(document.hidden){stopEffects();draw();}});
window.addEventListener('pagehide',()=>{stopEffects();});
function resize(){renderer.setSize(Math.max(stage.clientWidth,1),Math.max(stage.clientHeight,1));camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();}
function draw(){renderer.render(scene,camera);}
function fit(angle){ if(!model)return;resize();const f=Math.tan(T.MathUtils.degToRad(camera.fov/2));const d=0.65*Math.max(size.y/f,size.x/(f*camera.aspect),size.z/f)+size.z*0.5;camera.position.copy(center).add(new T.Vector3(angle ? d*.50:0,angle ? d*.22:0,d));camera.lookAt(center);draw();}
function release(o){const materials=new Set(),textures=new Set(),geometries=new Set();o.traverse(x=>{if(x.geometry)geometries.add(x.geometry);if(x.material)for(const m of [].concat(x.material))materials.add(m);});for(const m of materials){for(const v of Object.values(m))if(v?.isTexture)textures.add(v);m.dispose();}const images=new Set();for(const t of textures){if(t.image?.close)images.add(t.image);t.dispose();}for(const i of images)i.close();for(const g of geometries)g.dispose();}
async function load(){let id=choose.value;button.disabled=choose.disabled=true;disposeEffects();setRunning(false);clips=[];for(const k of ['front','angle','play','reset'])$(k).disabled=true;status.textContent='Loading '+choose.selectedOptions[0].textContent+'…';if(model){mix?.stopAllAction();mix?.uncacheRoot(model);scene.remove(model);release(model);model=null;draw();}
try{if(!baseDoc){const response=await fetch('https://raw.githubusercontent.com/Shayan-Kazeyami/steampunk-wall-ar/46a9828cefd286b7ea0f85d85aabe10401693748/v15-n3-r1/Steampunk-V15.gltf',{cache:'force-cache'});if(!response.ok)throw Error('Manifest unavailable');const bytes=await response.arrayBuffer();manifestDigest=globalThis.crypto?.subtle?await digest(bytes):null;baseDoc=JSON.parse(new TextDecoder().decode(bytes));}const m=structuredClone(baseDoc), active=m.scenes[m.scene||0].nodes.find(i=>m.nodes[i]?.extras?.sourceV15Wall===id);if(active===undefined)throw Error('Missing wall'); const descendants=new Set();(function add(i){if(descendants.has(i))return;descendants.add(i);for(const c of m.nodes[i].children||[])add(c);})(active); m.scenes=[{nodes:[active]}];m.scene=0; m.animations=m.animations.filter(a=>a.channels.every(c=>descendants.has(c.target.node))); const data=await loader.parseAsync(JSON.stringify(m),'https://raw.githubusercontent.com/Shayan-Kazeyami/steampunk-wall-ar/46a9828cefd286b7ea0f85d85aabe10401693748/v15-n3-r1/');model=data.scene;scene.add(model);model.updateMatrixWorld(true);let box=new T.Box3().setFromObject(model);if(box.isEmpty())throw Error('Empty scene');center=box.getCenter(new T.Vector3());size=box.getSize(new T.Vector3());mix=new T.AnimationMixer(model);clips=data.animations.map(a=>{if(a.name!=='DW | Signed n14 stock idle sweep at 24 fps')return a;const c=a.clone();c.tracks[0].shift(-c.tracks[0].times[0]);return c.resetDuration();});mountClips();let tris=0,meshes=0,instances=0;model.traverse(o=>{if(!o.isMesh)return;meshes++;const n=o.isInstancedMesh?o.count:1;if(o.isInstancedMesh)instances+=n;tris+=Math.floor((o.geometry.index?.count??o.geometry.attributes.position.count)/3)*n;});fit(false);summary={id,meshes,instances,tris,animations:data.animations.length,draws:renderer.info.render.calls,bounds:size.toArray()};status.textContent=choose.selectedOptions[0].textContent+' loaded. '+(clips.length ? clips.length+' motion '+(clips.length===1?'clip':'clips')+'.' : 'No animation clip in this export.');$('front').disabled=$('angle').disabled=false;$('play').disabled=$('reset').disabled=!clips.length;setRunning(!motionPref.matches);await mountEffects(id,data);}catch(e){status.textContent='Model failed to load: '+e.message;throw e;}finally{button.disabled=choose.disabled=false;}}
button.onclick=()=>load().catch(console.error);$('front').onclick=()=>fit(false);$('angle').onclick=()=>fit(true);$('play').onclick=()=>{if(!running && clips.length && clips.every(c=>mix.clipAction(c).paused))resetMotion();if(running){stopEffects();draw();}setRunning(!running);};$('reset').onclick=resetMotion;
new ResizeObserver(()=>{resize();draw();}).observe(stage);renderer.setAnimationLoop(t=>{
 let changed=false;
 if(running&&mix&&!document.hidden){
   if(last!==null)mix.update(Math.max(0,Math.min(.25,(t-last)/1000)));
   changed=true;last=t;if(clips.length&&clips.every(c=>mix.clipAction(c).paused))setRunning(false);
 }else last=null;
 if(effectOn&&!document.hidden&&!motionPref.matches){
   if(effectLast!==null)effectClock+=Math.max(0,Math.min(.25,(t-effectLast)/1000));
   effectLast=t;
   try{particle?.tick(effectClock);lamps?.seek(effectClock);}
   catch(error){disposeEffects();effectsStatus.textContent='Effects stopped after a playback error.';console.warn('Effect playback stopped:',error.message);}
   changed=true;
 }
 if(changed)draw();
});
window.previewCheck={load,peek:()=>summary};resize();draw();


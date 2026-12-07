// Only imported by the exact Pass 10 opt-in; uses the signed host's renderer,
 // decoded pose, owned cancellation and onState lifecycle. Never starts a camera.
import {mountDriveway} from '../demo/pass-09/driveway-mount-driveway.mjs';
const PIN=Object.freeze({file:new URL('../demo/pass-09/driveway-968c0416f4.glb',import.meta.url),bytes:7916168,sha:'968c0416f48d9e5ded74a9bd1763463f7d5e43571cf90c2442cf8bcc4dd602e3'});
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
const abortError=()=>new DOMException('Canceled','AbortError');
const fxName='R38 Driveway Sparks and Steam';
function releaseModel(root){
 root?.removeFromParent();
 const g=new Set(),m=new Set(),t=new Set();
 root?.traverse(o=>{if(o.geometry)g.add(o.geometry);for(const item of [].concat(o.material??[]))if(item)m.add(item);});
 for(const item of m)for(const value of Object.values(item))if(value?.isTexture)t.add(value);
 for(const set of [g,m,t])for(const item of set)item.dispose();
}
export async function prepareCompact({THREE:T,sceneEl,signal,onProgress}){
 if(T.REVISION!=='158'||!sceneEl.renderer?.render)throw Error('Unexpected scanner renderer');
 const owns=()=>{if(signal?.aborted)throw abortError();};
 owns();
 const controller=new AbortController();
 const onAbort=()=>controller.abort();
 signal?.addEventListener('abort',onAbort,{once:true});
 const timer=setTimeout(()=>controller.abort(),13000);
 let gltf=null,run=null;
 try{
  const loader=new T.GLTFLoader(),decoder=sceneEl.systems?.['gltf-model']?.getDRACOLoader?.();
  if(!decoder)throw Error('Missing scanner Draco decoder');
  loader.setDRACOLoader(decoder);
  onProgress?.({phase:'download',status:'loading',loadedBytes:0,totalBytes:PIN.bytes});
  const response=await fetch(PIN.file,{signal:controller.signal});
  if(!response.ok)throw Error('Compact asset unavailable');
  const body=await response.arrayBuffer();
  owns();
  if(body.byteLength!==PIN.bytes||await hash(body)!==PIN.sha)throw Error('Compact asset pin mismatch');
  onProgress?.({phase:'download',status:'complete',loadedBytes:PIN.bytes,totalBytes:PIN.bytes});
  onProgress?.({phase:'decode',status:'loading'});
  // Some native Draco worker failures never reject their parent parse promise.
  // Reject on the preparation deadline and free any decoded model that arrives later.
  const decoding=loader.parseAsync(body,new URL('.',PIN.file).href);
  let rejectDecode;
  const decodeCanceled=new Promise((_,reject)=>{rejectDecode=()=>reject(Error('Compact Draco decode canceled or timed out'));});
  controller.signal.addEventListener('abort',rejectDecode,{once:true});
  if(controller.signal.aborted)rejectDecode();
  try{gltf=await Promise.race([decoding,decodeCanceled]);}
  catch(error){decoding.then(late=>releaseModel(late?.scene),()=>{});throw error;}
  finally{controller.signal.removeEventListener('abort',rejectDecode);}
  owns();
  if(controller.signal.aborted)throw Error('Compact preparation timed out');
  run=await mountDriveway({T,gltf,body,mode:'ar'});
  owns();
  if(controller.signal.aborted)throw Error('Compact preparation timed out');
  const ids=[14,22,23,24,25,26,27,28,29,30,31,32];
  const parts=await Promise.all(ids.map(i=>gltf.parser.getDependency('node',i)));
  owns();
  onProgress?.({phase:'decode',status:'complete'});
  return {model:gltf.scene,effects:effects({T,sceneEl,model:gltf.scene,run,ids,parts})};
 }catch(e){
  try{run?.dispose();}finally{releaseModel(gltf?.scene)}
  if(signal?.aborted)throw abortError();
  throw e;
 }finally{clearTimeout(timer);signal?.removeEventListener('abort',onAbort);}
}
function effects({T,sceneEl,model,run,ids,parts}){
 const object3D=new T.Group(),lights=new T.Group();
 object3D.name='Pass10DrivewayCompact';object3D.add(model,lights);object3D.visible=false;
 lights.add(new T.HemisphereLight(0xd7e6ff,0x8b6854,1.65));
 const key=new T.DirectionalLight(0xffd7a2,2);key.position.set(-.6,1.2,1.6);lights.add(key,key.target);
 const fill=new T.DirectionalLight(0xaaccff,.7);fill.position.set(.8,-.2,1.3);lights.add(fill,fill.target);
 const renderer=sceneEl.renderer;
 const renderState={mapping:renderer.toneMapping,exposure:renderer.toneMappingExposure,color:renderer.outputColorSpace};
 let tracked=false,reduced=false,steamEnabled=true,disposed=false,t=0,renderOwned=false;
 function takeRenderer(){
  if(renderOwned)return;
  renderOwned=true;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
  renderer.outputColorSpace=T.SRGBColorSpace;
 }
 function releaseRenderer(){
  if(!renderOwned)return;
  renderOwned=false;renderer.toneMapping=renderState.mapping;renderer.toneMappingExposure=renderState.exposure;
  renderer.outputColorSpace=renderState.color;
 }
 function sync(){
  const live=tracked&&!sceneEl.ownerDocument.hidden&&!disposed;
  object3D.visible=live;run.visibility(!sceneEl.ownerDocument.hidden);
  run.tracking(live);run.enable(!reduced);run.frame(t);
  const fx=model.getObjectByName(fxName);
  if(fx&&!steamEnabled){
   // The performance governor can hide steam without disabling sparks.
   const groupChild=fx.children.find(o=>o.isPoints);if(groupChild)groupChild.visible=false;
  }
 }
 function setTracked(value){if(disposed)return;tracked=!!value&&!sceneEl.ownerDocument.hidden;if(tracked)takeRenderer();else releaseRenderer();sync();}
 function update({nowMs,deltaMs}={}){if(disposed)return;t=Number.isFinite(nowMs)?nowMs:(t+(Number(deltaMs)||0));sync();}
 const ray=new T.Raycaster(),pointer=new T.Vector2(),v=new T.Vector3(),worldScale=new T.Vector3();
 const kind=id=>id===14?'gear':id<=25?'lamp':id<=28?'gauge':'valve';
 function consume(action,id){
  if(disposed||!tracked||reduced)return false;
  if(action==='gear')return run.trigger('gear',14);
  if(action==='valve')return run.trigger('valve',id??29);
  if(action==='lamp')return run.lamp((id??22)-22);
  return false;
 }
 function interactAt(x,y,canvas){
  if(!tracked||reduced||!sceneEl.camera||!canvas)return null;
  const rect=canvas.getBoundingClientRect();if(!(rect.width>0&&rect.height>0))return null;
  pointer.set((x-rect.left)*2/rect.width-1,1-(y-rect.top)*2/rect.height);
  ray.setFromCamera(pointer,sceneEl.camera);object3D.getWorldScale(worldScale);let which=null,min=Infinity;
  for(let i=0;i<ids.length;i++){
   parts[i].getWorldPosition(v);const d=ray.ray.distanceToPoint(v)/Math.abs(worldScale.x||1);
   if(d<min&&d<(ids[i]===14?.05:.026)){which=ids[i];min=d;}
  }
  const action=kind(which);return which!==null&&consume(action,which)?{action}:null;
 }
 return {object3D,ready:Promise.resolve({status:'disabled'}),isPass10Compact:true,
  setTracked,suspendTracking(){setTracked(false);return true;},
  setReducedMotion(value){reduced=!!value;run.motionPreference(reduced);sync();},
  setSteamEnabled(value){steamEnabled=!!value;sync();},setOverdrive(value){if(value)consume('gear',14);},
  setLightingMode(){},setCameraLighting(){},setSoundEnabled(){return Promise.resolve(false);},
  update,reset(){const old=tracked;setTracked(false);setTracked(old);},
  getDiagnostics:()=>({renderer:'shared A-Frame native r158',modelSha256:PIN.sha,tracked,source:'driveway-pass10-optin',motion:run.inspect(),staticFill:true,environment:{status:'disabled'}}),
  interact:consume,interactAt,
  dispose(){if(disposed)return;setTracked(false);disposed=true;object3D.removeFromParent();try{run.dispose();}finally{releaseModel(model);object3D.clear();}}
 };
}

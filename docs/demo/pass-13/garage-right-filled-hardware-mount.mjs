import {prepareGaugeHousingBatch} from '../pass-12/garage-right-v12-gauge-gpu.mjs';
import {mountExact09} from '../pass-09/garage-right-pass09-links.mjs';
import {installGoldStuds} from '../pass-09/garage-right-gpu-stud-seats.mjs';
import {installStockCogs} from '../pass-12/garage-right-v12-visible-gear.mjs';
import Three from '../pass-09/garage-right-three-r158-c187.mjs';
import {mountFilledSides} from '../pass-12/filled-sides/control.mjs';

import {applyBodyOrder,releaseParsed,sharpenMarkings,assembleWall,studio,shadePane,shadeRims} from '../pass-09/garage-right-archived-appearance.mjs';
import {mountExactR38,PIN,R38_FULL} from '../pass-09/garage-right-legacy-r38.mjs';

const FILES={
  model:['../pass-09/garage-right-2bc7b6f242.glb',8963352,PIN],
  order:['../pass-09/garage-right-garage-right-body-order.deflate',77841,'55e8719f791f62e6e8a36a476f1ad83f1bb4b33279e310b3fbe4fae488c2d700'],
  hdr:['../pass-09/garage-right-studio-small-09-1k.hdr',105108,'33fee0cca9268dd53019fdc2bbd4b87efbe062f04fb4bab3f17d699635faaae1'],
  dracoJS:['../pass-09/garage-right-draco-wasm-wrapper.js',57992,'102b8e275f350888f121e59f59316592dcbae45e718302a7cbfee60c5b576a41'],
  dracoWASM:['../pass-09/garage-right-draco-decoder.wasm',192420,'a680d927bed9cb864ddbd63521868891af2bfbe755092761b4837487618df8ac'],
};
const url=part=>new URL(part[0],import.meta.url);
const stop=signal=>signal?.throwIfAborted();
const sum=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function response(part,signal){
 stop(signal);
 const link=url(part);
 if(link.origin!==location.origin||link.search||link.hash)throw Error('Garage Right asset origin mismatch.');
 const r=await fetch(link,{signal,credentials:'omit',redirect:'error'});
 if(!r.ok||r.url!==link.href)throw Error('Garage Right resource unavailable.');
 return r;
}
async function bytes(part,signal){
 const b=await(await response(part,signal)).arrayBuffer();
 if(b.byteLength!==part[1]||await sum(b)!==part[2])throw Error('Garage Right resource changed.');
 stop(signal);
 return b;
}
const axes={front:[0,0],iso:[.380506377,.156557085],left:[-Math.PI/2,0],right:[Math.PI/2,0],back:[Math.PI,0],top:[0,Math.PI/2-.0001],bottom:[0,-Math.PI/2+.0001]};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const particleNames=['Valve 020 seam steam simulation','Gear contact hot metal particles'];
const modeSpec={spark:[.36,true,false],spark2:[.54,true,false],steam:[.69,false,true],both:[.53,true,true]};

export async function mount({stage,signal,isCurrent,onFrame,onInteract,onFatal}){
 if(!isSecureContext||!globalThis.crypto?.subtle||!stage||!(signal instanceof AbortSignal)||
   Three.REVISION!=='158'||PIN!=='2bc7b6f2426732c8180572ca95145aaea0d03d596301d77772b2236c3b7a66bb'||
   R38_FULL!=='1a0eed4ea649ea99fe7091a13f42a11737d1657d9b8525c3bace186801746206')throw Error('Garage Right preview identity mismatch.');
 const c=new AbortController(),relay=()=>c.abort(signal.reason);
 signal.addEventListener('abort',relay,{once:true});if(signal.aborted)relay();
 const alive=()=>!closed&&!c.signal.aborted&&isCurrent();
 const assert=()=>{stop(c.signal);if(!alive())throw Error('Garage Right preview selection changed.');};
 let animate,resetMotion,cogs,studs,pass09,gpu,gpuIssue;let dropFilled, hardware, hardwareUnavailable=false;
 let gl,draco,model,loaded,look,observer,raf=0,fx=null,fxMode='off',lastFX=null,hdr='',closed=false,ready=false;
 const scene=new Three.Scene(), camera=new Three.PerspectiveCamera(40,1,.01,20);
 const shell=document.createElement('div');shell.className='c187-surface';shell.hidden=true;
 const preferReduced=matchMedia('(prefers-reduced-motion: reduce)');
 const pointers=new Map();let width=0,height=0,yaw=0,pitch=0,q=1,x=0,y=0,pan=false;
 const handlers=[];
 const add=(obj,name,fun,opt)=>{obj.addEventListener(name,fun,opt);handlers.push(()=>obj.removeEventListener(name,fun,opt));};
 const localStop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;fx?.dispose();fx=null;lastFX=null;resetMotion?.();};
 function cleanup(){
  if(closed)return;closed=true;
  c.abort('Garage Right preview disposed');
  signal.removeEventListener('abort',relay);
  localStop();hardware?.dispose();gpu?.dispose();dropFilled?.();pass09?.release();studs?.release();observer?.disconnect();for(const rm of handlers)rm();
  try{look?.finish();}catch{}
  if(loaded){try{loaded.dispose();}catch{}}
  else if(model){try{releaseParsed(model);}catch{}}
  if(hdr)URL.revokeObjectURL(hdr);
  draco?.dispose();gl?.dispose();gl?.forceContextLoss();
  shell.remove();
 }
 function draw(){
  if(!alive()||!ready)return;
  const w=shell.clientWidth,h=shell.clientHeight;
  if(w<1||h<1)return;
  if(w!==width||h!==height){width=w;height=h;gl.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const dist=(1.08*Math.max(.5/camera.aspect,.4737)/Math.tan(camera.fov*Math.PI/360)+.25)/q;
  camera.position.set(x+dist*Math.sin(yaw)*Math.cos(pitch),y+dist*Math.sin(pitch),dist*Math.cos(yaw)*Math.cos(pitch));
  camera.lookAt(x,y,0);gl.info.reset();gl.render(scene,camera);
  const err=gl.getContext().getError();
  if(err)throw Error('Garage Right WebGL draw error '+err);
  onFrame?.({draws:gl.info.render.calls,triangles:gl.info.render.triangles,points:gl.info.render.points,fxMode,stats:lastFX});
 }
 function requestDraw(){
  try{draw();}catch(err){if(alive())onFatal?.(err);}
 }
 function changeZoom(f){
  q=clamp(q/f,.55,4);
  requestDraw();
 }
 function setAxis(name){
  const a=axes[name];
  if(!a)return;
  yaw=a[0];pitch=a[1];q=1;x=0;y=0;requestDraw();
 }
 function setFx(mode){
  if(!Object.hasOwn(modeSpec,mode)&&mode!=='off'&&mode!=='play')throw Error('Unknown R38 preview mode.');
  localStop();
  fxMode=mode==='play'&&preferReduced.matches?'off':mode;
  if(fxMode!=='off'){
   fx=mountExactR38({THREE:Three,modelRoot:model,assetHash:PIN});
   fx.step(0);
   if(!fx.triggerSparks()||!fx.triggerValves())throw Error('Original R38 trigger failed.');
   if(fxMode==='play'){
    const started=performance.now();
    const tick=now=>{
     if(!alive()||!fx)return;
     try{const t=Math.max(0,now-started)*.001;lastFX=fx.step(t);animate?.(t,lastFX);draw();raf=requestAnimationFrame(tick);}
     catch(err){localStop();if(alive())onFatal?.(err);}
    };
    raf=requestAnimationFrame(tick);
   }else{
    const [time,sparks,steam]=modeSpec[fxMode];
    lastFX=fx.step(time,{sparks,steam});animate?.(time,lastFX);
   }
  }
  requestDraw();
  return fxMode;
 }
 function pointerDown(ev){
  if(ev.pointerType==='mouse'&&ev.button!==0&&ev.button!==2)return;
  shell.setPointerCapture(ev.pointerId);
  pointers.set(ev.pointerId,{x:ev.clientX,y:ev.clientY,pan:pan||ev.shiftKey||ev.button===2});
  onInteract?.();
 }
 function pointerMove(ev){
  const p=pointers.get(ev.pointerId);if(!p)return;
  const dx=ev.clientX-p.x,dy=ev.clientY-p.y,pair=[...pointers.entries()].find(([k])=>k!==ev.pointerId)?.[1];
  if(pair){
   const before=Math.hypot(pair.x-p.x,pair.y-p.y);
   const after=Math.hypot(pair.x-ev.clientX,pair.y-ev.clientY);
   if(before>1&&after>1)q=clamp(q*after/before,.55,4);
   x=clamp(x-dx*.00075/q,-.6,.6);y=clamp(y+dy*.00075/q,-.6,.6);
  } else if(p.pan){
   x=clamp(x-dx*.0015/q,-.6,.6);y=clamp(y+dy*.0015/q,-.6,.6);
  } else {
   yaw=(yaw-dx*.007)%(Math.PI*2);pitch=clamp(pitch+dy*.007,-Math.PI/2+.0001,Math.PI/2-.0001);
  }
  p.x=ev.clientX;p.y=ev.clientY;requestDraw();
 }
 try{
  assert();
  const [glb,hdrData,orderResp,decoderJS,decoderWASM]=await Promise.all([
   bytes(FILES.model,c.signal),bytes(FILES.hdr,c.signal),response(FILES.order,c.signal),
   bytes(FILES.dracoJS,c.signal),bytes(FILES.dracoWASM,c.signal),
  ]);
  assert();
  hdr=URL.createObjectURL(new Blob([hdrData],{type:'application/octet-stream'}));
  draco=new Three.DRACOLoader().setDecoderConfig({type:'wasm'});
  // Exact public decoder resources, delivered unchanged from the already existing C169 dependency path.
  draco._loadLibrary=(name,type)=>{
   if(name==='draco_wasm_wrapper.js'&&type==='text')return Promise.resolve(new TextDecoder().decode(decoderJS));
   if(name==='draco_decoder.wasm'&&type==='arraybuffer')return Promise.resolve(decoderWASM);
   return Promise.reject(Error('Unexpected Draco dependency.'));
  };
  const manager=new Three.LoadingManager();let rejected=false;
  manager.setURLModifier(u=>{
   if(u===hdr||u.startsWith('blob:')||u.startsWith('data:'))return u;
   rejected=true;throw Error('Garage Right GLB declared an external dependency.');
  });
  const parser=new Three.GLTFLoader(manager).setDRACOLoader(draco);
  const gltf=await parser.parseAsync(glb,url(FILES.model).href);
  model=gltf.scene;
  const needles=[], rotAxis=new Three.Vector3(0,0,1), qdelta=new Three.Quaternion();
  let pane;
  model.traverse(o=>{
   if(o.userData.animation_role==='pressure_needle')needles.push({object:o, q:o.quaternion.clone(),meta:o.userData,value:o.userData.gauge_idle_value});
   if(o.material?.name==='Garage window source response')pane=o.material;
  });
  if(needles.length!==2||!pane||pane.emissiveIntensity!==3)throw Error('Draft motion is not attached to the exact C187 needle/pane.');
  const baseGlow=pane.emissiveIntensity;
  const witness={needleCount:needles.length, lampEmissive:baseGlow, currentNeedles:[], clockAnchors:'unchanged', gearPlayback:'Original source-mapped C169 pair; C187 identical packed body'};
  let prev=-1;
  animate=(t,stats)=>{
   const dt=Math.max(1/120,Math.min(.1,(prev<0?1/60:t-prev)));prev=t;
   for(let i=0;i<needles.length;i++){
    const n=needles[i],m=n.meta,vs=m.gauge_tick_values,angs=m.gauge_tick_angles;
    if(vs?.length!==7||angs?.length!==7)throw Error('Missing source tick calibration.');
    const surge=.5-.5*Math.cos(t*2*Math.PI/(i===0?9.4:11.2));
    const target=m.gauge_idle_value+(m.gauge_boost_value-m.gauge_idle_value)*Math.min(1,.28*surge+(stats.steamPointsVisible>0?.63:0));
    n.value+=(target-n.value)*(1-Math.exp(-dt/m.gauge_response_seconds));
    const value=Math.max(vs[0],Math.min(vs.at(-1),n.value));let a=0;while(a<vs.length-2&&value>vs[a+1])a++;
    const ang=angs[a]+(angs[a+1]-angs[a])*(value-vs[a])/(vs[a+1]-vs[a]);
    n.object.quaternion.copy(n.q).multiply(qdelta.setFromAxisAngle(rotAxis,(ang-m.gauge_source_angle_degrees)*Math.PI/180));
    witness.currentNeedles[i]={value, angle:ang, anchor:n.object.position.toArray()};
   }
   const phase=(t+6.5)%9.7;
   const dip=.44*Math.exp(-((phase-.29)**2)/.012)+.2*Math.exp(-((phase-.67)**2)/.021);
   pane.emissiveIntensity=baseGlow*(1-dip);
   witness.lampEmissive=pane.emissiveIntensity;cogs?.sample(t);witness.cogs=cogs?.state();
  };
  resetMotion=()=>{for(const n of needles){n.object.quaternion.copy(n.q);n.value=n.meta.gauge_idle_value;}pane.emissiveIntensity=baseGlow;witness.lampEmissive=baseGlow;cogs?.reset();witness.cogs=cogs?.state();prev=-1;};
  model.userData.privateMotionWitness=witness;
  
  assert();
  if(rejected)throw Error('External Garage Right model dependency declined.');
  const order=await applyBodyOrder({
   model,assetUrl:url(FILES.order).href,signal:c.signal,
   fetchFile:(key)=>{if(key!==url(FILES.order).href)throw Error('Unexpected body-order request.');return orderResp;},
  });
  if(order.status!=='applied'||order.indexCount!==439116||
   order.sourceIndexSha256!=='1e10c2943f715e606ead04f73cb52b94c887bbddfbf3831ce65c08d774ba016e')
   throw Error('Garage Right body visibility ordering did not apply.');
  assert();
  gl=new Three.WebGLRenderer({alpha:true,antialias:true});
  gl.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
  gl.toneMapping=Three.ACESFilmicToneMapping;gl.outputColorSpace=Three.SRGBColorSpace;gl.info.autoReset=false;
  gl.domElement.setAttribute('aria-label','Garage Right camera-free model');shell.append(gl.domElement);
  sharpenMarkings(model,gl);
  loaded=assembleWall({THREE:Three,model,sceneEl:{object3D:scene,renderer:gl},environmentUrl:hdr});
  scene.add(loaded.object3D);loaded.setTracked(true);loaded.setColorProfile(studio.IS);
  await loaded.ready;
  assert();
  look=shadePane({THREE:Three,model,isMatchPrint:()=>true,installReducedRimPrint:shadeRims});
  cogs=await installStockCogs({THREE:Three,model,bodyOrder:order.sourceIndexSha256,visibleWheel:new URLSearchParams(location.search).get('gear')!=='stock'});
  let body;
  model.traverse(o=>{if(o.isMesh&&o.geometry.index?.count===439116&&o.material.name==='Unified source PBR atlas')body=o;});
  studs=await installGoldStuds(Three,model,c.signal);
  if(new URLSearchParams(location.search).get('baseline')!=='1')pass09=await mountExact09(Three,model,c.signal,body);
  if(pass09&&new URLSearchParams(location.search).get('gpu')!=='stock'){
   try{gpu=await prepareGaugeHousingBatch({T:Three,gltf,root:model,verifiedHash:PIN,renderer:gl,signal:c.signal});gpu.set(true);}
   catch(err){gpu?.dispose();gpu=undefined;gpuIssue=String(err);}
  }

  if(new URLSearchParams(location.search).get('hardware')==='on'){
   try{
    const {prepareFastener40}=await import('./garage-right-40-fastener-instancing.mjs');
    hardware=await prepareFastener40({T:Three,body,renderer:gl,assetHash:PIN,signal:c.signal});
    hardware.set(true);
   }catch(err){hardware?.dispose();hardware=undefined;hardwareUnavailable=true;}
  }
  dropFilled=mountFilledSides({wall:'garage-right',T:Three,gltf,sha:PIN,controls:document.querySelector('header'),redraw:requestDraw});
  stage.prepend(shell);shell.hidden=false;
  ready=true;draw();
  if(gl.info.render.calls<1)throw Error('Garage Right produced no rendered geometry.');
  const click=(ev)=>ev.preventDefault();
  observer=new ResizeObserver(requestDraw);observer.observe(shell);
  add(shell,'pointerdown',pointerDown);add(shell,'pointermove',pointerMove);
  add(shell,'lostpointercapture',ev=>pointers.delete(ev.pointerId));
  add(shell,'pointercancel',ev=>pointers.delete(ev.pointerId));
  add(shell,'wheel',ev=>{ev.preventDefault();changeZoom(Math.exp(.0015*ev.deltaY));onInteract?.();},{passive:false});
  add(shell,'contextmenu',click);
  add(gl.domElement,'webglcontextlost',ev=>{if(alive()){ev.preventDefault();onFatal?.(Error('Garage Right WebGL context lost.'));}});
  add(document,'visibilitychange',()=>{if(document.hidden&&fxMode==='play')setFx('off');else if(!document.hidden&&!preferReduced.matches&&fxMode==='off')setFx('play');else requestDraw();});
  add(preferReduced,'change',()=>{if(preferReduced.matches&&fxMode==='play')setFx('off');});
  add(window,'pagehide',ev=>{if(!ev.persisted)cleanup();});
  add(stage,'keydown',ev=>{
   if(ev.target!==stage)return;
   const d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[ev.key];
   if(d){ev.preventDefault();yaw+=d[0];pitch=clamp(pitch+d[1],-1.5706,1.5706);onInteract?.();requestDraw();}
  });
  stop(c.signal);
  setFx(document.hidden?'off':'play');
  return Object.freeze({asset:PIN,dispose:cleanup,readback:()=>({fxMode,lastFX,hardware:hardware?.witness()??{active:false,unavailable:hardwareUnavailable},pass09:pass09?.state,gpuStuds:studs?.state,gpuHousings:gpu?.state(),gpuIssue:gpuIssue??null,
   motion:model.userData.privateMotionWitness,order:order.sourceIndexSha256,objects:model.children.filter(k=>particleNames.includes(k.name)).length}),
   mode:on=>pan=on,axis:setAxis,zoom:changeZoom,fx:setFx,gaugeBatch:on=>{const current=gpu?.set(on===true);requestDraw();return current;}});
 }catch(err){cleanup();throw err;}
}





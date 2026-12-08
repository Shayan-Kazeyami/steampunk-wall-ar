import {retireNarrowUnusedCoatChannels} from './narrow-196-brick-coat-rg8.mjs';
import {releaseNarrow196UnusedDepth} from './narrow-196-pmrem-depth.mjs';
import {mountNarrowPipeEnds} from './narrow-marked-pipe-ends.mjs';
import {readNarrowSidecar,readNarrowStaticModel} from './narrow-static-transport.mjs';
import * as T from 'three';
import {mountFilledSides} from './narrow-196-filled-sides.mjs';
import {mountNarrowCasingAndValve} from './narrow-exact-casing-and-valve.mjs';
import {coalesceNarrowPacked44} from './narrow-v12-packed-44-parity.mjs';

import {OrbitControls} from '../../pass-09/lib-OrbitControls.js';
import {GLTFLoader} from '../../pass-09/lib-GLTFLoader.js';
import {DRACOLoader} from '../../pass-09/lib-DRACOLoader.js';
import {RoomEnvironment} from '../../pass-09/lib-RoomEnvironment.js';import {applyPass09Packed}from './narrow-196-packed-seat-assets.mjs';
import {qualifyNarrowV12Seats} from '../../pass-12/narrow-v12-original-seat-uv.mjs';
const wall=document.body.dataset.wall,stage=document.querySelector('#stage'),msg=document.querySelector('#state'),button=document.querySelector('#moving');
const mq=matchMedia('(prefers-reduced-motion: reduce)');
try {
 const entry=(await (await fetch('../../pass-09/models.json')).json()).find(e=>e.wall===wall);
 if(!entry)throw Error('Wall unavailable');
 const {bytes,sum}=await readNarrowStaticModel(entry);
 if(bytes.byteLength!==entry.bytes||sum!==entry.sha256)throw Error('Model check failed');
 const r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.setClearColor(0x24252b);stage.prepend(r.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.002,250),ctl=new OrbitControls(camera,r.domElement);
 ctl.enableDamping=true;ctl.enablePan=true;ctl.screenSpacePanning=true;ctl.listenToKeyEvents(stage);
 function bakeNarrowRoom(){
  const room=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
  try{return pm.fromScene(room,.04);} finally{room.dispose();pm.dispose();}
 }
 const environmentTarget=bakeNarrowRoom();scene.environment=environmentTarget.texture;
 scene.add(new T.HemisphereLight(0xfff6e3,0xb2a7a0,1.25));const light=new T.DirectionalLight(0xfff0da,2);light.position.set(-3,6,8);scene.add(light);
 const decoder=new DRACOLoader().setDecoderPath('../../pass-09/').setWorkerLimit(2);
 const gltf=await new GLTFLoader().setDRACOLoader(decoder).parseAsync(bytes,location.href);
 const root=gltf.scene;scene.add(root);root.updateWorldMatrix(true,true);
 const bounds=new T.Box3().setFromObject(root),c=bounds.getCenter(new T.Vector3()),edges=bounds.getSize(new T.Vector3());
 const axes={front:[0,0,1],angle:[.38,.152,1]};let chosen='angle';
 const fit=(which)=>{
  if(wall==='narrow'){
   // Clear any previous drag inertia before assigning the fitted target and pose.
   const damping=ctl.enableDamping;ctl.enableDamping=false;
   try{ctl.update();}finally{ctl.enableDamping=damping;}
  }
  chosen=which;const d=new T.Vector3(...axes[which]).normalize(),side=new T.Vector3().crossVectors(new T.Vector3(0,1,0),d).normalize(),up=new T.Vector3().crossVectors(d,side);
  const w=Math.abs(side.x)*edges.x+Math.abs(side.y)*edges.y+Math.abs(side.z)*edges.z,h=Math.abs(up.x)*edges.x+Math.abs(up.y)*edges.y+Math.abs(up.z)*edges.z;
  const dist=1.16*Math.max(h,w/camera.aspect)/2/Math.tan(T.MathUtils.degToRad(camera.fov/2));ctl.target.copy(c);camera.position.copy(c).addScaledVector(d,dist+edges.z);ctl.update();
 };
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(w&&h){r.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();fit(chosen);}}
 resize();new ResizeObserver(resize).observe(stage);
 const frontButton=document.querySelector('#front');
 // Chromium can suppress the native compatibility click immediately after canvas orbit/pan.
 // Keep the native click path for keyboard, mouse and assistive technology.
 let frontTouch=null,handledTouch=null;
 const withinTap=(a,e)=>Math.hypot(e.clientX-a.x,e.clientY-a.y)<=10;
 frontButton.addEventListener('pointerdown',e=>{
  frontTouch=e.pointerType==='touch'&&e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
  handledTouch=null;
 });
 frontButton.addEventListener('pointermove',e=>{
  if(frontTouch?.id===e.pointerId&&!withinTap(frontTouch,e))frontTouch=null;
 });
 frontButton.addEventListener('pointercancel',e=>{
  if(frontTouch?.id===e.pointerId)frontTouch=null;
 });
 frontButton.addEventListener('pointerup',e=>{
  if(frontTouch?.id!==e.pointerId)return;
  const start=frontTouch;frontTouch=null;
  if(e.pointerType!=='touch'||!e.isPrimary||!withinTap(start,e)||
    !frontButton.contains(document.elementFromPoint(e.clientX,e.clientY)))return;
  handledTouch={id:e.pointerId,x:e.clientX,y:e.clientY,until:performance.now()+1000};
  fit('front');
 });
 frontButton.addEventListener('click',e=>{
  const previous=handledTouch;handledTouch=null;
  // Ignore just the same recognized touch's compatibility click. A new mouse
  // press clears the latch; keyboard and programmatic/native AT clicks have detail 0.
  const sameTouch=e.pointerType==='touch'&&e.pointerId===previous?.id;
  const legacyTouch=!e.pointerType&&e.sourceCapabilities?.firesTouchEvents!==false;
  if(previous&&e.detail!==0&&performance.now()<=previous.until&&withinTap(previous,e)&&(sameTouch||legacyTouch))return;
  fit('front');
 });
document.querySelector('#angle').onclick=()=>fit('angle');
 let gears=[],clock=[],blink,kit,mixer,fx,v12Seats,extraSeats,packed44,markedEnds,show=true,time=0,last=performance.now(),active;
 const rr=new T.Matrix4();
 if(wall==='narrow'){
  const [{prepare},engine,corners]=await Promise.all([import('../../pass-09/narrow-narrow-budget-corners.mjs'),import('../../pass-09/narrow-r38.mjs'),readNarrowSidecar('corners')]);
  window.pass09=await applyPass09Packed(T,gltf,r,wall,sum);
  try{v12Seats=await qualifyNarrowV12Seats({T,gltf,renderer:r,modelDigest:sum,packed:window.pass09});v12Seats.set(true);window.narrowV12Seats=v12Seats.inspect();}
  catch(error){window.narrowV12Seats={active:false,reason:String(error.message||error)};}
  kit=await prepare({THREE:T,root,payloadBytes:corners,payloadSHA:'0e6cbcdf655902b3191a5adebe514ba5551440b73b26e6155e0efc418dc21e91',stockModelSHA:sum});kit.show();
  let renderChoice='stock';
  if(new URLSearchParams(location.search).get('geometry')!=='stock'){
   try{
    extraSeats=await mountNarrowCasingAndValve(T,gltf,r,sum,kit);
    packed44=coalesceNarrowPacked44(T,root,r,sum,window.pass09);
    if(!packed44)throw Error('Independent public stock 44-face bank rejected');
    extraSeats.choose(true);packed44.mount();renderChoice='194-exact-fitted-candidate';
    try{
     markedEnds=await mountNarrowPipeEnds(T,gltf,r,sum);
     if(new URLSearchParams(location.search).get('ends')!=='stock'){
      markedEnds.set(true);renderChoice='196-exact-fitted-pipe-ends';
     }
    }catch(e){window.narrowMarkedEndsFallback=String(e);markedEnds?.set(false);}

   }catch(e){
    packed44?.restore();extraSeats?.choose(false);renderChoice='stock-fallback';
   }
  }
  window.narrowTransferGeometry=renderChoice;
  window.narrow196Depth=releaseNarrow196UnusedDepth({T,renderer:r,target:environmentTarget,rootSha:sum,renderChoice,enabled:new URLSearchParams(location.search).get('pmrem-depth')!=='stock'});
  window.narrow196Coat=retireNarrowUnusedCoatChannels({T,renderer:r,scene,root,rootSha:sum,renderChoice,enabled:new URLSearchParams(location.search).get('brick-coat')!=='stock'});
  // The viewer samples this target only. Any new environment bake uses a fresh
  // target via bakeNarrowRoom(), with original depth present during all bake draws.
  if(gltf.animations?.[0]){mixer=new T.AnimationMixer(root);mixer.clipAction(gltf.animations[0]).play();}
  const p={...engine.draftFXProfiles.narrow,assetHash:sum,assetSHA256:sum,assetSha256:sum};
  fx=engine.createWallEffects({THREE:T,modelRoot:root,profile:p,wall,assetHash:sum,reducedMotion:mq.matches});
 }
 function mode(){
  active=show&&!document.hidden&&!mq.matches;time=0;kit?.spin(0);mixer?.setTime(0);
  for(const [o,,m] of [...gears,...clock]){o.matrixAutoUpdate=false;o.matrix.copy(m);o.matrixWorldNeedsUpdate=true;}
  blink?.setReducedMotion(mq.matches);blink?.setMode(active?'play':'off');
  fx.setReducedMotion(!active);fx.setVisible(active);fx.setEnabled(active);
  button.textContent=show&&!mq.matches?'Pause motion':'Play motion';button.setAttribute('aria-pressed',String(active));
 }
 button.onclick=()=>{show=!show;if(mq.matches)show=false;mode();};mq.addEventListener('change',()=>{show=!mq.matches;mode();});document.addEventListener('visibilitychange',mode);mode();
 mountFilledSides({wall:'narrow',T,gltf,sha:sum,controls:document.querySelector('header')??document.querySelector('#front').parentElement});
 window.pagesWall={sha:sum,mode:()=>active,measure:()=>({draws:r.info.render.calls,triangles:r.info.render.triangles,gears:kit?.proof()?.linkedSourceG001??gears.length,clock:clock.length,fx:fx.inspect()})};
 r.setAnimationLoop(now=>{
  const dt=Math.min(.055,Math.max(0,(now-last)/1000));last=now;
  if(active){
   time+=dt;kit?.spin(time);mixer?.update(dt);blink?.tick(now,true);fx.update(dt);
   for(const [o,i,m] of gears){o.matrix.copy(m).multiply(rr.makeRotationZ(time*(i%2===0?-1:1)*(.33+(i%5)*.073)));o.matrixWorldNeedsUpdate=true;}
   for(const [o,i,m] of clock){o.matrix.copy(m).multiply(rr.makeRotationZ(time*(i%2===0?-1:1)*(.52+(i%3)*.035)));o.matrixWorldNeedsUpdate=true;}
  }
  ctl.update();extraSeats?.step();r.render(scene,camera);
 });
 msg.textContent='Drag to orbit; scroll or pinch to zoom';
}catch(e){console.error(e);msg.textContent='Could not load this wall. Use the V12 fallback above.';window.previewFailure=String(e);}

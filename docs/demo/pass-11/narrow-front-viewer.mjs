import * as T from 'three';
import {OrbitControls} from '../pass-09/lib-OrbitControls.js';
import {GLTFLoader} from '../pass-09/lib-GLTFLoader.js';
import {DRACOLoader} from '../pass-09/lib-DRACOLoader.js';
import {RoomEnvironment} from '../pass-09/lib-RoomEnvironment.js';import {applyPass09Packed}from './packed-seat-assets.mjs';
const wall=document.body.dataset.wall,stage=document.querySelector('#stage'),msg=document.querySelector('#state'),button=document.querySelector('#moving');
const mq=matchMedia('(prefers-reduced-motion: reduce)');
try {
 const entry=(await (await fetch('../pass-09/models.json')).json()).find(e=>e.wall===wall);
 if(!entry)throw Error('Wall unavailable');
 const res=await fetch('../pass-09/'+entry.file);if(!res.ok)throw Error('The model could not be fetched');
 const bytes=await res.arrayBuffer(),sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
 if(bytes.byteLength!==entry.bytes||sum!==entry.sha256)throw Error('Model check failed');
 const r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.setClearColor(0x24252b);stage.prepend(r.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.002,250),ctl=new OrbitControls(camera,r.domElement);
 ctl.enableDamping=true;ctl.enablePan=true;ctl.screenSpacePanning=true;ctl.listenToKeyEvents(stage);
 const room=new RoomEnvironment(),pm=new T.PMREMGenerator(r);scene.environment=pm.fromScene(room,.04).texture;room.dispose();pm.dispose();
 scene.add(new T.HemisphereLight(0xfff6e3,0xb2a7a0,1.25));const light=new T.DirectionalLight(0xfff0da,2);light.position.set(-3,6,8);scene.add(light);
 const decoder=new DRACOLoader().setDecoderPath('../pass-09/').setWorkerLimit(2);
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
 let gears=[],clock=[],blink,kit,mixer,fx,show=true,time=0,last=performance.now(),active;
 const rr=new T.Matrix4();
 if(wall==='garage-left'){
  const [{mountGarageLeftV10},{mountGarageLeftLightBlink},engine]=await Promise.all([import('../pass-09/garage-left-garage-left-optics-private.mjs'),import('../pass-09/garage-left-garage-left-blink-private.mjs'),import('../pass-09/garage-left-r38.mjs')]);
  mountGarageLeftV10({T,gltf,wallId:wall,verifiedHash:sum});
  blink=mountGarageLeftLightBlink({T,root,renderer:r,wallId:wall,verifiedHash:sum,preview:true,reducedMotion:mq.matches,mode:'play'});
  root.traverse(o=>{const g=o.name.match(/^GLeft[ _]+gear[ _]+(\d{2})/i),k=o.name.match(/^Clock[ _]+wheel[ _]+pivot[ _]+(\d{2})$/i);
   if(g&&o.isMesh)gears.push([o,Number(g[1]),o.matrix.clone()]);
   if(k&&o.children.length>=2)clock.push([o,Number(k[1]),o.matrix.clone()]);
  });
  fx=engine.createWallEffects({THREE:T,modelRoot:root,profile:engine.draftFXProfiles[wall],wall,assetHash:sum,reducedMotion:mq.matches});
 }else{
  const [{prepare},engine,corners]=await Promise.all([import('../pass-09/narrow-narrow-budget-corners.mjs'),import('../pass-09/narrow-r38.mjs'),fetch('../pass-09/narrow-narrow-corner-model.pack').then(r=>new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())]);
  window.pass09=await applyPass09Packed(T,gltf,r,wall,sum);
  kit=await prepare({THREE:T,root,payloadBytes:corners,payloadSHA:'0e6cbcdf655902b3191a5adebe514ba5551440b73b26e6155e0efc418dc21e91',stockModelSHA:sum});kit.show();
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
 window.pagesWall={sha:sum,mode:()=>active,measure:()=>({draws:r.info.render.calls,triangles:r.info.render.triangles,gears:kit?.proof()?.linkedSourceG001??gears.length,clock:clock.length,fx:fx.inspect()})};
 r.setAnimationLoop(now=>{
  const dt=Math.min(.055,Math.max(0,(now-last)/1000));last=now;
  if(active){
   time+=dt;kit?.spin(time);mixer?.update(dt);blink?.tick(now,true);fx.update(dt);
   for(const [o,i,m] of gears){o.matrix.copy(m).multiply(rr.makeRotationZ(time*(i%2===0?-1:1)*(.33+(i%5)*.073)));o.matrixWorldNeedsUpdate=true;}
   for(const [o,i,m] of clock){o.matrix.copy(m).multiply(rr.makeRotationZ(time*(i%2===0?-1:1)*(.52+(i%3)*.035)));o.matrixWorldNeedsUpdate=true;}
  }
  ctl.update();r.render(scene,camera);
 });
 msg.textContent='Drag to orbit · scroll or pinch to zoom';
}catch(e){console.error(e);msg.textContent='Could not load this wall. '+e.message;window.previewFailure=String(e);}

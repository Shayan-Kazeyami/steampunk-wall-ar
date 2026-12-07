import {prepareLeftV12Batches} from './left-gpu-batches.mjs';
import * as T from 'three';
import {GLTFLoader} from '../pass-09/lib-GLTFLoader.js';
import {DRACOLoader} from '../pass-09/lib-DRACOLoader.js';
import {RoomEnvironment} from '../pass-09/lib-RoomEnvironment.js';
import {OrbitControls} from '../pass-09/lib-OrbitControls.js';
import {createWallEffects, draftFXProfiles} from '../pass-09/left-r38-fx.mjs';
const model=new URL('../pass-09/left-9377070002.glb',location.href);
const status=document.querySelector('#status'); let frame=0;
try{
 const resp=await fetch(model); if(!resp.ok)throw Error(resp.status);
 const bytes=await resp.arrayBuffer(), hex=a=>[...new Uint8Array(a)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const sha=hex(await crypto.subtle.digest('SHA-256',bytes));
 const expected=await (await fetch('../pass-09/left-compact-receipt.json')).json();if(sha!==expected.sha256||bytes.byteLength!==expected.bytes)throw Error('Pinned model mismatch');
 const draco=new DRACOLoader().setDecoderPath('../pass-09/').setWorkerLimit(2);
 const loader=new GLTFLoader().setDRACOLoader(draco);
 status.textContent=' · decoding'; const gltf=await Promise.race([loader.parseAsync(bytes,location.href.replace(/[^/]*$/,'')),new Promise((_,reject)=>setTimeout(()=>reject(Error('GLB decode timed out')),18000))]);const root=gltf.scene;status.textContent=' · decoded';
 const scene=new T.Scene();scene.background=new T.Color(0x272c34);scene.add(root);
 const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.10; const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.035).texture;room.dispose();pmrem.dispose();
 document.body.append(renderer.domElement);
 scene.add(new T.HemisphereLight(0xe9f3ff,0x8a5842,1.8));scene.add(new T.AmbientLight(0xbcc8da,.42));
 const top=new T.DirectionalLight(0xffe4be,3.25);top.position.set(-.3,.68,1.08);scene.add(top);
 const wash=new T.DirectionalLight(0xc8d9f4,2);wash.position.set(.81,.2,.52);scene.add(wash);
 const camera=new T.PerspectiveCamera(40,innerWidth/innerHeight,.005,25),controls=new OrbitControls(camera,renderer.domElement);
 const box=new T.Box3().setFromObject(root),c=box.getCenter(new T.Vector3()),sz=box.getSize(new T.Vector3());
 const front=()=>{controls.target.copy(c);camera.position.copy(c).add(new T.Vector3(0,0,Math.max(sz.x/camera.aspect,sz.y)*1.6));controls.update()};
 const oblique=()=>{controls.target.copy(c);camera.position.copy(c).add(new T.Vector3(sz.x*.46,.23,Math.max(sz.x/camera.aspect,sz.y)*1.55));controls.update()};
 const brick=()=>{controls.target.set(.19,.003,.0);camera.position.set(.14,.044,.19);controls.update()};
 front(); document.querySelector('#front').onclick=front;document.querySelector('#brick').onclick=brick;
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const base=draftFXProfiles['left-side'];
 if((base.assetHash??base.assetSHA256)!==expected.baseline)throw Error('Staged effect profile source mismatch');
 const profile={...base,assetHash:sha,assetSha256:sha,assetSHA256:sha};
 const fx=createWallEffects({THREE:T,modelRoot:root,profile,wall:'left-side',assetHash:sha,reducedMotion:media.matches});
 fx.setVisible(true);fx.setEnabled(!media.matches);let fxon=!media.matches,motion=!media.matches;
 document.querySelector('#fx').onclick=()=>{fxon=!fxon;fx.setEnabled(fxon)};
 document.querySelector('#motion').onclick=()=>{motion=!motion; if(!motion){for(const g of a) reset(g);for(const lamp of b)lamp.bulb.emissiveIntensity=lamp.base;}};
 let a=[],b=[],mov=0; let nodes=[];
 root.traverse(o=>{
  if(o.userData.sourceNode!==undefined)nodes.push(o.userData.sourceNode);
  if(o.userData.motion==='gear'){
   const g={o,q:o.quaternion.clone(),source:o.userData.sourceMesh,rows:[]};
   if(o.isInstancedMesh){for(let i=0;i<o.count;i++){let m=new T.Matrix4();o.getMatrixAt(i,m);let p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();m.decompose(p,q,s);g.rows.push({m,p,q,s});}mov+=o.count;}
   else mov++;
   a.push(g);
  }
  if(o.userData.motion==='bulkhead'){
   let bulb; o.traverse(x=>{if(x.isMesh&&/Bulb/i.test(x.material.name)){x.material=x.material.clone();bulb=x.material;}});
   if(bulb)b.push({bulb,base:bulb.emissiveIntensity});
  }
 });
 const spin=new T.Quaternion(),z=new T.Vector3(0,0,1),p=new T.Matrix4();const rates=[-.17,.048,-.105,.07];
 function reset(g){if(g.rows.length){g.rows.forEach((r,i)=>g.o.setMatrixAt(i,r.m));g.o.instanceMatrix.needsUpdate=true;}else g.o.quaternion.copy(g.q);}
 function rotate(g,time){
  const spin=t=>new T.Quaternion().setFromAxisAngle(z,t);
  const rate=rates[g.source]??.085;
  if(g.rows.length){
   g.rows.forEach((r,i)=>g.o.setMatrixAt(i,p.compose(r.p,spin(time*rate*((i%2)?1:-1)).multiply(r.q),r.s)));
   g.o.instanceMatrix.needsUpdate=true;
  }else g.o.quaternion.copy(g.q).multiply(spin(time*rate*(g.o.userData.sourceNode%2?1:-1)));
 }
 onresize=()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();};

  window.wallReadback={sha,bytes:bytes.byteLength,three:T.REVISION,drawn:0,gears:mov,lamps:b.length,fx:fxon,nodes,err:null};window.leftViews={front,brick,oblique};
 let optimization=null;
 const btoggle=document.querySelector('#gpu'),mode=new URLSearchParams(location.search).get('gpu');
 try{
  optimization=prepareLeftV12Batches({T,gltf,renderer,sha});
  const qualified=optimization.state().families.filter(x=>x.ready).map(x=>x.mesh).join(',');
  if(qualified!=='0,1,3,5,14,25,26,29,30,31,32')throw Error('Exact batch family admission changed');
  if(mode!=='stock')optimization.choose();
 }catch(error){optimization=null;window.wallReadback.gpuError=String(error.message||error);}
 const syncGPU=()=>{
  const state=optimization?.state();
  window.wallReadback.gpu={active:!!state?.active?.length,admitted:state?.active?.slice()??[],wall:'left'};
  btoggle.setAttribute('aria-pressed',String(window.wallReadback.gpu.active));btoggle.disabled=!optimization;
  btoggle.textContent=window.wallReadback.gpu.active?'GPU instancing on':'GPU instancing off';
 };
 btoggle.onclick=()=>{
  if(optimization)try{optimization.choose(optimization.state().active.length?[]:undefined);}
  catch(error){optimization.choose([]);window.wallReadback.gpuError=String(error.message||error);}
  syncGPU();
 };
 syncGPU();
 let last=performance.now(),time=0;
 renderer.setAnimationLoop(now=>{const dt=Math.min((now-last)*.001,.05);last=now;time+=dt;
  if(motion){for(const g of a)rotate(g,time);for(let i=0;i<b.length;i++){const l=b[i];const p=((time+i*.93)%13);l.bulb.emissiveIntensity=l.base*(p>11.30&&p<11.45?.25:p>11.58&&p<11.70?.4:1);}}
  fx.update(dt);renderer.render(scene,camera);window.wallReadback.drawn++;if(renderer.info.render.calls>0)window.wallReadback.last={...renderer.info.render};
 });
 status.textContent=' · '+(bytes.byteLength/1e6).toFixed(2)+' MB · camera-free';
}catch(e){console.error(e);status.textContent=' · '+e.message;window.wallReadback={err:e.message};}

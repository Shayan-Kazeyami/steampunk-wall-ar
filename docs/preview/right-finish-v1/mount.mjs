import {armRightSerialImages} from './serial-recovery.mjs';
import {prepareRightBasePreview} from './base-preview.mjs';
import {preparePipe14Base} from './pipe14-base.mjs';
import {prepareExact028AuthoredLayer} from './exact028-authored-layer.mjs';
import {prepareVerifiedRight} from './right-exact-material-hook.mjs';
import {mountRightPipeReview} from './right-r2/right-pipe-r2.mjs';
import {prepareRightWheelRow0,PNG} from './right-row0/row0.mjs';
import {mountRightClipFinish} from './right-clip-optin/mount.mjs';
export {armRightSerialImages};
const PIN='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
const cornerSha='c793a3f6576c034f351f336a7c3fb2d4d56e12b1de9c7d29db74405adb5d7fb4';
const ok=(p,s)=>{if(!p)throw Error(s);};
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const local=p=>new URL(p,import.meta.url);
const digest=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function mount({T,GLTFLoader,gltf,data,base,renderer,scene,camera,root,signal,imageGate,current}){
 const site=location.origin==='https://shayan-kazeyami.github.io'&&
  /^\/steampunk-wall-ar\/preview\/(index\.html)?$/.test(location.pathname)&&window.isSecureContext;
 const gl=renderer.getContext(),live=()=>current()&&!signal.aborted&&!gl.isContextLost();
 ok(site&&T.REVISION==='158'&&await digest(data)===PIN&&live()&&root===gltf.scene,'Exact public Right admission failed');
 const fitted=[];
 // Retire candidate resources in dependency order before releasing root geometry.
 const dispose=()=>{for(const fn of fitted.splice(0).reverse())try{fn();}catch(e){console.warn('Right scope rollback',e);}};
 const checkpoint=(q,release)=>{fitted.push(()=>release(q));ok(live(),'Stale Right mount');return q;};
 const pinChecked=async(p,s,n,h)=>{
  const u=new URL(p,import.meta.url);ok(u.origin===location.origin&&live(),'Right local revision');
  const res=await fetch(u,{signal:s,credentials:'same-origin',redirect:'error'});ok(res.ok,'Right dependent asset absent');
  const b=await res.arrayBuffer();ok(b.byteLength===n&&await digest(b)===h&&live(),'Right dependent asset hash');return b;
 };
 const draw=(cam=camera,corner=null)=>{
  const save=renderer.debug.onShaderError;let fail=false;
  renderer.debug.onShaderError=(...xs)=>{fail=true;save?.(...xs);};
  try{
   if(corner)corner.draw(scene,cam);else renderer.render(scene,cam);
   const {calls,triangles}=renderer.info.render;
   ok(!fail&&!gl.getError()&&calls>0&&triangles>0&&live(),'Right GPU verification');
   return {calls,triangles};
  }finally{renderer.debug.onShaderError=save;}
 };
 let corners=null,clip=null,stage='Right exact existing colors';
 let secondHold=null;
 try{
  const rootBase=checkpoint(await prepareRightBasePreview({THREE:T,stockBytes:data,loaded:gltf,packetURL:local('./right-packet/manifest.json').href,
   packetSHA:'f4fc8ff5e45a41860ebe34da71e3e29ea95bfc11e94444a8c471cdd272d800fe',signal}),a=>{
    a.rollback();
    for(const q of a.items){
     if(q.next!==q.g)q.next.dispose();q.mat.map?.dispose();q.mat.map?.image?.close?.();q.mat.dispose();
    }
   });
  rootBase.apply();
  const tint=checkpoint(await prepareExact028AuthoredLayer(T,rootBase,local('./pbr028/').href,signal),x=>x.release());
  tint.set(true);
  const p14=checkpoint(preparePipe14Base({THREE:T,stockSHA:PIN,loaded:gltf}),x=>x.restore());p14.apply();
  const before=draw();
  const core=checkpoint(await prepareVerifiedRight({T,loaded:gltf,stockBytes:data,base,rightBakeDonor:rootBase,signal}),x=>x.dispose());
  core.apply();
  const after=draw();ok(eq([before.calls,before.triangles],[after.calls,after.triangles]),'Right material draw parity');
  stage='Right pipe .027';
  const pipe=checkpoint(await mountRightPipeReview({T,GLTFLoader,gltf,data,assetsURL:local('./right-r2/right-pipe-n4525-r2.glb').href,signal,pinChecked,draw,renderer,scene,camera,current:live}),x=>x.dispose());
  stage='Right wheel .008';
  const wheelPng=await pinChecked('./right-row0/right-n48-base512.png',signal,69099,PNG);
  const wheel=checkpoint(await prepareRightWheelRow0({T,gltf,data,png:wheelPng,renderer,current:live}),x=>x.dispose());
  const pre=draw();wheel.set(true);const post=draw();
  ok(wheel.verify()&&eq([pre.calls,pre.triangles],[post.calls,post.triangles]),'Right wheel draw parity');
  const list=core.scope.filter(x=>x.applied);
  const readCore=await Promise.all(list.map(async q=>{
   const src=await gltf.parser.getDependency('node',q.node),hits=[];
   const name=q.source+' · source-derived temporary swatch';
   src.traverse(o=>{if(o.isMesh&&o.geometry?.index?.count===q.corners&&o.material?.name===name&&(!o.isInstancedMesh||o.count===q.n))hits.push(o);});
   ok(hits.length===1,'Right exact swatch not active '+q.node);
   return [hits[0],hits[0].geometry,hits[0].material,name];
  }));
  const ready=()=>{
   try{
    const im=imageGate.getReceipt(),rw=wheel.readback(),p=pipe.textureReadback(),d=rootBase.items[0],m=d.o.material;
    return live()&&list.length===35&&im.decoded>0&&im.peakActive===1&&d.s.node===16&&d.s.mesh===1&&d.s.primitive===0&&d.o.geometry===d.next&&
      m.map===d.mat.map&&m.normalMap&&m.metalnessMap&&m.roughnessMap&&eq(pipe.scope,[4525,19,0])&&p.active==='r2'&&p.unchangedReferences===true&&
      eq(wheel.scope,[5662,22,0,0])&&rw.active&&rw.verified&&rw.unchangedTwoMatrices&&rw.housing&&
      readCore.every(([o,g,m,n])=>o.geometry===g&&o.material===m&&m.name===n);
   }catch{return false;}
  };
  const baseline={ready:()=>Boolean(ready())};
  stage='Right existing clip .028 and plates';
  clip=checkpoint(await mountRightClipFinish({T,GLTFLoader,gltf,data,root,renderer,current:live,signal,ownerPreviewOptIn:true,baseline,draw}),x=>x.dispose());
  stage='Right three corner bodies';
  const cornerUrl=URL.createObjectURL(new Blob([await pinChecked('./right-corner-p0.mjs',signal,11623,cornerSha)],{type:'text/javascript'}));
  let mod;try{mod=await import(cornerUrl);}finally{URL.revokeObjectURL(cornerUrl);}
  corners=checkpoint(await mod.mountRightCornerP0({T,root,gltf,data,renderer,current:live,ready:baseline.ready,signal}),x=>x.dispose());
  const rightCornerReady=()=>live()&&corners.readback().enabled===true&&!corners.readback().failed;
  const cornerDraw=()=>draw(camera,corners);
  stage='Right single clip .029';
  try{await clip.prepareSecond({ownerSecondOptIn:true,ready:rightCornerReady,draw:cornerDraw});}
  catch(e){secondHold=String(e);ok(live()&&clip.readback().active&&clip.readback().verified&&rightCornerReady(),'Right prerequisite unexpectedly lost');}
  return Object.freeze({
   draw(cam){return draw(cam,corners);},
   readback(){return {prior:clip.readback(),corner:corners.readback(),secondHold};},
   dispose
  });
 }catch(e){dispose();throw Error(stage+': '+String(e));}
}

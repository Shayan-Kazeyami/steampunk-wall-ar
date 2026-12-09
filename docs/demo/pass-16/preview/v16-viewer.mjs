import * as T from 'three';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {DRACOLoader} from './vendor/DRACOLoader.js';
import {RoomEnvironment} from './vendor/RoomEnvironment.js';
import {prepareMarkedScene,createMarkedWall} from './runtime-preflight/marked-bank-pipeline.mjs';

const state=window.v16;
const $=q=>document.querySelector(q);
const status=$('#status'), detail=$('#detail'), notice=$('#notice'), select=$('#wall'),canvas=$('#preview');
const btn={front:$('#front'),angle:$('#angle'),fit:$('#fit'),play:$('#play'),reset:$('#reset')};
const fmt=new Intl.NumberFormat('en-US');
const wb={panel:$('#wip-panel'),state:$('#wip-state'),focus:$('#focus-wb11'),toggle:$('#toggle-wb11'),restore:$('#restore-wb11')};
const wbBank={exact:'ec5d1c30e597228176efa931ff677b8d3cf1d1ea05521a922348eafcc47972d6',
  compact:'a010df6596a27952030593476c4e74960ab6854e7e5a695a2e021fb9836c8bb5'};
let wipOverlay=null,wipJob=null,wipVersion=0;
const wbURL='./wip/wb11-r3/wb11-r3-overlay.mjs';
const titleOf={'garage-right':'Garage Right','garage-left':'Garage Left',narrow:'Narrow',house:'House','left-side':'Left Side','right-side':'Right Side',driveway:'Driveway'};
const check=(b,msg)=>{if(!b)throw new Error(msg);};
const equal=(a,b)=>a.length===b.length&&[...a].sort().join('\x1f')===[...b].sort().join('\x1f');
const hex=ab=>Array.from(new Uint8Array(ab),x=>x.toString(16).padStart(2,'0')).join('');
const budgetMs=90000;
let generation=0,renderer,draco,loader,lights,scene,camera,current=null,queued=null,inLoop=false,navigating=false;
let profile,map,manifest,approval,animation,reviewReceipt,box,focus=new T.Vector3(),size=new T.Vector3();
let orbit={yaw:0,pitch:0,zoom:1,mode:'front'},drag=null,clipT=0,clipStart=null,dirty=true,lastDpr=0,revs=0;

function banner(phase,main,sub=''){
 state.phase=phase;status.textContent=main;detail.textContent=sub;notice.hidden=phase==='ready';notice.dataset.error=phase==='error'?'true':'false';
 state.log('view-'+phase,main,sub?{detail:sub}:{});
}
function lock(on){
 for(const n of Object.keys(btn))btn[n].disabled=on || (n==='play'&&!current?.motion.clipIds.length);
}
function setClipLabel(label){btn.play.textContent=label;}
async function readJSON(url,expected){
 const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(25000)}),contentType=r.headers.get('content-type')||'';
 state.log('json',url,{status:r.status,mime:contentType});
 check(r.ok,'HTTP '+r.status+' for '+url);
 check(/json/i.test(contentType),'Expected JSON for '+url+'; received '+contentType);
 const bytes=await r.arrayBuffer();
 if(expected){const digest=hex(await crypto.subtle.digest('SHA-256',bytes));check(digest===expected,'Wrong file SHA for '+url);}
 try{return JSON.parse(new TextDecoder().decode(bytes));}catch{throw Error('Unreadable JSON returned by '+url);}
}
function requestPinned(url,opts={}){
 return fetch(url,opts).then(r=>{
  const mime=r.headers.get('content-type')||'';
  state.log('vault-response',new URL(url,location.href).pathname,{status:r.status,mime,bytes:r.headers.get('content-length')});
  if(!r.ok)throw Error('HTTP '+r.status+' while fetching '+url);
  if(!/json|application\/octet-stream|text\/plain/i.test(mime))throw Error('Unexpected vault MIME '+mime+' at '+url);
  return r;
 });
}
function viewPath(url){
 check(typeof url==='string'&&/^vaults\/[a-z0-9_.-]+\.gltf$/i.test(url),'Untrusted package path '+url);
 return './bank-pack/'+url;
}
function exactBanks(wallId){
 const available=map.byWall?.[wallId], selected=manifest.walls[wallId];
 check(available,'Wall not in the staged package: '+wallId);
 const assetsByBank={};
 for(const p of selected.objects){
  if(!p.mesh)continue;
  const a=manifest.assets[p.mesh];
  check(a?.bank,'Scene asset does not identify a bank: '+p.mesh);
  (assetsByBank[a.bank]??=new Set()).add(p.mesh);
 }
 check(equal(Object.keys(assetsByBank),Object.keys(available)),'Scene and package bank coverage disagree for '+wallId);
 for(const [key,ids] of Object.entries(assetsByBank)){
  const row=available[key];
  check(equal([...ids],row.assetIds),'Wrong active asset roster for '+wallId+'/'+key);
  check(equal([...new Set([...ids].map(id=>String(manifest.assets[id].sourceMeshIndex)))],row.selectedMeshIndices.map(String)),'Wrong active mesh index roster for '+wallId+'/'+key);
 }
 const seeds={};
 // prepareMarkedScene validates every wall before network I/O; it only loads the selected wall's map entries.
 for(const group of Object.values(map.byWall))for(const [key,row] of Object.entries(group))seeds[key]??=row;
 for(const [key,row] of Object.entries(available))seeds[key]=row;
 return Object.fromEntries(Object.entries(seeds).map(([k,row])=>{
   check(row.sourceSHA256===reviewReceipt.banks[k]?.sha256,'Vault source pin mismatch for '+k);
   return [k,{kind:k==='fallback'?'approved-original':'optimized',url:viewPath(row.url),expectedSHA256:row.sha256,fetchImpl:requestPinned}];
 }));
}
function setup(){
 renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
 renderer.outputColorSpace=T.SRGBColorSpace;
 scene=new T.Scene();scene.background=new T.Color('#252a2b');
 camera=new T.PerspectiveCamera(36,1,.01,2000);
 scene.add(new T.HemisphereLight('#fff7e8','#50483d',1.55));
 const l=new T.DirectionalLight('#fff0db',2.4);l.position.set(-3,4,6);scene.add(l);
 const rim=new T.DirectionalLight('#aaccd4',.5);rim.position.set(4,1,3);scene.add(rim);
 try{const room=new RoomEnvironment();const pmrem=new T.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(room,.02).texture;room.dispose?.();pmrem.dispose();}catch(e){state.log('environment-warning',String(e.message||e));}
 draco=new DRACOLoader().setDecoderPath('./vendor/draco/');
 const manager=new T.LoadingManager();
 manager.onProgress=(url,n,total)=>state.log('asset-progress',url,{loaded:n,total});
 manager.onError=url=>state.log('asset-error',url);
 loader=new GLTFLoader(manager).setDRACOLoader(draco);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(navigating)return;state.error='WebGL context lost';banner('error','WebGL context lost','Reload to reopen this private demo.');lock(true);});
}
function writeWipState(kind,message){
 state.materialReview={id:'WB11 R3',placement:'n5123',primitive:0,phase:kind,message};
 wb.state.textContent=message;wb.panel.dataset.preview=kind==='on'?'on':'off';
 wb.toggle.setAttribute('aria-pressed',String(kind==='on'));
 wb.toggle.disabled=kind==='loading'||kind==='on'||!current;
 wb.restore.disabled=kind!=='loading'&&kind!=='on';
 state.log('wip-'+kind,message,{placement:'n5123',primitive:0});
}
function clearWip({hide=false}={}){
 wipVersion++;
 wipJob?.abort();wipJob=null;
 wipOverlay?.dispose();wipOverlay=null;
 if(hide){
   wb.panel.hidden=true;document.body.classList.remove('wb11-enabled');
   wb.focus.disabled=true;wb.toggle.disabled=true;wb.restore.disabled=true;
   wb.toggle.setAttribute('aria-pressed','false');
   delete state.materialReview;
 }else{
   writeWipState('stock','Stock material · WIP is off');
 }
 dirty=true;
}
function materialControlsFor(wallId){
 if(wallId!=='left-side')return;
 const vault=map.byWall[wallId]?.fallback;
 if(vault?.sha256!==wbBank[map.variant]){
   state.log('wip-gate','Left Side bank does not match the verified WB11 R3 receiver');
   return;
 }
 wb.panel.hidden=false;document.body.classList.add('wb11-enabled');
 wb.focus.disabled=false;clearWip();
}
// Test/read-only evidence point for this isolated camera-off viewer.
state.inspectWB11=()=>{
 if(state.wallId!=='left-side'||!current)return null;
 const host=current.nodes.get('n5123'),fixture=host?.children[0];
 if(!fixture?.geometry)return null;
 const binding=o=>({object:o.uuid,geometry:o.geometry?.uuid,material:o.material?.uuid});
 const others=[];current.anchor.traverse(o=>{if(o.isMesh&&o!==fixture)others.push(binding(o));});
 return {fixture:binding(fixture),triangles:fixture.geometry.index.count/3,hasUV2:fixture.geometry.hasAttribute('uv2'),
    aoUUID:fixture.material.aoMap?.uuid??null,lensBulb:host.children.slice(1).map(binding),others};
};
async function showWip(){
 if(!current||state.wallId!=='left-side'||wipOverlay||wipJob)return;
 const a=current,v=++wipVersion,controller=new AbortController();
 wipJob=controller;
 writeWipState('loading','Checking the WIP casting…');
 try{
   const {applyWB11R3}=await import(wbURL);
   if(controller.signal.aborted)return;
   const overlay=await applyWB11R3({T,wallId:'left-side',assembly:a,manifest,
       fetchImpl:(url,opts={})=>fetch(url,{...opts,signal:controller.signal})});
   if(v!==wipVersion||a!==current||controller.signal.aborted){overlay.dispose();return;}
   check(overlay.applied===true&&overlay.placement==='n5123'&&overlay.primitive===0,'Wrong material preview receiver');
   wipOverlay=overlay;
   writeWipState('on','WIP material active · Left Side casting only');
   state.materialReview.evidence={wall:overlay.wall,triangles:overlay.triangles,aoPreserved:overlay.aoPreserved,material:overlay.material,
      sourceBankVariant:map.variant,sourceBankSha:map.byWall['left-side'].fallback.sha256};
   dirty=true;
 }catch(e){
   if(v!==wipVersion||controller.signal.aborted)return;
   writeWipState('error','Stock kept · WIP unavailable: '+String(e.message||e));
 }finally{if(wipJob===controller)wipJob=null;}
}
function boundsFor(obj){
 box=new T.Box3().setFromObject(obj);check(!box.isEmpty(),'Decoded geometry is empty');
 box.getCenter(focus);box.getSize(size);
 check([size.x,size.y,size.z].every(Number.isFinite),'Geometry bounds invalid');
}
function align(){
 if(!box||!camera)return;
 const fov=T.MathUtils.degToRad(camera.fov);
 const aspect=Math.max(.3,camera.aspect);
 const visHeight=Math.max(.0001,size.y,size.x/aspect);
 const base=visHeight*.58/Math.tan(fov*.5)+size.z*.55;
 const ext=Math.max(size.x,size.y,size.z,.001),radius=Math.max(base*orbit.zoom,ext*.25);
 camera.position.copy(focus).add(new T.Vector3(
   Math.sin(orbit.yaw)*Math.cos(orbit.pitch),Math.sin(orbit.pitch),Math.cos(orbit.yaw)*Math.cos(orbit.pitch)
 ).multiplyScalar(radius));
 camera.near=Math.max(.0001,ext/1000);camera.far=Math.max(100,ext*100);
 camera.lookAt(focus);camera.updateProjectionMatrix();dirty=true;
}
function view(mode){
 orbit={yaw:mode==='angle'?.36:0,pitch:mode==='angle'?.19:0,zoom:1,mode};
 btn.front.setAttribute('aria-pressed',String(mode==='front'));
 btn.angle.setAttribute('aria-pressed',String(mode==='angle'));
 align();
}
function refresh(now){
 requestAnimationFrame(refresh);
 if(!renderer||renderer.getContext().isContextLost())return;
 const rect=canvas.getBoundingClientRect(),dp=Math.min(1.5,window.devicePixelRatio||1);
 const width=Math.max(1,Math.round(rect.width)),height=Math.max(1,Math.round(rect.height));
 if(lastDpr!==dp|| Math.abs(canvas.width-width*dp)>1 || Math.abs(canvas.height-height*dp)>1){
  if(dp!==lastDpr){renderer.setPixelRatio(dp);lastDpr=dp;}
  renderer.setSize(width,height,false);camera.aspect=width/height;align();dirty=true;
 }
 if(current&&clipStart!==null){clipT=(now-clipStart)/1000;for(const id of current.motion.clipIds)current.motion.applyClip(id,clipT);dirty=true;}
 if(!dirty)return;
 renderer.render(scene,camera);dirty=false;revs++;
 if(current&&state.phase==='ready'){
  state.frames=revs;state.draws=renderer.info.render.calls;state.renderedTriangles=renderer.info.render.triangles;
 }
}
function stop(){clipT=0;clipStart=null;setClipLabel('Play motion');}
function timedLoad(p,activeWall){
 let timer;const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Wall load exceeded '+Math.round(budgetMs/1000)+' seconds: '+activeWall)),budgetMs);});
 return Promise.race([p,timeout]).finally(()=>clearTimeout(timer));
}
async function selectWall(wall){
 generation++;
 queued={id:wall,generation};
 if(inLoop)return;
 inLoop=true;
 try{
  while(queued){
   const {id,generation:start}=queued;queued=null;
   stop();clearWip({hide:true});current?.dispose();current=null;renderer.renderLists.dispose();T.Cache.clear();box=null;dirty=true;lock(true);
   const label=titleOf[id]||id;
   $('#wall-name').textContent=label;$('#wall-metrics').textContent='';
   banner('loading','Loading '+label,(map.variant==='exact'?'Exact source textures':'Compact demo textures')+' · '+(map.bytesByWall[id]/1e6).toFixed(1)+' MB staged for this wall');
   state.wallId=id;state.error=null;state.renderedTriangles=0;
   let timedOut=false, pair=null;
   const startAt=performance.now();
   try{
    const staged=prepareMarkedScene({manifest,registrations:exactBanks(id),authority:approval});
    const raw=createMarkedWall({prepared:staged,T,loader,animation,wallId:id});
    raw.then(a=>{if(timedOut)a.dispose();}).catch(()=>{});
    pair=await timedLoad(raw,id).catch(e=>{timedOut=true;throw e;});
    if(start!==generation){pair.dispose();continue;}
    boundsFor(pair.anchor);
    const stats=profile.statusByWall[id];
    check(pair.stats.approvedOriginalAttachments===stats.approvedOriginals+stats.unverifiedOriginalsDemoOnly&&pair.stats.renderAttachments===stats.placements,'Renderer does not match demo placement receipt');
    current=pair;scene.add(pair.anchor);materialControlsFor(id);view('front');lock(false);
    $('#wall-metrics').textContent=fmt.format(stats.placements)+' placements · '+fmt.format(stats.approvedOriginals)+' approved originals · '+fmt.format(stats.unverifiedOriginalsDemoOnly)+' unverified originals';
    state.result={...pair.stats,cameraOff:true,variant:map.variant,wall:id,approvedOriginals:stats.approvedOriginals,
      demoOnlyUnverifiedOriginals:stats.unverifiedOriginalsDemoOnly,crossesOmitted:stats.omittedCrosses,
      expectedTriangles:stats.triangles,clips:pair.motion.clipIds,bounds:size.toArray(),bankBytes:map.bytesByWall[id],
      decodedInMs:Math.round(performance.now()-startAt)};
    banner('ready',label+' loaded');
   }catch(e){
     if(pair&&current!==pair){pair.dispose();}
     if(start!==generation||navigating)continue;
     const msg=String(e.message||e);
     state.error=msg;banner('error','This wall did not load.',msg);
     state.log('wall-load-error',msg,{wall:id});lock(true);
   }
  }
 }finally{inLoop=false;}
}
btn.front.onclick=()=>view('front');btn.angle.onclick=()=>view('angle');
btn.fit.onclick=()=>{if(current)boundsFor(current.anchor);orbit.zoom=1;align();};
wb.focus.onclick=()=>{const host=current?.nodes.get('n5123');if(host&&state.wallId==='left-side'){boundsFor(host);view('front');state.log('wip-focus','Inspecting the verified casting and its unchanged lens/bulb');}};
wb.toggle.onclick=showWip;
wb.restore.onclick=()=>clearWip();
btn.play.onclick=()=>{if(!current)return;
 if(clipStart===null){clipStart=performance.now()-clipT*1000;setClipLabel('Pause');}
 else{clipStart=null;setClipLabel('Resume');}
};
btn.reset.onclick=()=>{stop();current?.reset();dirty=true;};
select.onchange=()=>{
 if(map?.variant==='exact'){
   // The exact wall pack can allocate several hundred MB. Navigate instead of
   // mounting all seven render lifetimes in the same document/decoder cache.
   const u=new URL(location.href);
   u.searchParams.set('wall',select.value);
   if(u.href!==location.href){
     navigating=true;lock(true);select.disabled=true;
     banner('loading','Opening '+(titleOf[select.value]||select.value),'Exact texture preview opens each wall in a clean viewer.');
     location.assign(u);
     return;
   }
 }
 selectWall(select.value);
};
addEventListener('pagehide',()=>{
 navigating=true;stop();
 try{clearWip({hide:true});current?.dispose();current=null;draco?.dispose();scene?.environment?.dispose();renderer?.renderLists.dispose();renderer?.dispose();renderer?.forceContextLoss();}
 catch(e){state.log('close-warning',String(e.message||e));}
});
addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
canvas.addEventListener('pointerdown',e=>{if(!current)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId);});
canvas.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 orbit.yaw-=(e.clientX-drag.x)*.008;orbit.pitch=T.MathUtils.clamp(orbit.pitch+(e.clientY-drag.y)*.008,-1.43,1.43);
 drag.x=e.clientX;drag.y=e.clientY;align();
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,()=>drag=null);
canvas.addEventListener('wheel',e=>{if(!current)return;e.preventDefault();orbit.zoom=T.MathUtils.clamp(orbit.zoom*Math.exp(e.deltaY*.001),.3,5);align();},{passive:false});
try{
 banner('loading','Checking the V16 package…');
 [map,reviewReceipt]=await Promise.all([readJSON('./bank-pack/meta/bank-map.v16.json'),readJSON('./scene.v16.demo.receipt.json')]);
 check(map.sceneSHA256===reviewReceipt.sceneSHA256&&map.ownerAuthoritySHA256===reviewReceipt.authoritySHA256,'Package does not match this V16 review revision');
 [manifest,approval,animation]=await Promise.all([
  readJSON('./scene.v16.demo.json',map.sceneSHA256),readJSON('./approval.v16.demo.json',map.ownerAuthoritySHA256),readJSON('./animation.v1.json')
 ]);
 profile=manifest.reviewProfile;
 if(map.variant==='compact')$('.badge').textContent='Camera off · Compact preview textures';
 check(profile?.notProductionApproval&&approval.isDemoOnly&&approval.expectedOriginalAttachmentCount===map.renderAuthorityCount,'Demo authority was not loaded');
 setup();requestAnimationFrame(refresh);
 for(const w of Object.keys(manifest.walls))select.add(new Option(titleOf[w]||w,w));
 const preferred=new URL(location.href).searchParams.get('wall');
 select.value=manifest.walls[preferred]?preferred:'garage-left';select.disabled=false;
 await selectWall(select.value);
}catch(e){
 const msg=String(e.message||e);state.error=msg;banner('error','Preview could not open.',msg);state.log('bootstrap-error',msg);
}

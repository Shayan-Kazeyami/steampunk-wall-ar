import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {prepareLeftMaterialDraft} from './left-material-draft.mjs';
const PAGES='https://shayan-kazeyami.github.io/steampunk-wall-ar/';
const path='walls/stage/Models/delivery-wave-2026-10-26/reconstruction/';
const modelUrl=new URL(path+'continuation-44/side-brick-isolated/material-v1/left-browser/edge-analysis/group10-restore/candidate-v1/wall.gltf',PAGES);
const pin='83006bac4179870e51536febd642243e15754afdb6e689b28bf31eb0f5b31c86';
const gz=new Map([[0,['continuation-25/left-wall-geometry-v1/geometry.bin','e15fc4f9ddcf0b68c4b908b9472ee1e005543a9b2bee8340f91f4822a3d2f53f']],[6,['continuation-44/side-brick-isolated/material-v1/left-cluster-with-relief/candidate-v1/brick-frozen-streams.bin','fdfd9a9ba9ef214e8b9e4cfb62ed8c1f67aad1bd1800afde69cc9d93eba06825']]]);
const $=id=>document.getElementById(id),dir=new URL('./',modelUrl);
const ac=new AbortController();let stage,r,c,scene,controls,dispose,paint=()=>{};
const sha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const fetchExact=async u=>{const q=await fetch(u,{signal:ac.signal});if(!q.ok)throw Error('asset '+q.status);return q;};
window.addEventListener('pagehide',()=>{ac.abort();dispose?.();r?.dispose()},{once:true});
try{
 const raw=await(await fetchExact(modelUrl)).arrayBuffer();
 if(raw.byteLength!==7416480||await sha(raw)!==pin)throw Error('stock identity changed');
 const loader=new GLTFLoader();
 loader.register(parser=>({name:'ExactLeftGzip',beforeRoot(){
  const old=parser.loadBuffer;
  parser.loadBuffer=async i=>{
   if(!gz.has(i))return old.call(parser,i);
   const [u,h]=gz.get(i),s=await fetchExact(new URL(path+u+'.gz',PAGES));
   const b=await new Response(s.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
   if(b.byteLength!==parser.json.buffers[i].byteLength||await sha(b)!==h)throw Error('geometry pin mismatch '+i);
   return b;
  };
 }}));
 const gltf=await loader.parseAsync(raw,dir.href);
 const opts=new URL(location.href).searchParams.getAll('left-material-draft');
 if(opts.length===1&&opts[0]==='1'){
  try{stage=await prepareLeftMaterialDraft({T,loaded:gltf,stockBytes:raw,explicit:true,signal:ac.signal});}
  catch(e){$('quality').textContent='Draft unavailable • original shown';console.warn(e)}
 }
 scene=new T.Scene();scene.add(gltf.scene);
 r=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'low-power'});
 r.setClearColor(0x17232f);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;
 r.setPixelRatio(Math.min(1.25,devicePixelRatio));$('viewer').appendChild(r.domElement);
 const env=new T.PMREMGenerator(r);scene.environment=env.fromScene(new RoomEnvironment(),.04).texture;env.dispose();
 scene.add(new T.HemisphereLight(0xffffff,0xaaaaaa,2));
 const key=new T.DirectionalLight(0xffffff,3);key.position.set(1,2,4);scene.add(key);
 c=new T.OrthographicCamera(-1,1,1,-1,.001,12);controls=new OrbitControls(c,r.domElement);
 controls.target.set(0,0,.015);controls.minZoom=.5;controls.maxZoom=5;
 const shape=()=>{const w=$('viewer').clientWidth,h=$('viewer').clientHeight,a=w/h,H=Math.max(.46,1.13/a);r.setSize(w,h,false);c.top=H/2;c.bottom=-H/2;c.left=-H*a/2;c.right=H*a/2;c.updateProjectionMatrix();paint();};
 paint=()=>r.render(scene,c);
 function pose(view){
  controls.target.set(0,0,.016);c.zoom=1;c.position.set(...(view==='front'?[0,0,1]:[.58,.23,.8]));
  c.lookAt(controls.target);c.updateProjectionMatrix();controls.update();paint();
 }
 controls.addEventListener('change',paint);new ResizeObserver(shape).observe($('viewer'));shape();
 function set(on){stage?.set(on);$('draft').setAttribute('aria-pressed',String(on));$('original').setAttribute('aria-pressed',String(!on));paint();}
 $('front').onclick=()=>pose('front');$('angle').onclick=()=>pose('angle');
 $('original').onclick=()=>set(false);$('draft').onclick=()=>set(true);$('draft').disabled=!stage;
 $('status').textContent=stage?'Camera off • drag to orbit, scroll or pinch to zoom':'Camera off • original finish';
 dispose=()=>{stage?.dispose();controls.dispose()};
 pose('front');set(Boolean(stage));document.body.dataset.phase='ready';
}catch(e){$('status').textContent='Wall unavailable: '+e.message;document.body.dataset.phase='error';console.warn(e)}

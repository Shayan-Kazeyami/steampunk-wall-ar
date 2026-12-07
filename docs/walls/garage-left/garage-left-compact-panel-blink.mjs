/* Garage Left V10 lookup in the moving native panel frame. Same exact source proxy and blink timing. */
export const MODEL_SHA='f39c62a770e4ea31338b2be04748ed80e7d3a2b89cac6b86e2face96246e73c1';
let mountSerial=0;
const SOURCE_ROLE='historical_source_material:Emission';
const MODES=new Set(['play','pause','off']);
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const smooth=x=>{const u=clamp(x,0,1);return u*u*(3-2*u);};
const enforce=(ok,what)=>{if(!ok)throw Error('Garage Left light blinking: '+what);};

export function mountGarageLeftLightBlink({T,root,renderer,wallId,verifiedHash,nativeCompact,reducedMotion=false,mode='play'}){
 enforce(nativeCompact===true&&wallId==='garage-left'&&verifiedHash===MODEL_SHA&&T.REVISION==='158'&&renderer?.capabilities.isWebGL2&&root?.isObject3D,'scope or renderer');
 enforce(MODES.has(mode),'unrecognized control state');
 const probes=[];const donors=[];
 root.traverse(o=>{if(o.isMesh&&o.userData.ar_source_subset===SOURCE_ROLE)donors.push(o);if(o.isInstancedMesh&&o.userData.transmissionProxy===true)probes.push(o);});
 const proxy=probes[0], mat=proxy?.material, sourceMat=donors[0]?.material;
 enforce(probes.length===1&&proxy.parent===root&&proxy.count===16&&donors.length===16&&donors.every(o=>o.geometry===proxy.geometry&&o.material===donors[0].material)&&
  mat?.isMeshStandardMaterial&&mat.emissiveIntensity===20000&&mat.emissive.equals(sourceMat.emissive)&&sourceMat.transmission===1&&sourceMat.emissiveIntensity===20000&&
  sourceMat.onBeforeCompile===T.Material.prototype.onBeforeCompile&&sourceMat.customProgramCacheKey===T.Material.prototype.customProgramCacheKey&&
  mat.onBeforeCompile===T.Material.prototype.onBeforeCompile&&mat.customProgramCacheKey===T.Material.prototype.customProgramCacheKey,'pinned optical path missing; no blink');
 root.updateWorldMatrix(true,true);
 if(proxy.geometry.boundingBox===null)proxy.geometry.computeBoundingBox();
 const M0=new T.Matrix4(),point=new T.Vector3(),P=[];
 const inversePanel=new T.Matrix4();
 const syncPanelFrame=()=>{root.updateWorldMatrix(true,false);inversePanel.copy(root.matrixWorld).invert();};
 syncPanelFrame();
 const directOrigins=donors.map(o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld).applyMatrix4(inversePanel));
 for(let i=0;i<16;i++){
  proxy.getMatrixAt(i,M0);point.setFromMatrixPosition(M0).applyMatrix4(proxy.matrixWorld).applyMatrix4(inversePanel);
  enforce(directOrigins.filter(v=>v.distanceTo(point)<5e-7).length===1,'proxy must match one original source node');
  P.push({i,x:point.x,y:point.y,z:point.z});
 }
 P.sort((a,b)=>b.y-a.y);
 const halves=[P.slice(0,8),P.slice(8)];const topGap=Math.min(...halves[0].map(x=>x.y))-Math.max(...halves[1].map(x=>x.y));
 enforce(topGap>.025&&halves.every(row=>Math.max(...row.map(x=>x.y))-Math.min(...row.map(x=>x.y))<.01),'unexpected window rows');
 const loc=halves.flatMap((row,j)=>row.sort((a,b)=>a.x-b.x).map(({i},k)=>({index:i,wallRow:j,wallColumn:k,offsetMs:480+k*355+j*1120})));
 enforce(new Set(loc.map(v=>v.index)).size===16,'duplicate optical position');
 const xMin=(halves[0][0].x+halves[1][0].x)/2;
 const xMax=(halves[0][7].x+halves[1][7].x)/2, step=(xMax-xMin)/7;
 const yMed=(Math.min(...halves[0].map(x=>x.y))+Math.max(...halves[1].map(x=>x.y)))/2;
 const originGrid=new T.Vector3(xMin,1/step,yMed);
 const originalSlots=new Int32Array(loc.map(v=>v.index));
 enforce(step>.025&&halves.every((row,j)=>row.every(({x,y},k)=>Math.abs((x-xMin)/step-k)<.20&&Number(y<yMed)===j)),'authored source grid fit');
 const offsets=new Float32Array(16);loc.forEach(v=>{offsets[v.index]=v.offsetMs;});
 const gain=new Float32Array(16).fill(1);
 const scopeProgram=String(++mountSerial); // Three r158 caches per-material uniform bindings by this key.
 const original=mat.onBeforeCompile,key=mat.customProgramCacheKey, sourceOriginal=sourceMat.onBeforeCompile, sourceKey=sourceMat.customProgramCacheKey;
 const period=13100, every=50, fade=1560, hold=280, lastDip=fade*2+hold;
 const minGain=0.004;
 const rolesStamp=donors.map(o=>[o,o.parent,o.geometry,o.material]);
 const opticalStamp=[proxy.geometry,proxy.material,proxy.parent,proxy.onBeforeRender];
 let disposed=false,reduced=!!reducedMotion, t=0, last=null, painted=-Infinity, travelling=false, compiled=false,directCompiled=false;
 const compile=(shader,renderer)=>{
  original.call(mat,shader,renderer);
  enforce(shader.vertexShader.includes('#include <begin_vertex>')&&shader.fragmentShader.includes('#include <emissivemap_fragment>'),'Three r158 shader chunks missing');
  shader.uniforms.garageLeftBlinkGain={value:gain};
  shader.vertexShader='uniform float garageLeftBlinkGain[16];\nvarying float vGarageLeftBlinkGain;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGarageLeftBlinkGain = garageLeftBlinkGain[ gl_InstanceID ];');
  shader.fragmentShader='varying float vGarageLeftBlinkGain;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vGarageLeftBlinkGain;');
  compiled=true;
 };
 const cacheKey=()=> 'kazeyami:garage-left-signed-v10:original-proxy-breath16-r158-v3:'+scopeProgram;
 const directCompile=(shader,renderer)=>{
  sourceOriginal.call(sourceMat,shader,renderer);
  enforce(shader.vertexShader.includes('#include <begin_vertex>')&&shader.fragmentShader.includes('#include <emissivemap_fragment>'),'direct source shader chunks missing');
  shader.uniforms.garageLeftBlinkGain={value:gain};
  shader.uniforms.garageLeftBlinkGrid={value:originGrid};
  shader.uniforms.garageLeftInversePanel={value:inversePanel};
  shader.uniforms.garageLeftOriginalSlots={value:originalSlots};
  const vertex='uniform float garageLeftBlinkGain[16];\nuniform vec3 garageLeftBlinkGrid;\nuniform mat4 garageLeftInversePanel;\nuniform int garageLeftOriginalSlots[16];\nvarying float vGarageLeftBlinkGain;\n';
  const slot='#include <begin_vertex>\nvec3 glLocalLamp=(garageLeftInversePanel*modelMatrix[3]).xyz;\nint glBlinkCol=int(clamp(floor((glLocalLamp.x-garageLeftBlinkGrid.x)*garageLeftBlinkGrid.y+0.5),0.0,7.0));\nint glBlinkRow=glLocalLamp.y<garageLeftBlinkGrid.z?1:0;\nvGarageLeftBlinkGain=garageLeftBlinkGain[garageLeftOriginalSlots[glBlinkRow*8+glBlinkCol]];';
  shader.vertexShader=vertex+shader.vertexShader.replace('#include <begin_vertex>',slot);
  shader.fragmentShader='varying float vGarageLeftBlinkGain;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vGarageLeftBlinkGain;');
  directCompiled=true;
 };
 const directKey=()=> 'kazeyami:garage-left-signed-v10:original-emission-breath16-r158-v3:'+scopeProgram;
 mat.onBeforeCompile=compile;mat.customProgramCacheKey=cacheKey;mat.needsUpdate=true;
 sourceMat.onBeforeCompile=directCompile;sourceMat.customProgramCacheKey=directKey;sourceMat.needsUpdate=true;
 function sameRefs(){return !disposed&&proxy.geometry===opticalStamp[0]&&proxy.material===opticalStamp[1]&&proxy.parent===opticalStamp[2]&&proxy.onBeforeRender===opticalStamp[3]&&
  rolesStamp.every(([o,p,g,m])=>o.parent===p&&o.geometry===g&&o.material===m);}
 function steady(){let delta=false;for(let i=0;i<16;i++){if(gain[i]!==1)delta=true;gain[i]=1;}return delta;}
 function setMode(next){
  enforce(!disposed&&MODES.has(next),'invalid control or closed');
  if(mode===next)return false;
  mode=next;last=null;travelling=false;
  if(next==='off'){t=0;painted=-Infinity;return steady();}
  return false;
 }
 function setReducedMotion(next){
  enforce(!disposed,'closed control');next=!!next;
  if(reduced===next)return false;
  reduced=next;last=null;travelling=false;t=0;painted=-Infinity;
  return steady();
 }
 function tick(now, visible=true){
  if(disposed||!Number.isFinite(now))return false;
  syncPanelFrame();
  if(!visible||reduced||mode!=='play'){last=null;travelling=false;return false;}
  if(last===null){last=now;travelling=true;return false;}
  const dt=clamp(now-last,0,150);last=now;
  t+=dt;
  if(t-painted<every)return false;
  painted=t;let delta=false;
  for(let i=0;i<16;i++){
   const p=t-offsets[i];const q=p<0?-1:p%period;
   let dh=0;
   if(q>=0&&q<lastDip)dh=q<fade?smooth(q/fade):q<fade+hold?1:1-smooth((q-fade-hold)/fade);
   const val=Math.fround(1-(1-minGain)*dh);
   if(gain[i]!==val){gain[i]=val;delta=true;}
  }
  return delta;
 }
 function fixtureSlot(d){
  const point=new T.Vector3().setFromMatrixPosition(d.matrixWorld).applyMatrix4(inversePanel);
  const col=Math.min(7,Math.max(0,Math.floor((point.x-originGrid.x)*originGrid.y+.5)));
  const row=point.y<originGrid.z?1:0;
  return originalSlots[row*8+col];
 }
 function readback(){return {lookupSlots:donors.map(fixtureSlot), mode,reducedMotion:reduced,travelling,elapsedMs:t,originalReferences:sameRefs(),compiled,directCompiled,boundOriginalEmitterCount:16,role:S0(),phaseLocations:loc,levels:[...gain],additionalObjects:0,additionalDrawBatches:0,rateHz:1/(period/1000),dimRampMs:fade,baseIntensity:mat.emissiveIntensity};}
 function S0(){return proxy.userData.transmissionProxy===true?SOURCE_ROLE:null;}
 function dispose(){
  if(disposed)return;
  steady();disposed=true;travelling=false;last=null;
  if(mat.onBeforeCompile===compile)mat.onBeforeCompile=original;
  if(mat.customProgramCacheKey===cacheKey)mat.customProgramCacheKey=key;
  if(sourceMat.onBeforeCompile===directCompile)sourceMat.onBeforeCompile=sourceOriginal;
  if(sourceMat.customProgramCacheKey===directKey)sourceMat.customProgramCacheKey=sourceKey;
  mat.needsUpdate=true;sourceMat.needsUpdate=true;
 }
 return {setMode,setReducedMotion,tick,dispose,readback,syncPanelFrame,usesOriginalOptics:()=>!disposed&&!reduced&&mode!=='off'};
}

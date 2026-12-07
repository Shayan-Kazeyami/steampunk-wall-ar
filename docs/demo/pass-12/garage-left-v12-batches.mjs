// Isolated Garage Left V12 proof. Original mesh/material/node ownership never changes.
const PIN='f39c62a770e4ea31338b2be04748ed80e7d3a2b89cac6b86e2face96246e73c1';
const need=(x,m)=>{if(!x)throw Error('Garage Left V12: '+m);};
const defs={
 plastic:{ids:[...Array(16)].map((_,i)=>i+1),tri:5160,role:'plastic'},
 silver:{ids:[...Array(16)].map((_,i)=>i+33),tri:1200,role:'silver'},
 valves:{ids:[84,137],tri:17999},
 inner:{ids:[86,87,88,89,90,91,92,93,94,95,96,97],tri:4641},
 clock101:{ids:[104,107,111,115,119,123,127],tri:101},
 clock1179:{ids:[129,132],tri:1179},
 pointers:{ids:[138,139],tri:560},
};
export const groupsAvailable=Object.freeze(Object.keys(defs));
export function installGarageLeftV12({T,r,root,scene,camera,sha,gltf}){
 need(sha===PIN&&T.REVISION==='158'&&r.capabilities.isWebGL2&&r.getRenderTarget()===null&&gltf.scene===root,'model/renderer mismatch');
 let enabled=new Set(),disposed=false,context=null;
 root.updateWorldMatrix(true,true);
 const objects=new Map(), groups=new Map();
 const fr=new T.Frustum(),pm=new T.Matrix4();
 const names=new Map();root.traverse(o=>{if(o.isMesh){const l=names.get(o.name)||[];l.push(o);names.set(o.name,l);}});
 const counters={frames:0,submissions:{},fallback:{}};
 const stockDirect=r.renderBufferDirect,stockRender=r.render;
 for(const [k,p]of Object.entries(defs)){
  const parser=gltf.parser;
  // r158 associations are shared/mutate for clone siblings. Serialized names
  // are verified against the exact asset instead of ambiguous parser indices.
  const members=p.ids.map(i=>{
   const d=parser.json.nodes[i];const got=names.get(T.PropertyBinding.sanitizeNodeName(d.name));
   need(got?.length===1,'source node '+i);return got[0];
  });
  const g=members[0].geometry,m=members[0].material;
  need(g?.index?.count===p.tri*3&&m&&!Array.isArray(m)&&!m.transmission&&!m.transparent&&!m.alphaHash&&m.depthWrite&&m.colorWrite&&m.visible,'not stock opaque or geometry changed '+k);
  need(m.onBeforeCompile===T.Material.prototype.onBeforeCompile&&m.customProgramCacheKey===T.Material.prototype.customProgramCacheKey,'cannot share custom stock material '+k);
  need(members.every(o=>o.parent&&o.geometry===g&&o.material===m&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.children.length&&
   !o.castShadow&&!o.receiveShadow&&o.frustumCulled&&o.onBeforeRender===T.Object3D.prototype.onBeforeRender&&o.onAfterRender===T.Object3D.prototype.onAfterRender),'stock callbacks/shape '+k);
  if(p.role)need(new Set(members.map(o=>o.userData.ar_source_component)).size===16&&members.every(o=>o.userData.ar_source_subset==='historical_source_material:'+p.role),'not 16 exact fixture seats');
  for(const sign of [1,-1]){
  const subset=members.filter(o=>Math.sign(o.matrixWorld.determinant())===sign);
  if(subset.length<2)continue;
  const family=k+(members.length===subset.length?'':sign>0?':forward':':mirrored');
  const c=m.clone(),mx=subset.map(()=>new T.Matrix4()),mv=subset.map(()=>new T.Matrix4()),nm=subset.map(()=>new T.Matrix3());
  const uniform={g12M:{value:mx},g12MV:{value:mv},g12N:{value:nm}};
  c.onBeforeCompile=s=>{
   need(s.vertexShader.includes('#include <project_vertex>')&&s.vertexShader.includes('#include <defaultnormal_vertex>'),'pinned shader '+k);
   Object.assign(s.uniforms,uniform);
   const N=subset.length;
   s.vertexShader='uniform mat4 g12M['+N+'];\nuniform mat4 g12MV['+N+'];\nuniform mat3 g12N['+N+'];\n'+
    '#undef USE_INSTANCING\n#define modelMatrix g12M[gl_InstanceID]\n#define modelViewMatrix g12MV[gl_InstanceID]\n#define normalMatrix g12N[gl_InstanceID]\n'+s.vertexShader;
  };
  c.customProgramCacheKey=()=> 'garage-left-exact-opaque-v12-r158-'+family+'-'+subset.length;
  const batch=new T.InstancedMesh(g,c,subset.length);
  if(sign<0)batch.matrixWorld.makeScale(-1,1,1);
  batch.name='Garage Left V12 '+family;batch.receiveShadow=false;
  const d={k,family,sign,g,m,c,batch,members:subset,mx,mv,nm};
  for(const o of subset)objects.set(o,d);
  groups.set(family,d);
  }
 }
 function note(store,k){store[k]=(store[k]??0)+1;}
 function prepare(d,cam){
  for(let i=0;i<d.members.length;i++){
   const o=d.members[i];
   for(let n=o;n;n=n.parent)if(!n.visible)return false;
   if(!o.layers.test(cam.layers)||o.geometry!==d.g||o.material!==d.m||Math.sign(o.matrixWorld.determinant())!==d.sign||!fr.intersectsObject(o))return false;
   d.mx[i].copy(o.matrixWorld);d.mv[i].multiplyMatrices(cam.matrixWorldInverse,d.mx[i]);d.nm[i].getNormalMatrix(d.mv[i]);
  }
  return true;
 }
 function render(s,cam){
  if(disposed||!enabled.size||s!==scene||cam!==camera||r.xr.isPresenting||r.getRenderTarget()!==null)return stockRender.apply(this,arguments);
  need(!context,'nested owner');
  context={passes:new Map()};counters.frames++;
  try{return stockRender.apply(this,arguments);}
  finally{context=null;}
 }
 function direct(cam,s,g,m,o,sub){
  if(!context||cam!==camera||s!==scene)return stockDirect.apply(this,arguments);
  const type=r.getRenderTarget();const pass=type?'transmission':'main';
  if(type&&(!type.texture.generateMipmaps||type.samples!==4||type.isCubeRenderTarget))return stockDirect.apply(this,arguments);
  const d=objects.get(o);
  if(!d||!enabled.has(d.k)||g!==d.g||m!==d.m||sub!==null)return stockDirect.apply(this,arguments);
  if(!context.passes.has(type))context.passes.set(type,new Map());
  const state=context.passes.get(type);
  let q=state.get(d);
  if(!q){
   pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(pm);
   q={admit:prepare(d,cam),count:0};state.set(d,q);
   if(!q.admit)note(counters.fallback,pass+':'+d.family);
  }
  if(!q.admit)return stockDirect.apply(this,arguments);
  if(q.count++===0){note(counters.submissions,pass+':'+d.family);return stockDirect.call(this,cam,s,d.g,d.c,d.batch,null);}
 }
 r.render=render;r.renderBufferDirect=direct;
 return {
  set(keys){need(!disposed&&Array.isArray(keys)&&keys.every(s=>Object.hasOwn(defs,s)),'unsupported/held source family');enabled=new Set(keys);},
  state(){return {enabled:[...enabled],disposed,frames:counters.frames,submissions:{...counters.submissions},fallback:{...counters.fallback},
   groups:Object.fromEntries([...groups].map(([k,d])=>[k,{count:d.members.length,sharesOriginalGeometry:d.batch.geometry===d.g,allTextureReferences:Object.keys(d.m).every(r=>!d.m[r]?.isTexture||d.c[r]===d.m[r])}]))};},
  dispose(){if(disposed)return;disposed=true;enabled.clear();if(r.render===render)r.render=stockRender;if(r.renderBufferDirect===direct)r.renderBufferDirect=stockDirect;for(const d of groups.values()){d.c.dispose();d.batch.dispose();}}
 };
}

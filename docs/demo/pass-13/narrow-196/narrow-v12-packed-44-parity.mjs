const WALL='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15';
const STAGE='Pass 09 native-confirmed shared parts';
const PREFIX='Pass 09 narrow native source ';
const FAMILIES={
  44:[35,29,27,28,34,12,26,7,8,9,10,11,13,14,15,16,17,18,19,20,21,22,23,24,25,30,31,32,33,36,37,38,39,40,41]
};
function check(ok,why){if(!ok)throw Error('Narrow packed coalescer: '+why);}
const propKey=(k,v)=>{
 if(v===null||['string','number','boolean','undefined'].includes(typeof v))return v;
 if(typeof v==='function')return null;
 if(v.isTexture)return '#tex:'+v.uuid;
 if(v.toArray)return v.toArray();
 if(Array.isArray(v))return v;
 check(Object.getPrototypeOf(v)===Object.prototype,'unhandled material property '+k);
 return v;
};
const ignored=new Set(['id','uuid','version','onBeforeCompile','customProgramCacheKey']);
const matKey=m=>JSON.stringify(Object.keys(m).filter(k=>!ignored.has(k)).sort().map(k=>[k,propKey(k,m[k])]));
const tex=(T,data,w,h)=>{
 const t=new T.DataTexture(data,w,h,T.RGBAFormat,T.FloatType);
 t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t;
};
function readOriginal(T,mesh,tri,matSig){
 const g=mesh.geometry, attrs=g.attributes,m=mesh.material;
 check(mesh.isInstancedMesh && mesh.visible && mesh.count>0 && !g.index && attrs.position.count===tri*3 &&
  Object.keys(attrs).sort().join(',')==='normal,position,uv' && attrs.position.itemSize===3 &&
  !mesh.instanceColor && !mesh.children.length && mesh.matrix.equals(new T.Matrix4()) &&
  !mesh.castShadow && !mesh.receiveShadow && !mesh.morphTargetInfluences?.length &&
  !m.transparent && !m.transmission && !m.alphaTest && matKey(m)===matSig,'unexpected original object or material '+mesh.name);
 const probe={vertexShader:T.ShaderLib.standard.vertexShader,uniforms:{}};
 m.onBeforeCompile(probe);
 const before=probe.vertexShader, u=probe.uniforms;
 check(Object.keys(u).sort().join(',')==='p09AB,p09D,p09NS' &&
  before.includes('gl_InstanceID*'+(tri*3)+'+gl_VertexID;') &&
  before.includes('vec3( position ) + p09Delta') && before.includes('p09N.xyz') &&
  before.includes('#define uv p09UV.xy'),'unexpected sidecar vertex program '+mesh.name);
 const unwrap=x=>{
  const a=x.value,b=a.image;
  check(a.isDataTexture&&a.format===T.RGBAFormat&&a.type===T.FloatType&&
   a.minFilter===T.NearestFilter&&a.magFilter===T.NearestFilter&&!a.generateMipmaps&&
   b.data instanceof Float32Array&&b.data.length>=tri*12*mesh.count,'unexpected lookup texture '+mesh.name);
  return b.data;
 };
 return [unwrap(u.p09AB),unwrap(u.p09NS),unwrap(u.p09D)];
}
export function coalesceNarrowPacked44(T,root,renderer,sha,packed){
 if(sha!==WALL||T.REVISION!=='158'||!renderer.capabilities.isWebGL2||
  renderer.capabilities.maxVertexTextures<3||!packed?.active||packed.placements!==174)return null;
 const stage=root.getObjectByName(STAGE);
 if(!stage||stage.children.length!==43)return null;
 const original=stage.children.slice(), byId=new Map(original.map(x=>[Number(x.name.slice(PREFIX.length)),x]));
 const allIds=original.flatMap(x=>x.userData.pass09Ids??[]);
 check(byId.size===43 && allIds.length===174 && new Set(allIds).size===174 &&
   original.every(x=>x.name.startsWith(PREFIX) && x.userData.pass09Ids.length===x.count),'incomplete/duplicate source ledger');
 const plans=[];
 try{
 for(const [st,ids] of Object.entries(FAMILIES)){
  const tri=Number(st), per=tri*3, sources=ids.map(n=>byId.get(n));
  check(sources.every(Boolean),'missing packed family');
  const m0=sources[0], sig=matKey(m0.material), n=sources.reduce((a,x)=>a+x.count,0);
  const w=Math.min(512,renderer.capabilities.maxTextureSize), hh=Math.ceil(n*per/w);
  check(Number.isInteger(w)&&w>0&&hh<=renderer.capabilities.maxTextureSize &&
   sources.every(o=>o.layers.mask===m0.layers.mask&&o.renderOrder===m0.renderOrder),'texture capacity or ordering mismatch');
  const A=new Float32Array(w*hh*4), B=new Float32Array(A.length), C=new Float32Array(A.length), transforms=[];
  let index=0;const one=new T.Matrix4(), idsOut=[];
  for(const o of sources){
   const [uv,ns,ds]=readOriginal(T,o,tri,sig), p=o.geometry.attributes.position;
   idsOut.push(...o.userData.pass09Ids);
   for(let k=0;k<o.count;k++,index++){
    o.getMatrixAt(k,one);
    check(one.elements.every(Number.isFinite)&&one.determinant()>0,'invalid placement transform');
    transforms.push(one.clone());
    for(let v=0;v<per;v++){
     const old=(k*per+v)*4, a=(index*per+v)*4;
     A[a]=p.getX(v);A[a+1]=p.getY(v);A[a+2]=p.getZ(v);A[a+3]=uv[old];
     B[a]=ds[old];B[a+1]=ds[old+1];B[a+2]=ds[old+2];B[a+3]=uv[old+1];
     C[a]=ns[old];C[a+1]=ns[old+1];C[a+2]=ns[old+2];C[a+3]=ns[old+3];
    }
   }
  }
  const textures=[tex(T,A,w,hh),tex(T,B,w,hh),tex(T,C,w,hh)], material=m0.material.clone();
  material.customProgramCacheKey=()=> 'narrow-packed-coalesced-r158-'+per+'-'+w;
  material.onBeforeCompile=sh=>{
   ['nwBase','nwDelta','nwNormal'].forEach((k,i)=>sh.uniforms[k]={value:textures[i]});
   const insertion='int nwIdx=gl_InstanceID*'+per+'+gl_VertexID;\nivec2 nwXY=ivec2(nwIdx%'+w+',nwIdx/'+w+');\nvec4 nwP=texelFetch(nwBase,nwXY,0),nwD=texelFetch(nwDelta,nwXY,0),nwN=texelFetch(nwNormal,nwXY,0);vec2 nwUV=vec2(nwP.w,nwD.w);\n';
   sh.vertexShader='uniform highp sampler2D nwBase;uniform highp sampler2D nwDelta;uniform highp sampler2D nwNormal;\n'+sh.vertexShader
    .replace('#include <uv_vertex>',insertion+'#define uv nwUV\n'+T.ShaderChunk.uv_vertex+'\n#undef uv\n')
    .replace('#include <beginnormal_vertex>',T.ShaderChunk.beginnormal_vertex.replace('vec3( normal )','nwN.xyz'))
    .replace('#include <begin_vertex>',T.ShaderChunk.begin_vertex.replace('vec3( position )','nwP.xyz + nwD.xyz'));
   check(sh.vertexShader.includes('vec3 objectNormal = nwN.xyz') &&
    sh.vertexShader.includes('vec3 transformed = nwP.xyz + nwD.xyz'),'shader replacement inactive');
  };
  const batch=new T.InstancedMesh(m0.geometry,material,n);
  batch.name='Narrow coalesced native packed '+tri+' triangles';
  batch.frustumCulled=false;batch.layers.mask=m0.layers.mask;batch.renderOrder=m0.renderOrder;batch.userData.pass09Ids=idsOut;
  for(const [k,t] of transforms.entries())batch.setMatrixAt(k,t);
  batch.instanceMatrix.needsUpdate=true;
  plans.push({sources,batch,textures});
 }
 }catch(e){for(const {batch,textures} of plans){batch.dispose();batch.material.dispose();textures.forEach(t=>t.dispose());}throw e;}
 const skip=new Set(plans.flatMap(p=>p.sources));
 let mounted=false,disposed=false;
 function mount(){
  check(!disposed,'disposed');if(mounted)return;
  check(original.every((o,i)=>stage.children[i]===o),'scene changed before mount');
  for(const o of original)if(skip.has(o))stage.remove(o);
  for(const {batch} of plans)stage.add(batch);
  mounted=true;
 }
 function restore(){
  if(!mounted)return;
  for(const o of [...stage.children])stage.remove(o);
  for(const o of original)stage.add(o);
  mounted=false;
 }
 function dispose(){if(disposed)return;restore();for(const {batch,textures} of plans){batch.dispose();batch.material.dispose();textures.forEach(t=>t.dispose());}disposed=true;}
 return {mount,restore,dispose,receipt:{before:43,after:43-skip.size+plans.length,
  placements:allIds.length,coalesced:plans.reduce((a,p)=>a+p.batch.count,0),
  lookupBytes:plans.reduce((a,p)=>a+p.textures.reduce((i,x)=>i+x.image.data.byteLength,0),0)}};
}

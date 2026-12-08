const EXPECT='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15';
const TYPES=[['caseFront','B5 plate',155],['caseRear','B5 stockRear',4640],['ornamentalGear','G001 Spoked (linked geometry)',5501]];
const exact=(a,b)=>!!a===!!b&&(!a||(a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]))));
function exactCpuMatrices(T, mesh, sources, material, key){
 const mv=sources.map(()=>new T.Matrix4()), nm=sources.map(()=>new T.Matrix3()),
       world=sources.map(()=>new T.Matrix4()), count=sources.length;
 const old=material.onBeforeCompile, hold=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>hold+'|narrow-original-cpu-matrices:'+key;
 material.onBeforeCompile=(shader,renderer)=>{
  old.call(material,shader,renderer);
  Object.assign(shader.uniforms,{nwOriginalModelView:{value:mv},nwOriginalNormal:{value:nm},nwOriginalWorld:{value:world}});
  shader.vertexShader=`#undef USE_INSTANCING
uniform mat4 nwOriginalModelView[${count}], nwOriginalWorld[${count}];
uniform mat3 nwOriginalNormal[${count}];
#define modelViewMatrix nwOriginalModelView[gl_InstanceID]
#define modelMatrix nwOriginalWorld[gl_InstanceID]
#define normalMatrix nwOriginalNormal[gl_InstanceID]
`+shader.vertexShader;
 };
 mesh.onBeforeRender=(_r,_s,camera)=>{
  for(let k=0;k<count;k++){
   world[k].copy(sources[k].matrixWorld);
   mv[k].multiplyMatrices(camera.matrixWorldInverse,world[k]);
   nm[k].getNormalMatrix(mv[k]);
  }
  mesh.material.uniformsNeedUpdate=true;
 };
}
function matWithSeatChart(T,base,tex,n,W){
 const mat=base.clone();mat.customProgramCacheKey=()=>['narrow-casing-exact-published-seat-uv',n,W].join('|');
 mat.onBeforeCompile=s=>{
  if(!s.vertexShader.includes('#include <uv_vertex>'))throw Error('Narrow per-seat UV inlet missing');
  s.uniforms.nwCaseUV={value:tex};
  s.vertexShader='uniform highp sampler2D nwCaseUV;\n'+s.vertexShader.replace('#include <uv_vertex>',
   'int nwCaseIndex = gl_InstanceID*'+n+'+gl_VertexID;\nvec2 nwCaseUV0=texelFetch(nwCaseUV,ivec2(nwCaseIndex%'+W+',nwCaseIndex/'+W+'),0).rg;\n#define uv nwCaseUV0\n'+T.ShaderChunk.uv_vertex+'\n#undef uv\n');
 };
 return mat;
}
export async function mountNarrowCasingAndValve(T,gltf,renderer,sum,splitKit){
 if(sum!==EXPECT||!splitKit?.proof().active||splitKit.proof().linkedSourceG001!==4||!renderer.capabilities.isWebGL2)throw Error('Expected active exact public Narrow splits');
 const root=gltf.scene, g=[];
 root.traverse(o=>{if(o.isGroup&&/^Narrow G036 plate \+ linked G001 @ exact original n[3-6]$/.test(o.name))g.push(o);});
 g.sort((a,b)=>a.name.localeCompare(b.name));
 if(g.length!==4||g.some(o=>o.children.length!==3||o.parent!==root))throw Error('Unknown original casing and gear tree');
 const stage=new T.Group();stage.name='Narrow GPU casing and ornamental gear sources';
 const families=[],sources=[];
 for(const [role,label,testCount]of TYPES){
  const src=g.map(o=>o.children.find(c=>c.name===label));if(src.some(m=>!m?.isMesh||m.isInstancedMesh||!m.visible))throw Error('Missing exact source '+label);
  const a=src[0].geometry, stock=src[0].material, a0=a.attributes;
  if(stock.name!=='Baked_Bronze procedural'||!Object.values(stock).filter(f=>f?.isTexture).every(f=>f.channel===0)||stock.displacementMap)throw Error('Narrow casing authored material changed');
  const copyCount=a0.uv.count;
  if((a.index?.count??copyCount)!==3*testCount||a0.position.count!==copyCount||Object.keys(a0).sort().join(',')!=='normal,position,uv'||src.some(({geometry:d,material:m})=>m!==stock||d.attributes.uv.count!==copyCount||!exact(a.index?.array,d.index?.array)||!exact(a0.position.array,d.attributes.position.array)||!exact(a0.normal.array,d.attributes.normal.array)))throw Error('Unproven corner geometry/chart '+role);
  const W=Math.min(1024,renderer.capabilities.maxTextureSize),H=Math.ceil(copyCount*src.length/W);
  if(H>renderer.capabilities.maxTextureSize)throw Error('Insufficient UV lookup capability');
  const arr=new Float32Array(W*H*2);
  src.forEach((m,i)=>arr.set(m.geometry.attributes.uv.array,i*copyCount*2));
  const texture=new T.DataTexture(arr,W,H,T.RGFormat,T.FloatType);
  texture.minFilter=texture.magFilter=T.NearestFilter;texture.generateMipmaps=false;texture.needsUpdate=true;
  const batch=new T.InstancedMesh(a,matWithSeatChart(T,stock,texture,copyCount,W),4);
  batch.name='Narrow exact / '+role;batch.frustumCulled=false;batch.renderOrder=src[0].renderOrder;
  batch.userData.narrowProofRole=role;exactCpuMatrices(T,batch,src,batch.material,role);stage.add(batch);
  sources.push(...src);families.push({batch,src,role,trianglesPerSeat:testCount,uvBytes:arr.byteLength,intactIndices:!!a.index});
 }
 const valve=await gltf.parser.getDependency('node',20),pivot=await gltf.parser.getDependency('node',18), socket=await gltf.parser.getDependency('node',19);
 if(!valve.isMesh||valve.material.name!=='Baked_Bronze procedural'||valve.geometry.index?.count!==80856||valve.parent!==socket||socket.parent!==pivot)throw Error('Unexpected exact animated Narrow red handle ownership');
 const original=valve.material;
 const valveMat=original.clone();const vv=new T.InstancedMesh(valve.geometry,valveMat,1);exactCpuMatrices(T,vv,[valve],valveMat,'valve');
 vv.name='Narrow exact / red valve handle (one seat)';vv.userData.narrowProofRole='valveHandle';vv.frustumCulled=false;
 vv.setMatrixAt(0,new T.Matrix4());vv.instanceMatrix.needsUpdate=true;
 let active=false,inverse=new T.Matrix4(),m=new T.Matrix4(),shell=null;
 function step(){
  if(!active)return;
  root.updateWorldMatrix(true,true);inverse.copy(root.matrixWorld).invert();
  for(const {batch,src}of families){
   src.forEach((o,i)=>{m.multiplyMatrices(inverse,o.matrixWorld);batch.setMatrixAt(i,m);});
   batch.instanceMatrix.needsUpdate=true;
  }
 }
 function choose(on){
  if(on===active)return active;
  active=on;
  if(on){
   shell=original.clone();shell.visible=false;valve.material=shell;
   valve.add(vv);root.add(stage);for(const v of sources)v.visible=false;step();
  }else{
   valve.material=original;valve.remove(vv);root.remove(stage);for(const v of sources)v.visible=true;
   shell?.dispose();shell=null;
  }
  return active;
 }
 function inspect(){return {active,originalCornerAssemblies:4,exteriorCasingSeats:8,ornamentalGearSeats:4,valveHandleUniqueSeats:1,groups:families.map(x=>({kind:x.role,parts:4,trianglesPerSeat:x.trianglesPerSeat,exactIndependentCharts:4,uvBytes:x.uvBytes,intactIndices:x.intactIndices})),oldDonorsVisible:sources.filter(x=>x.visible).length,valvePivot:pivot.quaternion.toArray(),originalValveMatrix:valve.matrixWorld.toArray(),instancedValveMatrix:vv.matrixWorld.toArray(),gearMatrices:families[2].src.map(x=>x.matrixWorld.toArray())};}
 return {choose,step,inspect,sources,stage,valve,vv,pivot};
}

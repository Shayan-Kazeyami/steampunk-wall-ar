const SHA='9377070002a6d0bea1f8f71fda9b910c3d847c9adcdfb7a345edd777ba5110a7';
const expected=Object.freeze({
 0:['Steam Parks gears',14],1:['Spoked gears',3],3:['Inner Ring gears',17],5:['Border corner castings',4],
 14:['Frame clips',9],25:['Whole exact industrial pipe-06 assemblies',3],26:['Chambers',17],
 29:['Open Frame gears',5],30:['Border rivet strips A',4],31:['Border carrier strips B',2],
 32:['Full metal-housed bulkhead fixtures',4],33:['Static gauge dials',3],
});
const need=(x,m)=>{if(!x)throw Error(m);};
const cloneFields=['opacity','transparent','side','alphaTest','blending','depthTest','depthWrite','colorWrite','premultipliedAlpha','transmission','roughness','metalness','toneMapped','flatShading','wireframe','visible','alphaToCoverage','fog'];
const compareArrays=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const equivalent=(a,b,bulb)=>
 a===b||(
 a.type===b.type&&a.name===b.name&&cloneFields.every(k=>a[k]===b[k])&&
 Object.keys(a).filter(k=>a[k]?.isTexture).every(k=>a[k]===b[k])&&
 Object.keys(b).filter(k=>b[k]?.isTexture).every(k=>a[k]===b[k])&&
 a.color?.equals(b.color)&&a.emissive?.equals(b.emissive)&&
 (!!a.normalScale===!!b.normalScale)&&(!a.normalScale||a.normalScale.x===b.normalScale.x&&Math.abs(a.normalScale.y)===Math.abs(b.normalScale.y))&&(bulb||a.emissiveIntensity===b.emissiveIntensity)
 );
const prefix='leftV12';
const chunks=['defaultnormal_vertex','project_vertex','worldpos_vertex'];
// Shadow/lights clipping: preserve the exact stock model/modelView/normal of every slot.
// For stock GPU seats, the shader still evaluates the same stock instance transform in the same order.
function shaderMaterial(T,original,N,emission,records){
 const material=original.clone();
 const model=Array.from({length:N},()=>new T.Matrix4()),view=Array.from({length:N},()=>new T.Matrix4()),
       normal=Array.from({length:N},()=>new T.Matrix3()),inst=Array.from({length:N},()=>new T.Matrix4()),
       flag=new Int32Array(N), glow=new Float32Array(N), nscale=new Float32Array(2*N);
 const uniforms=Object.fromEntries(Object.entries({Model:model,View:view,Normal:normal,Inst:inst,Flag:flag,Glow:glow,NScale:nscale}).map(([k,v])=>[prefix+k,{value:v}]));
 material.customProgramCacheKey=()=>prefix+'StockSlots'+N+(emission?'B':'S');
 material.onBeforeCompile=(s)=>{
  Object.assign(s.uniforms,uniforms);
  let vs=s.vertexShader;
  for(const k of chunks){
   const tag='#include <'+k+'>',replace=T.ShaderChunk[k];
   need(vs.includes(tag)&&typeof replace==='string'&&replace.includes('USE_INSTANCING'),'Shader chunk mismatch '+k);
   // Keep the source path's branch even where an identity multiply could change rasterization.
   // The chunks may contain nested unrelated preprocessor branches; transform only the matching ENDIF.
   const stack=[], lines=replace.split('\n');
   const value=lines.map(ln=>{
    const t=ln.trim();
    if(t==='#ifdef USE_INSTANCING'){stack.push(1);return 'if ('+prefix+'Flag[gl_InstanceID] != 0) {';}
    if(/^#\s*(if|ifdef|ifndef)\b/.test(t)){stack.push(0);return ln;}
    if(/^#\s*endif\b/.test(t))return stack.pop()===1?'}':ln;
    return ln;
   }).join('\n');
   vs=vs.replace(tag,value);
  }
  let declarations='#undef USE_INSTANCING\n';
  declarations+=['Model','View','Normal','Inst','Flag'].map((k,i)=>'uniform '+['mat4','mat4','mat3','mat4','int'][i]+' '+prefix+k+'['+N+'];').join('\n')+'\n';
  declarations+=Object.entries({modelMatrix:'Model',modelViewMatrix:'View',normalMatrix:'Normal',instanceMatrix:'Inst'}).map(([k,v])=>'#define '+k+' '+prefix+v+'[gl_InstanceID]').join('\n')+'\n';
  if(original.normalMap){
   const actual=T.ShaderChunk.normal_fragment_maps, key='#include <normal_fragment_maps>';
   need(actual.includes('normalScale')&&s.fragmentShader.includes(key),'authored normal scale');
   declarations+='uniform vec2 '+prefix+'NScale['+N+'];\nflat out vec2 '+prefix+'SurfaceNormal;\n';
   vs=vs.replace('#include <begin_vertex>','#include <begin_vertex>\n'+prefix+'SurfaceNormal='+prefix+'NScale[gl_InstanceID];');
   s.fragmentShader='flat in vec2 '+prefix+'SurfaceNormal;\n'+s.fragmentShader.replace(key,actual.replaceAll('normalScale',prefix+'SurfaceNormal'));
  }
  if(emission){
   declarations+='uniform float '+prefix+'Glow['+N+'];\nflat out float '+prefix+'Emission;\n';
   need(vs.includes('#include <begin_vertex>'),'emission vertex');
   vs=vs.replace('#include <begin_vertex>','#include <begin_vertex>\n'+prefix+'Emission='+prefix+'Glow[gl_InstanceID];');
   need(s.fragmentShader.includes('vec3 totalEmissiveRadiance = emissive;'),'emission fragment');
   s.fragmentShader='flat in float '+prefix+'Emission;\n'+s.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance = emissive * '+prefix+'Emission;');
  }
  s.vertexShader=declarations+vs;
 };
 return {material,model,view,normal,inst,flag,glow,nscale};
}
export function prepareLeftV12Batches({T,gltf,renderer,sha}){
 need(T.REVISION==='158'&&renderer.capabilities.isWebGL2&&sha===SHA,'Pinned Left 937707 / Three158 / WebGL2 required');
 const root=gltf.scene,j=gltf.parser.json,def=j.scenes[j.scene??0];
 need(def.nodes.length===76&&def.nodes.every((x,i)=>x===i)&&root.children.length>=76&&!gltf.animations.length,'Unexpected stock scene roots');
 const objects=new Map(), report=[], compiled=[], activeSet=new Set();
 for(const n of def.nodes){
  const o=root.children[n],d=j.nodes[n],name=T.PropertyBinding.sanitizeNodeName(d.name);
  need(o.name===name||o.name.startsWith(name+'_'),'Stock root mismatch '+n+' '+o.name+' '+name);
  objects.set(n,o);
 }
 for(let n=76;n<j.nodes.length;n++){
  const e=j.nodes[n].extras?.nativePlacement;let found=[];
  root.traverse(o=>{if(o.userData.nativePlacement===e&&o.isMesh)found.push(o);});
  need(e&&found.length===1,'Native child mapping '+n+' '+e+' '+found.length);
  objects.set(n,found[0]);
 }
 root.updateWorldMatrix(true,true);
 const trackBefore=[], errors=[];
 for(const [key,[title,slotCount]] of Object.entries(expected)){
  const mesh=Number(key), defs=j.nodes.map((d,i)=>d.mesh===mesh?[d,i]:null).filter(Boolean);
  const group={mesh,title,rows:defs.map(([d,n])=>({n,stockGPU:!!d.extensions?.EXT_mesh_gpu_instancing})),stockSlots:slotCount,ready:false,primitives:[],status:null};
  try{
   const primitives=j.meshes[mesh].primitives.length, sources=defs.map(([_d,n])=>{
    const owner=objects.get(n), leaves=primitives===1?[owner]:owner.children.slice(0,primitives);
    need(leaves.length===primitives&&leaves.every(o=>o.isMesh),'authored primitive mapping on '+n);
    return {owner,n,leaves};
   });
   for(let p=0;p<primitives;p++){
    try {
        const whole=sources.map(r=>({o:r.leaves[p],n:r.n}));
    // Mixing the exact normal-map handedness slots into this same m30 draw moved three
    // outer edge pixels. Retain the earlier GPU strip as-is; batch only the two new regular strips.
    const owners=mesh===30?whole.filter(x=>!x.o.isInstancedMesh):whole;
    const count=mesh===30?2:slotCount;
    if(mesh===30)group.stockGPURowsRetained=2;
    const first=owners[0].o,geom=first.geometry, mat=first.material;
    const allStock=owners.reduce((n,r)=>n+(r.o.isInstancedMesh?r.o.count:1),0);
    const emissive=mesh===32&&/Bulb/i.test(mat.name);
    need(allStock===count&&!Array.isArray(mat)&&geom?.index&&geom.attributes.normal&&!Object.keys(geom.morphAttributes).length,'unexpected primitive/material/rows '+p+' '+slotCount+' '+allStock+' '+mat?.name);
    need((mat.transmission??0)===0&&!mat.transparent,'transparent or transmissive material '+mat.name);
    need(!emissive||mat.emissiveIntensity>0,'bulb intensity source');
    for(const {o,n} of owners){
     const checks={geom:geom===o.geometry, eq:equivalent(o.material,mat,emissive), determinant:o.matrixWorld.determinant(), visible:o.visible, layers:o.layers.mask, shadow:[o.castShadow,o.receiveShadow,first.castShadow,first.receiveShadow], renderOrder:[o.renderOrder,first.renderOrder], hooks:[o.onBeforeRender===T.Object3D.prototype.onBeforeRender,o.onAfterRender===T.Object3D.prototype.onAfterRender], gd:[o.geometry.id,geom.id], md:[o.material.id,mat.id]};
          if(!checks.eq){const a=o.material,b=mat;
      checks.materialDiff={kind:[a.type,b.type],names:[a.name,b.name],fields:cloneFields.filter(k=>a[k]!==b[k]).map(k=>[k,a[k],b[k]]), textures:Object.keys(a).filter(k=>a[k]?.isTexture||b[k]?.isTexture).map(k=>[k,a[k]?.uuid,b[k]?.uuid]), color:[a.color?.toArray(),b.color?.toArray()],emissive:[a.emissive?.toArray(),b.emissive?.toArray()],normal:[a.normalScale?.toArray(),b.normalScale?.toArray()],energy:[a.emissiveIntensity,b.emissiveIntensity]};}
     group.drawChecks??={};group.drawChecks[n+'p'+p]=checks;
     need(o.geometry===geom&&equivalent(o.material,mat,emissive)&&o.visible&&!o.isSkinnedMesh&&o.matrixWorld.determinant()>0&&
      o.layers.mask===first.layers.mask&&o.renderOrder===first.renderOrder&&o.castShadow===first.castShadow&&o.receiveShadow===first.receiveShadow&&
      o.onBeforeRender===T.Object3D.prototype.onBeforeRender&&o.onAfterRender===T.Object3D.prototype.onAfterRender&&
      !o.customDepthMaterial&&!o.customDistanceMaterial,'draw metadata / source matrix '+n+' primitive '+p);
     need(o.children.every(c=>!c.isMesh)||o.children.every(c=>c.geometry!==o.geometry),'unexpected duplicate child');
     o.geometry.computeBoundingSphere();
     if(o.isInstancedMesh&&!o.boundingSphere)o.computeBoundingSphere();
     else if(o.isInstancedMesh)need(!!o.boundingSphere,'stock instance bounds');
    }
    const records=owners.flatMap(({o,n})=>o.isInstancedMesh?
       Array.from({length:o.count},(_,i)=>({n,o,i})): [{n,o,i:-1}]);
    const sig=records.map(({o,i})=>{const m=new T.Matrix4();if(i>=0)o.getMatrixAt(i,m);return new T.Matrix4().multiplyMatrices(o.matrixWorld,m).elements.join(',');});
    need(new Set(sig).size===count,'coincident / duplicate transforms detected in target primitive');
    const data=shaderMaterial(T,mat,count,emissive,records), batch=new T.InstancedMesh(geom,data.material,count);
    batch.name='V12 Left GPU m'+mesh+' p'+p+' '+title;
    batch.frustumCulled=false;batch.renderOrder=first.renderOrder;batch.layers.mask=first.layers.mask;
    batch.receiveShadow=first.receiveShadow;batch.castShadow=first.castShadow;
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    const cvp=new T.Matrix4(),t=new T.Matrix4(),tmpS=new T.Sphere(),f=new T.Frustum(),vis=new Map();
    const srcDraw={};group.primitives.push({index:p,triangles:geom.index.count/3,sourceObjects:owners.length,slots:count,emissive,material:mat.name});
    const originalEmission=mat.emissiveIntensity;
    batch.onBeforeRender=(_r,_s,camera)=>{
     f.setFromProjectionMatrix(cvp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));vis.clear();let i=0;
     for(const v of records){
      const {o,i:slot}=v;
      if(!vis.has(o)){
       // Reproduce renderer-level culling, not its bounding-box approximation.
       if(o.frustumCulled){tmpS.copy(o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);vis.set(o,f.intersectsSphere(tmpS));}
       else vis.set(o,true);
      }
      if(!vis.get(o))continue;
      data.model[i].copy(o.matrixWorld);data.view[i].multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld);
      data.normal[i].getNormalMatrix(data.view[i]);data.flag[i]=+(slot>=0);
      if(slot>=0)o.getMatrixAt(slot,data.inst[i]);else data.inst[i].identity();
      batch.setMatrixAt(i,t.multiplyMatrices(o.matrixWorld,data.inst[i]));
      if(o.material.normalMap){data.nscale[2*i]=o.material.normalScale.x;data.nscale[2*i+1]=o.material.normalScale.y;}
      if(emissive)data.glow[i]=o.material.emissiveIntensity/originalEmission;
      i++;
     }
     batch.count=i;
    };
    batch.userData={leftGpu:{mesh,primitive:p,capacity:count,emissive,sortAs:mat.id,sourceId:first.id}};
    trackBefore.push([group,owners,batch,data,records]);
    }catch(e){group.primitives.push({index:p,status:String(e.message||e)});errors.push([mesh,p,String(e.message||e)]);}
   }
   group.ready=group.primitives.some(x=>!x.status);
   group.status=!group.ready?'hold':group.primitives.some(x=>x.status)?'partial':'eligible';
  }catch(e){group.status=String(e.message||e);errors.push([mesh,group.status]);}
  report.push(group);
 }
 // Nothing is replaced until all primitives of that source family qualify.
 const kept=trackBefore.filter(([g])=>g.ready);
 for(const [g,_,b,v] of trackBefore)if(!g.ready){b.dispose();v.material.dispose();}
 function checkStable(){for(const [g,owners,b,d] of kept)need(owners.every(({o})=>o.geometry===b.geometry&&equivalent(o.material,d.material,g.mesh===32)),'Source changed after review mount '+g.mesh);}
 const originals=new Map();
 // A hidden Mesh also hides its independent native children in Three. Disable only this draw
 // by layers and preserve all descendant world matrices/rendering, including cross-family leaves.
 function choose(meshes){
  const want=new Set(meshes??report.filter(g=>g.ready).map(g=>g.mesh));
  need([...want].every(m=>report.find(g=>g.mesh===m&&g.ready)),'Ineligible GPU family');
  checkStable();
  for(const [g,owners,b] of kept){
   const mode=want.has(g.mesh);
   if(!mode)b.removeFromParent();else if(!b.parent)root.add(b);
   for(const {o} of owners){if(!originals.has(o))originals.set(o,o.layers.mask);o.layers.mask=mode?0:originals.get(o);}
  }
  activeSet.clear();for(const m of want)activeSet.add(m);
  if(!want.size)renderer.setOpaqueSort(null);
  else renderer.setOpaqueSort((a,b)=>{
    const x=a.object.userData?.leftGpu,y=b.object.userData?.leftGpu;
    return a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||
     (x?.sortAs??a.material.id)-(y?.sortAs??b.material.id)||a.z-b.z||(x?.sourceId??a.id)-(y?.sourceId??b.id);
  });
  return state();
 }
 function state(){return {active:[...activeSet],families:report,errors,receivers:kept.map(([g,_,b,_d,r])=>({m:g.mesh,count:b.count,capacity:r.length}))};}
 function witnesses(){
  return kept.map(([g,owners,b,d,r])=>({m:g.mesh,p:b.userData.leftGpu.primitive,c:b.count,
    transforms:r.map(({o,i})=>{const M=new T.Matrix4();if(i>=0)o.getMatrixAt(i,M);return new T.Matrix4().multiplyMatrices(o.matrixWorld,M).elements;}),
    bulb:b.userData.leftGpu.emissive?r.map(v=>v.o.material.emissiveIntensity):null,
    shaderGlow:b.userData.leftGpu.emissive?Array.from(d.glow):null,
    ownerNodes:owners.map(x=>x.n),correctSource:owners.every(({o})=>o.geometry===b.geometry)
  }));
 }
 return {choose,state,witnesses};
}





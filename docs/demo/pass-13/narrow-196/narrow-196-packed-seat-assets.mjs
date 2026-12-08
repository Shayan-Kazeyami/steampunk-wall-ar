import {readNarrowSidecar} from './narrow-static-transport.mjs';
/* Exact Pass 09 native carrier correspondence. Uses original decoded texture coordinates and normals. */
const AXES=()=>[0,2,1];
const allPrefix=['uv','uv1'];
function word(u){const b=Uint8Array.from(atob(u),c=>c.charCodeAt(0));return new Uint32Array(b.buffer);}
function resolveMesh(ob,part,T){
 if(ob.isMesh){if(part===0)return ob;throw Error('glTF primitive mismatch');}
 const m=ob.children.filter(x=>x.isMesh);
 if(!m[part])throw Error('missing packed primitive');
 return m[part];
}
function makeTexture(T,values,width,height){
 const t=new T.DataTexture(values,width,height,T.RGBAFormat,T.FloatType);
 t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t;
}
function samplerShader(T,material,uvHas1,hasTang,nt,w,tex){
 const mat=material.clone();
 if(!T.ShaderChunk.beginnormal_vertex.includes('tangent.xyz')||!T.ShaderChunk.normal_vertex.includes('tangent.w'))throw Error('Three shading contract unavailable');
 mat.customProgramCacheKey=()=>['pass09-original-charts-v1',uvHas1,hasTang,nt,w].join('|');
 mat.onBeforeCompile=sh=>{
  for(const [key,value] of Object.entries(tex)) sh.uniforms[key]={value};
  const uv=T.ShaderChunk.uv_vertex.replace(/\buv1\b/g,'p09UV.zw').replace(/\buv\b/g,'p09UV.xy')
    .replace(/\b(?:MAP|ALPHAMAP|LIGHTMAP|AOMAP|BUMPMAP|NORMALMAP|DISPLACEMENTMAP|EMISSIVEMAP|METALNESSMAP|ROUGHNESSMAP|ANISOTROPYMAP|CLEARCOATMAP|CLEARCOAT_NORMALMAP|CLEARCOAT_ROUGHNESSMAP|SHEEN_COLORMAP|SHEEN_ROUGHNESSMAP|IRIDESCENCEMAP|IRIDESCENCE_THICKNESSMAP|SPECULARMAP|SPECULAR_COLORMAP|SPECULAR_INTENSITYMAP|TRANSMISSIONMAP|THICKNESSMAP)_UV\b/g,key=>{
     // Select the attribute mapped by Three at shader compilation. Token pasting is
     // not needed: replace the uv/uv1 arguments after preprocessing with macros.
     return key;
    });
  // Keep all UV transforms and channel assignments from the parent shader.
  const source=
   'uniform highp sampler2D p09AB; uniform highp sampler2D p09NS; uniform highp sampler2D p09D; '+(hasTang?'uniform highp sampler2D p09T; ':'')+
   '\nivec2 p09Cell(){int i=gl_InstanceID*'+nt+'+gl_VertexID;return ivec2(i%'+w+',i/'+w+');}\n';
  const texRead='ivec2 p09xy=p09Cell(); vec4 p09UV=texelFetch(p09AB,p09xy,0); vec4 p09N=texelFetch(p09NS,p09xy,0); vec3 p09Delta=texelFetch(p09D,p09xy,0).xyz; '+(hasTang?'vec3 p09Tangent=texelFetch(p09T,p09xy,0).xyz;':'')+'\n';
  const orig=T.ShaderChunk.uv_vertex;
  // Channel constants like MAP_UV expand to uv/uv1 in the included Three vertex
  // code, so shadow only these tokens within this chunk, then restore them.
  sh.vertexShader=source+sh.vertexShader
   .replace('#include <uv_vertex>',texRead+'\n#define uv p09UV.xy\n#define uv1 p09UV.zw\n'+orig+'\n#undef uv\n#undef uv1\n')
   .replace('#include <beginnormal_vertex>',T.ShaderChunk.beginnormal_vertex.replace('vec3( normal )','p09N.xyz').replace('vec3( tangent.xyz )',hasTang?'p09Tangent':'vec3( tangent.xyz )'))
   .replace('#include <normal_vertex>',T.ShaderChunk.normal_vertex.replace(/tangent\.w/g,'p09N.w'))
   .replace('#include <begin_vertex>',T.ShaderChunk.begin_vertex.replace('vec3( position )','vec3( position ) + p09Delta'));
  if(!sh.vertexShader.includes('p09N.xyz')||!sh.vertexShader.includes('+ p09Delta'))throw Error('Pass 09 shader replacement inactive');
 };
 return mat;
}
export async function applyPass09Packed(T,gltf,renderer,wall,sha){
 if(wall!=='narrow')throw Error('Narrow-only preview');
 if(!renderer.capabilities.isWebGL2||(wall!=='narrow'&&!globalThis.DecompressionStream)){return {active:false,reason:'Preview cannot use the compact instance shader'};}
 let spec;
 if(wall==='narrow')spec=JSON.parse(new TextDecoder().decode(await readNarrowSidecar('seats')));
 else{
  const p=await fetch(new URL('../../pass-09/'+wall+'-pass09-parts.pack',import.meta.url)); if(!p.ok)throw Error('Pass 09 binding missing');
  spec=await new Response(p.body.pipeThrough(new DecompressionStream('gzip'))).json();
 }
 if(spec.model!==sha)throw Error('Pass 09 GLB does not match the admitted compact base');
 const root=gltf.scene;root.updateWorldMatrix(true,true);
 const nodes=new Map(),cut=new Map(),measure=[];
 for(const [n,i,tri,v]of spec.counts){
  const obj=await gltf.parser.getDependency('node',n);const m=resolveMesh(obj,i,T);const g=m.geometry;
  if(g.index?.count!==tri*3||g.attributes.position.count!==v)throw Error('Decoded Pass 09 mesh changed at '+n+':'+i);
  nodes.set(n+'-'+i,m);
 }
 const C=new T.Matrix4().set(1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,0,0,1), Ci=C.clone().invert(), rootInv=root.matrixWorld.clone().invert();
 const stage=new T.Group();stage.name='Pass 09 native-confirmed shared parts';stage.matrixAutoUpdate=false;stage.matrix.identity();
 let maxDelta=0,created=0;
 for(const [id,tri,placements] of spec.groups){
  const pending=[],sub=new Map();
  for(const [pid,n,i,scale,Q,t,encoded] of placements){
   const mesh=nodes.get(n+'-'+i);const f=word(encoded);if(!mesh||f.length!==tri)throw Error('Pass 09 binding mismatch');
   if(!cut.has(mesh))cut.set(mesh,new Set());const set=cut.get(mesh);
   for(const v of f){const row=v>>>2;if(row>=mesh.geometry.index.count/3||set.has(row)||(v&3)===3)throw Error('Pass 09 face is not unique');set.add(row);}
   const mp=new T.Matrix4().set(Q[0]*scale,Q[1]*scale,Q[2]*scale,t[0], Q[3]*scale,Q[4]*scale,Q[5]*scale,t[1], Q[6]*scale,Q[7]*scale,Q[8]*scale,t[2], 0,0,0,1);
   const tr=C.clone().multiply(mp).multiply(Ci);
   pending.push({mesh,f,pid,tr});
  }
  const all=tri*3, first=pending[0], px=new T.Vector3(),cent=new T.Vector3(),vv=new T.Vector3(),n0=new T.Vector3(),n1=new T.Vector3(),dt=new T.Vector3();
  const base=new Float32Array(all*3), g0=first.mesh.geometry, ix0=g0.index, po0=g0.attributes.position;
  for(let k=0;k<all;k++){
   const v=first.f[(k/3)|0],i=ix0.getX((v>>>2)*3+((v&3)+k%3)%3);px.fromBufferAttribute(po0,i).applyMatrix4(first.mesh.matrixWorld);base[k*3]=px.x;base[k*3+1]=px.y;base[k*3+2]=px.z;cent.add(px);
  }
  cent.multiplyScalar(1/all);
  for(let k=0;k<all;k++){base[k*3]-=cent.x;base[k*3+1]-=cent.y;base[k*3+2]-=cent.z;}
  for(const p of pending){
   const attrs=p.mesh.geometry.attributes;
   if(!attrs.position||!attrs.normal||!attrs.uv)throw Error('Missing original position, normal or UV');
   const key=p.mesh.material.uuid+'/'+(!!attrs.uv1)+'/'+(!!attrs.tangent);
   if(!sub.has(key))sub.set(key,[]); sub.get(key).push(p);
  }
  const baseGeometry=new T.BufferGeometry();baseGeometry.setAttribute('position',new T.BufferAttribute(base,3));
  baseGeometry.setAttribute('normal',new T.BufferAttribute(new Float32Array(all*3),3));
  baseGeometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(all*2),2));
  if(pending.some(x=>x.mesh.geometry.attributes.uv1))baseGeometry.setAttribute('uv1',new T.BufferAttribute(new Float32Array(all*2),2));
  if(pending.some(x=>x.mesh.geometry.attributes.tangent))baseGeometry.setAttribute('tangent',new T.BufferAttribute(new Float32Array(all*4),4));
  baseGeometry.computeBoundingSphere();
  for(const ps of sub.values()){
   const w=Math.min(2048,renderer.capabilities.maxTextureSize),h=Math.ceil(all*ps.length/w);
   if(h>renderer.capabilities.maxTextureSize)throw Error('Pass 09 attribute lookup is too large for this graphics context');
   const has1=!!ps[0].mesh.geometry.attributes.uv1,hasT=!!ps[0].mesh.geometry.attributes.tangent;
   const plane=()=>new Float32Array(w*h*4),AB=plane(),NS=plane(),D=plane(),TT=hasT?plane():null;
   const geom=new T.BufferGeometry();for(const k of Object.keys(baseGeometry.attributes)){if((k==='tangent'&&!hasT)||(k==='uv1'&&!has1))continue;geom.setAttribute(k,baseGeometry.getAttribute(k));}geom.boundingSphere=baseGeometry.boundingSphere;
   const textures={p09AB:makeTexture(T,AB,w,h),p09NS:makeTexture(T,NS,w,h),p09D:makeTexture(T,D,w,h)};
   if(hasT)textures.p09T=makeTexture(T,TT,w,h);
   const inst=new T.InstancedMesh(geom,samplerShader(T,ps[0].mesh.material,has1,hasT,all,w,textures),ps.length);
   inst.name='Pass 09 '+wall+' native source '+id;
   inst.frustumCulled=false; inst.userData.pass09Ids=ps.map(x=>x.pid);
   for(let u=0;u<ps.length;u++){
    const p=ps[u],m=p.mesh,g=m.geometry,X=g.attributes,I=g.index;
    const absolute=p.tr.clone().multiply(new T.Matrix4().makeTranslation(cent.x,cent.y,cent.z));
    const inverse=absolute.clone().invert(), frameN=new T.Matrix3().getNormalMatrix(m.matrixWorld), backN=new T.Matrix3().getNormalMatrix(inverse);
    inst.setMatrixAt(u,rootInv.clone().multiply(absolute));
    for(let k=0;k<all;k++){
     const v=p.f[(k/3)|0],i=I.getX((v>>>2)*3+((v&3)+k%3)%3),j=(all*u+k)*4;
     px.fromBufferAttribute(X.position,i).applyMatrix4(m.matrixWorld).applyMatrix4(inverse);
     D[j]=px.x-base[k*3];D[j+1]=px.y-base[k*3+1];D[j+2]=px.z-base[k*3+2];
     maxDelta=Math.max(maxDelta,Math.abs(D[j]),Math.abs(D[j+1]),Math.abs(D[j+2]));
     n0.fromBufferAttribute(X.normal,i).applyNormalMatrix(frameN).applyNormalMatrix(backN);
     NS[j]=n0.x;NS[j+1]=n0.y;NS[j+2]=n0.z;
     if(hasT){dt.set(X.tangent.getX(i),X.tangent.getY(i),X.tangent.getZ(i)).transformDirection(m.matrixWorld).transformDirection(inverse);TT[j]=dt.x;TT[j+1]=dt.y;TT[j+2]=dt.z;NS[j+3]=X.tangent.getW(i);}
     AB[j]=X.uv.getX(i); AB[j+1]=X.uv.getY(i);
     if(has1){AB[j+2]=X.uv1.getX(i); AB[j+3]=X.uv1.getY(i);}
    }
   }
   inst.instanceMatrix.needsUpdate=true;stage.add(inst);created+=ps.length;
  }
 }
 if(maxDelta>0.00021)throw Error('Pass 09 decoded delta would change geometry ownership');
 for(const [m,C] of cut){
  const own=m.geometry.clone(),idx=own.index.array,out=new idx.constructor(idx.length-C.size*3);
  let dst=0;for(let k=0;k<idx.length/3;k++)if(!C.has(k)){out[dst++]=idx[k*3];out[dst++]=idx[k*3+1];out[dst++]=idx[k*3+2];}
  if(dst!==out.length)throw Error('Pass 09 leftover topology count is wrong');
  own.setIndex(new T.BufferAttribute(out,1));own.clearGroups();m.geometry=own;if(!out.length)m.visible=false;
  measure.push({before:idx.length/3,linked:C.size,retained:out.length/3});
 }
 root.add(stage);
 return {active:true,placements:created,sourceFamilies:spec.groups.length,renderObjects:stage.children.length,reusedTriangles:measure.reduce((s,x)=>s+x.linked,0),positionResidual:maxDelta,originalMaterialPartitions:true,carrierLedger:measure};
}

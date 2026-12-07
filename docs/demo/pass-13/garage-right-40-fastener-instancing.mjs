const check=(b,m)=>{if(!b)throw Error('Garage Right 40 hardware seats: '+m);};
const allowed='2bc7b6f2426732c8180572ca95145aaea0d03d596301d77772b2236c3b7a66bb';
const cutSha='5231ba7b23740cc75f0664ebdf45c23748a9e2f1302693e1dca325b35b291fa5';
const stockIndex='471eff0dcc4366c3b0d8e67bf0af6a5f7b89cddce0be56506f4d4d3dfe6bb09e';
const hash=async u=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',u))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function prepareFastener40({T,body,renderer,assetHash,signal}){
 check(assetHash===allowed&&T.REVISION==='158'&&renderer.capabilities.isWebGL2&&renderer.capabilities.maxVertexTextures>0,'independent baseline');
 const g=body.geometry,A=g.attributes,source=g.index;
 check(body.isMesh&&!body.material.transparent&&body.material.depthWrite&&source.array instanceof Uint32Array&&source.count===436236&&g.groups.length<=1,'exact ordered body');
 check(Object.keys(A).sort().join(',')==='cogGroup,normal,position,tangent,uv,uv1'&&A.position.count===301053,'exact source attributes');
 const z=new URL('./garage-right-40-fastener-cuts.json',import.meta.url);
 check(z.origin===location.origin&&!z.search&&!z.hash,'same-origin cut data only');
 const response=await fetch(z,{credentials:'omit',redirect:'error',signal});
 check(response.ok&&response.url===z.href,'packet fetch');
 const a=await response.arrayBuffer();
 check(a.byteLength===4530&&await hash(a)===cutSha&&await hash(source.array)===stockIndex,'exact cut and body order hashes');
 signal?.throwIfAborted();
 const payload=JSON.parse(new TextDecoder().decode(a));
 const rows=payload.pairs;check(payload.schema==='garage-right.40-hardware.v1'&&rows.length===40,'seat count');
 const master=new T.BufferGeometry(), bank=new Float32Array(36*160*4), removed=new Set();
 const p0=new Float32Array(36*3), idx=source.array;
 let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(let seat=0;seat<40;seat++){
  check(rows[seat].length===12,'per-seat topology');
  for(let f=0;f<12;f++){
   const [ordinal,rot]=rows[seat][f];
   check(Number.isInteger(ordinal)&&Number.isInteger(rot)&&ordinal>=0&&ordinal<idx.length/3&&rot>=0&&rot<3&&!removed.has(ordinal),'overlap or invalid face');
   removed.add(ordinal);
   for(let c=0;c<3;c++){
    const slot=3*f+c,j=idx[3*ordinal+(c+rot)%3];check(A.cogGroup.getX(j)===0,'cog vertices cannot enter the hardware bank');
    const pos=[A.position.getX(j),A.position.getY(j),A.position.getZ(j)];
    const put=(band,xyzw)=>bank.set(xyzw,((seat*4+band)*36+slot)*4);
    put(0,[...pos,0]); put(1,[A.normal.getX(j),A.normal.getY(j),A.normal.getZ(j),0]);
    put(2,[A.tangent.getX(j),A.tangent.getY(j),A.tangent.getZ(j),A.tangent.getW(j)]);
    put(3,[A.uv.getX(j),A.uv.getY(j),A.uv1.getX(j),A.uv1.getY(j)]);
    for(let k=0;k<3;k++){min[k]=Math.min(min[k],pos[k]);max[k]=Math.max(max[k],pos[k]);}
    if(seat===0)p0.set(pos,slot*3);
   }
  }
 }
 check(removed.size===480,'removed donor triangles');
 const residual=new Uint32Array(idx.length-480*3);let c=0;
 for(let i=0;i<idx.length/3;i++)if(!removed.has(i)){residual.set(idx.subarray(3*i,3*i+3),c);c+=3;}
 check(c===residual.length,'cut order');
 const newIndex=new T.BufferAttribute(residual,1);
 master.setAttribute('position',new T.BufferAttribute(p0,3));
 for(const [a,n]of [['normal',3],['tangent',4],['uv',2],['uv1',2],['cogGroup',1]])master.setAttribute(a,new T.BufferAttribute(new Float32Array(n*36),n));
 master.boundingBox=new T.Box3(new T.Vector3(...min),new T.Vector3(...max));
 master.boundingSphere=master.boundingBox.getBoundingSphere(new T.Sphere());
 const tex=new T.DataTexture(bank,36,160,T.RGBAFormat,T.FloatType);
 tex.name='40 exact hardware position-normal-tangent-UV banks';tex.minFilter=tex.magFilter=T.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
 const base=body.material,m=base.clone(),compile=base.onBeforeCompile,cache=base.customProgramCacheKey;
 m.customProgramCacheKey=()=>cache.call(base)+'|exact-40-hardware-local-pnrtt';
 m.onBeforeCompile=(shader,gl)=>{
  compile.call(base,shader,gl);
  shader.uniforms.grHardware40={value:tex};
  const anchor='#include <uv_vertex>';
  check(shader.vertexShader.split(anchor).length===2,'body UV shader patch point');
  // Select the authored body-local Float32 vertex directly, rather than applying a fit.
  // gl_InstanceID differentiates all 40 hardware submissions with the same typed topology.
  const bankUse=[
   'vec4 grHPos=grHardwareData(0),grHN=grHardwareData(1),grHT=grHardwareData(2),grHUV=grHardwareData(3);',
   '#define position (grHPos.xyz)','#define normal (grHN.xyz)','#define tangent grHT',
   '#define uv (grHUV.xy)','#define uv1 (grHUV.zw)',anchor].join('\n');
  shader.vertexShader='#undef USE_INSTANCING\nuniform highp sampler2D grHardware40;\nvec4 grHardwareData(int band){ return texelFetch(grHardware40, ivec2(gl_VertexID, gl_InstanceID*4+band),0); }\n'+
   shader.vertexShader.replace(anchor,bankUse);
 };
 const mesh=new T.InstancedMesh(master,m,40);mesh.frustumCulled=false;mesh.layers.mask=body.layers.mask;
 mesh.name='Garage Right exact banked hardware, 40 original placements';
 mesh.renderOrder=body.renderOrder;mesh.castShadow=body.castShadow;mesh.receiveShadow=body.receiveShadow;
 mesh.onBeforeRender=(...args)=>body.onBeforeRender.apply(body,args);
 const identity=new T.Matrix4();
 for(let i=0;i<40;i++)mesh.setMatrixAt(i,identity);
 mesh.instanceMatrix.needsUpdate=true;
 let active=false,disposed=false;
 function set(activeWanted){
  check(!disposed&&(g.index===source||g.index===newIndex)&&body.material===base,'unchanged exact carrier');
  if(!!activeWanted!==active){
   if(activeWanted){g.setIndex(newIndex);body.add(mesh);}
   else {mesh.removeFromParent();g.setIndex(source);}
   active=!!activeWanted;
  }
  return witness();
 }
 function witness(){return {active,sourceTopologyVertices:8,hardwarePlacements:40,facesCut:480,bodyIndices:g.index.count,
  submittedTriangleCount:active?480:0,exactAuthoredBankBytes:bank.byteLength,sourceMaterialUntouched:base===body.material};}
 return {set,witness,dispose(){if(disposed)return;set(false);mesh.dispose();master.dispose();m.dispose();tex.dispose();disposed=true;}};
}

const PAYLOAD='ed4d7d2918629e5d0211c4e04f3d30c02d98515c6a068879082f01f32b022e29';
const MODEL='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15';
const IDX='f6c73b23141525f2e931439852ea18806f0675a73f2f1d264591c60caa72e4bf';
const POSITION='81f20a9ba64592ddf500cde4616e3fd8bf24505f38de773912169fd8550b3a5e';
const NORMAL='a3cef82c5cf93d2b771354ad7d1d4629acf6c998174ef00cbb4709daecddf62a';
const hash=async x=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',x)),b=>b.toString(16).padStart(2,'0')).join('');
const ck=(b,n)=>{if(!b)throw Error('Narrow exact pipe ends: '+n);};
export async function mountNarrowPipeEnds(T,gltf,renderer,assetHash){
 ck(assetHash===MODEL&&T.REVISION==='158'&&renderer.capabilities.isWebGL2,'independent admitted renderer');
 const group=await gltf.parser.getDependency('node',11), donor=group.children.find(o=>o.geometry?.index?.count===5520), tube=group.children.find(o=>o.geometry?.index?.count===72);
 ck(group.children.length===2&&donor?.isMesh&&tube?.isMesh&&donor!==tube&&donor.parent===group&&tube.material.name==='Dedicated_Bronze_procedural','exact retained tube and flange split');
 const geom=donor.geometry,{position,normal,uv}=geom.attributes,oldIdx=geom.index;
 ck(geom.groups.length===0&&Object.keys(geom.attributes).sort().join(',')==='normal,position,uv'&&donor.material.name==='Baked_Bronze procedural'&&donor.children.length===0&&!donor.material.transparent&&!donor.material.alphaTest&&Object.values(donor.material).filter(x=>x?.isTexture).every(x=>x.channel===0),'exact source material geometry');
 ck(await hash(oldIdx.array)===IDX&&await hash(position.array)===POSITION&&await hash(normal.array)===NORMAL,'stable stock raw donor face/attribute bank');
 const u=new URL('./narrow-two-pipe-ends.json',import.meta.url);
 ck(u.origin===location.origin&&!u.search&&!u.hash,'same origin original faces only');
 const f=await fetch(u,{credentials:'omit',redirect:'error'});ck(f.ok&&f.url===u.href,'face mapping absent');
 const b=await f.arrayBuffer();ck(await hash(b)===PAYLOAD,'exact face map pin changed');
 const map=JSON.parse(new TextDecoder().decode(b));
 const n=2760,index=oldIdx.array,left=map.upperFaceOrdinals,right=map.lowerOrdinalRotationInUpperOrder,shift=Math.fround(map.translateBottomFromTopLocal[1]);
 const seen=new Set([...left,...right.map(q=>q[0])]);
 ck(left.length===920&&right.length===920&&map.sameOrientedTriangleCount===920&&seen.size===1840&&[...seen].every(v=>Number.isInteger(v)&&v>=0&&v<oldIdx.count/3),'original 1840 unique face ownership');
 const P=new Float32Array(n*3),N=new Float32Array(n*3),UV=new Float32Array(n*2),UB=new Float32Array(n*2);
 const W=512,H=Math.ceil(n*2/W);
 ck(W<=renderer.capabilities.maxTextureSize&&H<=renderer.capabilities.maxTextureSize,'lookup bounds');
 const chart=new Float32Array(W*H*4);let maxResidual=0;
 for(let j=0;j<920;j++){
  ck(right[j].length===2&&Number.isInteger(right[j][1])&&right[j][1]>=0&&right[j][1]<3,'winding-aware original lower face orientation');
  for(let k=0;k<3;k++){
   const w=j*3+k,a=index[left[j]*3+k],z=index[right[j][0]*3+(right[j][1]+k)%3],oa=w*4,ob=(w+n)*4;
   const x0=position.getX(a),y0=position.getY(a),z0=position.getZ(a),x1=position.getX(z),y1=position.getY(z),z1=position.getZ(z);
   const ny=Math.fround(y0+shift),dy=Math.fround(y1-ny),dz=Math.fround(z1-z0);
   ck(x0===x1&&Math.fround(ny+dy)===y1&&Math.fround(z0+dz)===z1&&Math.max(Math.abs(dy),Math.abs(dz))<0.00008,'exact decoded Float32 seat reconstruction');
   const an=[normal.getX(a),normal.getY(a),normal.getZ(a)];
   ck(an.every((x,i)=>x===normal.array[z*3+i]),'unchanged shared normals');
   maxResidual=Math.max(maxResidual,Math.abs(dy),Math.abs(dz));
   P.set([x0,y0,z0],3*w);N.set(an,3*w);
   UV.set([uv.getX(a),uv.getY(a)],2*w);UB.set([uv.getX(z),uv.getY(z)],2*w);
   chart.set([uv.getX(a),uv.getY(a),0,0],oa);chart.set([uv.getX(z),uv.getY(z),dy,dz],ob);
  }
 }
 ck(await hash(UV)===map.uv0UpperExactSHA&&await hash(UB)===map.uv0LowerExactSHA,'both stock charts exact');
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(UV,2));
 const data=new T.DataTexture(chart,W,H,T.RGBAFormat,T.FloatType);
 data.minFilter=data.magFilter=T.NearestFilter;data.generateMipmaps=false;data.needsUpdate=true;
 const material=donor.material.clone();material.customProgramCacheKey=()=> 'narrow exact translated end source two charts'+n;
 material.onBeforeCompile=shader=>{
  shader.uniforms.nwPipeExactChart={value:data};shader.uniforms.nwPipeEndY={value:shift};
  shader.vertexShader=`#undef USE_INSTANCING
uniform highp sampler2D nwPipeExactChart;
uniform highp float nwPipeEndY;
`+shader.vertexShader
   .replace('#include <uv_vertex>',`int nwW = gl_InstanceID*${n}+gl_VertexID;
vec4 nwSeat=texelFetch(nwPipeExactChart,ivec2(nwW%${W},nwW/${W}),0);
#define uv (nwSeat.xy)
`+T.ShaderChunk.uv_vertex+'\n#undef uv\n')
   .replace('#include <begin_vertex>',T.ShaderChunk.begin_vertex.replace('vec3( position )','(vec3(position)+vec3(0.0,gl_InstanceID==1?nwPipeEndY:0.0,0.0))+vec3(0.0,nwSeat.z,nwSeat.w)'));
  ck(shader.vertexShader.includes('vec3(0.0,nwSeat.z,nwSeat.w)')&&shader.vertexShader.includes('gl_InstanceID'),'shader inlet');
 };
 const instance=new T.InstancedMesh(g,material,2),empty=new T.BufferAttribute(new Uint32Array(0),1);
 instance.name='Narrow upper and lower 30mm collars: one real shared source';instance.matrixAutoUpdate=false;donor.updateMatrix();instance.matrix.copy(donor.matrix);
 instance.setMatrixAt(0,new T.Matrix4());instance.setMatrixAt(1,new T.Matrix4().makeTranslation(0,shift,0));instance.instanceMatrix.needsUpdate=true;
 instance.frustumCulled=false;instance.layers.mask=donor.layers.mask;instance.renderOrder=donor.renderOrder;
 let active=false;
 function set(on){
  if(!!on===active)return active;
  ck((active?geom.index===empty:geom.index===oldIdx)&&tube.geometry.index.count===72,'baseline donor or stock tube changed');
  if(on){geom.setIndex(empty);donor.visible=false;group.add(instance);}
  else{group.remove(instance);geom.setIndex(oldIdx);donor.visible=true;}
  active=!!on;return active;
 }
 return {set,status:()=>({active,placements:active?2:0,originalCutTriangles:active?1840:0,remainingPipeTubeTriangles:tube.geometry.index.count/3,facesPerSource:920,independentCharts:2,maxResidual,shapePositionUVExact:true,bakedMaterial:material.name})};
}

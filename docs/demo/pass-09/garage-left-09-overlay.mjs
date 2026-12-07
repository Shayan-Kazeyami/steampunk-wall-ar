const check=(b,msg)=>{if(!b)throw Error(msg);};
const hash=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),x=>x.toString(16).padStart(2,'0')).join('');
const read=async p=>{const r=await fetch(new URL(p,import.meta.url));check(r.ok,'Garage Left 09 asset not found');return r};
const bytes=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
function chunks(source, name, field, suffix){
 const key='#include <'+name+'>';
 check(source.split(key).length===2,'Shader signature missing: '+name);
 return source.replace(key,field+'\n'+key+'\n'+suffix+'\n');
}
export async function installGarageLeft09({T,root,renderer,verifiedHash,showReturn=true}){
 const m=await (await read('garage-left-09-chart.json')).json();
 check(verifiedHash===m.baseAssetSha&&m.version===1&&m.width===240&&m.count===12,'Wrong source model for Garage Left 09');
 const res=await read('garage-left-09-chart.pack'), zipped=await res.arrayBuffer();
 check(zipped.byteLength===m.compressedBytes&&await hash(zipped)===m.compressedSha,'Chart payload hash differs');
 const raw=await new Response(new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 check(raw.byteLength===m.decodedBytes&&await hash(raw)===m.decodedSha,'Chart payload decode differs');
 const a={};for(const [id,v] of Object.entries(m.arrays)){a[id]=new (v.type==='u'?Uint32Array:Float32Array)(raw,v.offset,v.count);}
 const main=[],rails=[];
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;
  const {geometry:g,material:p}=o;
  if(g?.index?.count===102590*3&&p?.name==='Unified source PBR atlas'){main.push(o);}
  if(g?.index?.count===72*3&&p?.name.startsWith('Boundary .022 native Bronze Rugged Cast Metal')){rails.push(o);}
 });
 check(main.length===1&&rails.length===1,'Source material or mesh binding mismatch');
 const body=main[0], g=body.geometry, prior=g.index;
 for(const [id,re]of [['position','position'],['atlas','uv'],['normal','normal'],['tangent','tangent']]){
  const g0=g.getAttribute(re);
  check(g0&&await hash(bytes(g0.array))===m.baseAttributes[id],id+' differs from exact decoded source');
 }
 check(await hash(bytes(Uint32Array.from(prior.array)))===m.baseAttributes.index,'Decoded Draco order differs');
 check(renderer.getContext().getParameter(renderer.getContext().MAX_VERTEX_TEXTURE_IMAGE_UNITS)>=4,'Vertex-texture support missing');
 const guarded=new Set(a.removed);check(guarded.size===960&&[...guarded].every(i=>i*3<prior.count),'Face mask is invalid');
 const keep=new Uint32Array(prior.count-3*guarded.size);
 for(let i=0,j=0;i<prior.count;i+=3)if(!guarded.has(i/3)){keep.set(prior.array.subarray(i,i+3),j);j+=3;}
 const use=new T.BufferGeometry();
 use.setAttribute('position',new T.BufferAttribute(a.position,3));
 function fromChart(value,n){
  const r=new Float32Array(m.width*n);
  for(let k=0;k<m.width;k++)r.set(value.subarray(k*4,k*4+n),k*n);
  return new T.BufferAttribute(r,n);
 }
 use.setAttribute('uv',fromChart(a.uv,2));use.setAttribute('normal',fromChart(a.normal,3));use.setAttribute('tangent',fromChart(a.tangent,4));
 const material=body.material.clone();
 const makeTex=arr=>{
  const tex=new T.DataTexture(arr,m.width,m.count,T.RGBAFormat,T.FloatType);
  tex.magFilter=tex.minFilter=T.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;return tex;
 };
 const uniforms={gl09Uv:{value:makeTex(a.uv)},gl09Normal:{value:makeTex(a.normal)},gl09Tangent:{value:makeTex(a.tangent)},gl09Delta:{value:makeTex(a.delta)}};
 material.customProgramCacheKey=()=> 'garage-left-09-clock-field-v1';
 material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms);
  let v=s.vertexShader;
  v='uniform highp sampler2D gl09Uv;\nuniform highp sampler2D gl09Normal;\nuniform highp sampler2D gl09Tangent;\nuniform highp sampler2D gl09Delta;\n'+v;
  v=chunks(v,'uv_vertex','ivec2 gl09Corner = ivec2(gl_VertexID, gl_InstanceID);\nvec2 gl09U = texelFetch(gl09Uv, gl09Corner, 0).xy;\n#define uv gl09U','#undef uv');
  v=chunks(v,'beginnormal_vertex','vec3 gl09N = texelFetch(gl09Normal, gl09Corner, 0).xyz;\nvec4 gl09T = texelFetch(gl09Tangent, gl09Corner, 0);\n#define normal gl09N\n#define tangent gl09T','#undef normal\n#undef tangent');
  v=chunks(v,'begin_vertex','vec3 gl09P = position + texelFetch(gl09Delta, gl09Corner, 0).xyz;\n#define position gl09P','#undef position');
  v=chunks(v,'normal_vertex','#define tangent gl09T','#undef tangent');
  s.vertexShader=v;
 };
 const studs=new T.InstancedMesh(use,material,m.count);studs.name='GL09 Clock ring studs - one mesh';studs.frustumCulled=false;
 const mat=new T.Matrix4();
 for(let i=0;i<m.count;i++){mat.fromArray(a.matrix,i*16);studs.setMatrixAt(i,mat);}
 studs.instanceMatrix.needsUpdate=true;
 const rg=new T.BufferGeometry();
 for(const [n,q]of [['position',a.returnPosition],['normal',a.returnNormal],['uv1',a.returnUv],['tangent',a.returnTangent]]){
  rg.setAttribute(n,new T.BufferAttribute(q,n==='tangent'?4:n==='uv1'?2:3));
 }
 const r=new T.Mesh(rg,rails[0].material);r.name='GL09 Upper center inner return - two faces';
 g.setIndex(new T.BufferAttribute(keep,1));body.add(studs);if(showReturn)rails[0].add(r);
 return {count:studs.count,sourceTriangles:use.getAttribute('position').count/3,mask:guarded.size,returnTriangles:showReturn?2:0,
         rollback(){body.remove(studs);r.removeFromParent();g.setIndex(prior);for(const s of Object.values(uniforms))s.value.dispose();use.dispose();rg.dispose();material.dispose();}};
}

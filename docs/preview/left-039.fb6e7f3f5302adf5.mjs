/* Shared chooser port of pinned public wall-preview code. See release receipt. */
const hash='83006bac4179870e51536febd642243e15754afdb6e689b28bf31eb0f5b31c86';
const packSHA='9a8aade4d3e71bc31d523b10eb8cd5e90f6a52846881931ab99f24cb7e338a90',packSize=31744,base=new URL('../walls/left/left039-immutable/'+packSHA+'/',import.meta.url);
if(base.origin!==location.origin)throw Error('Left .039 must stay same origin');
const ok=(v,e)=>{if(!v)throw Error(e);};
const sha=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
async function urlBytes(uri,size,hash,mime,signal){
 const a=new URL(uri,base);
 ok(a.origin===base.origin&&a.pathname===base.pathname+uri&&!a.search&&!a.hash,'Invalid immutable optional route');
 const r=await fetch(a.href,{signal,cache:'force-cache',credentials:'same-origin',redirect:'error'});
 const kind=(r.headers.get('Content-Type')||'').split(';',1)[0].trim().toLowerCase();
 ok(r.ok&&r.url===a.href&&kind===mime,'Unavailable immutable optional file '+uri);
 const b=await r.arrayBuffer(),rawSize=r.headers.get('Content-Length'),coding=(r.headers.get('Content-Encoding')||'identity').trim().toLowerCase();
 ok(b.byteLength===size&&(coding!=='identity'||!rawSize||Number(rawSize)===size)&&await sha(b)===hash,'Invalid immutable optional bytes '+uri);
 return b;
}
async function readManifest(signal){
 const bytes=await urlBytes('manifest.json',packSize,packSHA,'application/json',signal);
 const e=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
 ok(e.schema==='kazeyami.exact-left039-preview.1'&&e.p0.stock===hash&&e.p1.stock===hash&&Object.keys(e.assetLedger).length===22,'Invalid exact Left manifest');
 return e;
}
function getClip(g,pins){
 const s=g.scene,p=g.parser, j=p.json,ridx=j.scenes[j.scene||0].nodes;
 const b=ridx.indexOf(6008), n=s.children[b], jn=j.nodes[6008], m=j.meshes[30];
 ok(b>=0&&ridx.length<=s.children.length&&jn.mesh===30&&n?.userData.source_object==='Plane.039'&&p.associations.get(n)?.nodes===6008&&n.parent===s&&n.children.length===2&&n.visible,'n6008 bound object not proved');
 ok(jn.matrix.length===pins.p0.matrix.length&&jn.matrix.every((x,i)=>Object.is(x,pins.p0.matrix[i])),'receiver authored matrix changed');
 const all=n.children.slice();all.forEach((part,i)=>{
  const a=p.associations.get(part), a0=p.associations.get(part.material);
  ok(part.isMesh&&!part.isInstancedMesh&&!part.isSkinnedMesh&&part.visible&&part.parent===n&&a?.meshes===30&&a.primitives===i&&part.children.length===0&&m.primitives.length===2&&a0?.materials===m.primitives[i].material,'wrong native primitive '+i);
 });
 return {n,body:all[0],center:all[1],base:all[0].geometry,centre:all[1].geometry,m0:all[0].material,m1:all[1].material};
}
async function prepare(pre,sig,pins){
 const {T,gltf:g,renderer:rd,scene}=pre, {n,body,center,base:g0,centre:g1,m0,m1}=getClip(g,pins), p=pins.p0, u=pins.p1, a=pins.atlasLossless, q=pins.donorElision, nc=pins.nativeARProof.center;
 ok(T.REVISION==='158'&&rd?.capabilities?.isWebGL2&&scene?.isScene,'wrong actual renderer');
 const expectedLocal=new T.Object3D();expectedLocal.applyMatrix4(new T.Matrix4().fromArray(p.matrix));expectedLocal.updateMatrix();
 g.scene.updateWorldMatrix(true,true);
 const expectedWorld=g.scene.matrixWorld.clone().multiply(expectedLocal.matrix);
 ok(expectedWorld.elements.every((v,i)=>Object.is(v,body.matrixWorld.elements[i])&&Object.is(v,center.matrixWorld.elements[i]))&&n.matrix.equals(expectedLocal.matrix),'native runtime placement changed');
 ok(g1.index.count===12&&g0.index.count===2316&&!g0.hasAttribute('tangent')&&!g1.hasAttribute('tangent'),'wrong exact primitive cardinality');
 for(const [i,z] of [m0,m1].entries()){
  ok(z.name===(i?'Dark Metal Marked':'Bronze procedural')&&z.isMeshStandardMaterial&&!z.isMeshPhysicalMaterial&&!z.map&&!z.metalnessMap&&!z.roughnessMap&&!z.normalMap&&!z.aoMap&&!z.emissiveMap&&z.color.toArray().every(x=>x===.5)&&z.opacity===1&&!z.transparent&&z.depthWrite&&z.depthTest&&z.roughness===1&&z.metalness===0&&z.normalScale.x===1&&z.normalScale.y===-1&&z.side===T.FrontSide&&z.onBeforeCompile===T.Material.prototype.onBeforeCompile,'wrong cached material/convention at '+i);
 }
 const testMat=g.scene.children.filter(o=>o.userData.source_object==='Plane.038');
 ok(testMat.length===1&&testMat[0]?.children[1]?.material?.map===null,'.038 contract changed; do not substitute stock center image');
 const F={POSITION:'position',NORMAL:'normal',TEXCOORD_0:'uv',TEXCOORD_1:'uv1'};
 async function verify(g,m,ff){const p0=p.p[m], k=ff?'candidate':'original';ok(await sha(g.index.array)===p0[ff?'candidateIndex':'stockIndex'],'bad native index '+m);for(const [ar,d] of Object.entries(p0[k]))ok(await sha(g.attributes[F[ar]].array)===d,'bad exact '+m+' '+ar);}
 await Promise.all([verify(g0,0,false),verify(g1,1,false),verify(g1,1,true)]);
 if(sig.aborted)throw new DOMException('Preview canceled','AbortError');
 const resources=[];let dead=false;
 const release=x=>(x.dispose||x.close)?.call(x);
 const own=x=>{if(dead||sig.aborted){release(x);throw new DOMException('Stale Left preview resource','AbortError');}resources.push(x);return x;};
 const clean=()=>{dead=true;for(const o of resources.splice(0).reverse())release(o);};
 async function payload(name,bytes,h,mime){
  if(sig.aborted)throw new DOMException('Preview canceled','AbortError');
  const byLogical=pins.assetLedger[name],suffix={'application/octet-stream':'bin','image/png':'png','image/webp':'webp'}[mime];
  const expected=name.slice(0,name.lastIndexOf('.'))+'.'+h+'.'+suffix;
  ok(byLogical?.immutableName===expected&&byLogical.bytes===bytes&&byLogical.sha===h&&byLogical.mime===mime,'Invalid immutable optional record '+name);
  return await urlBytes(expected,bytes,h,mime,sig);
 }
 async function pixels(e){
  const b=await payload(e.uri,e.bytes,e.sha,e.mime);
  const im=await createImageBitmap(new Blob([b],{type:e.mime}),{colorSpaceConversion:'none',premultiplyAlpha:'none',imageOrientation:'none'});
  const c=document.createElement('canvas');c.width=im.width;c.height=im.height;
  const x=c.getContext('2d',{colorSpace:'srgb',willReadFrequently:true});x.drawImage(im,0,0);im.close();
  const S=new Uint8Array(x.getImageData(0,0,c.width,c.height).data);ok(c.width===(e.width??e.size)&&c.height===(e.height??(e.size===64&&e.uri.includes('chart-mean')?1:e.size))&&await sha(S)===e.rgbaSHA,'changed native decoded RGBA '+e.uri);
  return {data:S,width:c.width,height:c.height};
 }
 function raw(x){return own(new T.DataTexture(x.data,x.width,x.height,T.RGBAFormat,T.UnsignedByteType));}
 async function atlas(name,srgb){
  const e=a.maps[name], levels=await Promise.all(e.levels.map(pixels)), mean=raw(await pixels(e.means)), tx=raw(levels[0]);
  tx.mipmaps=levels;tx.channel=1;tx.minFilter=T.LinearMipmapLinearFilter;tx.magFilter=T.LinearFilter;tx.generateMipmaps=false;
  mean.minFilter=mean.magFilter=T.NearestFilter;mean.generateMipmaps=false;
  if(srgb)tx.colorSpace=mean.colorSpace=T.SRGBColorSpace;
  tx.needsUpdate=mean.needsUpdate=true;return {tex:tx,mean};
 }
 async function nativeCenter(name){const t=raw(await pixels(a.center[name]));t.channel=1;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;}
 async function tang(g0,k){
  const r=a.tangents[k],d=r.indexed||{uri:r.file,bytes:r.bytes,sha:r.sha};
  const b=new Float32Array(await payload(d.uri,d.bytes,d.sha,'application/octet-stream'));
  const g1=own(r.indexed?g0.clone():g0.toNonIndexed());ok(g1.attributes.position.count*4===b.length,'exact tangent cardinality '+k);
  if(!r.indexed){const ix=g0.index.array;for(const z of ['position','normal','uv','uv1','mkChart']){const A=g0.attributes[z], B=g1.attributes[z];for(let i=0;i<ix.length;i++)for(let j=0;j<A.itemSize;j++)ok(Object.is(A.array[ix[i]*A.itemSize+j],B.array[i*A.itemSize+j]),'expanded corner changed '+z);}}
  g1.setAttribute('tangent',new T.BufferAttribute(b,4));return g1;
 }
 try {
  const pkt=await payload(q.uri,q.bytes,q.sha,'application/octet-stream');
  const sections={};for(const sec of q.sections){const part=pkt.slice(sec.offset,sec.offset+sec.bytes);ok(await sha(part)===sec.sha,'bad receiver section '+sec.key);sections[sec.key]=part;}
  const rows=new Uint16Array(sections.rowmap), indices=new Uint16Array(sections.indices), uv1=new Float32Array(sections.uv1), ib=g0.index.array;
  ok(rows.length===828&&indices.length===2316&&uv1.length===1656&&g0.attributes.position.count===718,'exact receiver remap cardinality');
  const bg=own(new T.BufferGeometry());bg.setIndex(new T.BufferAttribute(indices,1));bg.setAttribute('uv1',new T.BufferAttribute(uv1,2));
  for(const k of ['position','normal','uv']){
   const src=g0.getAttribute(k),ct=src.itemSize;
   ok(src.array instanceof Float32Array&&!src.isInterleavedBufferAttribute&&!src.normalized&&src.count===718,'wrong receiver row '+k);
   const orig=new Uint32Array(src.array.buffer,src.array.byteOffset,src.array.length),v=new Uint32Array(rows.length*ct);
   for(let i=0;i<rows.length;i++){ok(rows[i]<src.count,'source row outside accessor');for(let j=0;j<ct;j++)v[i*ct+j]=orig[rows[i]*ct+j];}
   for(let i=0;i<indices.length;i++){ok(indices[i]<rows.length,'receiver index outside accessor');for(let j=0;j<ct;j++)ok(v[indices[i]*ct+j]===orig[ib[i]*ct+j],'ordered render corner changed '+k);}
   bg.setAttribute(k,new T.BufferAttribute(new Float32Array(v.buffer),ct));
  }
  bg.boundingBox=g0.boundingBox.clone();bg.boundingSphere=g0.boundingSphere.clone();
  await verify(bg,0,true);
  const cg=own(g1.clone()), X=Uint8Array.from(atob(u.uv1bytes),x=>x.charCodeAt(0));ok(await sha(X)===u.uv1.sha,'wrong exact p1 UV1');
  cg.setAttribute('uv1',new T.BufferAttribute(new Float32Array(X.buffer),2));
  const cb=new Float32Array(await payload('chart.f32le',a.chartVertexBytes,a.chartVertexSHA,'application/octet-stream'));
  ok(cb.length===rows.length&&new Set(cb).size===a.chartCount,'wrong chart registry');
  bg.setAttribute('mkChart',new T.BufferAttribute(cb,1));
  const [G0,G1,BM,RM,NM,CN,CR,baseimg]=await Promise.all([tang(bg,'p0'),tang(cg,'p1'),atlas('body-base',true),atlas('body-rm',false),atlas('body-normal',false),nativeCenter('center-normal'),nativeCenter('center-rough'),payload('center-rock62-exact-source.png',nc.imageBytes,nc.imageSHA,'image/png')]);
  const sourceImage=own(await createImageBitmap(new Blob([baseimg],{type:'image/png'}),{premultiplyAlpha:'none',colorSpaceConversion:'none',imageOrientation:'none'}));
  ok(sourceImage.width===512&&sourceImage.height===1024,'exact center image dimensions changed');
  const baseTexture=own(new T.Texture(sourceImage));baseTexture.channel=1;baseTexture.colorSpace=T.SRGBColorSpace;baseTexture.flipY=false;
  baseTexture.minFilter=T.LinearMipmapLinearFilter;baseTexture.magFilter=T.LinearFilter;baseTexture.generateMipmaps=true;baseTexture.needsUpdate=true;
  const bm=own(m0.clone());bm.name='Left .039 authored bronze guarded mips';bm.color.setRGB(1,1,1);bm.metalness=bm.roughness=1;
  bm.map=BM.tex;bm.roughnessMap=bm.metalnessMap=RM.tex;bm.normalMap=NM.tex;
  const cm=own(m1.clone());cm.name='Left .039 authored dark center PBR';cm.map=baseTexture;cm.roughnessMap=CR;cm.normalMap=CN;
  ok(a.native?.p1Author?.metallic===.8500000238418579,'missing exact center metallic scalar');
  cm.metalness=a.native.p1Author.metallic;
  const rep=(s,n,w)=>{ok(s.includes(n),'native r158 shader changed '+n);return s.replace(n,w);};
  const glsl=`flat varying float vMkChart;
   uniform sampler2D mkBaseAvg; uniform sampler2D mkRMAvg; uniform sampler2D mkNormalAvg;
   float mkLod(vec2 uv){vec2 dx=dFdx(uv)*1024.0;vec2 dy=dFdy(uv)*1024.0;return .5*log2(max(max(dot(dx,dx),dot(dy,dy)),1e-12));}
   vec4 mkGuarded(sampler2D map0,sampler2D chart,vec2 uv){float l=mkLod(uv);vec4 near0=textureLod(map0,uv,clamp(l,0.0,3.0));vec4 far0=texelFetch(chart,ivec2(int(round(vMkChart)),0),0);return mix(near0,far0,smoothstep(3.0,4.0,l));}`;
  bm.onBeforeCompile=s=>{
   s.vertexShader='attribute float mkChart;\nflat varying float vMkChart;\n'+rep(s.vertexShader,'#include <uv_vertex>','#include <uv_vertex>\nvMkChart=mkChart;');
   s.uniforms.mkBaseAvg={value:BM.mean};s.uniforms.mkRMAvg={value:RM.mean};s.uniforms.mkNormalAvg={value:NM.mean};s.fragmentShader=glsl+'\n'+s.fragmentShader;
   for(const [k,[from,to]] of Object.entries({map_fragment:['texture2D( map, vMapUv )','mkGuarded(map,mkBaseAvg,vMapUv)'],roughnessmap_fragment:['texture2D( roughnessMap, vRoughnessMapUv )','mkGuarded(roughnessMap,mkRMAvg,vRoughnessMapUv)'],metalnessmap_fragment:['texture2D( metalnessMap, vMetalnessMapUv )','mkGuarded(metalnessMap,mkRMAvg,vMetalnessMapUv)'],normal_fragment_maps:['texture2D( normalMap, vNormalMapUv )','mkGuarded(normalMap,mkNormalAvg,vNormalMapUv)']}))
   s.fragmentShader=rep(s.fragmentShader,'#include <'+k+'>',rep(T.ShaderChunk[k],from,to));
  }; bm.customProgramCacheKey=()=>'mk-native-ar-left039-r158';
  ok(bm.normalScale.x===1&&bm.normalScale.y===-1&&cm.normalScale.x===1&&cm.normalScale.y===-1,'lost native normal convention');
  if(sig.aborted)throw new DOMException('Preview canceled','AbortError');
  let on=false, disposed=false;
  function check(v){ok(body.parent===n&&center.parent===n&&body.geometry===(v?G0:g0)&&center.geometry===(v?G1:g1)&&body.material===(v?bm:m0)&&center.material===(v?cm:m1),'native clip ownership changed');}
  function set(v){ok(!disposed,'disposed native receiver');check(on);body.geometry=v?G0:g0;body.material=v?bm:m0;center.geometry=v?G1:g1;center.material=v?cm:m1;on=v;check(on);}
  function dispose(){if(disposed)return; if(on)set(false);disposed=true;clean();}
  return {set,dispose};
 }catch(e){clean();throw e;}
}
export async function prepareLeft039(context){
 if(context.modelSha!==hash||context.modelBytes!==7416480)throw Error('Wrong Left .039 stock');
 return await prepare(context,context.signal,await readManifest(context.signal));
}

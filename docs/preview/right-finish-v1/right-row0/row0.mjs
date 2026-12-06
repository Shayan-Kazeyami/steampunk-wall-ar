export const BASELINE='d6c3b41f25ab7a97d34eed7955dd38b748a94972aa162a9ac6ed396cd1c1fdbb';
export const STOCK='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
export const PNG='188e8613214dffb8e0438de5c4a0816ede410924573b58862fe75e6400aa4949';
const STREAM='0133ebba2e3055fd84d2200c5149f6e371a6db7a0152c77ecc168ac130733336';
const H=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const eq=(a,b)=>a&&b&&a.length===b.length&&b.every((v,i)=>Object.is(a[i],v));
const ok=(x,m)=>{if(!x)throw Error(m);};
const meshes=o=>{const a=[];o.traverse(n=>{if(n.isMesh)a.push(n);});return a;};
const bytes=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
const cornerBytes=(idx,attr,w)=>{const a=new Float32Array(idx.count*w);for(let i=0;i<idx.count;i++)for(let j=0;j<w;j++)a[i*w+j]=attr[['getX','getY','getZ'][j]](idx.getX(i));return a;};
export function rowEligibility(row){return row===0;}
function insert(src,anchor,addition){
 ok(src.split(anchor).length===2,'Right wheel shader anchor drift '+anchor);
 return src.replace(anchor,anchor+'\n'+addition);
}
export function writeRowZeroShader(s,tex){
 ok(s.uniforms&&!('arRight008Color' in s.uniforms)&&!s.vertexShader.includes('arRight008')&&!s.fragmentShader.includes('arRight008'),'Right wheel shader already mutated');
 const vs=insert(insert(s.vertexShader,'#include <common>','flat varying highp int arRight008Row;\nvarying highp vec2 arRight008Uv;'),'#include <uv_vertex>','arRight008Row = gl_InstanceID;\narRight008Uv = uv;');
 const fs=insert(insert(s.fragmentShader,'#include <common>','flat varying highp int arRight008Row;\nvarying highp vec2 arRight008Uv;\nuniform sampler2D arRight008Color;'),'#include <map_fragment>','if (arRight008Row == 0) { diffuseColor.rgb = texture2D(arRight008Color, arRight008Uv).rgb; }');
 s.uniforms.arRight008Color={value:tex};s.vertexShader=vs;s.fragmentShader=fs;
}
const snap=o=>[o.geometry,o.material,o.parent,o.visible,o.matrixWorld.elements.slice(),o.isInstancedMesh?o.instanceMatrix.array.slice():null,o.count];
const matches=(o,s)=>o.geometry===s[0]&&o.material===s[1]&&o.parent===s[2]&&o.visible===s[3]&&eq(o.matrixWorld.elements,s[4])&&(!s[5]||eq(o.instanceMatrix.array,s[5]))&&o.count===s[6];
const texState=t=>[t.source,t.channel,t.colorSpace,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.flipY,t.generateMipmaps,t.matrixAutoUpdate,t.rotation,...t.offset.toArray(),...t.repeat.toArray(),...t.center.toArray(),...(t.matrixAutoUpdate?[]:t.matrix.toArray())];
const matState=m=>[m.color.r,m.color.g,m.color.b,m.opacity,m.metalness,m.roughness,m.side,m.depthWrite,m.depthTest,m.transparent,m.map,m.normalMap,m.aoMap,m.roughnessMap,m.metalnessMap,m.alphaMap,m.emissiveMap,m.emissive.r,m.emissive.g,m.emissive.b,m.vertexColors,m.fog,m.alphaTest,m.blending,m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits];
export async function prepareRightWheelRow0({T,gltf,data,png,renderer,current=()=>true}){
 let stage='renderer and exact source pins',tex,next;
 try{
  ok(T.REVISION==='158'&&renderer?.capabilities.isWebGL2===true&&current()&&png.byteLength===69099&&await H(data)===STOCK&&await H(png)===PNG,'Pinned r158 WebGL2, stock and authored 512 PNG required');
  stage='reachable original n5662 and both primitive definitions';
  const j=JSON.parse(new TextDecoder().decode(data)),{scene:root,parser}=gltf,node=j.nodes[5662],rows=j.scenes[j.scene??0].nodes,parts=j.meshes[22].primitives,tsdef=j.accessors[170],tv=j.bufferViews[tsdef.bufferView];
  const reachable=new Set(),visit=i=>{if(reachable.has(i))return;reachable.add(i);for(const child of j.nodes[i].children??[])visit(child);};rows.forEach(visit);
  ok(rows.includes(5662)&&!reachable.has(48)&&!reachable.has(50)&&node.mesh===22&&node.name==='C44_translation_repeats_22_7'&&JSON.stringify(node.extensions)===JSON.stringify({EXT_mesh_gpu_instancing:{attributes:{TRANSLATION:170}}})&&eq(node.matrix,j.nodes[48].matrix)&&j.nodes[48].name==='capture_Industrial Valve.008'&&j.nodes[50].name==='capture_Industrial Valve.010'&&tsdef.count===2&&tsdef.type==='VEC3'&&tsdef.componentType===5126&&tsdef.bufferView===173&&tv.buffer===4&&tv.byteOffset+(tsdef.byteOffset??0)===192,'Reachability/instance export identity disagreement');
  ok(JSON.stringify(parts.map(q=>[q.material,q.indices,q.attributes]))===JSON.stringify([[6,88,{POSITION:85,NORMAL:86,TEXCOORD_0:87}],[0,89,{POSITION:85,NORMAL:86,TEXCOORD_0:87}]]),'Exact red/bronze material and slot pins');
  stage='live parser host/index and original composed row matrices';
  const [host,i0,i1,ts]=await Promise.all([parser.getDependency('node',5662),parser.getDependency('accessor',88),parser.getDependency('accessor',89),parser.getDependency('accessor',170)]);
  root.updateMatrixWorld(true);
  const leaves=meshes(host), all=meshes(root),match0=leaves.filter(o=>o.geometry.index===i0),match1=leaves.filter(o=>o.geometry.index===i1);
  ok(host.parent===root&&i0!==i1&&match0.length===1&&match1.length===1&&leaves.length===2&&leaves.every(o=>o.isInstancedMesh&&o.count===2&&o.parent===host&&all.includes(o)),'Expected unique live two-primitive EXT host; detached sources are never selected');
  const [leaf]=match0,[housing]=match1;
  ok(i0.count===61932&&i1.count===511872&&ts.count===2&&await H(bytes(ts.array))===STREAM&&eq(leaf.instanceMatrix.array,housing.instanceMatrix.array),'Original 2-row geometry and stream pins');
  const instance=leaf.instanceMatrix.array; const f=new Float32Array(16);
  for(let n=0;n<2;n++){
   new T.Matrix4().makeTranslation(ts.getX(n),ts.getY(n),ts.getZ(n)).toArray(f);
   ok(Array.from(f).every((v,k)=>v===instance[n*16+k]),'Actual matrices differ at row '+n);
   const world=new T.Matrix4().multiplyMatrices(new T.Matrix4().fromArray(node.matrix),new T.Matrix4().fromArray(f));
   const old=j.nodes[n===0?48:50].matrix;
   ok(world.elements.every((v,k)=>Math.abs(v-old[k])<(n===0?1e-10:2e-8)),'Row identity vs exact archived .008/.010 mismatch '+n);
  }
  stage='exact active stock wheel P/N/UV0 and original shading';
  const g=leaf.geometry,base=leaf.material;
  for(const [a,d,h] of [['position',3,'a37bd8b6e954a22c441e7061fb605e85385515c1aa86ec79c4a93db966281e6e'],['normal',3,'ab70fc6622685906bd40b30f2bec0abe125e27a681411a90fb18f1e7b8fdf8f4'],['uv',2,'c92e380bbc79a89c06789632e1e49426e8a7dccce98dbfd2c5f952c16063dbc3']])ok(g.attributes[a]&&await H(cornerBytes(i0,g.attributes[a],d))===h,'Exact ordered wheel '+a);
  ok(base.isMeshStandardMaterial&&base.name==='Red plastic'&&base.color.r===.5&&base.color.g===.5&&base.color.b===.5&&base.metalness===0&&base.roughness===1&&!base.normalMap&&!base.map&&!base.alphaMap&&!base.aoMap&&!base.transparent&&base.opacity===1&&!base.vertexColors&&base.onBeforeCompile===T.Material.prototype.onBeforeCompile&&base.customProgramCacheKey===T.Material.prototype.customProgramCacheKey,'Original untextured m6 or unexpected preceding hook');
  stage='decode authored nonmipped sRGB base';
  const u=URL.createObjectURL(new Blob([png],{type:'image/png'}));
  try{tex=await new T.TextureLoader().loadAsync(u);}finally{URL.revokeObjectURL(u);}
  ok(current()&&tex.image.width===512&&tex.image.height===512,'Exactly 512px authored source and active current context');
  tex.colorSpace=T.SRGBColorSpace;tex.channel=0;tex.flipY=false;tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.minFilter=tex.magFilter=T.LinearFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
  stage='validate original r158 shader anchors and variant';
  const old=snap(leaf),home=snap(housing),oldMat=matState(base),tx=texState(tex);
  next=base.clone();
  next.onBeforeCompile=s=>writeRowZeroShader(s,tex);
  next.customProgramCacheKey=()=> 'right-n5662-p0-row0-188e8613-r158-v1';
  // Verify exact shader chunks before publishing mutation; contextual driver compilation is a separate later gate.
  const stub={uniforms:{},vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader};
  writeRowZeroShader(stub,tex);
  ok(eq(matState(next),oldMat),'Non-base stock shading changed');
  let on=false,closed=false;
  const verify=()=>!closed&&matches(housing,home)&&matches(leaf,[old[0],on?next:base,...old.slice(2)])&&eq(matState(base),oldMat)&&eq(matState(next),oldMat)&&eq(texState(tex),tx);
  const restore=()=>{if(leaf.material===next)leaf.material=base;on=false;};
  function set(v){ok(current()&&verify(),'Right wheel row0 stale or protected scope drift');const others=all.filter(o=>o!==leaf).map(o=>[o,snap(o)]);try{on=v===true;leaf.material=on?next:base;ok(verify()&&others.every(([o,s])=>matches(o,s)),'Outside right wheel row0 draw changed');}catch(err){restore();throw err;}}
  return {scope:[5662,22,0,0],instanceCount:2,trianglesPerRow:20644,leaf,housing,verify,set,dispose(){if(!closed){restore();closed=true;next.dispose();tex.dispose();}},readback(){return {active:on,unchangedTwoMatrices:eq(instance,old[5]),sameGeometry:leaf.geometry===g,housing:matches(housing,home),rowOne:false,rowZero:true,verified:verify()};}};
 }catch(err){next?.dispose();tex?.dispose();throw new Error('[Right wheel .008 row0] '+stage+': '+(err?.message??String(err)),{cause:err});}
}

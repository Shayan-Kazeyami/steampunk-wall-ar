// Runtime binding for the three verified Pass 09 Garage Right families.
const BANK='./garage-right-pass09-linked-fasteners.deflate';
const SHA='8b0cd03dd8b69f5d3bf072f46f6ac5460720fca40ec46481db868e2e3f1a6051';
const hex=async raw=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),n=>n.toString(16).padStart(2,'0')).join('');
const check=(a,s)=>{if(!a) throw Error('Garage Right Pass09: '+s)};
function slot(shader,from,to){
 check(shader.vertexShader.split(from).length===2,from);
 shader.vertexShader=shader.vertexShader.replace(from,to);
}
function gauges(T,model){
 const q=[];model.traverse(o=>{if(o.isMesh && o.material.name==='C150 source gauge housings')q.push(o);});
 check(q.length===2,'expected the two source gauge shells');
 const [a,b]=q,g=a.geometry,h=b.geometry;
 const keys=['position','normal','tangent','uv'];
 const equal=(x,y)=>x && y && x.array.length===y.array.length && x.array.every((v,i)=>v===y.array[i]);
 check(equal(g.index,h.index)&&g.index.count===10752&&keys.every(k=>equal(g.getAttribute(k),h.getAttribute(k))),'gauge geometry identity differs');
 check(g.getAttribute('uv1').count===h.getAttribute('uv1').count&&!equal(g.getAttribute('uv1'),h.getAttribute('uv1')),'missing exact second bake chart');
 g.setAttribute('pass09Uv1OtherGauge',h.getAttribute('uv1'));
 const base=b.material, mat=base.clone(), prev=base.onBeforeCompile, pk=base.customProgramCacheKey;
 mat.onBeforeCompile=(shader,renderer)=>{
  prev.call(mat,shader,renderer);
  slot(shader,'#include <common>','#include <common>\nattribute vec2 pass09Uv1OtherGauge;');
  slot(shader,'#include <uv_vertex>','#define uv1 pass09Uv1OtherGauge\n#include <uv_vertex>\n#undef uv1');
 };
 mat.customProgramCacheKey=()=>pk.call(base)+'|pass09-gauge-second-uv1-v1';
 b.geometry=g;b.material=mat;
 return {release:()=>{b.geometry=h;b.material=base;mat.dispose();},state:{seats:2,sharedGeometry:a.geometry===b.geometry,exactTrianglesEach:g.index.count/3,distinctBakedUV1:true,draws:2}};
}
function windows(T,model){
 const found=[];model.traverse(o=>{if(o.isMesh&&o.material.name==='Garage window source response')found.push(o);});
 check(found.length===1,'expected one source window mesh');
 const w=found[0],G=w.geometry,A=G.attributes,f=G.index.array;
 check(f.length===96&&A.position.count===64,'wrong glass surface');
 const ids=Array.from({length:32},(_,i)=>i),pairs=[];
 while(ids.length){
  const a=ids.shift(),u=Array.from(f.subarray(a*3,a*3+3));
  const m=ids.map((k,i)=>[i,k]).filter(([i,k])=>Array.from(f.subarray(k*3,k*3+3)).filter(v=>u.includes(v)).length===2);
  check(m.length===1,'wrong original pane pairing');
  const b=ids.splice(m[0][0],1)[0],v=Array.from(f.subarray(b*3,b*3+3)),r=u.findIndex(k=>!v.includes(k));
  const o=[u[r],u[(r+1)%3],u[(r+2)%3]], q=[o[1],v.find(k=>!u.includes(k)),o[2]],s=v.indexOf(q[0]);
  check(q.every((k,j)=>k===v[(s+j)%3]),'pane directed faces differ');
  pairs.push([...o,...q]);
 }
 const bank=new Float32Array(6*5*16*4),baseP=[[-.5,-.5,0],[.5,-.5,0],[-.5,.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]];
 const mat=w.material, master=new T.BufferGeometry(),pose=[], pos=new Float32Array(baseP.flat());
 const get=(attr,i)=>new T.Vector3().fromBufferAttribute(attr,i);
 const sb=(i,s,band,v)=>bank.set(v,((i*5+band)*6+s)*4);
 let max=0;
 for(let i=0;i<16;i++){
  const points=pairs[i].map(v=>get(A.position,v));
  const X=points[1].clone().sub(points[0]),Y=points[2].clone().sub(points[0]),Z=new T.Vector3().crossVectors(X,Y).normalize();
  const mid=points[0].clone().lerp(points[4],.5);
  const M=new T.Matrix4().makeBasis(X,Y,Z);M.setPosition(mid);pose.push(M);
  const inv=M.clone().invert(),N=new T.Matrix3().setFromMatrix4(M).transpose(),Q=new T.Matrix3().setFromMatrix4(inv);
  for(let j=0;j<6;j++){
   const o=pairs[i][j],dv=points[j].clone().applyMatrix4(inv).sub(new T.Vector3(...baseP[j]));
   max=Math.max(max,dv.length());sb(i,j,0,[dv.x,dv.y,dv.z,0]);
   const n=get(A.normal,o).applyMatrix3(N),t=get(A.tangent,o).applyMatrix3(Q);
   sb(i,j,1,[n.x,n.y,n.z,0]);sb(i,j,2,[t.x,t.y,t.z,A.tangent.getW(o)]);
   sb(i,j,3,[A.uv.getX(o),A.uv.getY(o),A.uv1.getX(o),A.uv1.getY(o)]);
   sb(i,j,4,[A.garagePaneCoords.getX(o),A.garagePaneCoords.getY(o),A.garagePaneCoords.getZ(o),0]);
  }
 }
 check(max<1e-5,'pane exact planar basis exceeds bound');
 const tex=new T.DataTexture(bank,6,80,T.RGBAFormat,T.FloatType);
 tex.needsUpdate=true;tex.minFilter=T.NearestFilter;tex.magFilter=T.NearestFilter;tex.generateMipmaps=false;
 master.setAttribute('position',new T.BufferAttribute(pos,3));
 for(const [k,n]of [['normal',3],['tangent',4],['uv',2],['uv1',2]])master.setAttribute(k,new T.BufferAttribute(new Float32Array(6*n),n));
 const fn=mat.onBeforeCompile,pk=mat.customProgramCacheKey;
 mat.onBeforeCompile=(shader,render)=>{
  fn.call(mat,shader,render);shader.uniforms.pass09PaneBank={value:tex};
  slot(shader,'#include <common>','#include <common>\nuniform highp sampler2D pass09PaneBank;\nvec4 pass09PaneData(int band) { return texelFetch(pass09PaneBank, ivec2(gl_VertexID, gl_InstanceID*5+band),0); }');
  slot(shader,'#include <uv_vertex>','vec4 pass09U=pass09PaneData(3);\n#define uv (pass09U.xy)\n#define uv1 (pass09U.zw)\n#include <uv_vertex>\n#undef uv\n#undef uv1');
  slot(shader,'#include <beginnormal_vertex>','#define normal (pass09PaneData(1).xyz)\n#define tangent (pass09PaneData(2))\n#include <beginnormal_vertex>\n#undef normal\n#undef tangent');
  slot(shader,'#include <normal_vertex>','#define tangent (pass09PaneData(2))\n#include <normal_vertex>\n#undef tangent');
  slot(shader,'garagePaneVarying = garagePaneCoords;','garagePaneVarying = pass09PaneData(4).xyz;');
  slot(shader,'#include <begin_vertex>','#include <begin_vertex>\ntransformed += pass09PaneData(0).xyz;');
 };
 mat.customProgramCacheKey=()=>pk.call(mat)+'|pass09-garage-window-panes-v1';mat.needsUpdate=true;
 const iMesh=new T.InstancedMesh(master,mat,16);iMesh.name='Garage Right 16 linked glass panes';
 iMesh.frustumCulled=false;iMesh.renderOrder=w.renderOrder;iMesh.receiveShadow=w.receiveShadow;iMesh.castShadow=w.castShadow;
 for(let i=0;i<16;i++)iMesh.setMatrixAt(i,pose[i]);iMesh.instanceMatrix.needsUpdate=true;
 w.visible=false;
 iMesh.onBeforeRender=w.onBeforeRender;iMesh.position.copy(w.position);iMesh.quaternion.copy(w.quaternion);iMesh.scale.copy(w.scale);w.parent.add(iMesh);iMesh.updateMatrixWorld(true);
 return {release:()=>{iMesh.removeFromParent();master.dispose();mat.onBeforeCompile=fn;mat.customProgramCacheKey=pk;mat.needsUpdate=true;w.visible=true;tex.dispose();},state:{seats:16,sources:1,draws:1,trianglesPerSeat:2,maxLocalReconstructionResidual:max,banksBytes:bank.byteLength,unchangedBlinkMaterial:iMesh.material===w.material}};
}
async function fasteners(T,body,signal){
 const uri=new URL(BANK,import.meta.url);
 check(uri.origin===location.origin&&!uri.search&&!uri.hash,'fastener source origin');
 const r=await fetch(uri,{signal,credentials:'omit',redirect:'error'});check(r.ok&&r.url===uri.href,'missing fastener packet');
 const enc=await r.arrayBuffer();check(enc.byteLength===71457&&await hex(enc)===SHA,'fastener packet identity');
 const plain=await new Response(new Blob([enc]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
 const v=new DataView(plain);let o=0;
 const u32=()=>{const a=v.getUint32(o,true);o+=4;return a},u16=()=>{const a=v.getUint16(o,true);o+=2;return a},f32=()=>{const a=v.getFloat32(o,true);o+=4;return a};
 check(new TextDecoder().decode(plain.slice(0,4))==='P09B','fastener header');o=4;
 const n=u32(),seatCount=u32(),vertexCount=u32(),triangleCount=u32();
 check(n===350&&seatCount===1016&&vertexCount===22710&&triangleCount===10472,'fastener scope');
 const per=Array.from({length:n},u16);
 const poses=Array.from({length:seatCount},()=>{const i=u32(),M=Array.from({length:9},f32);check(i<n&&M.every(Number.isFinite),'invalid source pose');return {i,M};});
 const groups=Array.from({length:n},()=>new Map());const hits=new Set();const asset=body.geometry.getAttribute('position');
 for(let j=0;j<vertexCount;j++){
  const vertex=u32(),s=u32(),local=u32();check(vertex<asset.count&&s<seatCount&&local<per[poses[s].i]&&!hits.has(vertex),'invalid or shared source vertex');
  hits.add(vertex);const p=poses[s],m=groups[p.i];
  if(!m.has(local))m.set(local,[]);
  m.get(local).push({vertex,pose:p.M,origin:[asset.getX(vertex),asset.getY(vertex),asset.getZ(vertex)]});
 }
 check(o===plain.byteLength&&groups.every((x,i)=>x.size===per[i]),'incomplete fastener source mapping');
 let pending=null;
 function clear(){
  if(!pending)return;
  for(const x of pending)asset.setXYZ(x.vertex,...x.origin);
  asset.needsUpdate=true;pending=null;
 }
 // Private candidate QA can prove shared editable sources without extra geometry or draws at rest.
 function probe(){
  clear();
  const g=groups[0].get(0);check(g?.length===120,'forty actual fastener source placements');
  const x=.00035,y=0,z=0;let changed=0;
  pending=g;
  for(const a of g){
   const c=a.pose,p=a.origin,w=[p[0]+c[0]*x+c[1]*y+c[2]*z,p[1]+c[3]*x+c[4]*y+c[5]*z,p[2]+c[6]*x+c[7]*y+c[8]*z];
   asset.setXYZ(a.vertex,...w);if(asset.getX(a.vertex)!==p[0]||asset.getY(a.vertex)!==p[1]||asset.getZ(a.vertex)!==p[2])changed++;
  }
  asset.needsUpdate=true;clear();
  return {sharedFamily:1,actualPlacementsFollowed:40,packedVerticesChanged:changed,rollbackExact:g.every(x=>x.origin.every((n,j)=>n===[asset.getX(x.vertex),asset.getY(x.vertex),asset.getZ(x.vertex)][j]))};
 }
 const proof=probe();check(proof.packedVerticesChanged===120&&proof.rollbackExact,'fastener edit/rollback');
 return {probe,release:clear,state:{seats:seatCount,realSourceFamilies:n,triangles:triangleCount,editableRenderVertices:vertexCount,newDraws:0,stockSurfaceRetained:true,proof}};
}
export async function mountExact09(T,model,signal,body){
 const gauge=gauges(T,model), pane=windows(T,model), bolts=await fasteners(T,body,signal);
 return {release:()=>{gauge.release();pane.release();bolts.release();},state:{gauge:gauge.state,panes:pane.state,fasteners:bolts.state}};
}

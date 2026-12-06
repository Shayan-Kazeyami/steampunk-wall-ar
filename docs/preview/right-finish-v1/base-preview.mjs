export const stockSHA="f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf";
const hash=async a=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',a))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function prepareRightBasePreview({THREE:T,stockBytes,loaded,packetURL,packetSHA,signal}){
 if(T.REVISION!=='158'||await hash(stockBytes)!==stockSHA)throw Error('unqualified stock; left unchanged');
 const f=new URL(packetURL,location.href);if(f.origin!==location.origin)throw Error('unexpected packet origin');
 const res=await fetch(f,{signal,redirect:'error'});if(!res.ok)throw Error('packet missing');const envelope=await res.arrayBuffer();if(!packetSHA||await hash(envelope)!==packetSHA)throw Error('packet manifest pin');const spec=JSON.parse(new TextDecoder().decode(envelope));
 const expected=[[16,1,0],[24,28,0],[5654,13,0],[5647,14,0],[4525,19,0]];
 if(spec.stockSHA!==stockSHA||!Array.isArray(spec.patches)||JSON.stringify(spec.patches.map(s=>[s.node,s.mesh,s.primitive]))!==JSON.stringify(expected))throw Error('wrong packet scope');
 const document=JSON.parse(new TextDecoder().decode(stockBytes));
 const allocated=[]; const jobs=await Promise.allSettled(spec.patches.map(async s=>{
  const def=document.nodes[s.node],decl=document.meshes[s.mesh].primitives[s.primitive];
  if(def.mesh!==s.mesh||decl.material!==0)throw Error('primitive provenance');
  const root=await loaded.parser.getDependency('node',s.node), chosen=[];
  root.traverse(o=>{if(o.isMesh&&o.material?.name==='Bronze procedural'&&o.geometry.index?.count===s.corners)chosen.push(o);});
  if(chosen.length!==1)throw Error('unique runtime primitive missing: '+s.node);
  const o=chosen[0],g=o.geometry,m=o.material, world=o.matrixWorld.elements.join(','),v=o.visible;
  if((o.isInstancedMesh?o.count:1)!==s.instances||g.attributes.position.count!==s.originalVertices)throw Error('stock primitive shape changed');
  const matrices=o.isInstancedMesh?o.instanceMatrix.array.slice():null;
  const load=async file=>{const u=new URL(file.path,f);if(u.origin!==f.origin)throw Error('external asset');const r=await fetch(u,{signal,redirect:'error'});if(!r.ok)throw Error('missing packet member');
   const b=await r.arrayBuffer();if(b.byteLength!==file.bytes||await hash(b)!==file.sha256)throw Error('packet member pin');return b;};
  const image=await createImageBitmap(new Blob([await load(s.base)],{type:'image/png'}),{imageOrientation:s.flipImage?'flipY':'none',premultiplyAlpha:'none',colorSpaceConversion:'none'});
  allocated.push(()=>image.close());
  if(image.width!==s.size||image.height!==s.size)throw Error('texture dimensions changed');
  const map=new T.Texture(image);Object.assign(map,{colorSpace:T.SRGBColorSpace,flipY:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,needsUpdate:true});
  allocated.push(()=>map.dispose());
  const mat=m.clone();allocated.push(()=>mat.dispose());Object.assign(mat,{map,normalMap:null,aoMap:null,roughnessMap:null,metalnessMap:null,metalness:0.65,roughness:0.37});
  mat.color.set(0xffffff);
  let next=g;
  if(s.uv){
   const u=new Float32Array(await load(s.uv));if(u.length!==g.index.count*2)throw Error('UV length');
   const ix=new DataView(new ArrayBuffer(g.index.count*4));for(let i=0;i<g.index.count;i++)ix.setUint32(i*4,g.index.getX(i),true);if(ix.byteLength!==s.index.bytes||await hash(ix.buffer)!==s.index.sha256)throw Error('ordinal hash');
   next=new T.BufferGeometry();allocated.push(()=>next.dispose());const lut=new Map(),p=[],n=[],uv=[],inds=[];
   for(let i=0;i<g.index.count;i++){
    const old=g.index.getX(i),a=u[i*2],b=u[i*2+1];
    if(old!==ix.getUint32(i*4,true)||!Number.isFinite(a)||!Number.isFinite(b)||a<0||a>1||b<0||b>1)throw Error('corner order or UV domain changed');
    const key=[old,a,b].join(',');let j=lut.get(key);
    if(j===undefined){j=lut.size;lut.set(key,j);const P=g.attributes.position,N=g.attributes.normal;p.push(P.getX(old),P.getY(old),P.getZ(old));n.push(N.getX(old),N.getY(old),N.getZ(old));uv.push(a,b);}
    inds.push(j);
   }
   next.setAttribute('position',new T.Float32BufferAttribute(p,3));next.setAttribute('normal',new T.Float32BufferAttribute(n,3));next.setAttribute('uv',new T.Float32BufferAttribute(uv,2));next.setIndex(inds);
   for(let k=0;k<inds.length;k++)for(const a of ['position','normal'])for(const c of ['getX','getY','getZ'])if(!Object.is(g.attributes[a][c](g.index.getX(k)),next.attributes[a][c](inds[k])))throw Error('corner data changed');
   g.computeBoundingBox();g.computeBoundingSphere();next.computeBoundingBox();next.computeBoundingSphere();
   if(!g.boundingBox.equals(next.boundingBox)||!g.boundingSphere.equals(next.boundingSphere))throw Error('bounds changed');
  }else if(!g.attributes.uv)throw Error('default UV missing');
  return {o,g,m,next,mat,world,v,matrices,frame:o.frustumCulled,s};
 }));
 const lost=jobs.find(q=>q.status==='rejected');if(lost||signal?.aborted){for(const release of allocated.reverse())release();throw lost?.reason??Error('Right packet aborted');}
 const items=jobs.map(q=>q.value);const fixed=[];loaded.scene.traverse(o=>{if(o.isMesh&&!items.some(q=>q.o===o))fixed.push([o,o.geometry,o.material,o.matrixWorld.elements.join(','),o.visible]);});
 const verify=()=>{for(const q of items)if(q.o.matrixWorld.elements.join(',')!==q.world||q.o.frustumCulled!==q.frame||q.o.visible!==q.v||(q.matrices&&!q.matrices.every((x,i)=>Object.is(x,q.o.instanceMatrix.array[i]))))throw Error('target placement changed');if(fixed.some(([o,g,m,w,v])=>o.geometry!==g||o.material!==m||o.matrixWorld.elements.join(',')!==w||o.visible!==v))throw Error('neighbor changed');};
 const rollback=()=>{for(const q of items){q.o.geometry=q.g;q.o.material=q.m;}};
 const apply=(enabled=31)=>{verify();try{for(const [i,q] of items.entries()){q.o.geometry=enabled&(1<<i)?q.next:q.g;q.o.material=enabled&(1<<i)?q.mat:q.m;}verify();}catch(e){rollback();throw e;}};
 return {apply,rollback,verify,fixed:fixed.length,items};
}

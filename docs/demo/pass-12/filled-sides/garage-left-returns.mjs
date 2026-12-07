const check=(condition,message)=>{if(!condition)throw Error(message);};
const sha=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
const request=async n=>{
 const u=new URL(n,import.meta.url);
 check(u.origin===location.origin,'GL10 border asset origin changed');
 const r=await fetch(u,{redirect:'error',credentials:'omit'});
 check(r.ok&&r.url===u.href,'GL10 border asset did not load');
 return r;
};
export async function installGarageLeftBorder10({T,root,verifiedHash,enabled=true}){
 const p=await (await request('garage-left-10-border.json')).json();
 check(p.base===verifiedHash&&verifiedHash==='f39c62a770e4ea31338b2be04748ed80e7d3a2b89cac6b86e2face96246e73c1','Wrong Garage Left base for border pass');
 const a=[],q=[];
 root.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh)return;
  if(o.geometry.index?.count===101630*3&&o.material?.name==='Unified source PBR atlas')a.push(o);
  if(o.geometry.index?.count===72*3&&o.material?.name.startsWith('Boundary .022 native Bronze Rugged Cast Metal'))q.push(o);
 });
 check(a.length===1&&q.length===1,'Exact Garage Left Pass09 body or original bronze is missing');
 const body=a[0],rails=q[0],g=body.geometry, prior=g.index,ix=prior.array;
 check(await sha(Uint32Array.from(ix))===p.indicesAfter09 && await sha(g.getAttribute('position').array)===p.positions,'Garage Left border source arrays differ');
 for(const row of p.slit)check(row.indices.every((x,j)=>ix[row.t*3+j]===x),'Original lower slit seat changed');
 const zipped=await (await request('garage-left-10-border.pack')).arrayBuffer();
 check(zipped.byteLength===p.gzipSize&&await sha(zipped)===p.gzipSHA,'Garage Left return bank pin mismatch');
 const raw=await new Response(new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 check(raw.byteLength===p.rawSize&&await sha(raw)===p.rawSHA,'Garage Left return bank decode changed');
 let strip,slit,rm,sm,state='off',closed=false,indicesDirty=false;
 const uploadIndex=()=>{
  if(prior.updateRange){prior.updateRange.offset=p.slit[0].t*3;prior.updateRange.count=6;}
  prior.needsUpdate=true;
 };
 const restoreIndex=()=>{
  if(!indicesDirty)return;
  for(const row of p.slit)for(let j=0;j<3;j++)ix[row.t*3+j]=row.indices[j];
  indicesDirty=false;uploadIndex();
 };
 const rollback=()=>{
  if(closed)return;
  // Own only the two new geometries. Keep the donor materials and stock geometry intact.
  closed=true;state='off';
  const issues=[];
  for(const undo of [restoreIndex,()=>rm?.removeFromParent(),()=>sm?.removeFromParent(),()=>strip?.dispose(),()=>slit?.dispose()]){
   try{undo();}catch(err){issues.push(err);}
  }
  if(issues.length)throw new AggregateError(issues,'Garage Left border rollback failed');
  strip=slit=rm=sm=undefined;
 };
 const fail=err=>{
  try{rollback();}catch(cleanup){throw new AggregateError([err,cleanup],'Garage Left border transaction failed',{cause:err});}
  throw err;
 };
 const set=next=>{
  check(!closed,'Garage Left border is disposed');
  check(['off','rim','all'].includes(next),'Unknown GL10 border mode');
  try{
   check(body.geometry===g&&g.index===prior,'Garage Left runtime body changed');
   if(next==='all'&&!indicesDirty){
    indicesDirty=true;
    for(const row of p.slit){
     const i=row.t*3,x=row.indices[0];ix[i]=x;ix[i+1]=x;ix[i+2]=x;
    }
    uploadIndex();
   }else if(next!=='all')restoreIndex();
   rm.visible=next!=='off';sm.visible=next==='all';
   state=next;return state;
  }catch(err){fail(err);}
 };
 try{
  // Prepare and validate both surfaces detached. Attach them hidden, then commit together.
  strip=new T.BufferGeometry();
  for(const [k,v] of Object.entries(p.attrs))strip.setAttribute(k,new T.BufferAttribute(new Float32Array(raw,v.off,v.count),v.n));
  check(strip.attributes.position.count===p.patchTriangles*3,'Garage Left return coverage count changed');
  rm=new T.Mesh(strip,rails.material);rm.name='GL10 four border returns';rm.visible=false;
  // Native slit vertices are unchanged; the web runtime substitutes only the two literal oriented
  // triangles, borrowing exact original decoded position/UV and correcting its original normal.
  // Existing draw buffer retained, original triplets temporarily degenerate (zero visible pixels).
  slit=new T.BufferGeometry();
  const names=['position','normal','tangent','uv'], out=Object.fromEntries(names.map(n=>[n,[]]));
  const depth=0.11233896762132645; // literal backplate seat measured in the guarded native frame
  const xyz=new T.Vector3();
  for(const row of p.slit){
   const v=[row.indices[0],row.indices[2],row.indices[1]].map(id=>{
    const attrib=Object.fromEntries(names.map(n=>{const x=g.getAttribute(n),w=x.itemSize;
     return [n,Array.from(x.array.subarray(id*w,(id+1)*w),(a,k)=>(n==='normal'||(n==='tangent'&&k===3))?-a:a)];
    }));
    return {d:xyz.fromArray(attrib.position).applyMatrix4(body.matrixWorld).z,p:attrib};
   });
   const cut=[];
   for(let i=0;i<v.length;i++){
    const a=v[i],b=v[(i+1)%3];if(a.d>=depth)cut.push(a.p);
    if((a.d>=depth)!==(b.d>=depth)){
     const f=(depth-a.d)/(b.d-a.d);
     cut.push(Object.fromEntries(names.map(n=>[n,a.p[n].map((x,j)=>x+(b.p[n][j]-x)*f)])));
    }
   }
   for(let j=1;j<cut.length-1;j++)for(const v of [cut[0],cut[j],cut[j+1]])for(const n of names)out[n].push(...v[n]);
  }
  check(out.position.length===27,'GL10 lower slit flush section changed');
  for(const n of names)slit.setAttribute(n,new T.BufferAttribute(Float32Array.from(out[n]),g.getAttribute(n).itemSize));
  sm=new T.Mesh(slit,body.material);sm.name='GL10 exact bottom slit outward faces';sm.visible=false;

  for(const [patch,vertices] of [[strip,p.patchTriangles*3],[slit,9]]){
   for(const attr of Object.values(patch.attributes))check(attr.count===vertices&&attr.array.every(Number.isFinite),'Garage Left border attribute data changed');
   patch.computeBoundingBox();patch.computeBoundingSphere();
  }
  check(body.geometry===g&&g.index===prior,'Garage Left runtime body changed');
  for(const row of p.slit)check(row.indices.every((x,j)=>ix[row.t*3+j]===x),'Original lower slit seat changed');
  root.add(rm);body.add(sm);
  check(rm.parent===root&&sm.parent===body,'Garage Left border mount failed');
  set(enabled?'all':'off');
 }catch(err){fail(err);}
 return Object.freeze({set,readback:()=>({active:state,outerTriangles:state==='off'?0:p.patchTriangles,correctedFaces:state==='all'?p.slit.length:0,flushSlitTriangles:state==='all'?3:0,changedStockTriplets:p.slit.map(r=>[...ix.slice(r.t*3,r.t*3+3)])}),rollback});
}

/* Shared chooser port of pinned public wall-preview code. See release receipt. */
const mkNarrowWholeName="narrow-native-pni.199c8e8b0465475ce125fb0fa3a3f9d15f8e80578bd6bf1b7a6e8b326741eb24.json",mkNarrowWholeHash="199c8e8b0465475ce125fb0fa3a3f9d15f8e80578bd6bf1b7a6e8b326741eb24",mkNarrowWholeBytes=451;
const tn=[[[1,"assembly_01_Boundary.053"],[2,"assembly_02_Boundary.054"]],[[3,"assembly_03_Boundary.089"],[4,"assembly_04_Boundary.090"],[5,"assembly_05_Boundary.091"],[6,"assembly_06_Boundary.092"]],[[12,"assembly_12_Plane.058"],[13,"assembly_13_Plane.059"]],[[15,"assembly_15_pipe_chamber_small_metal.005"],[16,"assembly_16_pipe_chamber_small_metal.058"],[17,"assembly_17_pipe_chamber_small_metal.059"]]];function nn(e,t){if(e.byteLength!==t.byteLength)return!1;for(var n=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),r=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),a=0;a<n.length;a++)if(n[a]!==r[a])return!1;return!0}function rn(e,t,n,r){var a,i;if(!0!==(null==e?void 0:e.isBufferAttribute)||e.isInterleavedBufferAttribute||e.isInstancedBufferAttribute||e.isFloat16BufferAttribute||(null===(a=e.array)||void 0===a?void 0:a.constructor)!==t||e.itemSize!==n||e.count!==e.array.length/n||e.count<=0||!1!==e.normalized||35044!==e.usage||1015!==e.gpuType||0!==e.version||0!==(null===(i=e.updateRange)||void 0===i?void 0:i.offset)||-1!==e.updateRange.count||Object.hasOwn(e,"onUploadCallback"))throw new Error("Unsupported Narrow BufferAttribute at "+r)}
// Modern equivalents of the scanner compiler's destructuring and iteration helpers.
const i=(value,count)=>Array.from(value).slice(0,count);
const o=value=>Array.from(value);
function Qt(value){let it;return {s(){it=value[Symbol.iterator]()},n(){return it.next()},e(err){throw err},f(){it?.return?.()}}}
function bind(gltf){
return (function(e){var t=null!=e?e:{},n=t.scene,r=t.scenes,a=t.parser;if(!n||1!==(null==r?void 0:r.length)||r[0]!==n||null==a||!a.associations)throw new Error("Narrow buffer sharing requires the qualified single-scene glTF");var l=new Map,s=new Map,u=new Map;n.traverse(function(e){var t,n,r=e.geometry;if(r){s.set(r,(null!==(t=s.get(r))&&void 0!==t?t:0)+1);var a,i=Qt([r.index].concat(o(Object.values(r.attributes)),o(Object.values(r.morphAttributes).flat())));try{for(i.s();!(a=i.n()).done;){var c,d=a.value;d&&u.set(d,(null!==(c=u.get(d))&&void 0!==c?c:0)+1)}}catch(e){i.e(e)}finally{i.f()}var p=null===(n=e.userData)||void 0===n?void 0:n.name;if(p){if(l.has(p))throw new Error("Duplicate Narrow glTF mesh name: "+p);l.set(p,e)}}});var c,d=[],p=0,f=Qt(tn);try{for(f.s();!(c=f.n()).done;){var m,v=c.value,g=v.map(function(e){var t=i(e,2),n=t[0],r=t[1],o=l.get(r),u=a.associations.get(o),c=null==o?void 0:o.geometry;if(null==o||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||(null==u?void 0:u.meshes)!==n||0!==u.primitives||!0!==(null==c?void 0:c.isBufferGeometry)||1!==s.get(c)||Object.keys(c.morphAttributes).length)throw new Error("Unexpected Narrow buffer sharing mesh: "+r);return c}),h=Qt(g.entries());try{for(h.s();!(m=h.n()).done;){var b=i(m.value,2),y=b[0],w=b[1],x=v[y][1],k=w.attributes,M=k.position,E=k.normal,A=k.uv;if(rn(M,Float32Array,3,x+" position"),rn(E,Float32Array,3,x+" normal"),rn(A,Float32Array,2,x+" uv"),rn(w.index,Uint32Array,1,x+" index"),E.count!==M.count||A.count!==M.count||[M,E,A,w.index].some(function(e){return 1!==u.get(e)}))throw new Error("Unexpected attribute ownership or count at "+x);if(0!==y){var S=g[0];if(nn(A.array,S.attributes.uv.array))throw new Error("Expected distinct Narrow UV bytes at "+x);for(var _=0,O=[[w.attributes,"position",S.attributes.position],[w.attributes,"normal",S.attributes.normal],[w,"index",S.index]];_<O.length;_++){var P,R=i(O[_],3),T=R[0],j=R[1],I=R[2],C=T[j];if(C.name!==I.name||!nn(C.array,I.array)||null===(P=Object.getOwnPropertyDescriptor(T,j))||void 0===P||!P.writable)throw new Error("Unexpected Narrow buffer binding at "+x+" "+j);p+=C.array.byteLength,d.push({owner:T,key:j,shared:I})}}}}catch(e){h.e(e)}finally{h.f()}}}catch(e){f.e(e)}finally{f.f()}if(21!==d.length||4697400!==p)throw new Error("Unexpected Narrow buffer sharing inventory");const originals=d.map(row=>[row.owner,row.key,row.owner[row.key]]);try{for(const row of d)row.owner[row.key]=row.shared;if(!d.every(row=>row.owner[row.key]===row.shared))throw Error("Narrow exact final buffer binding");}catch(err){for(const [obj,key,value] of originals)obj[key]=value;throw err;}return {originals,bufferBytesSaved:p,aliases:d.length};})(gltf);
}
export async function prepareNarrowShared({T,gltf,modelSha,modelBytes,signal}){
 if(T.REVISION!=='158'||modelSha!=='678d67aa84f456adcb35759a734847aba98963d1d48788115d640ffdb268e614'||modelBytes!==20595192)throw Error('Wrong Narrow stock');
 const u=new URL('../walls/narrow/'+mkNarrowWholeName,import.meta.url);
 if(u.origin!==location.origin)throw Error('Narrow plan must stay same origin');
 const r=await fetch(u,{signal,credentials:'same-origin',redirect:'error'});
 if(!r.ok||r.url!==u.href)throw Error('Narrow optimization plan unavailable');
 const b=await r.arrayBuffer();
 if(b.byteLength!==mkNarrowWholeBytes||signal.aborted)throw Error('Narrow optimization plan incomplete');
 const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
 const p=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));
 if(signal.aborted||h!==mkNarrowWholeHash||p.protocol!=='mk-narrow-native-pni/1'||p.exactRevision!=='158'||p.positionNormalIndexOnly!==true||p.modelSha!==modelSha||p.modelBytes!==modelBytes||JSON.stringify(p.families)!=='[[1,2],[3,4,5,6],[12,13],[15,16,17]]')throw Error('Narrow exact plan mismatch');
 let state=null;const affected=new Set(), targets=new Set(tn.flat().map(x=>x[1]));
 gltf.scene.traverse(x=>{if(x.isMesh&&targets.has(x.userData?.name))affected.add(x.geometry);});
 if(affected.size!==11)throw Error('Narrow placement count mismatch');
 return {attach(){
  if(signal.aborted||state)throw Error('Narrow stale scene');
  // The chooser has not rendered this parsed wall yet; no stock GPU buffers to release here.
  state=bind(gltf);
 },dispose(rendered=false){
  if(!state)return;
  const old=state;state=null;
  try{if(rendered){for(const g of affected)g.dispose();}}
  finally{for(const [owner,key,value] of old.originals)owner[key]=value;}
 }};
}

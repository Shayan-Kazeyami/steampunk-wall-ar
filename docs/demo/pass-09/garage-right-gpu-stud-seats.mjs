// GPU instance geometry with per-seat stock UV0/1, normals, tangent handedness and tiny position residuals.
const pin='a544e549c08040dcedad1b6c8031fc9208a999216bd90c156c77295af8a034c8';
const hex=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
export async function installGoldStuds(T,model,signal){
 const found=[];model.traverse(o=>{if(o.isMesh&&o.geometry.index?.count===439116&&o.material.name==='Unified source PBR atlas')found.push(o);});const body=found[0];
 if(found.length!==1||body.geometry.groups.length>1||body.material.transparent)throw Error('Unexpected packed body binding.');
 const response=await fetch(new URL('./garage-right-study-seats.json',import.meta.url),{signal,credentials:'omit',redirect:'error'});const bytes=await response.arrayBuffer();
 if(!response.ok||await hex(bytes)!==pin)throw Error('Missing exact original stud seat map.');
 const rows=JSON.parse(new TextDecoder().decode(bytes));if(rows.length!==12)throw Error('Not all 12 seats.');
 const g0=body.geometry,src=g0.attributes,I=g0.index.array;
 if(await hex(new Uint8Array(I.buffer,I.byteOffset,I.byteLength))!=='1e10c2943f715e606ead04f73cb52b94c887bbddfbf3831ce65c08d774ba016e')throw Error('Packed geometry must be exact ordered source.');
 const consume=new Set();
 const bank=new Float32Array(240*48*4);
 const sb=(side,band,k,x,y,z,w)=>bank.set([x,y,z,w],(((side*4+band)*240+k)*4));
 const pose=[];const master=new T.BufferGeometry();const vmaster=new Float32Array(240*3);
 const V=(a,i,out)=>out.set(a.getX(i),a.getY(i),a.getZ(i));
 const cp=new T.Vector3(), disp=new T.Vector3(), nn=new T.Vector3(), ta=new T.Vector3();let maxDisplacement=0;
 for(let seat=0;seat<12;seat++){
  const row=rows[seat];if(row.faces.length!==80||row.corners.length!==240)throw Error('Incomplete seat');
  const record=new T.Matrix4().set(...row.transformRow), inv=record.clone().invert();
  const invRot=new T.Matrix3().setFromMatrix4(inv);pose.push(record);
  for(let i=0;i<80;i++){
   const index=row.faces[i];if(consume.has(index))throw Error('Overlapping original faces.');
   const a=[...I.slice(index*3,index*3+3)],b=row.corners.slice(i*3,i*3+3);
   if(![0,1,2].some(q=>a.every((x,j)=>x===b[(j+q)%3])))throw Error('Wrong original face and UV orientation.');
   consume.add(index);
  }
  for(let i=0;i<240;i++){
   const j=row.corners[i]; V(src.position,j,cp);
   if(seat===0)vmaster.set(cp.toArray(),i*3);
   disp.copy(cp).applyMatrix4(inv).sub(new T.Vector3().fromArray(vmaster,i*3));
   maxDisplacement=Math.max(maxDisplacement,disp.length());
   sb(seat,0,i,disp.x,disp.y,disp.z,0);
   V(src.normal,j,nn).applyMatrix3(invRot);sb(seat,1,i,nn.x,nn.y,nn.z,0);
   V(src.tangent,j,ta).applyMatrix3(invRot);sb(seat,2,i,ta.x,ta.y,ta.z,src.tangent.getW(j));
   sb(seat,3,i,src.uv.getX(j),src.uv.getY(j),src.uv1.getX(j),src.uv1.getY(j));
  }
 }
 if(maxDisplacement>.00015||consume.size!==960)throw Error('Stock residual exceeds exact shape threshold.');
 const tex=new T.DataTexture(bank,240,48,T.RGBAFormat,T.FloatType);tex.needsUpdate=true;tex.minFilter=T.NearestFilter;tex.magFilter=T.NearestFilter;tex.generateMipmaps=false;
 master.setAttribute('position',new T.BufferAttribute(vmaster,3));
 for(const [k,n]of [['normal',3],['tangent',4],['uv',2],['uv1',2],['cogGroup',1]])master.setAttribute(k,new T.BufferAttribute(new Float32Array(240*n),n));
 master.computeBoundingBox();master.computeBoundingSphere();
 const mat=body.material.clone(),prev=body.material.onBeforeCompile,key=body.material.customProgramCacheKey;
 mat.onBeforeCompile=(shader,renderer)=>{
  prev.call(mat,shader,renderer);shader.uniforms.seatBank={value:tex};
  const patch=(tag,s)=>{if(shader.vertexShader.split(tag).length!==2)throw Error('Stock stud shader slot mismatched '+tag);shader.vertexShader=shader.vertexShader.replace(tag,s);};
  patch('#include <common>','#include <common>\nuniform highp sampler2D seatBank;\nvec4 seatData(int band) { return texelFetch(seatBank, ivec2(gl_VertexID, gl_InstanceID*4+band),0); }');
  patch('#include <uv_vertex>','vec4 seatUV=seatData(3);\n#define uv (seatUV.xy)\n#define uv1 (seatUV.zw)\n#include <uv_vertex>\n#undef uv\n#undef uv1');
  patch('#include <beginnormal_vertex>','#define normal (seatData(1).xyz)\n#define tangent (seatData(2))\n#include <beginnormal_vertex>\n#undef normal\n#undef tangent');
  patch('#include <normal_vertex>','#define tangent (seatData(2))\n#include <normal_vertex>\n#undef tangent');
  patch('#include <begin_vertex>','#include <begin_vertex>\ntransformed += seatData(0).xyz;');
 };
 mat.customProgramCacheKey=()=>key.call(body.material)+'|exact-gold-stud-seats-v1';
 const mesh=new T.InstancedMesh(master,mat,12);mesh.name='Garage Right • 12 exact shared gold clock studs';mesh.renderOrder=body.renderOrder;mesh.receiveShadow=body.receiveShadow;mesh.castShadow=body.castShadow;mesh.frustumCulled=false;
 for(let i=0;i<12;i++)mesh.setMatrixAt(i,pose[i]);mesh.instanceMatrix.needsUpdate=true;
 const residual=new Uint32Array(I.length-960*3);let cursor=0;
 for(let i=0;i<I.length/3;i++)if(!consume.has(i)){residual.set(I.subarray(3*i,3*i+3),cursor);cursor+=3;}
 if(cursor!==residual.length)throw Error('Incorrect residual geometry');
 g0.setIndex(new T.BufferAttribute(residual,1));
 body.add(mesh);
 const release=()=>tex.dispose();
 return {release,state:{quantity:mesh.count,trianglesPerInstance:80,sourceCount:1,maxShapeResidual:maxDisplacement,exactRangeCount:consume.size,bankBytes:bank.byteLength}};
}

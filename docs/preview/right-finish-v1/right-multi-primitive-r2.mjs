const specs = Object.freeze({
  5660: Object.freeze({
    mesh:11, material:[4,0], indices:[45,46], corners:[2208,14904], array:'Uint16Array', translation:168,
    indexSHA:['ef1b95497d6fe6340a0756e47d09a1fa5f6bcabc6dac01301c633bf1605cf7b2','b07acf2ffbb8b6e6c1674838e61d2d35857f27c18c4942b8559664fc90544340'],
    translationSHA:'fef5d7f621b82ed8aedfef30bbc3bf563497a3287f6a5479bd795b7cb8863570',
    matricesSHA:'cff5c7f3637e69d2b7d4f9d7fac1166d0626e47601dcf93be361b2bd0b14f167'
  }),
  5662: Object.freeze({
    mesh:22, material:[6,0], indices:[88,89], corners:[61932,511872], array:'Uint32Array', translation:170,
    indexSHA:['4a2691e416004291d32809d09d02d1fd816250631b4cc96f96b107299245b603','85548f7fd98afd9a66f9cf9ce586f515acd11807191c119229dd4515201807f2'],
    translationSHA:'0133ebba2e3055fd84d2200c5149f6e371a6db7a0152c77ecc168ac130733336',
    matricesSHA:'771de6687c377978a34e5d74f457fe07ff68ce1055974794bba4d88feb2a8e14'
  })
});
export function isRightMultiPrimitiveTarget(node){ return node===5660 || node===5662; }
const has=(a,b)=>Object.prototype.hasOwnProperty.call(a,b);
const ascii=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new Uint8Array(a.buffer,a.byteOffset,a.byteLength))),x=>x.toString(16).padStart(2,'0')).join('');
const emptySpan=g=>g.groups.length===0&&g.drawRange.start===0&&g.drawRange.count===Infinity;
const sameMatrix=(actual,wanted)=>actual?.elements?.length===16&&actual.elements.every((x,i)=>Number.isFinite(x)&&x===wanted.elements[i]);
export async function resolveRightMultiPrimitiveR2({T,parser,doc,root,activeMeshes,owner,target:q}) {
 const ok=(cond,label)=>{if(!cond)throw Error('Right exact multi-primitive '+q?.node+' '+label);};
 const s=specs[q?.node];ok(isRightMultiPrimitiveTarget(q?.node)&&T.REVISION==='158'&&s&&q.mesh===s.mesh&&q.primitive===1&&q.n===2&&q.corners===s.corners[1],'frozen scope');
 const n=doc.nodes[q.node], liveDef=parser.json.nodes[q.node], p=doc.meshes[s.mesh].primitives, liveP=parser.json.meshes[s.mesh].primitives;
 const ext=n.extensions?.EXT_mesh_gpu_instancing, liveExt=liveDef.extensions?.EXT_mesh_gpu_instancing;
 const exactExt=e=>e&&Object.keys(e.attributes).length===1&&e.attributes.TRANSLATION===s.translation;
 ok(exactExt(ext)&&exactExt(liveExt)&&n.mesh===liveDef.mesh&&n.mesh===s.mesh&&n.name===q.name&&liveDef.name===q.name
  &&p.length===2&&liveP.length===2&&p.every((e,i)=>e.indices===s.indices[i]&&e.material===s.material[i]&&liveP[i].indices===e.indices&&liveP[i].material===e.material)
  &&Array.isArray(n.matrix)&&n.matrix.length===16&&liveDef.matrix.every((x,i)=>x===n.matrix[i]),'source definition');
 ok(owner?.isGroup&&owner.parent===root&&owner.children.length===2&&owner===await parser.getDependency('node',q.node),'active owner');
 const original=await parser.getDependency('mesh',s.mesh);
 ok(original?.isGroup&&original!==owner&&original.children.length===2&&original.children.every(o=>!o.isInstancedMesh&&!activeMeshes.has(o)&&!owner.children.includes(o)),'independent source group');
 const authored=new T.Matrix4().fromArray(n.matrix), t=new T.Vector3(),rotation=new T.Quaternion(),scale=new T.Vector3();
 authored.decompose(t,rotation,scale); const local=new T.Matrix4().compose(t,rotation,scale), world=new T.Matrix4().multiplyMatrices(root.matrixWorld,local);
 ok(sameMatrix(owner.matrix,local)&&sameMatrix(owner.matrixWorld,world),'authored owner matrix');
 const geometry=await parser.loadGeometries(liveP);
 ok(geometry.length===2&&geometry[0]!==geometry[1],'distinct original geometries');
 const translation=await parser.getDependency('accessor',s.translation);
 ok(translation.array.constructor.name==='Float32Array'&&translation.count===2&&translation.itemSize===3&&!translation.normalized&&await ascii(translation.array)===s.translationSHA,'authored translations');
 const ident=new T.Matrix4(), out=[];
 for(let i=0;i<2;i++){
  const shape=geometry[i], bind=original.children.filter(o=>o.isMesh&&o.geometry===shape), live=owner.children.filter(o=>o.isInstancedMesh&&o.geometry===shape);
  ok(bind.length===1&&live.length===1,'unique exact geometry references p'+i);
  const ori=bind[0], o=live[0], access=await parser.getDependency('accessor',s.indices[i]); const a=parser.associations.get(ori), oa=parser.associations.get(o);
  const matchMaterial=m=>m&&!Array.isArray(m)&&parser.associations.get(m)?.materials===s.material[i];
  const consistent=m=>!m||(!has(m,'meshes')||m.meshes===s.mesh)&&(!has(m,'primitives')||m.primitives===i);
  // r158 loadScene prunes inactive source-object associations; when present they must still agree.
  ok(o!==ori&&o.parent===owner&&activeMeshes.has(o)&&o.count===2&&consistent(a)&&consistent(oa)
   &&matchMaterial(o.material)&&matchMaterial(ori.material),'exact primitive material/binding p'+i);
  ok(shape.index===access&&access.count===s.corners[i]&&access.itemSize===1&&!access.normalized&&access.array.constructor.name===s.array
   &&await ascii(access.array)===s.indexSHA[i]&&emptySpan(shape),'index stream and draw span p'+i);
  ok(sameMatrix(ori.matrix,ident)&&sameMatrix(o.matrix,ident)&&sameMatrix(o.matrixWorld,world)
   &&o.instanceMatrix.count===2&&o.instanceMatrix.itemSize===16&&o.instanceMatrix.array.constructor.name==='Float32Array'
   &&await ascii(o.instanceMatrix.array)===s.matricesSHA,'authored instance matrices p'+i);
  out.push(o);
 }
 ok(out[0]!==out[1],'distinct target and protected primitive');
 return out[1];
}

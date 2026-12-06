// Exact decoded input gated by the original AR loader's byte count and SHA-256.
const WALL='678d67aa84f456adcb35759a734847aba98963d1d48788115d640ffdb268e614';
export const schema='mk-narrow-arpair-pni/1';
const attribs=['position','normal','uv'];
const bytes=a=>new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength);
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
export function attach({THREE,gltf},cfg){
 if(THREE.REVISION!=='158'||cfg.profile!=='narrow'||cfg.modelSha256!==WALL||cfg.modelBytes!==20595192||cfg.geometryBufferSharing===true) return false;
 const root=gltf.scene, parser=gltf.parser, doc=parser.json, assoc=parser.associations;
 if(gltf.scenes.length!==1||gltf.scenes[0]!==root) return false;
 const picks=[12,13].map((id,j)=>{
  const hits=root.children.filter(o=>assoc.get(o)?.nodes===id),n=doc.nodes[id],o=hits[0];
  if(hits.length!==1||n.extras?.source_object!==['Plane.058','Plane.059'][j]||!o?.isMesh||!o.visible||o.children.length||o.isSkinnedMesh||o.morphTargetInfluences||o.castShadow||o.receiveShadow||o.matrix.determinant()<=0||gltf.animations.some(a=>a.tracks.some(t=>t.name.startsWith(o.name+'.')))) return null;
  const g=o.geometry,m=o.material,idx=g.index,a=g.attributes;
  if(!same(o.position.toArray(),n.translation)||!same(o.quaternion.toArray(),n.rotation)||!same(o.scale.toArray(),n.scale)||assoc.get(m)?.materials!==2||m.side!==THREE.DoubleSide||m.transparent||m.aoMap||m.vertexColors||m.displacementMap||m.lightMap||m.transmission>0||m.alphaTest||g.groups.length||g.drawRange.start||g.drawRange.count!==Infinity||Object.keys(a).sort().join()!=='normal,position,uv'||!attribs.every(k=>a[k].isBufferAttribute&&!a[k].isInterleavedBufferAttribute&&!a[k].normalized&&a[k].array instanceof Float32Array&&a[k].count===778)||!idx?.isBufferAttribute||idx.isInterleavedBufferAttribute||idx.normalized||!(idx.array instanceof Uint32Array)||idx.count!==2328) return null;
  return {g,m,p:a.position,n:a.normal,u:a.uv,i:idx};
 });
 const [a,b]=picks,mat=doc.materials[2],pbr=mat.pbrMetallicRoughness;
 if(!a||!b||a.g===b.g||a.u===b.u||a.m!==b.m||pbr.baseColorTexture.index!==8||pbr.metallicRoughnessTexture.index!==9||mat.normalTexture.index!==7||!['map','normalMap','metalnessMap','roughnessMap'].every(k=>a.m[k]?.channel===0)||same(bytes(a.u),bytes(b.u))||!['p','n','i'].every(k=>a[k]!==b[k]&&same(bytes(a[k]),bytes(b[k])))) return false;
 // All validation completed. UVs, material, bounds, indices' winding and other mesh attributes unchanged.
 try{
  b.g.setAttribute('position',a.p);b.g.setAttribute('normal',a.n);b.g.setIndex(a.i);
  return true;
 }catch(err){
  b.g.setAttribute('position',b.p);b.g.setAttribute('normal',b.n);b.g.setIndex(b.i);
  return false;
 }
}


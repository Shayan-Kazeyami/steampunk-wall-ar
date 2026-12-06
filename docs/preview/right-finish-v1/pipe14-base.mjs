const STOCK='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
export function preparePipe14Base({THREE:T,stockSHA,loaded}){
 if(T.REVISION!=='158'||stockSHA!==STOCK)throw Error('unqualified Right Side baseline');
 const p=loaded.parser.json,m=p.meshes[20]?.primitives?.[0],meta=p.nodes[2930],mat=p.materials[0];let target;const found=[],peers=[];
 if(meta?.extras?.source_object!=='Pipe-14.4mm.019'||meta.mesh!==20||m?.material!==0||m.extras.source_slot_index!==0||m.extras.source_material_identity!=='Bronze procedural'||m.attributes.POSITION!==79||m.attributes.NORMAL!==80||m.indices!==81||m.attributes.TEXCOORD_0!==undefined||!mat.extras.rendering.startsWith('diagnostic placeholder'))throw Error('source or primitive role changed');
 loaded.scene.traverse(o=>{if(!o.isMesh)return;const k=loaded.parser.associations.get(o);if(k?.nodes===2930)found.push([o,k]);else peers.push([o,o.material,o.geometry,o.matrixWorld.elements.slice()]);});
 if(found.length!==1||found[0][1].meshes!==20||found[0][1].primitives!==0)throw Error('exact primitive association changed');
 target=found[0][0];const old=target.material,g=target.geometry,M=target.matrixWorld.elements.slice(),names=Object.keys(g.attributes).sort().join(',');
 if(old.name!=='Bronze procedural'||old.map||old.normalMap||target.isInstancedMesh||names!=='normal,position'||g.index.count!==93456||g.attributes.position.count!==15864)throw Error('exact one-draw pale material no longer active');
 const candidate=old.clone();
 // Deliberate preview color only; not sampled data, not an authored bake. No UV needed.
 candidate.color.setHex(0x936438,T.SRGBColorSpace);
 const same=(a,b)=>a.every((x,i)=>x===b[i]);
 function verify(on){
  if(target.material!==(on?candidate:old)||target.geometry!==g||!same(M,target.matrixWorld.elements)||peers.some(([o,m,gr,mat])=>m!==o.material||gr!==o.geometry||!same(mat,o.matrixWorld.elements)))throw Error('rollback or peer state changed');
  if(candidate.normalMap!==old.normalMap||candidate.roughness!==old.roughness||candidate.metalness!==old.metalness)throw Error('base-only contract changed');
 }
 return {target,peers:peers.length,source:meta.extras.source_object,previewColor:'#936438',apply(){verify(false);target.material=candidate;verify(true);},restore(){target.material=old;verify(false);},verify};
}

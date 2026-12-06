const S={"pin": "f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf", "p": "bb9315d1f5cf2a798e1edc0410c695af2a419726e995f51c15877500eecaee98", "i": "b40c80a4d41dea8cdd3e3850a25deca0d16475e83f804894718e68f1fbe394d3", "n": "fd136831b9079c994be462390bed7b9b7af20a13f50126f3c470883addd443a3", "triangles": 19617, "verts": 11779, "basePin": "a4dda865545d418b53175b1b8aad467549e6882b3fe86bf526f2bf7c5e4b65e7", "baseSize": [4096, 4096], "tile": 10.862133979797363, "cloneVertices": 17259, "targets": [{"name": "capture_09 SPOKED GEAR V2.005", "mesh": 0, "matrix": [0.378083199262619, -1.5596400559925172e-10, 9.9779190784801e-17, 0.0, 1.5596407498819076e-10, 0.3780830502510071, -2.2535508037435648e-07, 0.0, -6.977738305472719e-18, 2.306553312791948e-07, 0.38697537779808044, 0.0, -0.25892603397369385, 0.11484446376562119, 0.02346050925552845, 1.0], "extras": {"source_object": "09 SPOKED GEAR V2.005", "evaluated_source": "09 SPOKED GEAR V2.005", "instanced": false, "persistent_id": null, "object_color": [1.0, 1.0, 1.0, 1.0], "pass_index": 0, "source_material_slot_links": ["DATA", "DATA"], "source_reference_sha256": "cdbd79f82049c5d60f5a03c390b87b57c3eefccdda0e3db7a47fb914bd67e818"}}, {"name": "capture_09 SPOKED GEAR V2.007", "mesh": 0, "matrix": [0.373752623796463, -0.057060204446315765, 2.8838172738687717e-08, 0.0, 0.057060226798057556, 0.3737524747848511, -2.237550091876983e-07, 0.0, 5.38493516444305e-09, 2.3084908207238186e-07, 0.38697537779808044, 0.0, 0.14168357849121094, 0.03420203924179077, 0.03441517800092697, 1.0], "extras": {"source_object": "09 SPOKED GEAR V2.007", "evaluated_source": "09 SPOKED GEAR V2.007", "instanced": false, "persistent_id": null, "object_color": [1.0, 1.0, 1.0, 1.0], "pass_index": 0, "source_material_slot_links": ["DATA", "DATA"], "source_reference_sha256": "cdbd79f82049c5d60f5a03c390b87b57c3eefccdda0e3db7a47fb914bd67e818"}}]};
const yes=(v,m)=>{if(!v)throw Error(m)};
const dsha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
function bank(gg,T) {
 const PA=gg.attributes.position, NA=gg.attributes.normal, I=gg.index;
 const ns=[],ps=[],uv=[],ix=[],cache=new Map();
 const get=(a,i)=>[a.getX(i),a.getY(i),a.getZ(i)];
 for(let k=0;k<I.count;k+=3){
  const ii=[I.getX(k),I.getX(k+1),I.getX(k+2)], p=ii.map(i=>get(PA,i));
  const a=p[1].map((x,i)=>x-p[0][i]),b=p[2].map((x,i)=>x-p[0][i]);
  const q=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const d=absmax(q), sign=q[d]>=0?1:-1;
  const xy=[[2,1],[2,0],[0,1]][d];
  const u=p.map(P=>[Math.fround(P[xy[0]]*S.tile),Math.fround(P[xy[1]]*S.tile*sign*(d===0?-1:1))]);
  yes((u[1][0]-u[0][0])*(u[2][1]-u[0][1])-(u[1][1]-u[0][1])*(u[2][0]-u[0][0])>0,'UV projection degeneracy');
  ii.forEach((id,j)=>{const t=(id*6+2*d+(sign+1)/2);
    if(!cache.has(t)){cache.set(t,cache.size);ps.push(...p[j]);ns.push(...get(NA,id));uv.push(...u[j]);}ix.push(cache.get(t));});
 }
 yes(cache.size===S.cloneVertices,'clone tuple mismatch');
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 for(let k=0;k<I.count;k++)for(const a of ['position','normal'])for(const c of ['getX','getY','getZ'])
  yes(Object.is(gg.attributes[a][c](I.getX(k)),g.attributes[a][c](ix[k])),'changed corner '+a);
 const included=new Set(ix);yes(included.size===cache.size,'unused clone points');
 g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
const absmax=v=>Math.abs(v[0])>=Math.abs(v[1])&&Math.abs(v[0])>=Math.abs(v[2])?0:Math.abs(v[1])>=Math.abs(v[2])?1:2;
export {bank as buildExactScopedUVGeometry,S as spokedScopePins};
export async function prepareRightSpoked({T,loaded,stockBytes,baseBytes,ownerPreviewOptIn=false}) {
 yes(ownerPreviewOptIn&&T.REVISION==='158','private pinned preview only');
 yes(await dsha(stockBytes)===S.pin&&await dsha(baseBytes)===S.basePin,'stock/base payload mismatch');
 const stock=JSON.parse(new TextDecoder().decode(stockBytes)), par=loaded.parser, root=loaded.scene;
 yes(stock.materials[9]?.pbrMetallicRoughness?.baseColorTexture?.index===0&&stock.textures[0].source===0&&stock.textures[0].sampler===0&&stock.images[0].uri.includes(S.basePin),'base binding');
 yes(stock.nodes[0].mesh===0&&stock.nodes[1].mesh===0&&stock.meshes[0].primitives.length===1&&stock.meshes[0].primitives[0].material===0&&JSON.stringify(stock.meshes[0].primitives[0].attributes)==='{"POSITION":0,"NORMAL":1}','scope provenance');
 yes(!(stock.animations??[]).some(a=>a.channels.some(c=>c.target.node===0||c.target.node===1)),'moving node excluded');
 root.updateMatrixWorld(true);
 const targets=await Promise.all([0,1].map(k=>par.getDependency('node',k)));
 yes(targets[0]!==targets[1],'two unique target nodes');
 for(const [i,o] of targets.entries()){
  const a=par.associations.get(o),g=o.geometry,m=o.material;
  yes(o.parent===root&&o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!o.children.length&&(!a||a.meshes===0&&a.primitives===0),'unexpected runtime mesh');
  yes(o.matrix.elements.every((x,k)=>Math.abs(x-S.targets[i].matrix[k])<1e-7),'placement drift');
  yes(m?.name==='Bronze procedural'&&!m.map&&Object.keys(g.attributes).sort().join(',')==='normal,position'&&!g.groups.length&&g.index?.count===3*S.triangles&&g.attributes.position.count===S.verts,'unexpected receiver geometry/material');
  yes(await dsha(g.attributes.position.array)===S.p&&await dsha(g.attributes.normal.array)===S.n&&await dsha(Uint32Array.from(g.index.array))===S.i,'geometry stream drift');
 }
 // Reuse exact existing same-wall map, no texture allocation or map disposal.
 const donor=await par.getDependency('material',9), map=donor.map;
 yes(map?.colorSpace===T.SRGBColorSpace&&map.channel===0&&!map.flipY&&map.wrapS===T.RepeatWrapping&&map.wrapT===T.RepeatWrapping&&map.image?.width===S.baseSize[0]&&map.image?.height===S.baseSize[1],'wrong stock m9 sampler');
 const next=bank(targets[0].geometry,T), mat=targets[0].material.clone();
 mat.map=map;mat.needsUpdate=true;
 const meshes=[];root.traverse(o=>{if(o.isMesh)meshes.push({o,g:o.geometry,m:o.material,w:o.matrixWorld.elements.slice(),parent:o.parent,v:o.visible});});
 let enabled=false,disposed=false;
 function verify(){
  return meshes.every(({o,g,m,w,parent,v})=>o.geometry===(enabled&&targets.includes(o)?next:g)&&o.material===(enabled&&targets.includes(o)?mat:m)&&o.parent===parent&&o.visible===v&&w.every((q,k)=>Object.is(q,o.matrixWorld.elements[k])));
 }
 function set(on){
  yes(!disposed&&verify(),'receiver or neighbor drift');
  for(const {o,g,m} of meshes)if(targets.includes(o)){o.geometry=on?next:g;o.material=on?mat:m;}
  enabled=on;yes(verify(),'scope changed');
 }
 return {apply(){set(true)},revert(){set(false)},dispose(){if(!disposed){set(false);disposed=true;next.dispose();mat.dispose();}},verify,targets,projectedVertices:next.attributes.position.count};
}

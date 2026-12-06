/* Exact Narrow corner P/N/I sharing for the opt-in camera-free Pages preview. */
import * as T from 'three';
const wall='678d67aa84f456adcb35759a734847aba98963d1d48788115d640ffdb268e614';
const positions='7c55b021541e8611bf928bb96ac4b5a57fac6cd6b863ffbd019d7488887db8c3';
const normals='9b83c85191361fb75d2696291f7e9a21fdb466146a2d6437a45578931946da4d';
const indices='f7c4b97f0091b49fcb7dc374ddef52c77054e3bd9de8f7616dc76f55a7aca750';
const expected=[
 [3,'Boundary.089','1e6df398e8421b1a7677c01b671485e710387be99f84072a1edb7b843d6a1b23'],
 [4,'Boundary.090','3c4820ee6ae144ee9957f06b4ee86bb7a271e58f4e8baf086299eb514606631d'],
 [5,'Boundary.091','91d2e36a1a9a6a967fa9dcd59962d7a9e2956b3dc518aab0a9a8632318ca35da'],
 [6,'Boundary.092','d5870e4246029aa562da7955ab17dabdd1a849a46f9d9e7d009ce76ff941c235']
];
const must=(ok,what)=>{if(!ok)throw Error('Narrow corner geometry: '+what);};
const aeq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const signature=async v=>{
 const u=ArrayBuffer.isView(v)?new Uint8Array(v.buffer,v.byteOffset,v.byteLength):v;
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',u)),v=>v.toString(16).padStart(2,'0')).join('');
};
export async function prepareCornerShare(gltf,raw,renderer){
 must(T.REVISION==='158'&&renderer.capabilities.isWebGL2&&!renderer.getContext().isContextLost(),'renderer target');
 must(await signature(raw)===wall,'exact GLB SHA');
 must(new Uint8Array(new Uint16Array([1]).buffer)[0]===1,'little-endian');
 const doc=gltf.parser.json,assocs=gltf.parser.associations,root=gltf.scene;
 const stock=expected.map(([i,n,uv])=>{
  const node=doc.nodes[i],mesh=doc.meshes[node.mesh],o=root.children.find(x=>assocs.get(x)?.nodes===i);
  must(o?.isMesh&&o.material&&node.extras?.source_object===n&&node.mesh===i&&mesh?.primitives?.length===1&&mesh.primitives[0]?.material===2,'authored root object '+i);
  must(o.visible&&!o.children.length&&o.frustumCulled&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!o.castShadow&&!o.receiveShadow&&!o.morphTargetInfluences&&o.renderOrder===0&&o.matrix.determinant()>0,'static culling/winding '+i);
  must(aeq(o.position.toArray(),node.translation)&&aeq(o.quaternion.toArray(),node.rotation)&&aeq(o.scale.toArray(),node.scale),'exact TRS '+i);
  must(!gltf.animations.some(a=>a.tracks.some(t=>t.name.startsWith(o.name+'.'))),'no animation target '+i);
  const g=o.geometry,attr=g.attributes;
  must(Object.keys(attr).sort().join(',')==='normal,position,uv'&&[attr.position,attr.normal,attr.uv].every(a=>a.array instanceof Float32Array&&a.count===36081&&!a.normalized&&!a.isInterleavedBufferAttribute)
     &&attr.position.itemSize===3&&attr.normal.itemSize===3&&attr.uv.itemSize===2
     &&g.index?.array instanceof Uint32Array&&g.index.count===159204&&g.groups.length===0&&g.drawRange.start===0&&g.drawRange.count===Infinity
     &&Object.keys(g.morphAttributes).length===0,'attribute/primitive envelope '+i);
  return {i,o,g,index:g.index,p:attr.position,n:attr.normal,uv:attr.uv,uvSHA:uv,m:o.material,trs:[o.position.toArray(),o.quaternion.toArray(),o.scale.toArray()],state:[o.visible,o.frustumCulled,o.renderOrder,o.matrixAutoUpdate]};
 });
 must(new Set(stock.map(s=>s.g)).size===4&&new Set(stock.map(s=>s.uv)).size===4,'authored geometries and UV ownership');
 const m=stock[0].m;
 must(stock.every(s=>s.m===m)&&assocs.get(m)?.materials===2&&m.isMeshPhysicalMaterial&&m.side===T.DoubleSide&&!m.transparent&&!m.aoMap&&!m.vertexColors&&!m.displacementMap&&!m.lightMap,'shared original material envelope');
 const [color,normal,metalRough]=await Promise.all([8,7,9].map(i=>gltf.parser.getDependency('texture',i)));
 must(m.map===color&&m.normalMap===normal&&m.roughnessMap===metalRough&&m.metalnessMap===metalRough&&[color,normal,metalRough].every(x=>x.channel===0),'original material maps');
 const verify=await Promise.all(stock.map(s=>Promise.all([s.p,s.n,s.index,s.uv].map(a=>signature(a.array)))));
 must(verify.every((receipt,i)=>aeq(receipt,[positions,normals,indices,stock[i].uvSHA])),'exact ordered P/N/I or authored UV bytes');
 const unchanged=s=>s.o.geometry===s.g&&s.g.attributes.uv===s.uv&&s.o.material===s.m&&aeq(s.o.position.toArray(),s.trs[0])&&aeq(s.o.quaternion.toArray(),s.trs[1])&&aeq(s.o.scale.toArray(),s.trs[2])&&aeq([s.o.visible,s.o.frustumCulled,s.o.renderOrder,s.o.matrixAutoUpdate],s.state);
 const orig=()=>{for(const s of stock){s.g.setAttribute('position',s.p);s.g.setAttribute('normal',s.n);s.g.setIndex(s.index);}};
 let active=false,closed=false;const master=stock[0];
 const api={
  mount(){
   must(!active&&!closed&&stock.every(unchanged)&&stock.every(s=>s.g.attributes.position===s.p&&s.g.attributes.normal===s.n&&s.g.index===s.index),'assets changed during staging');
   try{for(const s of stock.slice(1)){s.g.setAttribute('position',master.p);s.g.setAttribute('normal',master.n);s.g.setIndex(master.index);}
    must(stock.every(unchanged),'scope lost');active=true;
   }catch(e){orig();throw e;}
   return api;
  },
  remove(){
   if(closed)return;
   if(active)orig();
   active=false;closed=true;
  },
  read(){
   const cnt=key=>new Set(stock.map(s=>s.g.getAttribute(key))).size;
   return {active,closed,stockAssetsIntact:stock.every(unchanged),allOriginalStockRefs:stock.every(s=>s.g.attributes.position===s.p&&s.g.attributes.normal===s.n&&s.g.index===s.index),
    ids:stock.map(s=>s.i),positions:cnt('position'),normals:cnt('normal'),uv:cnt('uv'),indices:new Set(stock.map(s=>s.g.index)).size,
    perPnIBytes:master.p.array.byteLength+master.n.array.byteLength+master.index.array.byteLength,uvBytesEach:master.uv.array.byteLength};
  }
 };
 return api;
}

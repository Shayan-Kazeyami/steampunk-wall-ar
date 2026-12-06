import * as T from 'three';
const must=(a,b)=>{if(!a)throw Error('Narrow pipe chamber: '+b)};
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
const arrEq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const N='678d67aa84f456adcb35759a734847aba98963d1d48788115d640ffdb268e614';
export async function prepare(gltf,raw,renderer,reg,revision=T.REVISION,which='both'){
 must(revision==='158'&&T.REVISION==='158','revision');
 must(await hash(raw)===N,'wall hash');
 const ledger=await hash(reg);
 must(ledger==='bcc877d29c29645b6db82149f6e065ce677a97e63821ce21dc6501fe79886851'||ledger==='5046ec46985c5f116f9fbffa4954dc094b42bfdf03da2b844b3865bd5ab20890','exact manifest');
 must(renderer&&renderer.capabilities,'renderer');
 const source=JSON.parse(new TextDecoder().decode(reg)), A=gltf.parser.associations, backing=gltf.scene, groups=[];
 const doc=gltf.parser.json;
 must(source.sha===N&&source.mode==='readOnlyDecodedStock_R158'&&source.version===1&&source.families.length===1,'manifest envelope');
 must(source.families[0].family===(ledger==='bcc877d29c29645b6db82149f6e065ce677a97e63821ce21dc6501fe79886851'?'chambers':'narrowBorderClipPlates'),'exact manifest family');
 const shaArray=(a)=>hash(new Uint8Array(a.buffer,a.byteOffset,a.byteLength));
 must(new Uint8Array(new Uint16Array([1]).buffer)[0]===1,'little-endian source representation');
 // Stage actual verified children. Allocate/mount only after both fully pass, so no partial takeover.
 const all=[];
 for(const f of source.families){
   const rows=f.placementCharts.map(({node,uvSHA,nativeName})=>({node,uvSHA,nativeName,...doc.nodes[node]})),stock=rows.map(x=>backing.children.find(o=>A.get(o)?.nodes===x.node));
   must(stock.every(Boolean),'source IDs');
   const m=stock[0].material;
   must(A.get(m)?.materials===f.m&&m.side===T.DoubleSide&&!m.transparent&&!m.aoMap&&!m.vertexColors&&!m.displacementMap&&!m.lightMap,'material envelope');
   for(const [j,k]of ['map','normalMap','metalnessMap','roughnessMap'].entries())must(m[k]?.channel===0&&m[k]===await gltf.parser.getDependency('texture',f.maps[Math.min(j,2)]),'stock map '+k);
   for(const [j,o]of stock.entries()){
    const r=rows[j],g=o.geometry;
    must(!r.nativeName||r.extras?.source_object===r.nativeName,'native object name');
    must(o.visible&&!o.children.length&&o.material===m&&o.matrix.determinant()>0&&!o.isSkinnedMesh&&!o.castShadow&&!o.receiveShadow&&!o.morphTargetInfluences&&o.renderOrder===0,'static positive root');
    must(!gltf.animations.some(a=>a.tracks.some(t=>t.name.startsWith(o.name+'.'))),'animated target');
    must(arrEq(o.position.toArray(),r.translation)&&arrEq(o.quaternion.toArray(),r.rotation)&&arrEq(o.scale.toArray(),r.scale),'TRS');
    const attr=g.attributes, k=g.index?.array;must(Object.keys(attr).sort().join(',')==='normal,position,uv'&&[attr.position,attr.normal,attr.uv].every(x=>x.array instanceof Float32Array&&x.count===f.vertices&&!x.normalized)&&k&&(k instanceof Uint32Array||k instanceof Uint16Array)&&k.length===f.faces*3&&g.groups.length===0&&g.drawRange.start===0&&g.drawRange.count===Infinity,'attribute envelope');
    const H=await Promise.all([shaArray(attr.position.array),shaArray(attr.normal.array),shaArray(k instanceof Uint32Array?k:Uint32Array.from(k)),shaArray(attr.uv.array)]);
    must(arrEq(H,[f.pnIndex.POSITION,f.pnIndex.NORMAL,f.pnIndex.I,r.uvSHA]),'decoded position/normal/winding/native atlas hash mismatch');
   }
   all.push({f,rows,stock,m});
 }
 for(const {f,rows,stock} of all){
   if(which!=='both'&&f.family!==which)continue;
   const geometry=stock[0].geometry;
   const materials=stock.map(o=>o.material);
   const own=stock.map(o=>({g:o.geometry,index:o.geometry.index,p:o.geometry.attributes.position,n:o.geometry.attributes.normal,uv:o.geometry.attributes.uv}));
   const apply=(on)=>{
    for(let i=1;i<own.length;i++){
     const {g,index,p,n}=own[i];
     g.setAttribute('position',on?geometry.attributes.position:p);
     g.setAttribute('normal',on?geometry.attributes.normal:n);
     g.setIndex(on?geometry.index:index);
    }
   };
   apply(true);
   groups.push({stock,geometry,own,ids:rows.map(x=>x.node),family:f.family,atlas:[0,0],apply,
      receipt(){return {sourceIds:rows.map(x=>x.node),positionBuffers: new Set(stock.map(o=>o.geometry.attributes.position)).size,
       normalBuffers:new Set(stock.map(o=>o.geometry.attributes.normal)).size,indexBuffers:new Set(stock.map(o=>o.geometry.index)).size,
       uvBuffers:new Set(stock.map(o=>o.geometry.attributes.uv)).size, unchangedMaterial:stock.every((o,i)=>o.material===materials[i]),
       unchangedOriginalUVReference:stock.every((o,i)=>o.geometry.attributes.uv===own[i].uv), storagePerPnIndexSet:geometry.attributes.position.array.byteLength+geometry.attributes.normal.array.byteLength+geometry.index.array.byteLength};}});
 }
 function choose(){return [{chambersSharedGeometry:ledger==='bcc877d29c29645b6db82149f6e065ce677a97e63821ce21dc6501fe79886851',clipPlatesSharedGeometry:ledger!=='bcc877d29c29645b6db82149f6e065ce677a97e63821ce21dc6501fe79886851',drawSharing:false}]}
 // Restore original stock attributes before any source geometry disposal; don't dispose borrowed buffers.
 function remove(){for(const g of groups)g.apply(false);}
 return {groups,choose,remove,hash:N};
}

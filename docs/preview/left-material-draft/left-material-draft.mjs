const PIN='83006bac4179870e51536febd642243e15754afdb6e689b28bf31eb0f5b31c86';
const gear=[0,1,2,3,4,5,6,7,8,12,13,15,19,21,22,23,25,26,27,28,32,33,34,38,6047,6048,6049,6050,6053,6068];
const pipes=[99,388,2194,2899,4633,4862];
const gauges=[6017,6019], shoulders=[6024,6025,6026];
const says=(yes,m)=>{if(!yes)throw Error('Left material draft: '+m)};
const sha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
export async function prepareLeftMaterialDraft({T,loaded,stockBytes,explicit=false,signal}){
 says(explicit===true&&T.REVISION==='158'&&stockBytes?.byteLength===7416480&&await sha(stockBytes)===PIN,'wrong exact stock');
 const p=loaded.parser,root=loaded.scene,j=JSON.parse(new TextDecoder().decode(stockBytes)),g=j.scenes[j.scene??0];
 says(await p.getDependency('scene',j.scene??0)===root,'wrong owner');
 const goals=[...gear.map(n=>[n,0,0,'gear']),...pipes.map(n=>[n,0,0,'pipe']),...gauges.map(n=>[n,1,2,'gauge']),...shoulders.map(n=>[n,1,0,'shoulder']),[6044,0,0,'rivet']];
 const plan=new Map();
 try{
  for(const [n,k,id,style] of goals){
   says(!signal?.aborted,'canceled');
   const d=j.nodes[n],s=j.meshes[d?.mesh]?.primitives[k],owner=await p.getDependency('node',n);
   says(s?.material===id&&g.nodes.includes(n)&&owner.parent===root&&!signal?.aborted,'source scope '+n);
   const candidates=[];
   owner.traverse(o=>{if(!o.isMesh)return;
    const a=p.associations.get(o);if(o===owner&&j.meshes[d.mesh].primitives.length===1||a?.meshes===d.mesh&&a?.primitives===k)candidates.push(o);
   });
   const [o]=candidates,old=o?.material,src=j.materials[id];
   says(candidates.length===1&&!plan.has(o)&&old?.name===src.name&&!old.map&&!old.normalMap&&!old.transparent&&
     old.color.toArray().every(x=>x===0.5)&&o.geometry.index.count===j.accessors[s.indices].count,'material owner '+n);
   const count=o.isInstancedMesh?o.count:1,ext=d.extensions?.EXT_mesh_gpu_instancing;
   says(count===(ext?j.accessors[Object.values(ext.attributes)[0]].count:1)&&(style!=='rivet'||count===5472),'placement count '+n);
   const m=old.clone();
   if(style==='gear'){m.color.set('#ad7632');m.metalness=.55;m.roughness=.51}
   else if(style==='pipe'){m.color.set('#956124');m.metalness=.57;m.roughness=.46}
   else if(style==='shoulder')m.color.set('#956124');
   else if(style==='gauge')m.color.setRGB(.142288397821628,.06570240500822731,.042222196404538205);
   else m.color.setRGB(202/255,182/255,140/255,T.SRGBColorSpace);
   plan.set(o,{before:old,after:m,g:o.geometry,parent:o.parent,scope:[n,d.mesh,k],count});
  }
  says(plan.size===42&&[...plan.values()].reduce((n,o)=>n+o.count,0)===5522,'exact target totals');
 }catch(e){for(const v of plan.values())v.after.dispose();throw e}
 let on=false,closed=false;
 const valid=()=>[...plan].every(([o,v])=>o.geometry===v.g&&o.parent===v.parent&&o.material===(on?v.after:v.before));
 const set=v=>{says(!closed&&valid(),'ownership drift');says(!v||!signal?.aborted,'canceled');for(const [o,a] of plan)o.material=v?a.after:a.before;on=v;says(valid(),'scope drift');};
 return {primitiveCount:42,placementCount:5522,scope:[...plan.values()].map(x=>x.scope),set,verify:valid,dispose(){if(closed)return;set(false);closed=true;for(const a of plan.values())a.after.dispose();}};
}

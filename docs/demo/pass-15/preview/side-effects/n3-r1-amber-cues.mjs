import {digest} from './right-n3-r1-fx.mjs';
const OWNER=Symbol.for('steampunk.v15.amberCueOwner');
const PIN='f9fb5b64985bf3433a78d457052efa5158871cfa98ca994aca41b8d8844a18c3';
const gain=(wall,t,i)=>{
 if(wall==='right-side'){const x=(t+6.5+.17*i)%9.7; return 1-.44*Math.exp(-((x-.29)**2)/.012)-.2*Math.exp(-((x-.67)**2)/.021);}
 const x=(t+.93*i)%13;
 return x>=11.30&&x<=11.45?.25:x>=11.58&&x<=11.70?.40:1;
};
export async function mountExactN3Amber(gltf,registry,{manifestDigest,wall,mode='camera-off-preview'}){
 if(manifestDigest!==PIN||registry.exactN3ManifestSha!==PIN||mode!=='camera-off-preview'||!['left-side','right-side'].includes(wall))throw Error('Amber: pin or scope');
 const rootIndex=wall==='left-side'?11194:16905,p=gltf.parser;
 const scene=p.json.scenes[p.json.scene??0].nodes;
 if(scene.length!==1||scene[0]!==rootIndex)throw Error('Amber: unexpected scene');
 const root=await p.getDependency('node',rootIndex);
 if(root.parent!==gltf.scene||root[OWNER])throw Error('Amber: root duplicate/unattached');
 if(await digest(await p.getDependency('buffer',0))!=='cd64991b3d3cf3f58dda38f173fb2983fe43f4db432189b01f508c871c62a4ad')throw Error('Amber: geometry bytes mismatch');
 const list=registry[wall==='left-side'?'left':'right'].filter(row=>row.material.name.startsWith('Bulb |'));
 if(list.length!==(wall==='left-side'?4:3))throw Error('Amber: unapproved seat count');
 const lamps=[];
 for(const q of list){
   const o=p.json.nodes[q.n3], prim=p.json.meshes[q.mesh].primitives[q.primitive], m=p.json.materials[prim.material];
   if(!q.samePrimitiveBytes||!q.sameWallRelativeTransforms||!q.sameMaterialRoleAndEmission||o.name!==q.name||o.mesh!==q.mesh||m.name!==q.material.name||m.extensions?.KHR_materials_emissive_strength?.emissiveStrength!==12)throw Error('Amber: receiver changed '+q.n3);
   const parent=await p.getDependency('node',q.n3);
   const meshes=[];
   parent.traverse(x=>{if(x.isMesh&&!x.isInstancedMesh&&x.visible&&!Array.isArray(x.material)&&x.material.name===q.material.name)meshes.push(x);});
   if(meshes.length!==1)throw Error('Amber: ambiguous bulb '+q.n3);
   const [mesh]=meshes; let at=mesh;
   while(at&&at!==root){if(!at.visible)throw Error('Amber: hidden ancestry '+q.n3);at=at.parent;}
   if(at!==root||!mesh.material.emissive?.isColor||mesh.material.emissiveIntensity!==12)throw Error('Amber: inactive role');
   lamps.push({mesh,stock:mesh.material,local:null,node:q.n3});
 }
 if(root[OWNER]||new Set(lamps.map(x=>x.mesh)).size!==list.length)throw Error('Amber: duplicate receiver');
 const token=Object.freeze({});root[OWNER]=token;
 let dead=false;
 const reset=()=>{for(const a of lamps)if(a.mesh.material===a.local)a.mesh.material=a.stock;};
 return Object.freeze({
  seek(t){if(dead)return;if(!Number.isFinite(t)||t<=0){reset();return;}
   lamps.forEach((a,i)=>{if(a.mesh.material!==a.stock&&a.mesh.material!==a.local)throw Error('Amber: new owner; hold');
    const f=gain(wall,t,i);
    if(Math.abs(f-1)<1e-10){if(a.mesh.material===a.local)a.mesh.material=a.stock;return;}
    if(!a.local)a.local=a.stock.clone();
    a.local.emissiveIntensity=12*f;a.mesh.material=a.local;});
  },
  reset,
  dispose(){if(dead)return;dead=true;reset();for(const a of lamps)a.local?.dispose();if(root[OWNER]===token)delete root[OWNER];},
  inspect(){return lamps.map(a=>({node:a.node,level:a.mesh.material.emissiveIntensity,neutral:a.mesh.material===a.stock}));}
 });
}

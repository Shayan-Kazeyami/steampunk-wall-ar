// Geometry-only House return; reuses the exact stock trim material.
export async function attachHouseReturns(T,gltf,loader,pin){
 const spec={file:'house-outer-returns-8da06cd74e.glb',bytes:2656,sha:'8da06cd74eb9f340f3ca6eaceef1d135accedf9489b8744b945b1dad1fce94ff'};
 if(pin!=='c2a3b50a55e19ceb23418447bd25be42a97022c925a555f26cb1f4156504e6f3')throw Error('Wrong stock House model');
 const source=await gltf.parser.getDependency('node',16);
 if(!source.isMesh||gltf.parser.json.nodes[16]?.name!=='capture_Boundary.083'||source.geometry.index?.count!==420||source.material.name!=='Baked_Bronze Rugged Cast Metal'||source.material.map?.wrapS!==T.RepeatWrapping||source.material.map?.wrapT!==T.RepeatWrapping)throw Error('House trim source changed');
 const rsp=await fetch(new URL(spec.file,import.meta.url));if(!rsp.ok)throw Error('House returns unavailable');
 const data=await rsp.arrayBuffer(),key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('');
 if(data.byteLength!==spec.bytes||key!==spec.sha)throw Error('House returns failed their hash check');
 const draft=await loader.parseAsync(data,location.href),mesh=draft.scene.children[0];
 if(draft.scene.children.length!==1||!mesh.isMesh||mesh.geometry.index?.count!==72||draft.parser.json.images?.length)throw Error('Invalid House return geometry');
 mesh.material=source.material;gltf.scene.add(mesh);mesh.name='House outer trim returns';return mesh;
}

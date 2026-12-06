export async function prepareVerifiedRight({T,loaded:gltf,stockBytes:data,base,rightBakeDonor,signal}){
 const live=()=>{if(signal.aborted)throw Error('Right stage aborted');};live();
 const donor=rightBakeDonor?.items?.find(z=>z.s.node===16&&z.s.mesh===1&&z.s.primitive===0&&z.s.base.sha256==='94be99dcce516186b5245bec0b1cf4186d76b5f14f06ca3227a874799891453d');
 if(!donor||!donor.o.material.map||!donor.o.geometry.attributes.uv)throw Error('Donor material/UV not active');
 const ids=[2,3,4,6,7,8,9,11,12,13,15,17], doc=JSON.parse(new TextDecoder().decode(data));
 const exact=doc.nodes.map((v,i)=>v.mesh===1&&i!==16?i:-1).filter(i=>i>=0);
 if(JSON.stringify(exact)!==JSON.stringify(ids))throw Error('stock scope drift');
 const objs=await Promise.all(ids.map(i=>gltf.parser.getDependency('node',i)));
 if(objs.some((o,k)=>!o.isMesh||o.name!==doc.nodes[ids[k]].name.replace(/[^\w.-]/g,'')&&o.userData.source_object!==doc.nodes[ids[k]].extras.source_object))throw Error('runtime source drift');
 const protectedNodes=await Promise.all([16,...doc.nodes.map((v,i)=>[2,3,4].includes(v.mesh)?i:-1).filter(i=>i>=0)].map(i=>gltf.parser.getDependency('node',i)));
 const hold=protectedNodes.map(o=>[o.geometry,o.material,o.matrixWorld.elements.join(',')]);
 let sp=null, spokeError=null;
 try{
  const {prepareRightSpoked}=await import('./right-spoked.mjs');
  const baseBytes=await (await fetch(new URL(doc.images[0].uri,base),{signal,redirect:'error'})).arrayBuffer();
  sp=await prepareRightSpoked({T,loaded:gltf,stockBytes:data,baseBytes,ownerPreviewOptIn:true});
 }catch(e){spokeError=String(e);}
 if(!sp)throw Error(spokeError||"Missing 2 Spoked prerequisites");

 if(objs.length!==12||objs.some(o=>o.geometry.index.count!==202080))throw Error('two exact repeats not found');
 const original=objs.map(o=>[o.geometry,o.material,o.matrixWorld.elements.join(',')]);
 const d=donor.o.geometry,mat=donor.o.material;
 function apply(on){objs.forEach((o,i)=>{o.geometry=on?d:original[i][0];o.material=on?mat:original[i][1];});}
 const gg=original[0][0];
 if(original.some(a=>a[0]!==gg))throw Error('m1 stock receivers not same geometry');
 for(let k=0;k<gg.index.count;k++){const a=gg.index.getX(k),b=d.index.getX(k);for(const attr of ['position','normal'])for(const method of ['getX','getY','getZ'])if(!Object.is(gg.attributes[attr][method](a),d.attributes[attr][method](b)))throw Error('donor ordered P/N drift');}
 const uvPins={"2": "45e1eca8335585849e8e125a241394e4629c3484ba97114796ced13ebcd6b730", "3": "5bf3c904b82933edf81536c21836b134843f5857534a175bd9b09c955adf63fc", "4": "5bf3c904b82933edf81536c21836b134843f5857534a175bd9b09c955adf63fc"};
 const exactUVPromises=new Map();
 const receivers=await Promise.all([5,10,14].map(i=>gltf.parser.getDependency('node',i)));
 const receiverGeoms=receivers.map(o=>o.geometry), receiverMats=receivers.map(o=>o.material);
 const variantMats=receivers.map(o=>{const mat=o.material.clone();mat.map=d===donor.o.geometry?donor.o.material.map:null;mat.color.set(0xffffff);mat.normalMap=null;mat.roughnessMap=null;mat.metalnessMap=null;mat.aoMap=null;mat.needsUpdate=true;return mat;});
 const sh=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
 const vg=await Promise.all(receivers.map(async (o,k)=>{
   const m=k+2,stock=doc.nodes[[5,10,14][k]],old=o.geometry;
   if(stock.mesh!==m||o.userData.source_object!==stock.extras.source_object||old.index.count!==202080||old.attributes.uv)throw Error('variant receiver drift '+m);
   const v=m===4?3:m;if(!exactUVPromises.has(v))exactUVPromises.set(v,fetch(new URL('./variant'+v+'-uv.bin',import.meta.url),{signal,redirect:'error'}).then(r=>{if(!r.ok)throw Error('UV resource');return r.arrayBuffer()}));const bytes=await exactUVPromises.get(v);if(await sh(bytes)!==uvPins[m])throw Error('UV bytes drift');
   const uv=new Float32Array(bytes),p=[],n=[],u=[],indices=[],memo=new Map();
   for(let i=0;i<old.index.count;i++){
     const j=old.index.getX(i),x=uv[i*2],y=1-uv[i*2+1],key=[j,x,y].join(',');
     if(!memo.has(key)){memo.set(key,memo.size);for(const c of ['getX','getY','getZ']){p.push(old.attributes.position[c](j));n.push(old.attributes.normal[c](j));}u.push(x,y);}indices.push(memo.get(key));
   }
   const g=new T.BufferGeometry();g.setAttribute('position', new T.Float32BufferAttribute(p,3));g.setAttribute('normal', new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();
   for(let i=0;i<old.index.count;i++)for(const a of ['position','normal'])for(const c of ['getX','getY','getZ'])if(!Object.is(old.attributes[a][c](old.index.getX(i)),g.attributes[a][c](indices[i])))throw Error('variant ordered corner drift');
   return g;
 }));
 const variants=(on)=>receivers.forEach((o,i)=>{o.geometry=on?vg[i]:receiverGeoms[i];o.material=on?variantMats[i]:receiverMats[i]});
 let enabled=false;
 function swap(on){if(on===enabled)return;if(on){sp?.apply();try{apply(true);variants(true)}catch(e){variants(false);apply(false);sp?.revert();throw e;}}else{variants(false);apply(false);sp?.revert();}enabled=on;}

 let layer=null;
 function cleanup(){layer?.dispose();swap(false);sp.dispose();vg.forEach(g=>g.dispose());variantMats.forEach(m=>m.dispose());}
 try{
  live();swap(true);
  const [{prepareRightSourceBase},ledger]=await Promise.all([import('./material-only-resolver-r2.mjs'),fetch(new URL('./right-base-material-ledger.json',import.meta.url),{signal,redirect:'error'}).then(r=>{if(!r.ok)throw Error('Missing exact 35-target ledger');return r.arrayBuffer()})]);
  live();layer=await prepareRightSourceBase({T,loaded:gltf,stockBytes:data,ledgerBytes:ledger,ownerPreviewOptIn:true});live();
  if(layer.records.filter(x=>x.applied).length!==35||objs.length!==12||receivers.length!==3)throw Error('Right 35+17 scope drift');
  const stable=()=>layer.verify()&&!objs.some((o,i)=>o.matrixWorld.elements.join(',')!==original[i][2])&&!protectedNodes.some((o,i)=>((!receivers.includes(o))&&(o.geometry!==hold[i][0]||o.material!==hold[i][1]))||o.matrixWorld.elements.join(',')!==hold[i][2]);
  if(!stable())throw Error('Right scope protection failed');
  return {scope:layer.records,verify:stable,apply(){layer.apply();if(!stable())throw Error('Right candidate verify');},revert(){layer.revert();if(!stable())throw Error('Right rollback verify');},dispose:cleanup};
 }catch(e){cleanup();throw e;}
}

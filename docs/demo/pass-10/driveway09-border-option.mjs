const MODEL_SHA='968c0416f48d9e5ded74a9bd1763463f7d5e43571cf90c2442cf8bcc4dd602e3';
const INDEX_SHA='0e35321abca59b6310220aa193f60444f1d4335763d59eafa7e4fddd010971f9';
const SRC_FACES=832897, SRC_VERTS=738426, CUT=114371, ALT=33758;
const toHash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
async function fetchVerified(url,{bytes,sha256}){
 const r=await fetch(url);if(!r.ok)throw Error('Border option asset unavailable');
 const b=await r.arrayBuffer();if(b.byteLength!==bytes||await toHash(b)!==sha256)throw Error('Border option asset check failed');return b;
}
function resources(scene){
 const geometries=new Set(), materials=new Set(), textures=new Set(), images=new Set(), sources=new Set(), attributes=new Set();
 scene.traverse(o=>{
  if(!o.isMesh)return;
  if(o.geometry){
   geometries.add(o.geometry);if(o.geometry.index)attributes.add(o.geometry.index);
   for(const a of Object.values(o.geometry.attributes))attributes.add(a);
   for(const items of Object.values(o.geometry.morphAttributes))for(const a of items)attributes.add(a);
  }
  for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m){
   materials.add(m);
   for(const t of Object.values(m))if(t?.isTexture){
    textures.add(t);if(t.source)sources.add(t.source);if(t.image)images.add(t.image);
   }
  }
 });
 return {geometries,materials,textures,images,sources,attributes};
}
function disposeSidecar(scene,owned,stock){
 scene.removeFromParent();
 for(const g of owned.geometries)if(!stock.geometries.has(g)){
  // The validated sidecar has independent buffers. On a rejected scene, never delete a borrowed stock buffer.
  if(g.index&&stock.attributes.has(g.index))g.setIndex(null);
  for(const [key,a] of Object.entries(g.attributes))if(stock.attributes.has(a))g.deleteAttribute(key);
  for(const [key,list] of Object.entries(g.morphAttributes))if(list.some(a=>stock.attributes.has(a)))delete g.morphAttributes[key];
  g.dispose();
 }
 for(const m of owned.materials)if(!stock.materials.has(m))m.dispose();
 for(const t of owned.textures)if(!stock.textures.has(t))t.dispose();
 for(const i of owned.images)if(!stock.images.has(i)&&typeof i.close==='function')i.close();
 scene.clear();
}
export function drivewayBorder09({T,gltf,loader,stockSHA,finalAssets}){
 if(stockSHA!==MODEL_SHA)throw Error('Different Driveway stock build');
 const root=gltf.scene;let source=null,packet=null,fetching=null,pending=null,active=null,wanted=false;
 async function pinSource(){
  if(source)return source;
  const carrier=await gltf.parser.getDependency('node',33),parts=[];
  carrier.traverse(o=>{if(o.isMesh&&o.geometry?.index?.count===SRC_FACES*3&&o.geometry?.attributes?.position?.count===SRC_VERTS)parts.push(o)});
  if(parts.length!==1)throw Error('Border option stock primitive unavailable');
  const object=parts[0],geometry=object.geometry,original=geometry.index;
  if(object.isInstancedMesh||geometry.isInstancedBufferGeometry||geometry.groups.length||geometry.drawRange.start!==0||geometry.drawRange.count!==Infinity||Object.keys(geometry.morphAttributes).length)throw Error('Unexpected border carrier drawing mode');
  const packed=original.array instanceof Uint32Array?original.array:new Uint32Array(original.array);
  if(await toHash(packed)!==INDEX_SHA)throw Error('Border option geometry check failed');
  source={object,geometry,original,stock:resources(root)};return source;
 }
 async function rawAssets(){
  if(packet)return packet;
  fetching??=Promise.all([fetchVerified(finalAssets.sidecar.file,finalAssets.sidecar),fetchVerified(finalAssets.mask.file,finalAssets.mask)])
   .then(([body,mask])=>(packet={body,mask})).finally(()=>{fetching=null;});
  return fetching;
 }
 async function prepare(){
  const s=await pinSource();if(!wanted)return null;
  const {body,mask}=await rawAssets();if(!wanted)return null;
  const ub=await new Response(new Blob([mask]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();if(!wanted)return null;
  const bits=new Uint8Array(ub);if(bits.length!==Math.ceil(SRC_FACES/8))throw Error('Invalid border face mask');
  const packed=s.original.array,retained=new Uint32Array((SRC_FACES-CUT)*3);let i=0,removed=0;
  for(let j=0;j<SRC_FACES;j++){
   if((bits[j>>>3]>>(j&7))&1){removed++;continue;}
   retained[i++]=packed[j*3];retained[i++]=packed[j*3+1];retained[i++]=packed[j*3+2];
  }
  if(removed!==CUT||i!==retained.length)throw Error('Wrong number of border faces');
  const a=await loader.parseAsync(body.slice(0),location.href),owned=resources(a.scene);
  try{
   const share=Object.keys(owned).some(k=>[...owned[k]].some(x=>s.stock[k].has(x)));
   let triangles=0;a.scene.traverse(o=>{if(o.isMesh)triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3});
   if(share||triangles!==ALT||a.animations.length!==0)throw Error('Unexpected border option resources');
   if(!wanted){disposeSidecar(a.scene,owned,s.stock);return null;}
   const filtered=new T.BufferGeometry();
   // Render with borrowed stock vertices, but the additional index is owned by this wrapper.
   filtered.attributes={...s.geometry.attributes};filtered.setIndex(new T.BufferAttribute(retained,1));
   filtered.boundingBox=s.geometry.boundingBox;filtered.boundingSphere=s.geometry.boundingSphere;
   a.scene.name='Driveway optional border geometry';return {s,filtered,scene:a.scene,owned};
  }catch(e){disposeSidecar(a.scene,owned,s.stock);throw e;}
 }
 function release(x){
  if(x.s.object.geometry===x.filtered)x.s.object.geometry=x.s.geometry;
  const stockChanged=x.s.geometry.index!==x.s.original;
  // Three deletes every attached attribute on dispose; detach the borrowed stock ones first.
  x.filtered.attributes={};x.filtered.dispose();x.filtered.setIndex(null);
  disposeSidecar(x.scene,x.owned,x.s.stock);
  if(stockChanged)throw Error('Border option stock index changed');
 }
 function change(on){
  wanted=!!on;
  if(!wanted){if(active){const x=active;active=null;release(x);}return Promise.resolve(false);}
  if(active)return Promise.resolve(true);
  pending??=prepare().then(x=>{
   if(!x)return false;
   if(!wanted||x.s.object.geometry!==x.s.geometry||x.s.geometry.index!==x.s.original){
    release(x);if(wanted)throw Error('Border option stock identity changed');return false;
   }
   root.add(x.scene);x.s.object.geometry=x.filtered;active=x;return true;
  }).finally(()=>{pending=null;});
  return pending;
 }
 return {change,state:()=>({enabled:!!active,loaded:!!packet,resident:!!active,loading:!!pending,baseTriangleIndices:SRC_FACES*3,onTriangleIndices:(SRC_FACES-CUT)*3,alternateTriangles:ALT,rollbackExact:!active&&(!source||source.object.geometry===source.geometry&&source.geometry.index===source.original)})};
}

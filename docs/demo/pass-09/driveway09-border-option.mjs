const MODEL_SHA='968c0416f48d9e5ded74a9bd1763463f7d5e43571cf90c2442cf8bcc4dd602e3';
const INDEX_SHA='0e35321abca59b6310220aa193f60444f1d4335763d59eafa7e4fddd010971f9';
const SRC_FACES=832897, SRC_VERTS=738426, CUT=114371, ALT=33758;
const toHash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
async function fetchVerified(url,{bytes,sha256}){
 const r=await fetch(url);if(!r.ok)throw Error('Border option asset unavailable');
 const b=await r.arrayBuffer();if(b.byteLength!==bytes||await toHash(b)!==sha256)throw Error('Border option asset check failed');return b;
}
export function drivewayBorder09({T,gltf,loader,stockSHA,finalAssets}){
 if(stockSHA!==MODEL_SHA)throw Error('Different Driveway stock build');
 let prepared=null,pending=null,wanted=false,visible=false,request=0;
 const root=gltf.scene;
 async function prepare(){
  const carrier=await gltf.parser.getDependency('node',33);
  const parts=[];
  carrier.traverse(o=>{if(o.isMesh&&o.geometry?.index?.count===SRC_FACES*3&&o.geometry?.attributes?.position?.count===SRC_VERTS)parts.push(o)});
  if(parts.length!==1)throw Error('Border option stock primitive unavailable');
  const geometry=parts[0].geometry,original=geometry.index;
  // Verify the parsed buffer. A different decoder order must fail closed, not paint arbitrary stock polygons.
  const packed=original.array instanceof Uint32Array?original.array:new Uint32Array(original.array);
  if(await toHash(packed)!==INDEX_SHA)throw Error('Border option geometry check failed');
  const [bb,mb]=await Promise.all([fetchVerified(finalAssets.sidecar.file,finalAssets.sidecar),fetchVerified(finalAssets.mask.file,finalAssets.mask)]);
  const ub=await new Response(new Blob([mb]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();const mask=new Uint8Array(ub);if(mask.length!==Math.ceil(SRC_FACES/8))throw Error('Invalid border face mask');
  const retained=new Uint32Array((SRC_FACES-CUT)*3);let i=0,removed=0;
  for(let j=0;j<SRC_FACES;j++){
   if((mask[j>>>3]>>(j&7))&1){removed++;continue;}
   retained[i++]=packed[j*3];retained[i++]=packed[j*3+1];retained[i++]=packed[j*3+2];
  }
  if(removed!==CUT||i!==retained.length)throw Error('Wrong number of border faces');
  const a=await loader.parseAsync(bb,location.href);let triangles=0;
  a.scene.traverse(o=>{if(o.isMesh)triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3});
  if(triangles!==ALT||a.animations.length!==0)throw Error('Unexpected border option geometry');
  a.scene.name='Driveway optional border geometry';return {geometry,original,filtered:new T.BufferAttribute(retained,1),scene:a.scene};
 }
 function change(on){
  wanted=!!on;const epoch=++request;
  if(!wanted){if(visible){prepared.geometry.setIndex(prepared.original);root.remove(prepared.scene);visible=false;}return Promise.resolve(false)}
  if(visible)return Promise.resolve(true);
  return (pending??(pending=prepare().then(v=>(prepared=v)).catch(e=>{pending=null;throw e;}))).then(x=>{
   if(epoch!==request||!wanted)return visible;
   if(x.geometry.index!==x.original)throw Error('Border option stock identity changed');
   root.add(x.scene);x.geometry.setIndex(x.filtered);visible=true;return true;
  });
 }
 return {change,state:()=>({enabled:visible,loaded:!!prepared,baseTriangleIndices:SRC_FACES*3,onTriangleIndices:(SRC_FACES-CUT)*3,alternateTriangles:ALT,rollbackExact:!visible&&(!prepared||prepared.geometry.index===prepared.original)})};
}


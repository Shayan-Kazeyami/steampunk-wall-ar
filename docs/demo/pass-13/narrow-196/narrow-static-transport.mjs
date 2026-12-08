const PINS={"returns":{"packedPath":"../../pass-12/filled-sides/narrow-p10-returns.pack","packedBytes":3478,"packedSHA":"f91f88503b67863f0ae4b687481c461748c06bba6bf7da47f7a2d23d7cdfe1d3","plainPath":"./data/narrow-p10-returns.pack.raw","plainBytes":18548,"plainSHA":"38f79224c7b2262436d59b5a34e6ccae4f95a3f1e6ba0150ce570b5f31535a06"},"model":{"packedPath":"./data/narrow-a5a1455686.glb.gz.bin","packedBytes":7386125,"packedSHA":"a754d6d94dd77567f192e75e794c5579e12259382d97279a276d9770dea42990","plainPath":"../../pass-09/narrow-a5a1455686.glb","plainBytes":9313420,"plainSHA":"a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15"},"corners":{"packedPath":"../../pass-09/narrow-narrow-corner-model.pack","packedBytes":565239,"packedSHA":"e253a8ba35b69f7b541aa5c7451f2f16ff1c3289c7d6eaaf26c42ec0a06630de","plainPath":"./data/narrow-narrow-corner-model.pack.raw","plainBytes":1588465,"plainSHA":"0e6cbcdf655902b3191a5adebe514ba5551440b73b26e6155e0efc418dc21e91"},"seats":{"packedPath":"../../pass-09/narrow-pass09-parts.pack","packedBytes":39735,"packedSHA":"4875431cb36afd1b2579dfbdd692f9b97fe2db3a4a0c9cfd7c3320428e7fd858","plainPath":"./data/narrow-pass09-parts.pack.raw","plainBytes":104619,"plainSHA":"419dcc1c94d0f09af4fd2cb549dd9641c09c66fc7fb2da6edcfa1bd00c73304a"}};

const HEX=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),z=>z.toString(16).padStart(2,'0')).join('');
const outcomes={};
window.narrowStaticTransport=outcomes;
class StaticAssetError extends Error{}
function requirePin(condition,msg){if(!condition)throw new StaticAssetError(msg);}
function pinnedUrl(path){
 const url=new URL(path,import.meta.url);
 requirePin(url.origin===location.origin&&!url.search&&!url.hash,'Asset location not admitted');
 return url;
}
async function bytesFrom(path,max){
 const u=pinnedUrl(path),r=await fetch(u,{credentials:'omit',redirect:'error'});
 requirePin(r.ok&&r.url===u.href&&r.body,'Exact static resource unavailable');
 // Fetch has already decoded HTTP gzip; Content-Length then describes the wire,
 // not the bytes checked by the bounded stream and exact SHA-256 below.
 const coding=(r.headers.get('Content-Encoding')??'identity').trim().toLowerCase();
 requirePin(coding==='identity'||coding==='gzip','Unsupported HTTP content coding');
 const n=r.headers.get('Content-Length');
 if(n!==null){
  requirePin(/^[0-9]+$/.test(n)&&Number.isSafeInteger(Number(n))&&Number(n)>0,'Invalid advertised asset transfer length');
  if(coding==='identity')requirePin(Number(n)===max,'Advertised length differs from pinned asset');
 }
 return r.body;
}
async function fillExactly(stream,out){
 const rd=stream.getReader();let i=0;
 try{
  for(;;){const row=await rd.read();if(row.done)break;const a=row.value;
   requirePin(a instanceof Uint8Array&&i+a.length<=out.length,'Static resource exceeded exact decoded bound');
   out.set(a,i);i+=a.length;
  }
  requirePin(i===out.length,'Static resource was truncated');
 }catch(e){try{await rd.cancel();}catch{} throw e;}finally{rd.releaseLock();}
 return out.buffer;
}
function nativeGzip(){
 if(typeof globalThis.DecompressionStream!=='function'||typeof globalThis.TransformStream!=='function')return null;
 try{return new DecompressionStream('gzip');}catch{return null;}
}
async function packedAsset(r,ds){
 const length=r.packedBytes,packed=new Uint8Array(length);let off=0;
 const base=await bytesFrom(r.packedPath,length);
 const guard=new TransformStream({
  transform(a,k){
   requirePin(a instanceof Uint8Array&&off+a.length<=length,'Static resource exceeded exact packed bound');
   packed.set(a,off);off+=a.length;k.enqueue(a);
  },
  async flush(){
   requirePin(off===length&&await HEX(packed)===r.packedSHA,'Static gzip byte identity mismatch');
  }
 });
 const bytes=await fillExactly(base.pipeThrough(guard).pipeThrough(ds),new Uint8Array(r.plainBytes));
 requirePin(await HEX(bytes)===r.plainSHA,'Decoded static asset identity mismatch');
 return bytes;
}
async function stockAsset(r){
 const bytes=await fillExactly(await bytesFrom(r.plainPath,r.plainBytes),new Uint8Array(r.plainBytes));
 requirePin(await HEX(bytes)===r.plainSHA,'Original static asset identity mismatch');
 return bytes;
}
async function assets(which,forceStock=false){
 const r=PINS[which];requirePin(!!r,'Unknown narrow static asset');
 let reason='requested identity';
 const ds=forceStock?null:nativeGzip();
 if(ds){
  try{const bytes=await packedAsset(r,ds);outcomes[which]={source:'verified-gzip',bytes:bytes.byteLength};return bytes;}
  catch(e){reason=e instanceof StaticAssetError?e.message:'Gzip decoder rejected static payload';}
 }else if(!forceStock)reason='native gzip unavailable';
 try{const bytes=await stockAsset(r);outcomes[which]={source:'verified-identity-fallback',why:reason,bytes:bytes.byteLength};return bytes;}
 catch(e){outcomes[which]={source:'blocked',why:'No verified exact file'};throw new StaticAssetError('No verified original Narrow asset is available');}
}
export async function readNarrowStaticModel(entry){
 requirePin(entry?.wall==='narrow'&&entry?.file==='narrow-a5a1455686.glb'&&entry?.sha256===PINS.model.plainSHA&&entry?.bytes===PINS.model.plainBytes,'Only exact published Narrow input allowed');
 const force=new URLSearchParams(location.search).get('transport')==='identity';
 return {bytes:await assets('model',force),sum:PINS.model.plainSHA};
}
export function readNarrowSidecar(which){requirePin(which!=='model','Wrong static sidecar');return assets(which);}

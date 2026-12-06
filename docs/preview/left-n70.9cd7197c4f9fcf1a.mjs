/* Shared chooser port of pinned public wall-preview code. See release receipt. */
const stock='83006bac4179870e51536febd642243e15754afdb6e689b28bf31eb0f5b31c86', png='7c72cec1496e4cf16c72f45bbe9c5e27cde704ddf052af1f8004d83a9b79981c', file='n70-authored-base.'+png+'.png', nbytes=68896;
const dir=new URL('../walls/left/left70-immutable/',import.meta.url);
if(dir.origin!==location.origin)throw Error('Left n70 must stay same origin');
const must=(v,m)=>{if(!v)throw Error(m);};
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
async function image(signal){
 const u=new URL(file,dir);must(u.origin===location.origin&&u.pathname===dir.pathname+file&&!u.search&&!u.hash,'unexpected n70 payload route');
 const r=await fetch(u.href,{signal,credentials:'same-origin',redirect:'error',cache:'force-cache'});
 const mime=(r.headers.get('Content-Type')||'').split(';')[0].trim().toLowerCase(),enc=(r.headers.get('Content-Encoding')||'identity').trim().toLowerCase(),len=r.headers.get('Content-Length');
 must(r.ok&&r.url===u.href&&mime==='image/png'&&['identity','gzip','br','deflate','zstd'].includes(enc),'n70 payload unavailable');
 const b=await r.arrayBuffer();must(b.byteLength===nbytes&&(enc!=='identity'||!len||Number(len)===nbytes)&&await digest(b)===png,'n70 failed exact decoded payload checks');return b;
}
export async function prepareLeftN70({T,gltf:g,renderer,scene,modelSha,modelBytes,signal}){
 const r=g.scene,p=g.parser,d=p.json,m=d.meshes[24],i=d.scenes[d.scene??0].nodes.indexOf(70),n=r.children[i],j=d.nodes[70];
 const peer=r.children[d.scenes[d.scene??0].nodes.indexOf(69)];
 must(modelSha===stock&&modelBytes===7416480&&renderer?.capabilities?.isWebGL2&&scene?.isScene&&T.REVISION==='158','native WebGL2 preview required');
 must(i>=0&&j.mesh===24&&j.name==='capture_Industrial Valve.014'&&m.primitives.length===2&&n?.userData?.source_object==='Industrial Valve.014'&&p.associations.get(n)?.nodes===70&&n.parent===r&&n.children.length===2&&peer!==n&&n.visible,'exact n70 node unavailable');
 must(j.matrix?.length===16&&j.matrix.every((v,k)=>Object.is(v,[1.4212107046773781e-08,-0.18927918374538422,1.2109285307815298e-07,0.0,-2.5431342365322962e-08,-1.2109285307815298e-07,-0.18927918374538422,0.0,0.18927925825119019,1.4212084842313288e-08,-2.5431340588966123e-08,0.0,0.10427117347717285,-0.08928747475147247,0.012994089163839817,1.0][k])),'original n70 local transform mismatch');
 const [w,housing]=n.children, ws=p.associations.get(w),hs=p.associations.get(housing);
 const b=w.material, raw=w.geometry;
 must(ws?.meshes===24&&ws?.primitives===0&&hs?.meshes===24&&hs?.primitives===1&&p.associations.get(b)?.materials===5&&b?.name==='Red plastic'&&!b.map&&w.isMesh&&!w.isInstancedMesh&&!w.isSkinnedMesh&&w.visible&&w.parent===n&&raw.index?.count===61932,'unexpected n70 stock wheel binding');
 const stream={"POSITION":"ed5fac0cf7c09094c12cbaa0ea2c9758135ff90b12ba373c3edf22691039b7de","NORMAL":"8240fda3213ad30acb22b508158e3f27f34ebabb23ab1f275430400484c688d9","TEXCOORD_0":"16b2009c40139494cfbbf4701dceb5e0dcc099dd025b303b3a5aa0e93ee4964c","index":"548ab4dfb65b25d00b46f6abb7bae5eabc1afcfb80d28fba77bb295265ee4235"};
 for(const [k,a] of Object.entries({POSITION:raw.attributes.position,NORMAL:raw.attributes.normal,TEXCOORD_0:raw.attributes.uv,index:raw.index})){
  must(a&&!a.normalized&&!a.isInterleavedBufferAttribute&&await digest(a.array)===stream[k],'n70 exact ordered '+k+' differs');
 }
 if(signal.aborted)throw new DOMException('Preview expired','AbortError');
 const bytes=await image(signal);if(signal.aborted)throw new DOMException('Preview expired','AbortError');
 const obj=URL.createObjectURL(new Blob([bytes],{type:'image/png'}));let t=null,variant=null;
 try{
  t=await new T.TextureLoader().loadAsync(obj);
  if(signal.aborted)throw new DOMException('Preview expired','AbortError');
  must(t.image?.width===512&&t.image?.height===512,'unexpected n70 texture dimensions');
  t.colorSpace=T.SRGBColorSpace;t.channel=0;t.flipY=false;t.wrapS=t.wrapT=T.ClampToEdgeWrapping;
  t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;
  variant=b.clone();variant.map=t;variant.color.set(0xffffff);variant.name='Left n70 authored Red plastic Base Color';variant.needsUpdate=true;
  const own=()=>w.geometry===raw&&w.parent===n&&n.parent===r&&w.material===b&&p.associations.get(n)?.nodes===70;
  let dead=false;
  return {attach(){must(!dead&&!signal.aborted&&own(),'n70 preview ownership drift');w.material=variant;},dispose(){if(dead)return;dead=true;if(w.material===variant)w.material=b;variant.dispose();t.dispose();}};
 }catch(e){variant?.dispose();t?.dispose();throw e;}finally{URL.revokeObjectURL(obj);}
}

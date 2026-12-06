const assert=(x,m)=>{if(!x)throw Error(m);};
const files=[
 ["normal.png","e813ce40108159f192adc011df64b18586d582b25a926b6bbb5f92349ae7c955",301657],
 ["orm.png","76fd1eb809d03e68e2774b026c4f78b9cfacacd85bdb38f7d7e8524df6214320",148776]
];
export async function prepareExact028AuthoredLayer(T,base,root,signal){
 const s=base.items[0];assert(T.REVISION==='158'&&s.s.node===16&&s.s.mesh===1&&s.s.primitive===0,'not exact node16 base adapter');
 assert(s.o.material===s.mat&&s.o.geometry===s.next&&s.next.index.count===202080,'base stage not active');
 const u=new URL(root,location.href);assert(u.origin===location.origin,'packet external');
 const load=async([name,sha,len])=>{
  const response=await fetch(new URL(name,u),{signal,redirect:'error'});assert(response.ok,'asset '+name);
  const a=await response.arrayBuffer();
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',a))].map(x=>x.toString(16).padStart(2,'0')).join('');
  assert(a.byteLength===len&&h===sha,'asset pin '+name);
  const i=await createImageBitmap(new Blob([a],{type:'image/png'}),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});
  if(i.width!==512||i.height!==512){i.close();throw Error('atlas dimension');}
  const t=new T.Texture(i);Object.assign(t,{colorSpace:T.NoColorSpace,flipY:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false,needsUpdate:true}); return t;
 };
 const jobs=await Promise.allSettled(files.map(load));const lost=jobs.find(q=>q.status==='rejected');if(lost||signal?.aborted){for(const q of jobs)if(q.status==='fulfilled'){q.value.dispose();q.value.image?.close?.();}throw lost?.reason??Error('Right bake aborted');}
 const [normal,mr]=jobs.map(q=>q.value),m=s.mat.clone();
 Object.assign(m,{map:s.mat.map,normalMap:normal,roughnessMap:mr,metalnessMap:mr,roughness:1,metalness:1,aoMap:null});
 return {target:s.o,encodedExtra:450433,
  set(enabled){assert(s.o.geometry===s.next&&[s.mat,m].includes(s.o.material),'target externally changed');s.o.material=enabled?m:s.mat;},
  release(){s.o.material=s.mat;normal.dispose();mr.dispose();normal.image?.close?.();mr.image?.close?.();m.dispose();}
 };
}

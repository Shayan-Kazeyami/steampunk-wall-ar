// Narrow 196 only. Keep the existing stock clearcoat and roughness shader samples
// (.r and .g). Never touch the painted color, normal, or metallic-roughness maps.
const base='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15';
const materialName='Baked_Messy Brick Wall',mapName='Planar brick bake 0';
const width=448,height=2048,levels=12;
export function retireNarrowUnusedCoatChannels({T,renderer,scene,root,rootSha,renderChoice,enabled}){
 const no=(reason)=>({applied:false,reason});
 if(!enabled||rootSha!==base||renderChoice!=='196-exact-fitted-pipe-ends'||T?.REVISION!=='158'||!renderer.capabilities.isWebGL2)return no('stock or model/renderer not qualified');
 const own=new Set(),refs=new Map(); let brickOwnerCount=0;
 scene.traverse(o=>{
  const a=Array.isArray(o.material)?o.material:[o.material]; 
  for(const m of a)if(m?.isMaterial){
   if(m.name===materialName){own.add(m);if(o.isMesh&&root.children[0]===o)brickOwnerCount++;}
   if(!refs.has(m))refs.set(m,Object.entries(m).filter(([,v])=>v?.isTexture));
  }
 });
 if(own.size!==1||brickOwnerCount!==1)return no('unexpected brick material ownership');
 const [m]=own,src=m.clearcoatMap,im=src?.image;
 if(!m.isMeshPhysicalMaterial||!src?.isTexture||m.clearcoatRoughnessMap!==src||src.name!==mapName||
    im?.width!==width||im?.height!==height||src.colorSpace!==T.NoColorSpace||src.type!==T.UnsignedByteType||
    src.format!==T.RGBAFormat||src.internalFormat!==null||!src.generateMipmaps||src.mipmaps.length||
    src.mapping!==T.UVMapping||src.channel!==0||src.flipY||src.premultiplyAlpha||src.isDataTexture||
    src.minFilter!==T.LinearMipmapLinearFilter||src.magFilter!==T.LinearFilter||src.anisotropy!==1||
    src.wrapS!==T.RepeatWrapping||src.wrapT!==T.RepeatWrapping)return no('unexpected authored clearcoat texture');
 const use=[...refs].flatMap(([material,fields])=>fields.filter(([,v])=>v.source===src.source).map(([k,v])=>[material,k,v]));
 if(use.length!==2||use.some(([owner,k,v])=>owner!==m||v!==src||!['clearcoatMap','clearcoatRoughnessMap'].includes(k))||
    ['map','normalMap','roughnessMap','metalnessMap'].some(k=>m[k]?.source===src.source))return no('other atlas usage');
 const g=renderer.getContext(),at=g.COLOR_ATTACHMENT0,t=g.READ_FRAMEBUFFER;
 if(g.isContextLost()||!g.RG8||typeof renderer.initTexture!=='function'||renderer.getRenderTarget()||
    g.getParameter(g.PIXEL_PACK_BUFFER_BINDING)||[g.PACK_ROW_LENGTH,g.PACK_SKIP_ROWS,g.PACK_SKIP_PIXELS].some(p=>g.getParameter(p)))return no('cannot audit exact upload state');
 const readPrev=g.getParameter(g.READ_FRAMEBUFFER_BINDING);
 let framebuffer=null, dst=null, committed=false;
 const start=performance.now();
 const expect=(ok,msg)=>{if(!ok)throw Error(msg);};
 const bits=[g.FRAMEBUFFER_ATTACHMENT_RED_SIZE,g.FRAMEBUFFER_ATTACHMENT_GREEN_SIZE,g.FRAMEBUFFER_ATTACHMENT_BLUE_SIZE,g.FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE];
 function unpackLevel(ref,i,fmt,w,h){
  g.framebufferTexture2D(t,at,g.TEXTURE_2D,ref,i);
  expect(g.checkFramebufferStatus(t)===g.FRAMEBUFFER_COMPLETE,'level framebuffer unsupported');
  expect(fmt.every((n,j)=>g.getFramebufferAttachmentParameter(t,at,bits[j])===n),'exact channel layout mismatch');
  const v=new Uint8Array(w*h*4);
  g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,v);
  expect(g.getError()===g.NO_ERROR,'level channel read failed');
  return v;
 }
 try{
  expect(g.getError()===g.NO_ERROR,'preexisting WebGL error');
  renderer.initTexture(src);
  const stockGL=renderer.properties.get(src).__webglTexture;
  expect(g.isTexture(stockGL)&&g.getError()===g.NO_ERROR,'stock coat upload failed');
  framebuffer=g.createFramebuffer();expect(!!framebuffer,'coat audit framebuffer unavailable');
  g.bindFramebuffer(t,framebuffer);
  const mips=[];
  for(let i=0;i<levels;i++){
   const w=Math.max(1,width>>i),h=Math.max(1,height>>i), rgba=unpackLevel(stockGL,i,[8,8,8,8],w,h),data=new Uint8Array(w*h*2);
   for(let j=0,k=0;j<rgba.length;j+=4){data[k++]=rgba[j];data[k++]=rgba[j+1];}
   mips.push({width:w,height:h,data});
  }
  dst=new T.DataTexture(mips[0].data,width,height,T.RGFormat,T.UnsignedByteType);
  dst.name=src.name;dst.internalFormat='RG8';dst.mipmaps=mips;dst.generateMipmaps=false;
  for(const k of ['minFilter','magFilter','wrapS','wrapT','anisotropy','flipY','premultiplyAlpha','mapping','channel','rotation','matrixAutoUpdate','colorSpace'])dst[k]=src[k];
  for(const k of ['offset','repeat','center','matrix'])dst[k].copy(src[k]);
  dst.needsUpdate=true;renderer.initTexture(dst);
  expect(g.getError()===g.NO_ERROR,'RG8 upload failed');
  const nextGL=renderer.properties.get(dst).__webglTexture;
  expect(g.isTexture(nextGL)&&nextGL!==stockGL,'RG8 texture could not allocate');
  const proof=[];
  for(let i=0;i<levels;i++){
   const {width:w,height:h,data}=mips[i];const next=unpackLevel(nextGL,i,[8,8,0,0],w,h);
   for(let j=0,k=0;j<next.length;j+=4){
    if(next[j]!==data[k++]||next[j+1]!==data[k++])throw Error('RG8 level bytes differ from authored source');
   }
   proof.push({level:i,width:w,height:h,exactRGChannels:data.length});
  }
  // Remove attachments before disposing only the exact unused stock RGBA map.
  g.framebufferTexture2D(t,at,g.TEXTURE_2D,null,0);
  m.clearcoatMap=m.clearcoatRoughnessMap=dst;
  m.needsUpdate=true;committed=true;
  src.dispose();
  return {applied:true,reason:'all R/G texels at each actual stock mip matched GPU readback',
    levels:proof,nominalFreedBytes:proof.reduce((a,x)=>a+x.exactRGChannels,0),stockTextureDeleted:!g.isTexture(stockGL),elapsedMs:Math.round((performance.now()-start)*10)/10};
 }catch(e){
  if(!committed)return no(String(e.message||e));
  return {applied:true,reason:'applied; stock retirement reported '+String(e.message||e)};
 } finally{
  g.bindFramebuffer(t,readPrev);
  if(framebuffer)g.deleteFramebuffer(framebuffer);
  if(dst&&!committed)dst.dispose();
 }
}


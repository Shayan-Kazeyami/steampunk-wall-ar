// Exact Narrow 196 only: retire depth once on the already-baked, sampled-only environment.
const NARROW_SHA='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15';
export function releaseNarrow196UnusedDepth({T,renderer,target,rootSha,renderChoice,enabled}){
 const ret=(applied,reason,fields={})=>({applied,reason,...fields});
 if(!enabled||renderChoice!=='196-exact-fitted-pipe-ends')return ret(false,'exact-196-only or stock-control');
 if(rootSha!==NARROW_SHA||T?.REVISION!=='158'||!renderer?.capabilities?.isWebGL2||renderer.getRenderTarget()===target)return ret(false,'unqualified revision/target');
 if(!target?.isWebGLRenderTarget||target.isWebGLCubeRenderTarget||target.samples!==0||target.width!==768||target.height!==1024||!target.depthBuffer||target.stencilBuffer||target.depthTexture||target.texture.mapping!==T.CubeUVReflectionMapping||target.texture.type!==T.HalfFloatType)return ret(false,'unqualified baked output');
 const gl=renderer.getContext(),props=renderer.properties.get(target);
 const fb=props.__webglFramebuffer,rb=props.__webglDepthbuffer;
 if(!fb||!rb||Array.isArray(fb)||Array.isArray(rb)||!gl.isFramebuffer(fb)||!gl.isRenderbuffer(rb)||gl.isContextLost())return ret(false,'unknown r158 target bookkeeping');
 const draw=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), read=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING), rbPrev=gl.getParameter(gl.RENDERBUFFER_BINDING);
 if(draw===fb||read===fb)return ret(false,'target or depth buffer still bound by producer');
 const D=gl.DRAW_FRAMEBUFFER, C=gl.COLOR_ATTACHMENT0, A=gl.DEPTH_ATTACHMENT, OBJECT=gl.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME;
 let detached=false, committed=false;
 try{
  gl.bindFramebuffer(D,fb);
  if(gl.checkFramebufferStatus(D)!==gl.FRAMEBUFFER_COMPLETE||
     gl.getFramebufferAttachmentParameter(D,A,gl.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE)!==gl.RENDERBUFFER||
     gl.getFramebufferAttachmentParameter(D,A,OBJECT)!==rb)return ret(false,'authored target/depth attachment mismatch');
  const color=gl.getFramebufferAttachmentParameter(D,C,OBJECT);
  if(!color||!gl.isTexture(color)||color!==renderer.properties.get(target.texture).__webglTexture)return ret(false,'generated color texture not exact');
  gl.bindRenderbuffer(gl.RENDERBUFFER,rb);
  const fmt=gl.getRenderbufferParameter(gl.RENDERBUFFER,gl.RENDERBUFFER_INTERNAL_FORMAT);
  const width=gl.getRenderbufferParameter(gl.RENDERBUFFER,gl.RENDERBUFFER_WIDTH),height=gl.getRenderbufferParameter(gl.RENDERBUFFER,gl.RENDERBUFFER_HEIGHT);
  const samples=gl.getRenderbufferParameter(gl.RENDERBUFFER,gl.RENDERBUFFER_SAMPLES);
  if(fmt!==gl.DEPTH_COMPONENT24||width!==768||height!==1024||samples!==0)return ret(false,'unexpected depth format/dimensions',{fmt,width,height,samples});
  gl.framebufferRenderbuffer(D,A,gl.RENDERBUFFER,null);detached=true;
  const ok=gl.checkFramebufferStatus(D)===gl.FRAMEBUFFER_COMPLETE&&gl.getFramebufferAttachmentParameter(D,C,OBJECT)===color&&gl.getFramebufferAttachmentParameter(D,A,gl.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE)===gl.NONE;
  if(!ok)return ret(false,'color-only reference incomplete: restored stock depth');
  // With no depth role remaining, keep the original color and delete its former renderbuffer once.
  gl.bindRenderbuffer(gl.RENDERBUFFER,rbPrev===rb?null:rbPrev);
  gl.deleteRenderbuffer(rb);
  delete props.__webglDepthbuffer;
  target.depthBuffer=false;
  committed=true;
  return ret(true,'freed one completed environment depth attachment',{fmt:'DEPTH_COMPONENT24',width,height,samples,nominalFreedBytes:width*height*4,sameColorObject:true});
 }finally{
  if(detached&&!committed)gl.framebufferRenderbuffer(D,A,gl.RENDERBUFFER,rb);
  gl.bindFramebuffer(D,draw);
  if(gl.getParameter(gl.READ_FRAMEBUFFER_BINDING)!==read)gl.bindFramebuffer(gl.READ_FRAMEBUFFER,read);
  gl.bindRenderbuffer(gl.RENDERBUFFER,committed&&rbPrev===rb?null:rbPrev);
 }
}


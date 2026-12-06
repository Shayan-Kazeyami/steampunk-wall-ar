import {prepareReviewMotion,motionModelPins} from './preview-motion.mjs';
const owns=(root,child)=>{for(let x=child;x;x=x.parent)if(x===root)return true;return false;};
// Existing viewer must call only from explicit draft mode, after choosing exact stock winner.
// Neither actual camera events nor a second render loop are produced here.
export async function mountDraftMotion({wallId, modelRoot,scene,THREE,invalidate,gltf,parsedAssetSha256,
 modelBytes,receiverUrl,manifestBytes,signal,review=false,isCurrent=()=>true,existingMotion=false,replayOnMount=false,
 visible=()=>!globalThis.document?.hidden,reduced=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true,onHold}={}){
 if(!review||existingMotion||!motionModelPins[wallId]||!owns(modelRoot,gltf?.scene)||!owns(scene,modelRoot))return null;
 const own=new AbortController();
 const relay=()=>own.abort();if(signal?.aborted)return null;signal?.addEventListener('abort',relay,{once:true});
 const current=()=>!own.signal.aborted&&isCurrent()&&owns(modelRoot,gltf?.scene)&&owns(scene,modelRoot);
 try{
  if(wallId==='right'&&!manifestBytes){
   const res=await fetch(new URL('./right-valves-pins.json',import.meta.url),{signal:own.signal,credentials:'same-origin'});
   if(!res.ok)throw Error('Right preview pin file missing');
   manifestBytes=await res.arrayBuffer();
  }
  const kit=await prepareReviewMotion({wallId,T:THREE,gltf,bytes:modelBytes,modelSha:parsedAssetSha256,receiverUrl,manifestBytes,signal:own.signal,isCurrent:current,review:true});
  if(!kit){signal?.removeEventListener('abort',relay);own.abort();onHold?.('Exact motion model or node binding unavailable');return null}
  const status=()=>({visible:visible(),reduced:reduced()});
  const play=()=>{const r=kit.play({...status(),explicit:true});if(r)invalidate?.();return r;};
  const out={play,tick(now){const r=kit.paint(now,status());if(r)invalidate?.();return r;},
   stop(){kit.stop();invalidate?.();},dispose(){signal?.removeEventListener('abort',relay);kit.dispose();own.abort();invalidate?.();}};
  if(replayOnMount)play();
  return Object.freeze(out);
 }catch(e){signal?.removeEventListener('abort',relay);own.abort();onHold?.(e.message);return null;}
}

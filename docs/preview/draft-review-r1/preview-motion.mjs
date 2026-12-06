import {prepareLeftSidePreviewMotion,LEFT_PREVIEW_SHA256} from './left-side-preview-motion.mjs';
import {prepareRightCameraFreeValvesOnly} from './right-valves-camera-free.mjs';
import {prepareDrivewayPreview,PIN as driveSHA} from './driveway-camera-free.mjs';
import {mountHouseGearKeyPose,HOUSE_GEAR_PROOF} from './house-stock.mjs';
import {prepareGarageLeftWheelMotion,C44_WHEEL} from './garage-left-wheel.mjs';
const rightSHA='f65332a46f4ede5b4218c4aefe1d0da95a8bbbae38fdf625640bdc6522a99fdf';
const narrowSHA='678d67aa84f456adcb35759a734847aba98963d1d48788115d640ffdb268e614';
const narrowClip='PRIVATE_PROPOSED_WHEEL_PLUS_MINUS_30';
export const motionModelPins=Object.freeze({'driveway':driveSHA,'house':HOUSE_GEAR_PROOF.containerSha256,'garage-left':C44_WHEEL.assetSHA,'narrow':narrowSHA,'right':rightSHA,'left':LEFT_PREVIEW_SHA256});
const same=(a,b)=>a?.length===b.length&&b.every((v,i)=>Math.abs(a[i]-v)<1e-8);
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
// Host invokes only for isolated review and when stock winner is known. No DOM, timers, FX writes, or auto-play.
export async function prepareReviewMotion({wallId,T,gltf,bytes,modelSha,href,receiverUrl,manifestBytes,signal,isCurrent,review=false}={}){
 const gate=()=>review===true&&!signal?.aborted&&isCurrent?.()===true;
 if(!gate()||!Object.hasOwn(motionModelPins,wallId)||motionModelPins[wallId]!==modelSha)return null;
 if(!(bytes instanceof ArrayBuffer)||await digest(bytes)!==modelSha||!gate())return null;
 let raw;
 if(wallId==='right'){
  raw=await prepareRightCameraFreeValvesOnly({THREE:T,gltf,receiver:gltf.scene,receiverBytes:bytes,receiverUrl,manifestBytes,scope:'camera-free-review',current:gate,signal});
 }else if(wallId==='driveway'){
  // Detached route uses explicit scope; original asset and runtime checks remain.
  const owner=await prepareDrivewayPreview({T,gltf,wallId,modelSha,body:bytes,href,signal,isCurrent:gate,scope:'camera-free-review'});
  raw={play:owner.play,paint:owner.paint,stop:owner.stop,dispose:owner.dispose};
 }else if(wallId==='garage-left'){
  raw=await prepareGarageLeftWheelMotion({T,gltf,wallId,modelBytes:bytes,verifiedHash:modelSha,signal,current:gate,scope:'camera-free-review'});
 }else if(wallId==='house'){
  const owner=await mountHouseGearKeyPose({gltf,verifiedContainerSha256:modelSha,scope:'offline-house-diagnostic',reducedMotion:false});
  if(!owner.ready)return null;
  let start=null, playing=false;
  raw={play(){owner.show(true);playing=owner.arm();start=null;return playing;},paint(ms){if(!playing)return false;start??=ms;const s=(ms-start)/1000;const changed=owner.sample(s);if(s>=3)playing=false;return changed;},stop(){playing=false;owner.stop();},dispose:()=>owner.dispose()};
 }else if(wallId==='left'){
  raw=await prepareLeftSidePreviewMotion({wallId,T,gltf,bytes,modelSha,signal,isCurrent:gate,review:true});
  if(!raw)return null;
 }else{
  const j=gltf?.parser?.json, c=j?.animations?.[0], p=j?.nodes?.[18];
  if(j?.animations?.length!==1||c?.name!==narrowClip||c.channels?.length!==1||c.channels[0]?.target?.node!==18||c.channels[0]?.target?.path!=='rotation'||!same(p?.children,[19])||!same(j.nodes[19]?.children,[20])||p.extras?.role!=='PROPOSED_WHEEL_ONLY_NOT_SOURCE_AUTHORED')return null;
  const o=await gltf.parser.getDependency('node',18),clip=gltf.animations?.[0], track=clip?.tracks?.[0];
  if(clip?.name!==narrowClip||clip.tracks.length!==1||track?.ValueTypeName!=='quaternion'||!same(track.times,[0,1,2,3])||!o?.quaternion||!same(o.quaternion.toArray(),[0,0,0,1]))return null;
  const home=o.quaternion.clone(), interpolant=track.createInterpolant(new Float32Array(4));
  let start=null,playing=false;
  const stop=()=>{playing=false;o.quaternion.copy(home);o.updateMatrixWorld(true);};
  raw={play(){start=null;playing=true;return true},paint(ms){if(!playing)return false;start??=ms;const t=(ms-start)/1000;if(t>=3){stop();return true}o.quaternion.fromArray(interpolant.evaluate(t));o.updateMatrixWorld(true);return true},stop,dispose:stop};
 }
 let dead=false;
 const dispose=()=>{if(!dead){dead=true;signal?.removeEventListener('abort',dispose);raw.dispose();}};
 if(!gate()){dispose();return null;}
 signal?.addEventListener('abort',dispose,{once:true});
 return Object.freeze({
  play(s={}){return !dead&&gate()&&s.visible===true&&s.reduced===false&&s.explicit===true&&raw.play(s);},
  paint(ms,s={}){if(dead)return false;if(!gate()){dispose();return true}if(!s.visible||s.reduced||!Number.isFinite(ms)){raw.stop();return true}return raw.paint(ms,s);},
  stop(){if(!dead)raw.stop();},dispose
 });
}

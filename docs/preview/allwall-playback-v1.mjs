import {wallSceneDefinition} from '../scene-runtime/wall-scene-definition-v1.mjs';
import {mountR38DraftEffects} from '../scene-runtime/r38-wall-effects-v1.mjs';
import {mountDraftMotion} from './draft-review-r1/mount.mjs';
export async function mountAllWallPlayback(args){
 const {wallId,parsedAssetSha256:assetHash,modelRoot,THREE,invalidate}=args;
 const primary=wallSceneDefinition(wallId,assetHash), alternate=wallSceneDefinition(wallId,assetHash,{cueSet:'alternate'});
 if(primary.preserveGarageRight)return null;
 const motion=await mountDraftMotion({...args,review:true,replayOnMount:false});
 if(!args.isCurrent()){motion?.dispose();return null;}
 let lamp=null;
 if(wallId==='driveway')try{
  const {mountLampBlink}=await import('./driveway-lamp-blink-v1.mjs');
  if(args.isCurrent())lamp=await mountLampBlink({T:THREE,gltf:args.gltf,data:args.modelBytes,
   model:{sha256:assetHash,bytes:args.modelBytes?.byteLength},wallId,signal:args.signal,current:args.isCurrent,
   invalidate,enabled:false});
 }catch(e){console.warn('Driveway lamp playback held:',e);}
 if(!args.isCurrent()){motion?.dispose();lamp?.remove();return null;}
 let fx=null,live=false,dead=false;
 function stop(){live=false;motion?.stop();lamp?.setEnabled(false);fx?.dispose();fx=null;invalidate();}
 function play(set='canonical'){
  if(dead||!args.isCurrent()||!args.visible()||args.reduced()||!['canonical','alternate'].includes(set))return false;
  stop();const moving=Boolean(motion?.play());try{
   const {rows}=set==='alternate'?alternate:primary;
   if(rows.length)fx=mountR38DraftEffects({THREE,modelRoot,rows,assetHash,wallId,invalidate});
  }catch(e){console.warn('Effect playback held:',e);}
  const light=Boolean(lamp?.setEnabled(true));
  live=moving||Boolean(fx?.count)||light;return live;
 }
 return Object.freeze({hasMotion:!!motion,hasLamps:!!lamp,fxCount:primary.rows.length,alternateCount:alternate.rows.length,play,stop,
  tick(now){if(!live||dead)return;if(!args.isCurrent()||!args.visible()||args.reduced()){stop();return;}motion?.tick(now);fx?.tick(now);if(lamp?.step(now))invalidate();},
  dispose(){if(dead)return;dead=true;stop();motion?.dispose();lamp?.remove();}});
}

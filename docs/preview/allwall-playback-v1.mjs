import {wallSceneDefinition} from '../scene-runtime/wall-scene-definition-v1.mjs';
import {mountR38DraftEffects} from '../scene-runtime/r38-wall-effects-v1.mjs';
import {mountDraftMotion} from './draft-review-r1/mount.mjs';
export async function mountAllWallPlayback(args){
 const {wallId,parsedAssetSha256:assetHash,modelRoot,THREE,invalidate}=args;
 const primary=wallSceneDefinition(wallId,assetHash), alternate=wallSceneDefinition(wallId,assetHash,{cueSet:'alternate'});
 if(primary.preserveGarageRight)return null;
 const motion=await mountDraftMotion({...args,review:true,replayOnMount:false});
 if(!args.isCurrent()){motion?.dispose();return null;}
 // LAMP_BRIDGE_AFTER_AUTHORED_OPTICS: only mount on exact compatible authored lamp optics.
 let fx=null,live=false,dead=false;
 function stop(){live=false;motion?.stop();fx?.dispose();fx=null;invalidate();}
 function play(set='canonical'){
  if(dead||!args.isCurrent()||!args.visible()||args.reduced()||!['canonical','alternate'].includes(set))return false;
  stop();const moving=Boolean(motion?.play());try{
   const {rows}=set==='alternate'?alternate:primary;
   if(rows.length)fx=mountR38DraftEffects({THREE,modelRoot,rows,assetHash,wallId,invalidate});
  }catch(e){console.warn('Effect playback held:',e);}
  live=moving||Boolean(fx?.count);return live;
 }
 return Object.freeze({hasMotion:!!motion,fxCount:primary.rows.length,alternateCount:alternate.rows.length,play,stop,
  tick(now){if(!live||dead)return;if(!args.isCurrent()||!args.visible()||args.reduced()){stop();return;}motion?.tick(now);fx?.tick(now);},
  dispose(){if(dead)return;dead=true;stop();motion?.dispose();}});
}

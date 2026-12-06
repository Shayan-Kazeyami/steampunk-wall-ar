import {mountDraftMotion} from './mount.mjs';
import {mountDraftEffects} from './draft-effects.mjs';
import {placements} from './placement-rows.mjs';
export async function mountReview(args){
  const motion=await mountDraftMotion({...args,review:true,replayOnMount:false});
  if(!args.isCurrent()){
    motion?.dispose();
    return null;
  }
  let fx=null,live=false,done=false;
  function stop(){
    live=false;
    motion?.stop();
    fx?.dispose();
    fx=null;
    args.invalidate();
  }
  function play(){
    if(done||!args.isCurrent()||!args.visible()||args.reduced())return false;
    stop();
    const moving=!!motion?.play();
    fx=mountDraftEffects({...args,modelSHA:args.parsedAssetSha256,optIn:true,items:placements});
    live=moving||Boolean(fx.count);
    args.invalidate();
    return live;
  }
  return Object.freeze({
    hasMotion:!!motion,
    fxCount:placements.filter(x=>x.wallId===args.wallId||x.wall===args.wallLabel).filter(x=>x.placement?.modelSHA===args.parsedAssetSha256).length,
    play,stop,
    tick(now){
      if(done||!live)return;
      if(!args.isCurrent()||!args.visible()||args.reduced()){stop();return;}
      motion?.tick(now);
      fx?.tick(now);
    },
    dispose(){if(done)return;stop();done=true;motion?.dispose();},
  });
}

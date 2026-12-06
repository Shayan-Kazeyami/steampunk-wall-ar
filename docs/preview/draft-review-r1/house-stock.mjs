// Standalone offline House key-pose diagnostic. No asset requests, source edits, camera, AR, or VFX.
const PIN='e3f11e157951c313a02a5f7bf8e188475458bffb40ba8c80510572ca1e9f028a';
const CLIP='PRIVATE_PROPOSED_ONE_GEAR_PLUS_MINUS_15_NOT_AUTHORED';
const pivotName='PRIVATE_PROPOSED_HOUSE_GEAR_PIVOT';
const P=[.30079593187841347,-.185065772996403,.13115490272882102];
const Times=[0,1,2,3];
const Keys=[-0,0,0,1,-2.091455453268054e-9,7.783959432572374e-8,.13052618503570557,.9914448857307434,2.091455453268054e-9,-7.783959432572374e-8,-.13052618503570557,.9914448857307434,-0,0,0,1];
const same=(a,b)=>a&&a.length===b.length&&b.every((v,i)=>a[i]===v);
const fail = reason => Object.freeze({ready:false,reason});
/** verifiedContainerSha256 must come from your detached host's strict exact-byte loader, never a self-declared URL or clip name. */
export async function mountHouseGearKeyPose({gltf,verifiedContainerSha256,scope,reducedMotion=true}={}){
 if(scope!=='offline-house-diagnostic'||verifiedContainerSha256!==PIN)return fail('exact_detached_asset_required');
 const json=gltf?.parser?.json,n=json?.nodes||[];
 const clip=json?.animations?.[0],chan=clip?.channels?.[0];
 if(json?.animations?.length!==1||clip.name!==CLIP||clip?.channels.length!==1||chan.target.node!==886||chan.target.path!=='rotation')return fail('clip_topology_changed');
 if(!same(n[886]?.children,[887])||!same(n[887]?.children,[7])||!same(n[886]?.translation,P)||!same(n[887]?.translation,P.map(x=>-x))||n[7]?.mesh!==7)return fail('exact_stock_pivot_required');
 const [pivot,offset,gear]=await Promise.all([886,887,7].map(i=>gltf.parser.getDependency('node',i)));
 if(pivot?.name!==pivotName||offset?.parent!==pivot||gear?.parent!==offset)return fail('exact_runtime_hierarchy_required');
 const track=gltf.animations?.[0]?.tracks?.[0];
 if(gltf.animations?.length!==1||gltf.animations[0].name!==CLIP||gltf.animations[0].tracks.length!==1||
   track?.name!==pivotName+'.quaternion'||!same(track.times,Times)||!same(track.values,Keys)||!same(pivot.quaternion.toArray(),[0,0,0,1]))return fail('exact_keys_and_neutral_baseline_required');
 const home=pivot.quaternion.clone();const interpolant=track.createInterpolant(new Float32Array(4));
 let visible=false,armed=false,reduced=reducedMotion!==false,removed=false;
 const reset=()=>{pivot.quaternion.copy(home);pivot.updateWorldMatrix(true,true);};
 return Object.freeze({ready:true,scope,notNative:true,
   show(value){if(removed)return;visible=value===true;if(!visible){armed=false;reset();}},
   arm(){if(!removed&&visible&&!reduced){armed=true;return true;}return false;},
   motionPreference(allow){if(removed)return;reduced=allow!==true;if(reduced){armed=false;reset();}},
   sample(t){if(removed||!armed||!visible||reduced||!Number.isFinite(t))return false;if(t<=0||t>=3){reset();return true;}
     pivot.quaternion.fromArray(interpolant.evaluate(t));pivot.updateWorldMatrix(true,true);return true;},
   stop(){if(!removed){armed=false;reset();}},
   dispose(){if(!removed){armed=false;visible=false;reset();removed=true;}},
   inspect(){return {armed,visible,reduced,removed,pivotQuaternion:pivot.quaternion.toArray()};},
 });
}
export const HOUSE_GEAR_PROOF=Object.freeze({containerSha256:PIN,clip:CLIP,keysSeconds:Times,quaternionKeys:Keys,sourcePivot:P,nodeChain:[886,887,7]});
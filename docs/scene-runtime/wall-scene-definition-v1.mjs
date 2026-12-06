import {placements} from '../preview/draft-review-r1/placement-rows.mjs';
import {authoredProfiles} from './alternate-cue-data.mjs';
const V=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);
const safe=(r)=> /^[a-f0-9]{64}$/.test(r.assetHash??'')&&V(r.direction)&&Math.hypot(...r.direction)>.000001&&
 (r.space==='model-root-local'?V(r.point):r.space==='model-bounds'&&V(r.fraction))&&['Steam','Spark'].includes(r.type);
const freeze=r=>Object.freeze({...r,direction:Object.freeze([...r.direction]),...(r.point?{point:Object.freeze([...r.point])}:{}),...(r.fraction?{fraction:Object.freeze([...r.fraction])}:{})});
const canonical=Object.freeze(placements.map(row=>({wallId:row.wallId,id:row.id,type:row.type,
 assetHash:row.placement?.modelSHA,space:row.placement?.space,point:row.placement?.point,direction:row.placement?.direction})).filter(safe).map(freeze));
const alternate=Object.freeze(Object.entries(authoredProfiles).flatMap(([wallId,p])=>p.emitters.filter(e=>e.previewEnabled===true).map(e=>{
 const a=e.anchor??{};
 return {wallId,id:e.id,type:["spark","sparks"].includes(e.kind)?'Spark':e.kind==='steam'?'Steam':null,assetHash:p.assetHash,
  space:a.space==='model-root'?'model-root-local':a.space,point:a.position,fraction:a.fraction,direction:a.direction};
})).filter(safe).map(freeze));
export function wallSceneDefinition(wallId,assetHash,{cueSet='canonical'}={}){
 const rows=(cueSet==='alternate'?alternate:canonical).filter(r=>r.wallId===wallId&&r.assetHash===assetHash);
 return Object.freeze({wallId,assetHash,cueSet,rows:Object.freeze(rows),preserveGarageRight:wallId==='garage-right'});
}

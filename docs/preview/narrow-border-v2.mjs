export const STOCK_NARROW_SHA256='678d67aa84f456adcb35759a734847aba98963d1d48788115d640ffdb268e614';
export const NARROW_BORDER_V2_HOOK='NarrowExteriorBorderV2';
function invariant(condition,message){if(!condition)throw new Error('Narrow border V2 rejected: '+message);}
function matches(obj,needle){return obj.isMesh && obj.name.includes(needle);}
function findUnique(root,needle){const a=[];root.traverse(o=>{if(matches(o,needle))a.push(o)});invariant(a.length===1,needle+' was missing or ambiguous');return a[0];}
const finite=(x,len)=>Array.isArray(x)&&x.length===len&&x.every(Number.isFinite);

/**
 * Add the detached Narrow V2 side curtain only to a camera-free viewer's GLTF scene.
 * Caller MUST independently verify the SHA-256 of the bytes used to parse modelRoot.
 * Pass the actual original glTF scene (not the surrounding PrivateSourceWall group);
 * data is the side-only bands.json; loading another revision is intentionally rejected.
 * Dispose before replacing the GLTF scene; this never disposes a texture or source material.
 */
export function attachNarrowExteriorBorder({THREE,modelRoot,data,verifiedAssetSha256}){
 invariant(verifiedAssetSha256===STOCK_NARROW_SHA256 && data?.sha256===STOCK_NARROW_SHA256,'stock hash mismatch');
 invariant(!!modelRoot?.isObject3D && !modelRoot.getObjectByName(NARROW_BORDER_V2_HOOK),'bad root or already attached');
 invariant(Array.isArray(data?.sides) && data.sides.length===2 &&
  data.sides[0]?.sideSign===-1 && data.sides[1]?.sideSign===1,'two ordered sides required');
 const bronze=findUnique(modelRoot,'assembly_07_Boundary093'), brick=findUnique(modelRoot,'assembly_00');
 const source=bronze.material; const base=source?.map;
 invariant(!Array.isArray(source) && base && base===brick.material?.map && base.image?.width===2048 &&
  base.image?.height===2048 && base.channel===0 && base.colorSpace===THREE.SRGBColorSpace,'stock shared base map mismatch');
 const group=new THREE.Group();group.name=NARROW_BORDER_V2_HOOK;group.userData.reviewOnly=true;
 const material=source.clone();material.name='Narrow Exterior Bronze / V2 (preview)';
 // Identical to the exact stock generated-return material policy.
 material.normalMap=null;material.clearcoatNormalMap=null;material.aoMap=null;material.bumpMap=null;
 material.displacementMap=null;material.vertexColors=false;material.side=THREE.FrontSide;
 let triangles=0;
 try{
  for(const side of data.sides){
   invariant(side.bands?.length===3,'bad bands');
   const pos=[],uv=[],indices=[];
   for(const band of side.bands){
    const count=band.front?.length;
    invariant(count>=2 && count<=200 && band.rear?.length===count && band.uv0?.length===count &&
     band.rearUv0?.length===count,'bad band arrays');
    const begin=pos.length/3;let prev=-Infinity;
    for(let i=0;i<count;i++){
     const front=band.front[i],rear=band.rear[i],u=band.uv0[i],v=band.rearUv0[i];
     invariant(finite(front,3)&&finite(rear,3)&&finite(u,2)&&finite(v,2)&&
      Math.abs(front[0]*side.sideSign-.5)<.001 && Math.abs(rear[0]*side.sideSign-.5)<.001 &&
      front[1]===rear[1] && front[1]>prev && Math.abs(front[1])<2.384 && front[2]>rear[2] &&
      rear[2]>-.05 && front[2]<.39 && [...u,...v].every(n=>n>=0&&n<=1),'invalid receiver or atlas coordinate');
     prev=front[1];
     pos.push(...front,...rear);uv.push(...u,...v);
     if(i<count-1){const k=begin+2*i;if(side.sideSign<0)indices.push(k,k+2,k+1,k+1,k+2,k+3);else indices.push(k,k+1,k+2,k+1,k+3,k+2);}
    }
   }
   const geo=new THREE.BufferGeometry();
   const obj=new THREE.Mesh(geo,material);obj.name=side.sideSign<0?'NarrowExteriorBronzeLeft':'NarrowExteriorBronzeRight';group.add(obj);
   geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
   geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere();
   invariant(Math.sign(geo.getAttribute('normal').getX(2))===side.sideSign,'winding');
   triangles+=indices.length/3;
  }
  invariant(triangles===920,'unexpected topology count');
  modelRoot.add(group);
 }catch(e){for(const o of group.children)o.geometry.dispose();material.dispose();throw e}
 let live=true;
 return {object3D:group,triangles,expectedAddedDraws:2,remove(){
  if(!live)return;live=false;group.removeFromParent();for(const o of group.children)o.geometry.dispose();group.clear();material.dispose();
 }};
}

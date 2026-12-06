/* Garage Left V10 camera-free window reveal with the exact original lamp transmission adapter. */
export const modelPin='889f80d1f2817a29d3ea01ad9395379fd5833890bc1d2f1598ba57154bc7ffb9';
const LIPS=[{"family":"top","axis":1,"full":{"x":[-431.54116634364743,431.4744487736634],"y":[246.0548591072293,246.0548623837327],"z":[138.7204663471273,143.12630630804435]},"coeff":[[2.3531721845502728e-11,-0.0002558375686880398],[-0.00034291456415755665,-7.345469718589293e-18],[0.1628712450792402,0.5894155988703361]],"normal":[0,-1,0],"face_ids":[79861,235122]},{"family":"bottom","axis":1,"full":{"x":[-431.5411845910558,431.474430526255],"y":[100.80695533205231,100.8069586085557],"z":[138.7204515415128,143.12629150242984]},"coeff":[[-0.0002538388117830845,-2.3716352793299942e-11],[1.2366681029912785e-17,0.00034560509154271424],[0.375495484885329,0.9476970580183779]],"normal":[0,1,0],"face_ids":[79869,235130]},{"family":"left","axis":0,"full":{"x":[-431.5411845910558,-431.54116634364743],"y":[100.80695533205231,246.0548591072293],"z":[138.7204515415128,143.1262470855863]},"coeff":[[3.4954278348798354e-11,-0.0002582746541906179],[-0.00034291287306553817,1.3877787807814457e-17],[0.6705018167773144,0.6333863501639518]],"normal":[1,0,0],"face_ids":[79870,235131]},{"family":"right","axis":0,"full":{"x":[431.474430526255,431.4744487736634],"y":[100.8069586085557,246.0548623837327],"z":[138.72051076397085,143.12630630804435]},"coeff":[[-0.00025625688986670534,-3.5228708073165593e-11],[-1.3010426069826053e-18,0.0003456050915426889],[0.3493509923231291,0.6802551825546362]],"normal":[-1,0,0],"face_ids":[79868,235129]}];
const seat={left:-431.54118,right:431.47444,bottom:100.80696,top:246.05486,inner:118.8236,outer:138.7555};
const maps=['map','normalMap','roughnessMap','metalnessMap','clearcoatMap','clearcoatRoughnessMap','specularIntensityMap'];

function prepareGarageLeftReveal({T,gltf,root,wallId,verifiedHash,preview,stockProxy}){
 if(preview!==true||wallId!=='garage-left'||verifiedHash!==modelPin||T.REVISION!=='158'||gltf.scene!==root)throw Error('Garage Left reveal scope guard');
 const byNode=new Map(), roles=[];
 root.traverse(o=>{const a=gltf.parser.associations.get(o);if(o.isMesh&&a?.nodes!=null)byNode.set(a.nodes,o);if(o.userData.ar_source_component)roles.push(o);});
 const wall=byNode.get(0),pane=byNode.get(81);
 if(!wall?.isMesh||!pane?.isMesh||wall.geometry.index.count!==883947||pane.geometry.index.count!==96||
    wall.material?.name!=='Unified source PBR atlas'||wall.material.alphaTest!==.25||
    pane.material?.name!=='Garage window source response'||pane.material.transmission!==1||
    !stockProxy?.isInstancedMesh||stockProxy.parent!==root||stockProxy.count!==16||stockProxy.userData.transmissionProxy!==true||roles.length!==80)
  throw Error('Garage Left reveal verified receiver path missing');

 const protectedRefs=[wall,pane,stockProxy,...roles].map(o=>[o,o.parent,o.geometry,o.material]);
 const f=seat;const xyz=[],nrm=[],tuv=[],idx=[];
 for(const e of LIPS){
  const zsl=e.full.z[0]+.45,zsh=e.full.z[1]-.45;
  const side=f[e.family];
  const span=e.axis===0?[f.bottom,f.top]:[f.left,f.right];
  const uv=(a,z)=>e.coeff[2].map((c,i)=>c+e.coeff[0][i]*Math.min(span[1]-1,Math.max(span[0]+1,a))+e.coeff[1][i]*z);
  let p=xyz.length/3;
  for(let k=0;k<5;k++){
   const hi=f.outer-(f.outer-f.inner)*k/5,lo=f.outer-(f.outer-f.inner)*(k+1)/5;
   const us=k%2===0?[zsl,zsh]:[zsh,zsl];
   for(const [a,z,c] of [[span[0],hi,us[0]],[span[1],hi,us[0]],[span[1],lo,us[1]],[span[0],lo,us[1]]]){
    xyz.push(...(e.axis===0?[side,a,z]:[a,side,z]).map(v=>v/1000));
    nrm.push(...e.normal);tuv.push(...uv(a,c));
   }
   const invert=['top','left'].includes(e.family);
   idx.push(...(invert?[p,p+2,p+1,p,p+3,p+2]:[p,p+1,p+2,p,p+2,p+3]));p+=4;
  }
 }
 if(idx.length!==120)throw Error('Garage Left reveal face count drift');
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geometry.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(tuv,2));geometry.setIndex(idx);
 const material=wall.material.clone();
 const mesh=new T.Mesh(geometry,material);
 mesh.name='Owner preview: Garage Left window reveal';
 mesh.matrixAutoUpdate=false;
 root.updateWorldMatrix(true,false);mesh.matrix.copy(root.matrixWorld).invert();
 // Keep the new surface out of the transmission color/depth pass; original pane and proxy shader/draw paths stay byte-identical.
 mesh.onBeforeRender=renderer=>{material.colorWrite=renderer.getRenderTarget()===null;material.depthWrite=material.colorWrite;};
 let gone=false;
 function valid(){return protectedRefs.every(([o,p,g,m])=>o.parent===p&&o.geometry===g&&o.material===m)&&maps.every(k=>material[k]===wall.material[k]);}
 function readback(){return {active:mesh.parent===root,disposed:gone,valid:!gone&&valid(),triangles:40,receiver:[0,0,0],pane:[81,6,0],protectedLampNodes:roles.length,stockHash:modelPin,mainPassOnly:true};}
 function set(on){
  if(gone||!valid())throw Error('Garage Left reveal ownership changed');
  if(on===true){if(mesh.parent!==root)root.add(mesh);}else if(on===false)mesh.removeFromParent();else throw Error('Invalid reveal state');
  return readback();
 }
 return {set,readback,dispose(){if(gone)return;gone=true;mesh.removeFromParent();geometry.dispose();material.dispose();}};
}
// Detached, Garage Left V10 only; no camera/XR code.
const source='historical_source_material:';
const roles=new Set(['glass','bulb','Emission','plastic','silver'].map(s=>source+s));
function applyLeftPreview({T,root}){
 if(T.REVISION!=='158')throw Error('Garage Left V10 fixture pin mismatch');
 const groups=new Map();
 root.updateWorldMatrix(true,true);
 root.traverse(o=>{
  if(!o.isMesh)return;
  if(!roles.has(o.userData.ar_source_subset))return;
  const key=o.userData.ar_source_component;
  if(!key||Array.isArray(o.material))throw Error('Garage Left V10 invalid lamp metadata');
  if(!groups.has(key))groups.set(key,new Map());
  const g=groups.get(key);
  if(g.has(o.userData.ar_source_subset))throw Error('Garage Left V10 duplicate lamp component');
  g.set(o.userData.ar_source_subset,o);
 });
 if(groups.size!==16||[...groups.values()].some(v=>v.size!==5))throw Error('Garage Left V10 requires 16 complete lamps');
 const donors=[...groups.values()].map(g=>g.get(source+'Emission'));
 const mat=donors[0].material, geom=donors[0].geometry;
 if(donors.some(o=>o.material!==mat||o.geometry!==geom)||mat.emissiveIntensity!==20000||mat.transmission!==1)throw Error('Garage Left V10 invalid emission donor');
 const proxyMat=new T.MeshStandardMaterial({color:0,emissive:mat.emissive.clone(),emissiveIntensity:mat.emissiveIntensity,roughness:1,side:mat.side,colorWrite:false,depthWrite:false});
 const proxy=new T.InstancedMesh(geom,proxyMat,16);
 proxy.name='Garage lamp emission for transmission';proxy.userData.transmissionProxy=true;proxy.frustumCulled=false;
 const inverse=root.matrixWorld.clone().invert();
 donors.forEach((d,i)=>proxy.setMatrixAt(i,inverse.clone().multiply(d.matrixWorld)));
 proxy.instanceMatrix.needsUpdate=true;
 proxy.onBeforeRender=r=>{proxyMat.colorWrite=r.getRenderTarget()!==null;proxyMat.depthWrite=proxyMat.colorWrite;};
 root.add(proxy);
 let done=false;
 return {proxy,rollback(){if(done)return;done=true;proxy.removeFromParent();proxy.dispose();proxyMat.dispose();}};
}

export function mountGarageLeftV10({T,gltf,wallId,verifiedHash}){
 if(wallId!=='garage-left'||verifiedHash!==modelPin||T.REVISION!=='158')throw Error('Garage Left V10 preview not admitted');
 const root=gltf.scene;
 let optics=null,reveal=null,closed=false;
 try{
  optics=applyLeftPreview({T,root});
  reveal=prepareGarageLeftReveal({T,gltf,root,wallId,verifiedHash,preview:true,stockProxy:optics.proxy});
  const status=reveal.set(true);
  if(!status.valid||!status.active||status.triangles!==40)throw Error('Garage Left window reveal failed its protection check');
  return {remove(){if(closed)return;closed=true;try{reveal.dispose();}finally{optics.rollback();}}};
 }catch(error){try{reveal?.dispose();}finally{optics?.rollback();}throw error;}
}

import {makeGarageRightSparks,makeGarageRightSteam} from './right-r38-effects.mjs';
export async function mountRightDraft(THREE,gltf,manifest,allowFX=true,{stockLens=false}={}){
 const root=gltf.scene; root.updateMatrixWorld(true);
 const motions=[],lamps=[],readyRows=[]; const lenses=[]; const pulse=(t,i)=>{const phase=(t+6.5+.17*i)%9.7;return 1-.44*Math.exp(-((phase-.29)**2)/.012)-.2*Math.exp(-((phase-.67)**2)/.021);}; const r=new THREE.Matrix4();
 const get=async(name)=>{const i=gltf.parser.json.nodes.findIndex(x=>x.name===name);if(i<0)return null;const o=await gltf.parser.getDependency('node',i);if(o.isMesh)return o;let part=null;o.traverse(n=>{if(n.isMesh&&!part)part=n;});return part;};
 for(const binding of manifest.bindings){
  const o=await get(binding.name); if(!o)continue;
  if(binding.key==='RS-M006'){
   if(!o.material?.name.includes('Lens | pale clear single surface'))throw Error('Right Side lens source mismatch');
   if(!stockLens){const lens=o.material.clone();lens.opacity=.22;lens.transparent=true;lens.depthWrite=false;lens.depthTest=true;o.material=lens;}
   lenses.push(o);continue;
  }
  if(binding.key==='RS-M008'){
   if(o.material?.emissiveIntensity>0){
    if(!o.material.name.includes('Bulb | warm envelope'))throw Error('Right Side bulb source mismatch');
    o.material=o.material.clone();
    // Render the already-authored solid bulb in the opaque pass, then overlay its real thin lens.
    // This avoids two-surface alpha ordering and preserves lamp body, lens geometry and texture.
    if(!stockLens){o.material.transparent=false;o.material.opacity=1;o.material.depthWrite=true;o.material.depthTest=true;o.material.emissiveIntensity=1.8;}
    const center=new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
    lamps.push({o,center,base:o.material.emissiveIntensity,id:binding.id});
   }
   continue;
  }
  const spin=binding.key.startsWith('RS-M0')&&['RS-M003','RS-M004','RS-M005','RS-M018'].includes(binding.key);
  if(!spin)continue;
  if(binding.kind==='batch'&&!o.isInstancedMesh)continue;
  const rr=binding.kind==='batch'?binding.rows:[{index:-1,placement:binding.id}];
  for(const x of rr){
   const m=new THREE.Matrix4(); if(x.index>=0)o.getMatrixAt(x.index,m);else m.copy(o.matrix);
   const inv=new THREE.Matrix4().copy(o.parent.matrixWorld);if(x.index>=0)inv.multiply(o.matrix);inv.multiply(m).invert();
   const axis=new THREE.Vector3(0,0,1).transformDirection(inv);
   const idx=Number(x.placement?.split('-').pop())||0;
   const vel=binding.key==='RS-M018'?0:((idx%2===1)?1:-1)*(.20+(idx%6)*.031);
   motions.push({o,m,axis,index:x.index,vel,valve:binding.key==='RS-M018',phase:idx*.51,id:x.placement});
   readyRows.push(x.placement);
  }
 }
 const a = new THREE.Box3().setFromObject(root),d=a.getSize(new THREE.Vector3());
 const fx=allowFX?(manifest.fx||[]).map(x=>{
  const q=x.anchor;
  const at=q.space==='model-root'?{position:q.position,scale:.66}:{position:[a.min.x+d.x*q.fraction[0],a.min.y+d.y*q.fraction[1],a.min.z+d.z*q.fraction[2]+.004],scale:.58};
  const f=x.kind==='steam'?makeGarageRightSteam(THREE,at,x):makeGarageRightSparks(THREE,at,x);
  root.add(f.points);return {f,at,kind:x.kind};
 }):[];
 const q=new THREE.Quaternion(); const mv=new THREE.Matrix4(); const touched=new Set();
 function update(elapsed,on=true,fxOnly=null,channel=null){
  for(const m of motions){const val=m.valve?(Math.sin(1.6*elapsed+m.phase)-Math.sin(m.phase))*.26:elapsed*m.vel;
   q.setFromAxisAngle(m.axis,on&&!channel?val:0);mv.copy(m.m).multiply(r.makeRotationFromQuaternion(q));
   if(m.index>=0){m.o.setMatrixAt(m.index,mv);touched.add(m.o);}else{m.o.matrixAutoUpdate=false;m.o.matrix.copy(mv);m.o.matrixWorldNeedsUpdate=true;}}
  for(const o of touched){o.instanceMatrix.needsUpdate=true;o.frustumCulled=false;}
  for(let i=0;i<lamps.length;i++){const l=lamps[i];l.o.material.emissiveIntensity=on&&!stockLens?l.base*pulse(elapsed,i):on?l.base*(.79+.28*Math.sin(elapsed*1.88+i*2.08)+.18*Math.sin(elapsed*4.23+i*.93)):l.base;}
  for(const x of fx){const enabled=on&&!channel&&(!fxOnly||fxOnly===x.kind);x.f.points.visible=enabled;if(enabled){if(x.kind==='steam')x.f.updateGarageSteam(elapsed+.09);else x.f.updateGarageSpark(elapsed);}else if(x.kind==='steam'){x.f.updateGarageSteam(0);x.f.points.visible=false;}}
  root.updateMatrixWorld(true);
 }
 function inspect(){return {motions:readyRows,lamps:lamps.map(({o,base,id})=>({id,base,level:o.material.emissiveIntensity})),
  fx:fx.map(x=>({kind:x.kind,anchor:x.at,visible:x.f.points.visible,rendered: !x.f.points.visible?0:x.kind==='steam'?Array.from(x.f.geometry.attributes.puffFade.array).filter(y=>y>0).length:x.f.points.children.find(y=>y.isMesh)?.geometry.drawRange.count/6||0})),
  matrices:motions.slice(0,6).map(x=>{let m=new THREE.Matrix4();if(x.index>=0)x.o.getMatrixAt(x.index,m);else m.copy(x.o.matrix);return [...m.elements];})};}
 function aimLamps(camera){
  const rc=document.querySelector('canvas').getBoundingClientRect();
  return lamps.map(({center,id})=>{const p=center.clone().project(camera);return {id,x:rc.left+(p.x+1)*.5*rc.width,y:rc.top+(1-p.y)*.5*rc.height};});
 }
 if(lamps.length!==3||lenses.length!==3)throw Error('Expected three paired source lamp assemblies');
 return {update,inspect,aimLamps};
}




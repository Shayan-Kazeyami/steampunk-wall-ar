const alias={'garage-right':'Garage Right','garage-left':'Garage Left',narrow:'Narrow',house:'House',left:'Left Side',right:'Right Side',driveway:'Driveway'};
const good=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
export function mountDraftEffects({wallId,modelRoot,THREE,modelSHA,items=[],optIn=false,invalidate=()=>{}}){
 const nodes=[]; const answer={count:0,tick(){},dispose(){}};
 if(!optIn||!modelRoot||!THREE||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return answer;
 for(const row of items){
  const p=row.placement;
  if(row.wall!==alias[wallId]||row.state!=='Draft'||!p?.source||p.modelSHA!==modelSHA||
    !/^[0-9a-f]{64}$/.test(modelSHA??'')||p.space!=='model-root-local'||!good(p.point)||!good(p.direction)||!['Spark','Steam'].includes(row.type))continue;
  const dir=new THREE.Vector3(...p.direction);
  if(dir.lengthSq()<1e-12)continue;dir.normalize();
  const spark=row.type==='Spark',cap=spark?8:6;
  const geometry=new THREE.BufferGeometry(),array=new Float32Array(cap*3);
  const attr=new THREE.BufferAttribute(array,3).setUsage(THREE.DynamicDrawUsage);geometry.setAttribute('position',attr);
  const material=new THREE.PointsMaterial({size:spark?.003:.012,color:spark?0xffc065:0xbecdd4,transparent:true,opacity:spark?.9:.22,depthWrite:false,depthTest:true});
  const obj=new THREE.Points(geometry,material);obj.name='DRAFT FX '+row.id;obj.frustumCulled=false; obj.visible=false;modelRoot.add(obj);
  const start=new THREE.Vector3(...p.point);
  nodes.push({obj,geometry,attr,material,start,dir,spark,cap,array});
 }
 if(!nodes.length)return answer;
 let first=null,dead=false;
 return {count:nodes.length,tick(now){if(!Number.isFinite(now)||dead)return;if(first===null||now<first)first=now;const t=(now-first)/1000;for(let k=0;k<nodes.length;k++){
  const n=nodes[k],elapsed=(t+k*.37)%1.4;n.obj.visible=!n.spark||elapsed<.14;
  if(!n.obj.visible)continue;
  for(let i=0;i<n.cap;i++){const u=n.spark?elapsed/.14:(t+i/n.cap)%1;const d=u*(n.spark?.04:.055);n.array[i*3]=n.start.x+n.dir.x*d+(i%3-1)*d*.23;n.array[i*3+1]=n.start.y+n.dir.y*d+(n.spark?-.016*u*u:.026*u);n.array[i*3+2]=n.start.z+n.dir.z*d+(i%2-.5)*d*.18;}
  n.attr.needsUpdate=true;
 }invalidate();},dispose(){if(dead)return;dead=true;for(const n of nodes){n.obj.removeFromParent();n.geometry.dispose();n.material.dispose();}nodes.length=0;}};
}

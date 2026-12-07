import {makeGarageRightSparks,makeGarageRightSteam} from './house-garage-right-fx.mjs';
export async function attachHouse(THREE,gltf,renderer,passes09=false){
 const root=gltf.scene, by=new Map;root.updateMatrixWorld(true);root.traverse(o=>{const n=gltf.parser.associations.get(o)?.nodes;if(n!=null)by.set(n,o)});
 const unionRaw=renderer.capabilities.isWebGL2?await fetch(new URL("./house-inner-chart-union.bin",import.meta.url)).then(r=>r.arrayBuffer()):null;
 const families=await fetch(new URL('./house-groups.json',import.meta.url)).then(x=>x.json()),sets=[],feedback=[];
 const mx=new THREE.Matrix4(),inv=new THREE.Matrix4(),time=new THREE.AnimationMixer(root);
 for(const c of gltf.animations)time.clipAction(c).play();
 // Existing stable source-index map, pinned to the original signed House asset; unlike ornaments and the third reindexed ring remain ordinary.
 if(renderer.capabilities.isWebGL2){
 for(const originalFamily of families){
   const family=passes09&&originalFamily.includes(15)?originalFamily.filter(n=>n!==15):originalFamily;
   const all=family.map(n=>by.get(n));if(all.some(o=>!o?.isMesh))throw Error('Missing authored placement '+family[0]);
   const base=all[0];let g=base.geometry,remap=null;
   if(family[0]===4){
    const head=new Uint32Array(unionRaw,0,2),v=head[0],i=head[1];remap=new Uint16Array(unionRaw,8,v*2);const ix=new Uint16Array(unionRaw,8+v*4,i);
    const copyAttr=(a)=>{const out=new Float32Array(v*a.itemSize);for(let j=0;j<v;j++)for(let k=0;k<a.itemSize;k++)out[j*a.itemSize+k]=a.array[remap[j*2]*a.itemSize+k];return new THREE.BufferAttribute(out,a.itemSize)};
    const shared=new THREE.BufferGeometry();for(const k of ['position','normal','uv'])shared.setAttribute(k,copyAttr(g.attributes[k]));shared.setIndex(new THREE.BufferAttribute(ix,1));g=shared;
   }
   const vc=g.attributes.uv.count;const width=Math.min(2048,renderer.capabilities.maxTextureSize),height=Math.ceil(vc*all.length/width);
   if(height>renderer.capabilities.maxTextureSize)throw Error('Insufficient max texture dimensions for per-seat charts');
   const uvData=new Float32Array(width*height*4);
   all.forEach((o,j)=>{const u=o.geometry.attributes.uv; if((!remap&&u.count!==vc)||base.material!==o.material)throw Error('Chart layout mismatch');for(let k=0;k<vc;k++){const v=remap?remap[2*k+(family[j]===5?1:0)]:k;const start=(j*vc+k)*4;uvData[start]=u.getX(v);uvData[start+1]=u.getY(v)}});
   const tex=new THREE.DataTexture(uvData,width,height,THREE.RGBAFormat,THREE.FloatType);tex.needsUpdate=true;tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;
   const mat=base.material.clone();mat.customProgramCacheKey=()=>'house-uv-lut-r1:'+vc+':'+width;
   mat.onBeforeCompile=s=>{s.uniforms.houseUVLookup={value:tex};s.vertexShader='uniform highp sampler2D houseUVLookup;\n'+s.vertexShader.replace('#include <uv_vertex>',`int hIndex=gl_InstanceID*${vc}+gl_VertexID;vec2 houseUV=texelFetch(houseUVLookup,ivec2(hIndex%${width},hIndex/${width}),0).rg;\n`+THREE.ShaderChunk.uv_vertex.replace(/\b(?:[A-Z_]+_UV|uv)\b/g,'houseUV'))};
   const inst=new THREE.InstancedMesh(g,mat,all.length);inst.name='House linked source '+family[0]+' / '+all.length+' placements';inst.frustumCulled=false;root.add(inst);
   const moving=family.some(n=>n>=2&&n<=7);const update=()=>{inv.copy(root.matrixWorld).invert();all.forEach((o,j)=>{if(o.matrixWorld.determinant()<0)throw Error('Mirrored source not safe to batch');inst.setMatrixAt(j,mx.multiplyMatrices(inv,o.matrixWorld))});inst.instanceMatrix.needsUpdate=true;};update();all.forEach(o=>o.visible=false);sets.push({inst,moving,update,mat,tex});
 }
 }
 // Draft anchors on each actual gear's outer surface, nearest another gear where visible. Steam exits toward viewer (+Z) from two separate authored pipe chambers.
 const fx=[],gears=[2,3,4,5,6,7];const V=new THREE.Vector3(),box=new THREE.Box3();
 function centre(o){o.geometry.computeBoundingBox();return o.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(o.matrixWorld);}
 const cs=gears.map(n=>centre(by.get(n))); let f=0;
 for(const n of [...gears,879,880]){
  const gear=gears.includes(n),o=by.get(n),g=o.geometry,p=g.attributes.position,c=centre(o),toward=gear?cs.filter(x=>x.distanceTo(c)>1e-5).sort((a,b)=>a.distanceTo(c)-b.distanceTo(c))[0].clone().sub(c):new THREE.Vector3(.12,.65,.78);if(gear)toward.z=0;toward.normalize();
  let s=-Infinity,id=0,pos=new THREE.Vector3(); for(let i=0;i<p.count;i++){V.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);const rank=V.clone().sub(c).dot(toward)+.12*V.z;if(rank>s){s=rank;id=i;pos.copy(V);}}pos.z+=.0006;root.worldToLocal(pos);
  const e={id:(gear?'S'+(f+1):'T'+(f-5)),kind:gear?'spark':'steam',anchor:{direction:gear?[toward.x,.25+Math.abs(toward.y)*.35,.8]:[n===879?-.22:.21,.77,.72]}};const anchor={position:pos.toArray(),scale:gear?.205:.27};
  const part=gear?makeGarageRightSparks(THREE,anchor,e):makeGarageRightSteam(THREE,anchor,e);root.add(part.points);fx.push(part);feedback.push({id:e.id,node:n,vertex:id,draft:true});f++;
 }
 let elapsed=0;
 return {info:{groups:sets.map(s=>s.inst.count),placements:sets.reduce((a,s)=>a+s.inst.count,0),fx:feedback,clips:gltf.animations.map(x=>x.name),lamp:'No authored House lamp'},update(dt){time.update(dt);root.updateMatrixWorld(true);for(const set of sets)if(set.moving)set.update();elapsed+=dt;fx.forEach((p,i)=>{if(p.updateGarageSpark)p.updateGarageSpark(elapsed+i*.63);else p.updateGarageSteam(elapsed+i*.53)})}};
}


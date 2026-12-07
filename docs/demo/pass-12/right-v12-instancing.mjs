const WANTS=[
 {key:'RightV12FourGears',nodes:[20,21,22,23],mode:'map',mesh:[18,19,20,21],mats:[17,18,19,20]},
 {key:'RightV12TwoReflectedGears',nodes:[18,19],mode:'map',mesh:[16,17],mats:[15,16],reflected:true},
 {key:'RightV12ThreeValveWheels',nodes:[25,26,27],mode:'map',mesh:[23,24,26],mats:[22,23,25]},
 {key:'RightV12ThreeGaugeHousings',nodes:[32,34,36],mode:'map',mesh:[31,32,34],mats:[29,30,31]},
 {key:'RightV12ThreeBulbs',nodes:[14,15,16],mode:'emissive',mesh:[12,12,12],mats:[11,11,11]},
];
const PIN='0097070a1b6c77e66086b34e7f0384fe93b646555de2a9b4d8c81f6973aa90db';
const assert=(condition,why)=>{if(!condition)throw Error('Right V12 exact GPU reuse: '+why);};
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const requireToken=(src,x,y)=>{assert(src.includes(x),'shader contract '+x);return src.replace(x,y);};
function layerTexture(T,materials,renderer){
 const maps=[], layerIds=[], first=materials[0].map, w=first.image.width,h=first.image.height;
 const same=['magFilter','minFilter','wrapS','wrapT','anisotropy','channel','colorSpace','flipY','premultiplyAlpha','generateMipmaps'];
 assert(first.colorSpace===T.SRGBColorSpace&&first.flipY===false&&first.generateMipmaps,'Unexpected map colorspace, orientation or mipmap policy');
 for(const m of materials){
  const x=m.map;assert(x?.image?.width===w&&x.image.height===h&&same.every(k=>x[k]===first[k])&&equal(x.matrix.elements,first.matrix.elements),'Map sampler/transform or dimensions changed');
  let i=maps.findIndex(y=>y.image===x.image);if(i<0){i=maps.length;maps.push(x);}layerIds.push(i);
 }
 const gl=renderer.getContext();assert(w<=renderer.capabilities.maxTextureSize&&h<=renderer.capabilities.maxTextureSize&&maps.length<=gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS),'Texture layer hardware limit');
 // RGB (not alpha-composited colors): copy the same opaque, already-decoded GLTFLoader images.
 const data=new Uint8Array(w*h*4*maps.length),canvas=document.createElement('canvas');
 canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d',{willReadFrequently:true,colorSpace:'srgb'});
 for (let i=0;i<maps.length;i++){
  ctx.clearRect(0,0,w,h);ctx.drawImage(maps[i].image,0,0);
  const pixels=ctx.getImageData(0,0,w,h,{colorSpace:'srgb'}).data;
  for(let j=3;j<pixels.length;j+=4)assert(pixels[j]===255,'Alpha cannot be transposed into opaque layer');
  data.set(pixels,i*w*h*4);
 }
 const out=new T.DataArrayTexture(data,w,h,maps.length);
 for(const k of same)if(k!=='channel')out[k]=first[k];
 out.wrapR=T.ClampToEdgeWrapping;out.format=T.RGBAFormat;out.type=T.UnsignedByteType;out.needsUpdate=true;
 return {out,layerIds,width:w,height:h,unique:maps.length};
}
function signatures(value,remove){
 const out={...value};for(const k of remove)delete out[k];return JSON.stringify(out);
}
const typedEqual=(a,b)=>{
 if(a===b)return true;
 if(!a||!b||a.itemSize!==b.itemSize||a.normalized!==b.normalized||a.count!==b.count||a.array.constructor!==b.array.constructor||a.array.byteLength!==b.array.byteLength)return false;
 const aa=new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength),bb=new Uint8Array(b.array.buffer,b.array.byteOffset,b.array.byteLength);
 return aa.every((v,i)=>v===bb[i]);
};
const setsMatch=(v,refs)=>typedEqual(v.geometry.index,refs.geometry.index)&&Object.keys(v.geometry.attributes).length===Object.keys(refs.geometry.attributes).length&&Object.entries(refs.geometry.attributes).every(([label,arr])=>typedEqual(v.geometry.attributes[label],arr));
export async function mountRightV12Instancing(T,gltf,motion,{modelSHA256,renderer,viewport='v12-preview',onDiagnostic=()=>{},variants}={}){
 if(modelSHA256!==PIN||T.REVISION!=='158'||renderer?.capabilities?.isWebGL2!==true||viewport!=='v12-preview')return {active:false,rejected:['Not this exact optional Right Side preview.'],groups:[],update:(...args)=>motion.update(...args)};
 const root=gltf.scene,j=gltf.parser.json, records=[],rejected=[],mx=new T.Matrix4(),clip=new T.Frustum(),pv=new T.Matrix4();
 root.updateMatrixWorld(true);
 for(const spec of WANTS){
  if(variants&&!variants.includes(spec.key))continue;
  let geo,material,array;
  try{
   const src=await Promise.all(spec.nodes.map(n=>gltf.parser.getDependency('node',n)));
   const refs=src[0], tag=j.meshes[spec.mesh[0]].primitives[0],origin=src[0].parent;
   assert(src.every((o,i)=>o.isMesh&&!o.isInstancedMesh&&o.visible&&o.parent===origin&&o.children.length===0&&Math.sign(o.matrix.determinant())===(spec.reflected?-1:1)&&setsMatch(o,refs)),spec.key+' transform/geometry '+JSON.stringify(src.map(o=>({mesh:o.isMesh,vis:o.visible,sameParent:o.parent===origin,kids:o.children.length,orientation:Math.sign(o.matrix.determinant()),index:typedEqual(o.geometry.index,refs.geometry.index),attr:Object.entries(refs.geometry.attributes).map(([q,a])=>[q,typedEqual(o.geometry.attributes[q],a)])}))));
   const topology=JSON.stringify([tag.attributes,tag.indices]);
   assert(spec.nodes.every((n,i)=>j.nodes[n].mesh===spec.mesh[i]&&j.meshes[spec.mesh[i]].primitives.length===1&&j.meshes[spec.mesh[i]].primitives[0].material===spec.mats[i]&&JSON.stringify([j.meshes[spec.mesh[i]].primitives[0].attributes,j.meshes[spec.mesh[i]].primitives[0].indices])===topology),spec.key+' exact GLB accessors/materials');
   const materials=src.map(o=>o.material), refmat=materials[0], attrName='rightV12Seat';
   assert(materials.every(m=>m.type===refmat.type&&!m.transparent&&m.depthTest&&m.depthWrite&&m.side===refmat.side&&!m.vertexColors&&m.alphaTest===refmat.alphaTest&&m.blending===refmat.blending)&&src.every(o=>o.renderOrder===refs.renderOrder&&o.layers.mask===refs.layers.mask&&o.castShadow===refs.castShadow&&o.receiveShadow===refs.receiveShadow),spec.key+' unsafe render treatment');
   material=refmat.clone();
   const data=new Float32Array(src.length);
   if(spec.mode==='map'){
    const stable=spec.mats.map(n=>j.materials[n]);
    const withoutMap=m=>JSON.stringify({...JSON.parse(signatures(m,['name','pbrMetallicRoughness'])),pbrMetallicRoughness:JSON.parse(signatures(m.pbrMetallicRoughness,['baseColorTexture']))});
    assert(stable.every(m=>m.pbrMetallicRoughness?.baseColorTexture&&withoutMap(m)===withoutMap(stable[0]))&&materials.every(m=>m.map?.channel===refmat.map?.channel),spec.key+' materials differ beyond color texture');
    array=layerTexture(T,materials,renderer);data.set(array.layerIds);
   }else{
    assert(materials.every(m=>m.emissive.equals(refmat.emissive)&&!m.emissiveMap),spec.key+' unexpected emission contract');
    material.emissiveIntensity=1;data.set(materials.map(m=>m.emissiveIntensity));
   }
   geo=refs.geometry.clone();
   const seat=new T.InstancedBufferAttribute(data,1,false);
   if(spec.mode==='emissive')seat.setUsage(T.DynamicDrawUsage);
   geo.setAttribute(attrName,seat);
   material.customProgramCacheKey=()=>spec.mode==='map'?'RightV12 map array '+material.map.channel:'RightV12 opaque lamp per-seat emission';
   material.onBeforeCompile=shader=>{
    shader.vertexShader=requireToken(shader.vertexShader,'#include <common>','#include <common>\nattribute float '+attrName+';\nflat varying float vRightV12Seat;');
    shader.vertexShader=requireToken(shader.vertexShader,'#include <begin_vertex>','#include <begin_vertex>\nvRightV12Seat = '+attrName+';');
    shader.fragmentShader=requireToken(shader.fragmentShader,'#include <common>','#include <common>\nflat varying float vRightV12Seat;'+(spec.mode==='map'?'\nuniform highp sampler2DArray rightV12LayeredMap;':''));
    if(spec.mode==='map'){
     shader.uniforms.rightV12LayeredMap={value:array.out};
     shader.fragmentShader=requireToken(shader.fragmentShader,'#include <map_fragment>','#ifdef USE_MAP\n  diffuseColor *= texture(rightV12LayeredMap, vec3(vMapUv,vRightV12Seat));\n#endif');
    }else shader.fragmentShader=requireToken(shader.fragmentShader,'#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vRightV12Seat;');
   };
   const batch=new T.InstancedMesh(geo,material,src.length);
   const mirror=new T.Matrix4().makeScale(-1,1,1);
   if(spec.reflected)batch.scale.x=-1;
   batch.name=spec.key;batch.instanceMatrix.setUsage(T.DynamicDrawUsage);batch.frustumCulled=false;batch.renderOrder=refs.renderOrder;batch.layers.mask=refs.layers.mask;batch.castShadow=refs.castShadow;batch.receiveShadow=refs.receiveShadow;
   const synced=new Float32Array(data);
   const emit=(_renderer,_scene,camera)=>{
    const F=clip.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    let r=0;
    for(let i=0;i<src.length;i++){
     const x=src[i];
     if(x.frustumCulled!==false&&!F.intersectsObject(x))continue;
     batch.setMatrixAt(r,spec.reflected?mx.multiplyMatrices(mirror,x.matrix):x.matrix);
     seat.setX(r++,synced[i]);
    }
    batch.count=r;
    batch.instanceMatrix.needsUpdate=true;
    seat.needsUpdate=true;
   };
   const put=()=>{if(spec.mode==='emissive')for(let i=0;i<src.length;i++)synced[i]=src[i].material.emissiveIntensity;};
   put();origin.add(batch);src.forEach(x=>{x.visible=false;});
   records.push({spec,src,batch,seat,put,emit,array,geo,material,priorVisibility:src.map(()=>true)});
  }catch(error){geo?.dispose();material?.dispose();array?.out.dispose();rejected.push({key:spec.key,error:String(error.message)});}
 }
 function update(...args){motion.update(...args);for(const r of records)r.put();}
 function prepareCamera(camera){camera.updateMatrixWorld();for(const r of records)if(r.batch.visible)r.emit(null,null,camera);}
 function evidence(){return records.map(r=>({name:r.spec.key,nodes:r.spec.nodes,count:r.src.length,submittedLast:r.batch.count,sourceMesh:r.spec.mesh,materialSlots:r.spec.mats,rows:r.src.map((o,i)=>r.spec.mode==='emissive'?o.material.emissiveIntensity:r.array?.layerIds[i]),matrices:r.src.map(x=>x.matrix.elements.slice()),reflectedBatch:r.spec.reflected===true,uniqueTextureLayers:r.array?.unique??0,width:r.array?.width??0,height:r.array?.height??0}));}
 onDiagnostic({evidence:evidence(),rejected});
 return {
  active:records.length>0,groups:records.map(x=>x.spec.key),rejected,update,evidence,prepareCamera,
  visualMode(use){for(const r of records){r.batch.visible=use;r.src.forEach((x,i)=>x.visible=!use&&r.priorVisibility[i]);}},
  dispose(){for(const r of records){r.batch.removeFromParent();r.src.forEach((x,i)=>x.visible=r.priorVisibility[i]);r.batch.dispose();r.material.dispose();r.geo.dispose();r.array?.out.dispose();}}
 };
}


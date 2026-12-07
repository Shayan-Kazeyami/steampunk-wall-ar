const PIN='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15';
const GROUPS=Object.freeze([
 ['NW-M005 chambers',[15,16,17],1055,3456],
 ['NW-M006 full center clips',[12,13],778,2328],
 ['NW-M010 whole side strips',[1,2],2230,7332]
]);
const check=(value,why)=>{if(!value)throw Error('Narrow V12 exact GPU seats: '+why);};
const same=(a,b)=>a.constructor===b.constructor&&a.length===b.length&&a.every((v,i)=>Object.is(b[i],v));
function installMaterial(T,src,tex,n,w){
 const m=src.clone();
 m.customProgramCacheKey=()=>['narrow-v12-original-seat-uv',n,w].join('|');
 m.onBeforeCompile=sh=>{
  check(sh.vertexShader.includes('#include <uv_vertex>'),'UV patch point missing');
  sh.uniforms.nwSeatChart={value:tex};
  sh.vertexShader='uniform highp sampler2D nwSeatChart;\n'+sh.vertexShader.replace('#include <uv_vertex>',
   'int nwCell = gl_InstanceID * '+n+' + gl_VertexID;\n'+
   'vec2 nwSeatUV = texelFetch(nwSeatChart, ivec2(nwCell % '+w+', nwCell / '+w+'), 0).rg;\n'+
   '#define uv nwSeatUV\n'+T.ShaderChunk.uv_vertex+'\n#undef uv\n');
 };
 return m;
}
export async function qualifyNarrowV12Seats({T,gltf,renderer,modelDigest,packed}){
 check(modelDigest===PIN&&T.REVISION==='158'&&renderer?.capabilities?.isWebGL2,'wrong admitted base or renderer');
 check(packed?.active&&packed.placements===174&&packed.renderObjects===43,'stock packed GPU cohort changed');
 const root=gltf.scene, stage=new T.Group(),s=renderer.capabilities.maxTextureSize,w=Math.min(s,1024);
 const rows=[],old=[],created=[];
 stage.name='Narrow V12 exact approved indexed seats';
 root.updateWorldMatrix(true,true);const inv=root.matrixWorld.clone().invert();
 try{
  for(const [label,ids,verts,idx] of GROUPS){
   const originals=await Promise.all(ids.map(i=>gltf.parser.getDependency('node',i)));
   const [first]=originals, geom=first.geometry, mat=first.material;
   check(mat?.isMeshStandardMaterial&&mat.side===T.DoubleSide&&!mat.transparent&&!(mat.transmission>0)&&!mat.alphaTest,'unsupported shading on '+label);
   check(Object.values(mat).filter(x=>x?.isTexture).every(x=>x.channel===0)&&!mat.displacementMap,'orientation or nonzero material channel on '+label);
   check(originals.every((m,i)=>{
    const g=m.geometry,a=g.attributes;
    return m.isMesh&&!m.isInstancedMesh&&m.children.length===0&&m.visible&&m.parent===root&&gltf.parser.associations.get(m)?.nodes===ids[i]&&m.renderOrder===first.renderOrder&&m.castShadow===first.castShadow&&m.receiveShadow===first.receiveShadow&&m.material===mat&&g.index?.count===idx&&g.groups.length===0&&g.drawRange.start===0&&g.drawRange.count===Infinity&&
      Object.keys(a).sort().join(',')==='normal,position,uv'&&a.position.count===verts&&a.normal.count===verts&&a.uv.count===verts&&a.uv.array instanceof Float32Array&&
      same(g.index.array,geom.index.array)&&same(a.position.array,geom.attributes.position.array)&&same(a.normal.array,geom.attributes.normal.array)&&
      m.matrixWorld.determinant()>0;
   }), 'exact non-UV geometry/material ownership differs on '+label);
   const h=Math.ceil(verts*ids.length/w);
   check(h<=s,'UV lookup exceeds texture dimensions');
   const data=new Float32Array(2*w*h);
   const transforms=originals.map(o=>inv.clone().multiply(o.matrixWorld));
   // Use the original indexed buffer. gl_VertexID is the original index, not an expanded triangle-corner ordinal.
   for(let i=0;i<ids.length;i++)data.set(originals[i].geometry.attributes.uv.array,i*verts*2);
   const tex=new T.DataTexture(data,w,h,T.RGFormat,T.FloatType);
   tex.name=label+' UV0, exact full original float charts';
   tex.minFilter=tex.magFilter=T.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
   const material=installMaterial(T,mat,tex,verts,w), inst=new T.InstancedMesh(geom,material,ids.length);
   inst.name='Narrow V12 :: '+label;inst.userData.narrowV12Ids=ids.slice();
   inst.renderOrder=first.renderOrder;inst.castShadow=first.castShadow;inst.receiveShadow=first.receiveShadow;
   transforms.forEach((m,i)=>inst.setMatrixAt(i,m));
   inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();inst.computeBoundingBox();
   created.push({material,tex,inst});stage.add(inst);
   for(const o of originals)old.push([o,o.visible]);
   rows.push({label,nodes:ids.slice(),trianglesPerSeat:idx/3,originalChartCount:ids.length,positionNormalIndexExact:true,lookupBytes:data.byteLength,activeMatrices:transforms.map(m=>m.toArray())});
  }
 }catch(e){for(const x of created){x.material.dispose();x.tex.dispose();x.inst.dispose();}throw e;}
 let active=false,disposed=false;
 return {rows,stage,
  set(on){check(!disposed,'already disposed');if(active===!!on)return active;
   if(on){root.add(stage);for(const [o] of old)o.visible=false;}
   else{root.remove(stage);for(const [o,v] of old)o.visible=v;}
   active=!!on;return active;
  },inspect:()=>({active,groups:rows.length,seats:rows.reduce((a,b)=>a+b.nodes.length,0),lookupBytes:rows.reduce((a,b)=>a+b.lookupBytes,0),rows}),
  dispose(){if(disposed)return;this.set(false);disposed=true;for(const x of created){x.inst.dispose();x.material.dispose();x.tex.dispose();}}
 };
}

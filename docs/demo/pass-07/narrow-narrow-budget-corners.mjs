const stock='678d67aa84f456adcb35759a734847aba98963d1d48788115d640ffdb268e614',master='b5c063a45ea4477a012651fa274fbc570dea37ee2ce60ca3d5c2045fc0c669d9';
const N=[3,4,5,6],R=['plate','gear','stockRear'],counts={plate:155,gear:5501,stockRear:4640};
const bytes=x=>ArrayBuffer.isView(x)?new Uint8Array(x.buffer,x.byteOffset,x.byteLength):new Uint8Array(x);
const digest=async x=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(x))),y=>y.toString(16).padStart(2,'0')).join('');
const decode=(v,T)=>new T(Uint8Array.from(atob(v),c=>c.charCodeAt(0)).buffer);
function check(b,s){if(!b)throw Error('Guarded Narrow split: '+s);}
export async function prepare({THREE:T,root,payloadBytes,payloadSHA,stockModelSHA,signal}){
 check(stockModelSHA==='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15'&&await digest(payloadBytes)===payloadSHA,'stock and data digest');
 const p=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(payloadBytes));
 check(p.profile==='narrow-b5-linked-split-filled-1'&&p.sourceStock===stock&&p.sourceB5===master,'qualified donor and destination');
 const defs={},owners=[],masterMeshes=[];
 for(const k of R){
  const a=p.geo[k],pos=new T.BufferAttribute(decode(a.positions,Float32Array),3),nor=new T.BufferAttribute(decode(a.normal,Float32Array),3);
  const ix=a.index?new T.BufferAttribute(decode(a.index,Uint32Array),1):null;
  check(a.triangles===counts[k]&&pos.count===nor.count&&(ix?ix.count:pos.count)===3*counts[k], 'exact '+k+' stream lengths');
  defs[k]={pos,nor,ix};
 }
 for(const n of N){
  signal?.throwIfAborted();
  const os=[];root.traverse(o=>{if(o.isMesh&&o.name.startsWith('assembly_0'+n+'_'))os.push(o)});
  check(os.length===1,'uniquely resolved original corner n'+n);
  const [o]=os,g=o.geometry,a=g.attributes,h=p.originalDecodedHashes[n],m=o.material;
  check(!Array.isArray(m)&&m.name==='Baked_Bronze procedural'&&g.index.count/3===53068,'material and geometry owner n'+n);
  for(const [k,v]of [['POSITION',a.position.array],['NORMAL',a.normal.array],['TEXCOORD_0',a.uv.array],['I',Uint32Array.from(g.index.array)]])
   check(await digest(v)===h[k],'exact native '+k+' for n'+n);
  const container=new T.Group();
  container.name='Narrow G036 plate + linked G001 @ exact original n'+n;
  container.matrixAutoUpdate=false;container.matrix.copy(o.matrix);
  for(const k of ['stockRear','plate','gear']){
   const d=defs[k],g0=new T.BufferGeometry();
   g0.setAttribute('position',d.pos);g0.setAttribute('normal',d.nor);if(d.ix)g0.setIndex(d.ix);
   const uv=new T.BufferAttribute(decode(p.uv[n][k],Float32Array),2);
   check(uv.count===d.pos.count,'independent audited UV footprint n'+n+' '+k);
   g0.setAttribute('uv',uv);g0.computeBoundingBox();g0.computeBoundingSphere();
   const child=new T.Mesh(g0,m);
   child.name=k==='gear'?'G001 Spoked (linked geometry)':'B5 '+k;child.frustumCulled=o.frustumCulled;
   child.renderOrder=o.renderOrder;child.castShadow=o.castShadow;child.receiveShadow=o.receiveShadow;
   container.add(child);masterMeshes.push(g0);
  }
  owners.push({original:o,parent:o.parent,visible:o.visible,container});
 }
 signal?.throwIfAborted();
 let active=false,disposed=false;
 function hide(){for(const x of owners){x.container.removeFromParent();x.original.visible=x.visible;}active=false;}
 return {
  show(){check(!disposed,'disposed');if(active)return;
   try{for(const x of owners){check(x.original.parent===x.parent,'stock parent unchanged');x.parent.add(x.container);x.original.visible=false;}active=true;}
   catch(e){hide();throw e;}},
  hide,
  dispose(){if(disposed)return;hide();for(const g of masterMeshes)g.dispose();disposed=true;},
  spin(t){if(!active)return;for(const [i,x] of owners.entries()){const g=x.container.children[2];g.userData.center??=g.geometry.boundingBox.getCenter(new T.Vector3());g.rotation.z=(i%2?1:-1)*t*.10;g.position.copy(g.userData.center).sub(g.userData.center.clone().applyQuaternion(g.quaternion));}},
  proof(){return {active,retired:disposed,nodes:N.slice(),exactG036Plates:4,linkedSourceG001:4,prototypePositionStreams:Object.keys(defs).length,sourceChartsIndependent:true,untouchedUnmappedHollowHardwareTrianglesPerCorner:4640};}
 };
}

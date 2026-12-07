const digest=async buffer=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),a=>a.toString(16).padStart(2,'0')).join('');
const require=(test,message)=>{if(!test)throw Error(message);};
async function read(name,len,key){
 const u=new URL(name,import.meta.url);
 require(u.origin===location.origin&&!u.search&&!u.hash,'Filled-side resource origin changed');
 const r=await fetch(u,{redirect:'error',credentials:'omit'});
 require(r.ok&&r.url===u.href,'Filled-side geometry unavailable');
 const data=await r.arrayBuffer();
 require(data.byteLength===len&&await digest(data)===key,'Filled-side geometry pin mismatch');
 return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
const pins={
 'garage-right':['2bc7b6f2426732c8180572ca95145aaea0d03d596301d77772b2236c3b7a66bb','garage-right-outer-return.pack',1262,'849ee4262082df1d804f354d8e9e2a4065a28b75102638081465b7ede04afa7a',21,0,'Unified source PBR atlas'],
 narrow:['a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15','narrow-p10-returns.pack',3478,'f91f88503b67863f0ae4b687481c461748c06bba6bf7da47f7a2d23d7cdfe1d3',309,7,'Baked_Bronze Rugged Cast Metal']
};
const identity={
 ...Object.fromEntries(Object.entries(pins).map(([w,p])=>[w,p[0]])),
 'garage-left':'f39c62a770e4ea31338b2be04748ed80e7d3a2b89cac6b86e2face96246e73c1',
};
function mesh(T,root,g,material,name){
 g.computeBoundingBox();g.computeBoundingSphere();
 const m=new T.Mesh(g,material);m.name=name;
 root.add(m);
 return ()=>{m.removeFromParent();g.dispose();};
}
async function open({wall,T,gltf,sha,borders}){
 require(sha===identity[wall],'Wrong base for this fitted border');
 if(wall==='garage-left'){
  const {installGarageLeftBorder10}=await import('./garage-left-returns.mjs');
  const fit=await installGarageLeftBorder10({T,root:gltf.scene,verifiedHash:sha,enabled:true});
  return ()=>fit.rollback();
 }
 const [base,file,len,key,n,id,nm]=pins[wall];
 const raw=await read(file,len,key),g=new T.BufferGeometry();
 let material,owned=false;
 try{
  if(wall==='narrow'){
   const node=await gltf.parser.getDependency('node',id),pick=new Set();
   node.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)&&o.material.name===nm)pick.add(o.material);});
   require(pick.size===1,'Original perimeter material not found');
   material=[...pick][0].clone();owned=true;material.side=T.FrontSide;
   const view=new DataView(raw);
   require(raw.byteLength===18548&&view.getUint32(0)===0x4e573130&&view.getUint32(4,true)===n,'Invalid Narrow return array');
   const packed=new Float32Array(raw,8),pos=new Float32Array(n*9),uv=new Float32Array(n*6);
   require(packed.every(Number.isFinite),'Nonfinite return attributes');
   for(let i=0;i<n*3;i++){pos.set(packed.subarray(i*5,i*5+3),i*3);uv.set(packed.subarray(i*5+3,i*5+5),i*2);}
   g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.computeVertexNormals();
  }else{
   const d=JSON.parse(new TextDecoder().decode(raw));
   require(d.base===base&&d.triangles===n&&d.material===id&&d.name===nm&&d.style==='donor','Invalid fitted perimeter');
   material=await gltf.parser.getDependency('material',id);
   require(material?.isMaterial&&material.name===nm&&material.map?.isTexture,'Original perimeter finish not found');
   const widths={position:3,normal:3,tangent:4,uv:2,uv1:2,index:1};
   for(const [k,[kind,w,b64]] of Object.entries(d.attrs)){
    const C=k==='index'?Uint16Array:Float32Array;
    require(w===widths[k]&&kind===(k==='index'?5123:5126),'Invalid return attribute');
    const a=new C(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer);
    require(a.every(Number.isFinite)&&a.length%w===0,'Invalid return values');
    const b=new T.BufferAttribute(a,w);if(k==='index')g.setIndex(b);else g.setAttribute(k,b);
   }
   const c=g.attributes.position?.count;
   require(!!c&&g.attributes.uv?.count===c&&g.attributes.normal?.count===c,'Incomplete return values');
   require(Object.values(g.attributes).every(a=>a.count===c)&&(g.index?.count??c)===n*3&&(!g.index||g.index.array.every(i=>i<c)),'Invalid perimeter totals');
  }
  if(wall==='garage-right')g.setAttribute('cogGroup',new T.BufferAttribute(new Uint8Array(g.attributes.position.count),1));
  const dispose=mesh(T,gltf.scene,g,material,'Filled outer border sides');
  return ()=>{dispose();if(owned)material.dispose();};
 }catch(e){g.dispose();if(owned)material.dispose();throw e;}
}
export function mountFilledSides(options){
 const b=document.createElement('button');
 b.id='filled-sides';b.type='button';b.setAttribute('aria-pressed','false');
 Object.assign(b.style,{minHeight:'44px',touchAction:'manipulation',position:'fixed',left:'max(12px, env(safe-area-inset-left))',bottom:options.wall==='garage-right'?'58px':(options.wall==='garage-left'||options.wall==='narrow')?'38px':'10px',zIndex:'110'});
 let wanted=false,dispose=null,pending=false,closed=false,issue=false;
 function update(){
  b.textContent=issue?'Sides unavailable; retry':dispose?'Restore stock sides':'Show filled sides';
  b.title=issue?'The stock border is still shown. Retry loading the exact side fills.':'Compare the outer side faces without changing the front design';
  b.setAttribute('aria-pressed',String(!!dispose));b.setAttribute('aria-busy',String(pending));
 }
 function clear(){if(dispose){const fn=dispose;dispose=null;fn();}}
 async function select(wish){
  if(closed)return;wanted=!!wish;issue=false;
  if(!wanted){clear();update();options.redraw?.();return;}
  if(pending||dispose){update();return;}
  pending=true;update();
  try{const close=await open(options);if(wanted&&!closed)dispose=close;else close();}
  catch(err){wanted=false;issue=true;console.warn('Filled sides kept stock:',err.message);}
  finally{pending=false;update();if(!closed)options.redraw?.();}
 }
 function remove(){closed=true;wanted=false;clear();b.remove();}
 b.onclick=()=>select(!wanted);
 update();options.controls.append(b);
 if(new URLSearchParams(location.search).get('border')==='filled')queueMicrotask(()=>select(true));
 return remove;
}




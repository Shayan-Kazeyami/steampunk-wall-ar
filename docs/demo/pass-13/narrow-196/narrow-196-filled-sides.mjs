import {readNarrowSidecar} from './narrow-static-transport.mjs';
const require=(test,message)=>{if(!test)throw Error(message);};
function mesh(T,root,g,material,name){
 g.computeBoundingBox();g.computeBoundingSphere();
 const m=new T.Mesh(g,material);m.name=name;
 root.add(m);
 return ()=>{m.removeFromParent();g.dispose();};
}
async function open({wall,T,gltf,sha}){
 require(wall==='narrow'&&sha==='a5a14556865528f7d4dd67eea43da73a74c75c478c973f328da5e6ed9017ad15','Wrong base for this fitted border');
 const raw=await readNarrowSidecar('returns'),g=new T.BufferGeometry();
 const n=309,id=7,nm='Baked_Bronze Rugged Cast Metal';
 let material,owned=false;
 try{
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
  const dispose=mesh(T,gltf.scene,g,material,'Filled outer border sides');
  return ()=>{dispose();if(owned)material.dispose();};
 }catch(e){g.dispose();if(owned)material.dispose();throw e;}
}
export function mountFilledSides(options){
 const b=document.createElement('button');
 b.id='filled-sides';b.type='button';b.setAttribute('aria-pressed','false');
 Object.assign(b.style,{minHeight:'44px',touchAction:'manipulation',position:'fixed',left:'max(12px, env(safe-area-inset-left))',bottom:'38px',zIndex:'110'});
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
 if(new URLSearchParams(location.search).get('border')!=='stock')queueMicrotask(()=>select(true));
 return remove;
}




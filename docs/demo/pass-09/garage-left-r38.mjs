const hashPattern=/^[a-f0-9]{64}$/;
const v3=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);
const hashOf=p=>p?.assetHash??p?.asset?.sha256??p?.assetSHA256??p?.asset_sha256??p?.assetSha256??p?.build?.sha256;
const normaliseWall=s=>typeof s==='string'?s.toLowerCase().replaceAll('_','-').replaceAll(' ','-'):'';
function approved(e){
 const a=e.anchor;
 if(!['spark','sparks','steam'].includes(e.kind)||!v3(a?.direction)||Math.hypot(...a.direction)<=1e-8)return false;
 if(a.space==='model-bounds'){
  const f=a.fraction;
  return e.previewEnabled===true&&e.enabled===false&&e.status==='decorative-preview'&&v3(f)&&
    f[0]>=0&&f[0]<=1&&f[1]>=0&&f[1]<=1&&f[2]>=1&&f[2]<=1.2;
 }
 return a.space==='model-root'&&v3(a.position)&&[a.sourceNode,a.sourceMesh,a.sourcePrimitive,a.triangle].every(i=>Number.isInteger(i)&&i>=0)&&
  (e.previewEnabled===true||(e.enabled===true&&/^verified/i.test(e.status)));
}
export function eligible(profile,{wall,assetHash,mode,enabled,visible,reducedMotion,removed}={}){
 if(removed||!enabled||visible!==true||reducedMotion!==false||mode!=='camera-off-preview'||
 !hashPattern.test(assetHash??'')||hashOf(profile)!==assetHash||!normaliseWall(wall)||normaliseWall(profile?.wall)!==normaliseWall(wall))return [];
 const seen=new Set();
 return (Array.isArray(profile?.emitters)?profile.emitters:[]).filter(e=>{
  if(!e||typeof e.id!=='string'||!e.id||seen.has(e.id))return false;
  seen.add(e.id);return approved(e);
 }).slice(0,12);
}


function makeGarageRightSparks(THREE,anchor,emitter){
 const e=THREE,r=new THREE.Group();
 r.name=emitter.id;r.position.fromArray(anchor.position);r.scale.setScalar(anchor.scale);
 const from=new THREE.Vector3(Math.cos(2.24),Math.sin(2.24),.08).normalize();
 r.quaternion.setFromUnitVectors(from,new THREE.Vector3(...emitter.anchor.direction).normalize());
 const U=[[0,0,0,2.24,3,.8,36]],B=36;
 const s=(a,count)=>{if(!Array.isArray(a))throw Error('Expected exact R38 array preset');return a;};
 var N=function(e,r){return(t=42915.619*Math.sin(143.171*e+79.49*r+38.23))-Math.floor(t);var t};
  const spark=(function(e,r){var t=new e.BufferGeometry,n=new Float32Array(18*B),a=new Float32Array(12*B),o=new Float32Array(6*B);t.setAttribute("position",new e.BufferAttribute(n,3).setUsage(e.DynamicDrawUsage)),t.setAttribute("particleUV",new e.BufferAttribute(a,2)),t.setAttribute("heat",new e.BufferAttribute(o,1).setUsage(e.DynamicDrawUsage));for(var i=0;i<B;i++)a.set([0,-1,0,1,1,-1,1,-1,0,1,1,1],12*i);t.setDrawRange(0,0);var l=new e.ShaderMaterial({transparent:!0,depthTest:!0,depthWrite:!1,side:e.DoubleSide,blending:e.AdditiveBlending,vertexShader:"attribute vec2 particleUV;attribute float heat;varying vec2 vParticle;varying float vHeat;void main(){vParticle=particleUV;vHeat=heat;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vParticle;varying float vHeat;void main(){float center=1.-smoothstep(.08,.88,abs(vParticle.y));float tip=smoothstep(.0,.77,vParticle.x)*(1.-smoothstep(.91,1.,vParticle.x));float alpha=tip*center*vHeat;if(alpha<.023)discard;vec3 copper=vec3(1.,.24,.025);vec3 hot=vec3(1.,.94,.72);gl_FragColor=vec4(mix(copper,hot,smoothstep(.34,.95,vHeat*center)),alpha);}"}),u=new e.Mesh(t,l);u.name="Gear contact hot metal particles",u.frustumCulled=!1,u.visible=!1,u.renderOrder=7,r.add(u);var c=null,d=null,f=null,g=0,p=!1,m=0;function h(e,r,t){for(var a=s(t,7),i=a[0],l=a[1],u=a[2],c=a[3],d=a[6],f=function(t){var a=function(e){return N(r,13*t+e)},s=.135*a(0),d=.16+.46*a(1),f=e-s;if(f<0||f>d)return 1;var g=(t%7==0?c+2.3:c)+1.63*(a(2)-.5),p=.18+.54*a(3),h=p*Math.cos(g),b=p*Math.sin(g),_=.015+.09*a(4),v=.017+.053*a(5),y=Math.max(0,f-v),w=(1-Math.exp(-3.4*f))/3.4,x=(1-Math.exp(-3.4*y))/3.4,S=i+h*w,A=l+b*w-.18*f*f,M=u+.025+_*f,E=i+h*x,P=l+b*x-.18*y*y,R=.00135+.002*a(6),L=1-f/d;Math.hypot(S-E,A-P)<R&&(E=S-R*Math.cos(g),P=A-R*Math.sin(g));var G=Math.hypot(S-E,A-P),k=-(A-P)*R/G,C=(S-E)*R/G,O=.37*k,T=.37*C,I=u+.025+_*y;n.set([E-O,P-T,I,E+O,P+T,I,S-k,A-C,M,S-k,A-C,M,E+O,P+T,I,S+k,A+C,M],18*m),o.fill((.78+.22*a(7))*Math.pow(L,.68),6*m,6*m+6),m++},g=0;g<d;g++)f(g)}return{trigger:function(){return null!==d&&!p&&(f=d,g++,!0)},update:function(e,r){if(!p){if(!r||!Number.isFinite(e))return u.visible=!1,void(c=d=f=null);d=e,(null===c||e<c)&&(c=e);var n=e-c;null!==f&&e-f>.77+.66&&(f=null),m=0;for(var a=0;a<U.length;a++){var o=U[a],i=o[4],s=n-o[5],l=Math.floor(s/i),b=1+401*a+29*Math.max(0,l),_=null!==f?e-f-.1*a:s-l*i-.14*N(b,91);(null!==f||l>=0)&&_>=0&&_<=.77&&h(_,null!==f?900+17*g+a:b,o)}t.setDrawRange(0,6*m),t.attributes.position.needsUpdate=m>0,t.attributes.heat.needsUpdate=m>0,u.visible=m>0}},cleanup:function(){p||(p=!0,r.remove(u),t.dispose(),l.dispose())}}})(e,r);
 spark.update(0,true);spark.trigger();
 return {points:r,n:B,e:emitter,updateGarageSpark:elapsed=>spark.update(elapsed,true),disposeGarageSpark:()=>spark.cleanup()};
}

function makeGarageRightSteam(THREE,anchor,e){
 const n=38, positions=new Float32Array(n*3),fade=new Float32Array(n),size=new Float32Array(n);
 const geometry=new THREE.BufferGeometry();
 for(const [key,data,components] of [['position',positions,3],['puffFade',fade,1],['puffSize',size,1]])geometry.setAttribute(key,new THREE.BufferAttribute(data,components).setUsage(THREE.DynamicDrawUsage));
 // Exact C187 R38 steam shaders copied from the pinned original, not a plain PointsMaterial.
 const material=new THREE.ShaderMaterial({transparent:true,depthTest:true,depthWrite:false,uniforms:{viewportHeight:{value:720}},vertexShader:"attribute float puffFade; attribute float puffSize; uniform float viewportHeight; varying float a;\n    void main(){a=puffFade;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;\n    float modelScale=length(modelViewMatrix[0].xyz);gl_PointSize=clamp(puffSize*viewportHeight*projectionMatrix[1][1]*modelScale/max(.06,-2.0*mv.z),2.0,54.0);}",fragmentShader:"varying float a;void main(){vec2 q=gl_PointCoord*2.0-1.0;\n    float r=dot(q,q);float alpha=a*exp(-3.9*r)*(1.0-smoothstep(.5,1.0,r));if(alpha<.004)discard;\n    gl_FragColor=vec4(.87,.88,.87,alpha);}"});
 const points=new THREE.Points(geometry,material);points.name=e.id;points.frustumCulled=false;points.renderOrder=6;points.visible=false;
 points.position.fromArray(anchor.position);points.scale.setScalar(anchor.scale);
 const from=new THREE.Vector3(.069,.092,.037).normalize(),to=new THREE.Vector3(...e.anchor.direction).normalize();
 points.quaternion.setFromUnitVectors(from,to);
 points.onBeforeRender=renderer=>{material.uniforms.viewportHeight.value=renderer.domElement.height;};
 function update(elapsed){
  const t=elapsed%5.1;let alive=false;
  for(let i=0;i<n;i++){
   const s=t-.033*i,l=s/1.84,u=2.39996*i,c=1-Math.exp(-3.7*s);
   if(l<=0||l>=1){fade[i]=0;continue;}
   alive=true;const d=.024*l,f=l*l*(3-2*l);
   const g=f*(.014*Math.sin(6.2*s+u)+.007*Math.sin(13.4*s-.75*u));
   const p=f*(.009*Math.sin(5.5*s-u)+.004*Math.cos(11.1*s+.54*u));
   const m=f*(.012*Math.cos(5.1*s+u)+.005*Math.sin(14.2*s+u));
   positions.set([.069*c+Math.cos(u)*d+g,.092*l*l+Math.sin(u)*d+p,.037*c+Math.sin(1.41*u)*d+m],3*i);
   fade[i]=.29*Math.min(1,14*l)*Math.pow(1-l,1.55);
   size[i]=.014+.108*l;
  }
  points.visible=alive;for(const a of Object.values(geometry.attributes))a.needsUpdate=true;
 }
 return {points,geometry,n,e,updateGarageSteam:update};
}

export function createWallEffects({THREE,modelRoot,wall,assetHash,profile,mode='camera-off-preview',reducedMotion=true}){
 if(!THREE||!modelRoot?.add)throw Error('Three.js and a mounted model root are required');
 const state={wall,assetHash,mode,enabled:false,visible:false,reducedMotion,removed:false};
 const group=new THREE.Group(); group.name='wall-effects';group.visible=false;
 const parts=[]; let elapsed=0;
 function clear(){
  for(const p of parts){group.remove(p.points);if(p.disposeGarageSpark)p.disposeGarageSpark();else{p.geometry.dispose();p.points.material.dispose();}}
  parts.length=0;elapsed=0;group.visible=false;if(group.parent)group.parent.remove(group);
 }
 function localBounds(){
  modelRoot.updateWorldMatrix(true,true);
  const inverse=modelRoot.matrixWorld.clone().invert(), frame=new THREE.Box3(), p=new THREE.Box3(), local=new THREE.Matrix4();
  modelRoot.traverse(o=>{
   if(!o.isMesh||o.visible===false)return;
   const geometry=o.geometry;
   if(o.isInstancedMesh){if(!o.boundingBox)o.computeBoundingBox();}
   else if(geometry&&!geometry.boundingBox)geometry.computeBoundingBox();
   const b=o.isInstancedMesh?o.boundingBox:geometry?.boundingBox;
   if(!b||b.isEmpty())return;
   p.copy(b).applyMatrix4(local.multiplyMatrices(inverse,o.matrixWorld));frame.union(p);
  });
  if(frame.isEmpty())return null;
  const size=frame.getSize(new THREE.Vector3());
  if(!size.toArray().every(Number.isFinite)||size.x<=1e-8||size.y<=1e-8)return null;
  return {frame,size};
 }
 function resolve(e,bounds){
  if(e.anchor.space==='model-root')return {position:e.anchor.position,scale:1};
  if(!bounds)return null;
  const {frame:b,size:s}=bounds,[x,y,z]=e.anchor.fraction;
  return {position:[b.min.x+x*s.x,b.min.y+y*s.y,b.min.z+z*s.z+Math.max(0.0001,s.y*.002)],scale:Math.max(.02,s.x*.45)};
 }
 function reconcile(){
  const list=eligible(profile,state);
  if(list.length&&parts.length)return;
  clear(); if(!list.length)return;
  const bounds=list.some(e=>e.anchor.space==='model-bounds')?localBounds():null;
  for(const e of list){
   const anchor=resolve(e,bounds);if(!anchor)continue;
   if(e.kind==='steam'){const p=makeGarageRightSteam(THREE,anchor,e);group.add(p.points);parts.push(p);continue;}
   const p=makeGarageRightSparks(THREE,anchor,e);group.add(p.points);parts.push(p);
  }
  group.visible=parts.length>0;if(group.visible)modelRoot.add(group);
 }
 return Object.freeze({
  setEnabled(v){if(!state.removed){state.enabled=v===true;reconcile();}},
  setVisible(v){if(!state.removed){state.visible=v===true;reconcile();}},
  setReducedMotion(v){if(!state.removed){state.reducedMotion=v!==false;reconcile();}},
  update(dt){
   if(state.removed||!parts.length||!Number.isFinite(dt)||dt<=0)return;
   elapsed+=Math.min(dt,.05);
   for(const p of parts){
    if(p.updateGarageSteam)p.updateGarageSteam(elapsed);
    else p.updateGarageSpark(elapsed);
   }
  },
  inspect(){return {mounted:group.parent===modelRoot,emitters:parts.map(p=>p.e.id),particleCount:parts.reduce((n,p)=>n+p.n,0),removed:state.removed};},
  dispose(){state.removed=true;clear();}
 });
}

export const draftFXProfiles=Object.freeze({"garage-left":{"schemaVersion":1,"wall":"garage-left","assetSHA256":"f39c62a770e4ea31338b2be04748ed80e7d3a2b89cac6b86e2face96246e73c1","assetSha256":"f39c62a770e4ea31338b2be04748ed80e7d3a2b89cac6b86e2face96246e73c1","assetBytes":9280768,"runtimeReferenceSHA256":"18c47068fd36f11027aba64b8820d8efb3e13ea712623325442cba443f950038","coordinateSpace":"model-root","revision":"C44 / V10","mode":"camera-off-preview","defaultEnabled":false,"emitters":[{"id":"gl-c44-upper-left-teeth","kind":"spark","enabled":false,"previewEnabled":true,"status":"preview-geometry-verified; native-unverified","anchor":{"space":"model-root","position":[-0.29135084201,0.32670980306,0.16584272658],"direction":[0.29655692863,0.44059886539,0.84730551037],"sourceNode":0,"sourceMesh":0,"sourcePrimitive":0,"triangle":9995,"barycentric":[0.08503078006,0.85257278899,0.06239643095],"contactPosition":[-0.29135115094,0.32670969355,0.16184272659],"normal":[7.723292e-05,2.737697e-05,0.99999999664],"offset":0.004},"conditions":{"mode":"camera-off-preview","requiresExplicitOptIn":true,"ar":false},"placementNote":"Upper-left gear pair, visible larger tooth face adjacent to the smaller gear. Not proof of tooth contact."},{"id":"gl-c44-right-collar-preview","kind":"steam","enabled":false,"previewEnabled":true,"status":"preview-geometry-verified; native-unverified","anchor":{"space":"model-root","position":[0.31033788525,-0.045307716,0.17533178085],"direction":[0.20327307399,0.77921345031,0.59287979915],"sourceNode":0,"sourceMesh":0,"sourcePrimitive":0,"triangle":189209,"barycentric":[0.56502905943,0.03690552709,0.39806541348],"contactPosition":[0.30842448208,-0.04515656682,0.1707148509],"normal":[0.38268063525,-0.03022983756,0.92338599097],"offset":0.005},"conditions":{"mode":"camera-off-preview","requiresExplicitOptIn":true,"ar":false},"placementNote":"Right-side bronze pipe collar, illustrative upward surface-leak plume. Not a pipe bore or valve pivot."}]}});

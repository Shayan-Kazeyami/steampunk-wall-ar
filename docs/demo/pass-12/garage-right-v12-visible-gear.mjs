// Exact original C169 cog masks, pivots, transform and motion reused after C187 body byte parity check.
const scale=[0.21164079010486603,0.21164070069789886,0.21164070069789886];
const shift=[0.10652519017457962,0.1665080338716507,0.17387190461158752];
const pivot=[[-0.2578633725643158,0.19137050211429596,-0.059984881430864334],[-0.21818512678146362,0.1641608029603958,-0.04517644643783569]];
const spin=[[8.208962573323527e-8,0.9999999999999428,-3.2819621992044056e-7],[-4.371140532992543e-8,0.9999999999997943,-6.397578772085367e-7]];
const origDecodedGroups='da104e4d52fc86cd1056ed86b9306a8f750f0a5bba90a3745b52b2758ca688b7';
const arraysEqual=(a,b)=>a.length===b.length&&a.every((x,i)=>Math.abs(x-b[i])<1e-10);
const hex=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('');
export async function installStockCogs({THREE,model,bodyOrder,visibleWheel=false}){
 if(bodyOrder!=='1e10c2943f715e606ead04f73cb52b94c887bbddfbf3831ce65c08d774ba016e')throw Error('Original cog body order not verified.');
 const candidates=[];model.traverse(o=>{if(o.isMesh&&o.geometry.index?.count===439116&&o.material.name==='Unified source PBR atlas')candidates.push(o);});
 const body=candidates[0];
 if(candidates.length!==1||body.geometry.attributes.position.count!==301053||!arraysEqual(body.scale.toArray(),scale)||!arraysEqual(body.position.toArray(),shift)||!arraysEqual(body.parent.quaternion.toArray(),[Math.SQRT1_2,0,0,Math.SQRT1_2]))throw Error('Original cog transform mismatched.');
 const gr=new Uint8Array(301053);gr.fill(1,102,114);gr.fill(1,69411,70543);gr.fill(2,79062,87582);
 if(await hex(gr)!==origDecodedGroups)throw Error('Original gear masks mismatched.');
 if(visibleWheel){
  // Exact upper-center gear spans, disjoint from adjacent geometry.
  gr.fill(3,114,165);gr.fill(3,202461,205034);
  if(await hex(gr)!=='f2dfcd222b50322b8915ffb3730620b0753ed140de9904477260c1075f339a67')throw Error('Visible upper-center gear mask changed.');
 }
 const mat=body.material;
 model.traverse(o=>{if(o.isMesh&&o.material===mat)o.geometry.setAttribute('cogGroup',new THREE.BufferAttribute(o===body?gr:new Uint8Array(o.geometry.attributes.position.count),1));});
 const drive={value:new THREE.Vector3(0,0,0)},pre=mat.onBeforeCompile,cache=mat.customProgramCacheKey;
 mat.onBeforeCompile=function(shader,renderer){
  pre.call(this,shader,renderer);
  shader.uniforms.cogAngles=drive;
  const patch=(needle,block)=>{if(shader.vertexShader.split(needle).length!==2)throw Error('Original cog shader insertion mismatch.');shader.vertexShader=shader.vertexShader.replace(needle,needle+'\n'+block);};
  patch('#include <common>',`
attribute float cogGroup;
uniform vec3 cogAngles;
vec3 cogRotate(vec3 v, vec3 a, float t) { float c=cos(t), s=sin(t); return v*c+cross(a,v)*s+a*dot(a,v)*(1.0-c); }
vec3 cogAxis() { if(cogGroup > 2.5) return normalize(vec3(-1.803147472479116e-17,0.9999999999998224,-5.96046519266865e-07)); return normalize(cogGroup < 1.5 ? vec3(${spin[0].join(',')}) : vec3(${spin[1].join(',')})); }
vec3 cogPivot() { if(cogGroup > 2.5) return vec3(-5.6584798358017e-07,0.17889635264873505,-0.3361273407936096); return cogGroup < 1.5 ? vec3(${pivot[0].join(',')}) : vec3(${pivot[1].join(',')}); }
float cogAngle() { return cogGroup > 2.5 ? cogAngles.z : cogGroup < 1.5 ? cogAngles.x : cogAngles.y; }
const vec3 cogScale=vec3(${scale.join(',')});
const vec3 cogTranslation=vec3(${shift.join(',')});`);
  patch('#include <beginnormal_vertex>',`if(cogGroup > 0.5 && cogAngle() != 0.0) { vec3 a=cogAxis(); float t=cogAngle(); objectNormal=cogRotate(objectNormal/cogScale,a,t)*cogScale;
#ifdef USE_TANGENT
objectTangent=cogRotate(objectTangent*cogScale,a,t)/cogScale;
#endif
}`);
  patch('#include <begin_vertex>',`if(cogGroup > 0.5 && cogAngle() != 0.0) { vec3 p=cogPivot(); transformed=(cogRotate(transformed*cogScale+cogTranslation-p,cogAxis(),cogAngle())+p-cogTranslation)/cogScale; }`);
 };
 mat.customProgramCacheKey=function(){return cache.call(this)+'|garage-cog-ordered-ranges';};
 mat.needsUpdate=true;
 return {sample:t=>{const n=5*Math.PI/180;drive.value.set(Math.sin(.6*t)*n,Math.sin(.79*t)*n,visibleWheel?((t%16)*(Math.PI/8)):0);}, reset:()=>drive.value.set(0,0,0), state:()=>({anglesRadians:drive.value.toArray().slice(0,2),groupHash:origDecodedGroups,pivots:pivot,upperCenter:{enabled:visibleWheel,angleRadians:drive.value.z,pivot:[-5.6584798358017e-07, 0.17889635264873505, -0.3361273407936096],axis:[-1.803147472479116e-17, 0.9999999999998224, -5.96046519266865e-07]}})};
}

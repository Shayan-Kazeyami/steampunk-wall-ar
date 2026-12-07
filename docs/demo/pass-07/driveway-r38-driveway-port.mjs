// Garage Right only. Historic R38 render donor, with independently rebound placements.
const EPS=1e-4;
function transformRun(vertices,start,n,frame,x0,y0,z0){
  const [x,y,z]=frame.origin,[a,b,c]=frame.basis,k=frame.scale;
  for(let i=start;i<start+n*3;i+=3){
    const dx=(vertices[i]-x0)*k,dy=(vertices[i+1]-y0)*k,dz=(vertices[i+2]-z0)*k;
    vertices[i]=x+dx*a[0]+dy*b[0]+dz*c[0];
    vertices[i+1]=y+dx*a[1]+dy*b[1]+dz*c[1];
    vertices[i+2]=z+dx*a[2]+dy*b[2]+dz*c[2];
  }
}
// Public Right Garage R38 extracted, with a neutral fixture adapter.
const s=(array)=>array;
var U=Object.freeze([[.187036,-.311471,.1835,2.24,3,.8,36],[.295418,.335307,.162755,-.95,5.4,2.02,28],[-.291309,.319918,.162753,-1.05,5.8,3.05,30],[.107182,.34888,.161777,1.17,6.1,4.14,27],[-.312092,-.110387,.179679,-.62,4.9,1.38,30],[-.213195,-.255826,.192513,-.81,5.3,5.16,29]].map(Object.freeze)),B=U.reduce(function(e,r){return e+r[6]},0),N=function(e,r){return(t=42915.619*Math.sin(143.171*e+79.49*r+38.23))-Math.floor(t);var t};

const X=[["right",[.30932679772377014,-.017052168026566505,.23791805654764175],[[77301,78828],[79660,79664],[79672,79723],[229944,231442],[232309,232318],[232326,232383]],1],["left",[-.3791047930717468,-.2655700147151947,.24272846430540085],[[82981,84528],[85353,85359],[85369,85420],[235736,237216],[238082,238090],[238094,238150]],-1]];

function sparks(e,r,frames){return (function(e,r){var t=new e.BufferGeometry,n=new Float32Array(18*B),a=new Float32Array(12*B),o=new Float32Array(6*B);t.setAttribute("position",new e.BufferAttribute(n,3).setUsage(e.DynamicDrawUsage)),t.setAttribute("particleUV",new e.BufferAttribute(a,2)),t.setAttribute("heat",new e.BufferAttribute(o,1).setUsage(e.DynamicDrawUsage));for(var i=0;i<B;i++)a.set([0,-1,0,1,1,-1,1,-1,0,1,1,1],12*i);t.setDrawRange(0,0);var l=new e.ShaderMaterial({transparent:!0,depthTest:!0,depthWrite:!1,side:e.DoubleSide,blending:e.AdditiveBlending,vertexShader:"attribute vec2 particleUV;attribute float heat;varying vec2 vParticle;varying float vHeat;void main(){vParticle=particleUV;vHeat=heat;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vParticle;varying float vHeat;void main(){float center=1.-smoothstep(.08,.88,abs(vParticle.y));float tip=smoothstep(.0,.77,vParticle.x)*(1.-smoothstep(.91,1.,vParticle.x));float alpha=tip*center*vHeat;if(alpha<.023)discard;vec3 copper=vec3(1.,.24,.025);vec3 hot=vec3(1.,.94,.72);gl_FragColor=vec4(mix(copper,hot,smoothstep(.34,.95,vHeat*center)),alpha);}"}),u=new e.Mesh(t,l);u.name="Gear contact hot metal particles",u.frustumCulled=!1,u.visible=!1,u.renderOrder=7,r.add(u);var c=null,d=null,f=null,g=0,p=!1,m=0;function h(e,r,t){for(var a=s(t,7),frame=frames[U.indexOf(t)],i=a[0],l=a[1],u=a[2],c=a[3],d=a[6],f=function(t){var a=function(e){return N(r,13*t+e)},s=.135*a(0),d=.16+.46*a(1),f=e-s;if(f<0||f>d)return 1;var g=(t%7==0?c+2.3:c)+1.63*(a(2)-.5),p=.18+.54*a(3),h=p*Math.cos(g),b=p*Math.sin(g),_=.015+.09*a(4),v=.017+.053*a(5),y=Math.max(0,f-v),w=(1-Math.exp(-3.4*f))/3.4,x=(1-Math.exp(-3.4*y))/3.4,S=i+h*w,A=l+b*w-.18*f*f,M=u+.025+_*f,E=i+h*x,P=l+b*x-.18*y*y,R=.00135+.002*a(6),L=1-f/d;Math.hypot(S-E,A-P)<R&&(E=S-R*Math.cos(g),P=A-R*Math.sin(g));var G=Math.hypot(S-E,A-P),k=-(A-P)*R/G,C=(S-E)*R/G,O=.37*k,T=.37*C,I=u+.025+_*y;n.set([E-O,P-T,I,E+O,P+T,I,S-k,A-C,M,S-k,A-C,M,E+O,P+T,I,S+k,A+C,M],18*m),transformRun(n,18*m,6,frame,i,l,u),o.fill((.78+.22*a(7))*Math.pow(L,.68),6*m,6*m+6),m++},g=0;g<d;g++)f(g)}return{count:()=>u.visible?t.drawRange.count/6:0,trigger:function(){return null!==d&&!p&&(f=d,g++,!0)},update:function(e,r){if(!p){if(!r||!Number.isFinite(e))return u.visible=!1,void(c=d=f=null);d=e,(null===c||e<c)&&(c=e);var n=e-c;null!==f&&e-f>.77+.66&&(f=null),m=0;for(var a=0;a<U.length;a++){var o=U[a],i=o[4],s=n-o[5],l=Math.floor(s/i),b=1+401*a+29*Math.max(0,l),_=null!==f?e-f-.1*a:s-l*i-.14*N(b,91);(null!==f||l>=0)&&_>=0&&_<=.77&&h(_,null!==f?900+17*g+a:b,o)}t.setDrawRange(0,6*m),t.attributes.position.needsUpdate=m>0,t.attributes.heat.needsUpdate=m>0,u.visible=m>0}},cleanup:function(){p||(p=!0,r.remove(u),t.dispose(),l.dispose())}}})(e,r);}
function steam(e,r,frames){
var _=new Float32Array(192),v=new Float32Array(64),y=new Float32Array(64),w=new e.BufferGeometry;w.setAttribute("position",new e.BufferAttribute(_,3).setUsage(e.DynamicDrawUsage)),w.setAttribute("puffFade",new e.BufferAttribute(v,1).setUsage(e.DynamicDrawUsage)),w.setAttribute("puffSize",new e.BufferAttribute(y,1).setUsage(e.DynamicDrawUsage));var x=new e.ShaderMaterial({transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{viewportHeight:{value:720}},vertexShader:"attribute float puffFade; attribute float puffSize; uniform float viewportHeight; varying float a;\n    void main(){a=puffFade;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;\n    float modelScale=length(modelViewMatrix[0].xyz);gl_PointSize=clamp(puffSize*viewportHeight*projectionMatrix[1][1]*modelScale/max(.06,-2.0*mv.z),2.0,54.0);}",fragmentShader:"varying float a;void main(){vec2 q=gl_PointCoord*2.0-1.0;\n    float r=dot(q,q);float alpha=a*exp(-3.9*r)*(1.0-smoothstep(.5,1.0,r));if(alpha<.004)discard;\n    gl_FragColor=vec4(.87,.88,.87,alpha);}"}),S=new e.Points(w,x);S.name="Valve 020 seam steam simulation",S.frustumCulled=!1,S.visible=!1,S.renderOrder=6,r.add(S),S.onBeforeRender=function(e){return x.uniforms.viewportHeight.value=e.domElement.height};
 const updatePoints=function(e,r){for(var t=r.map(function(r,t){return r>=0&&r<2.95?r:0===t?e%5.1:(e+2.9)%7.3}),n=!1,a=0;a<64;a++){var o=a<38,i=o?a:a-38,s=t[o?0:1]-.033*i,l=s/(o?1.84:1.64),u=2.39996*i,c=1-Math.exp(3.7*-s);if(l<=0||l>=1)v[a]=0;else{n=!0;var d=.024*l,f=l*l*(3-2*l),g=f*(.014*Math.sin(6.2*s+u)+.007*Math.sin(13.4*s-.75*u)),p=f*(.009*Math.sin(5.5*s-u)+.004*Math.cos(11.1*s+.54*u)),m=f*(.012*Math.cos(5.1*s+u)+.005*Math.sin(14.2*s+u));_.set([(o?.324:-.3654)+(o?.069:-.048)*c+Math.cos(u)*d+g,(o?-.0168:-.2653)+.092*l*l+Math.sin(u)*d+p,(o?.183:.185)+.037*c+Math.sin(1.41*u)*d+m],3*a),transformRun(_,3*a,1,frames[o?0:1],o?.324:-.3654,o?-.0168:-.2653,o?.183:.185),v[a]=(r[o?0:1]<2.65?.72:.29)*Math.min(1,14*l)*Math.pow(1-l,1.55),y[a]=.014+.108*l}}S.visible=n;for(var h=0,b=Object.values(w.attributes);h<b.length;h++)b[h].needsUpdate=!0};
 let start=null;let A=[-Infinity,-Infinity], E=[3.4,7.5], last=-Infinity, turns=[0,0], angles=[0,0], lift=[0,0];
 function reset(){start=null;last=-Infinity;A=[-Infinity,-Infinity];E=[3.4,7.5];angles=[0,0];lift=[0,0];S.visible=false;v.fill(0);}
 function turn(name,now){
  if(start===null||!Number.isFinite(now))return false;
  let fired=false;X.forEach(([id],i)=>{if((!name||name===id)&&now-A[i]>2.4){A[i]=now;turns[i]++;fired=true;}});return fired;
 }
 function update(now,tracked=true){
  if(!tracked||!Number.isFinite(now)){reset();return;}
  if(start===null||now<last){reset();start=now;}last=now;
  const u=now-start;for(let i=0;i<2;i++)if(u>=E[i]){if(now-A[i]>5){A[i]=now;turns[i]++;}E[i]=u+(i===0?9.4:11.2);}
  const age=A.map(t=>now-t);
  X.forEach(([, ,,sign],i)=>{const n=age[i]/2.4,a=sign*(.36*Math.sin(u*(i===0?1.45:1.13)+1.4*i)+.08*Math.sin(.73*u+.6*i)),w=n>=0&&n<1?Math.sin(n*Math.PI)**2:0;angles[i]=a*(1-w)+sign*Math.PI*.56*w;
  const t=age[i];lift[i]=1.12*(t>=0&&t<4.3?(1-Math.exp(-6*t))*Math.exp(-1.18*Math.max(0,t-.92)):0)+.012*Math.sin(1.2*u+1.9*i);});
  updatePoints(u,age);
 }
 return {update,turn,reset,count:()=>S.visible?v.reduce((n,a)=>n+(a>0),0):0,
  status:()=>({turns:turns.slice(),ages:A.map(x=>last-x).map(x=>Number.isFinite(x)?x:null),angles:angles.slice(),lift:lift.slice()}),
  dispose(){S.removeFromParent();w.dispose();x.dispose();}};
}


export function attachR38Visuals(THREE,modelRoot,bindings){
const group=new THREE.Group();group.name="R38 Driveway Sparks and Steam";modelRoot.add(group);const flame=sparks(THREE,group,bindings.spark);const vapour=steam(THREE,group,bindings.steam);
return {update:(t,visible)=>{flame.update(t,visible);vapour.update(t,visible);},burst:()=>flame.trigger(),turn:(side,t)=>vapour.turn(side,t),inspect:()=>({sparks:flame.count(),steam:vapour.count()}),dispose:()=>{flame.cleanup();vapour.dispose();group.removeFromParent();}};
}

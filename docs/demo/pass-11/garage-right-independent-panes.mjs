
const PIN='2bc7b6f2426732c8180572ca95145aaea0d03d596301d77772b2236c3b7a66bb';
const PROFILE=[[0,0.508093,0.305166,0.185405,0.294271,0.25,0.6],[1,0.521182,0.335158,0.12639,0.245659,0.25,0.6],[2,0.537852,0.326864,0.213051,0.419275,0.40491092,0.6],[3,0.5333,0.328563,0.214632,0.448724,0.42800534,0.6],[4,0.525324,0.35282,0.308597,0.681908,0.68328795,0.76246596],[5,0.513903,0.351073,0.134765,0.257643,0.25,0.6],[6,0.543179,0.355054,0.242281,0.502272,0.52373452,0.64280089],[7,0.56669,0.362877,0.206922,0.355151,0.36072208,0.6],[8,0.516255,0.398997,0.130696,0.284373,0.25,0.6],[9,0.520126,0.400744,0.111473,0.272356,0.25,0.6],[10,0.541401,0.392575,0.173462,0.410782,0.33627083,0.6],[11,0.533029,0.394279,0.179715,0.383547,0.33341237,0.6],[12,0.527146,0.389658,0.115526,0.263771,0.25,0.6],[13,0.512676,0.383048,0.1,0.214538,0.25,0.6],[14,0.55116,0.361242,0.111334,0.235803,0.25,0.6],[15,0.549808,0.399321,0.181943,0.39439,0.34884084,0.6]]; // Signed chart center/scale and measured bounded support
const LINE='totalEmissiveRadiance *= mix(paneScatter, bulbRadiance, 0.75);';
const PRINT='gl_FragColor.rgb = clamp(mix(gl_FragColor.rgb, printColor, 0.80 + 0.18 * core), 0.0, 1.0);';
const LINEAR=LINE+`
      if (garageGlowEnabled > 0.5) {
        int k = int(garagePaneVarying.z + 0.5);
        float g = grPilotGain[k];
        if (g < 1.0) {
          vec4 s = garagePaneCenterScale[k];
          vec2 d = (mix(surface, bulbPlane, garageGlowParallax) - s.xy) * s.zw;
          float originalHotspot = exp(-0.5 * dot(d, d));
          float field = originalHotspot * min(throughPane.x, throughPane.y); vec2 limits = grPilotBound[k]; float signal = max(field-limits.x, 0.0); float bounded = signal*signal/((signal+.20*(limits.y-limits.x))*max(field,.00001));
          totalEmissiveRadiance *= 1.0 - bounded * (1.0-g);
        }
      }
`;
const OUT=`
            float pilotGain = grPilotGain[pane];
            if (pilotGain < 1.0) {
              vec2 limits = grPilotBound[pane]; float signal = max(halo-limits.x, 0.0); float bounded = signal*signal/((signal+.20*(limits.y-limits.x))*max(halo,.00001));
              printColor = mix(printColor, tint.rgb, bounded * (1.0-pilotGain));
            }
`+PRINT;

const VIS=PROFILE.map(q=>q[0]);
export function connectGarageRightPanePilot({pane,renderer,sha,controls,repaint,signal}){
 if(sha!==PIN||!renderer.capabilities.isWebGL2||!pane||pane.geometry?.index?.count!==96||
    pane.geometry?.attributes.garagePaneCoords?.count!==64||pane.material?.name!=='Garage window source response'||
    pane.material.transmission!==0||pane.material.emissiveMap?.channel!==1||!controls)return null;
 const mat=pane.material, old=mat.onBeforeCompile, oldKey=mat.customProgramCacheKey,key=oldKey.call(mat);
 const bank={value:new Float32Array(16).fill(1)}, support={value:new Float32Array(32)},valid=new Set(VIS);
 let bound=false,issue=null,compiled=0,selected=false;
 for(const [i,, , , ,lo,hi] of PROFILE){support.value[i*2]=lo;support.value[i*2+1]=hi;}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function compile(s,r){
  old.call(this,s,r);
  const fit=s.uniforms.garagePaneCenterScale?.value;
  if(s.fragmentShader.split(LINE).length!==2||s.fragmentShader.split(PRINT).length!==2||
     !s.uniforms.garageGlowParallax||!fit?.length){
   issue='Existing pane shader fingerprint changed';bank.value.fill(1);return;
  }
  for(const [i,x,y,w,h] of PROFILE){const v=fit[i];if(!v||[v.x-x,v.y-y,v.z-1/w,v.w-1/h].some(x=>Math.abs(x)>1e-6))valid.delete(i);}
  s.uniforms.grPilotGain=bank;s.uniforms.grPilotBound=support;
  s.fragmentShader='uniform float grPilotGain[16];\n uniform vec2 grPilotBound[16];\n'+s.fragmentShader.replace(LINE,LINEAR).replace(PRINT,OUT);
  compiled++;
 }
 const cache=()=>key+'|garage-right-verified-pane-hotspots-monotone-v2';
 const neutral=()=>bank.value.fill(1);
 const attach=()=>{if(bound)return;bound=true;mat.onBeforeCompile=compile;mat.customProgramCacheKey=cache;mat.needsUpdate=true;};
 const restore=()=>{
  neutral();if(!bound)return;bound=false;
  if(mat.onBeforeCompile===compile&&mat.customProgramCacheKey===cache){mat.onBeforeCompile=old;mat.customProgramCacheKey=oldKey;mat.needsUpdate=true;}
 };
 const b=document.createElement('button');b.type='button';controls.append(b);
 const refresh=()=>{b.textContent='Independent panes: '+(selected?'on':'off');b.setAttribute('aria-pressed',String(selected));b.title=issue||'Optional verified response of each original baked hotspot';};
 const choose=on=>{if(signal.aborted)return false;
  selected=!!on;neutral();
  if(selected&&!reduced.matches&&!document.hidden)attach();else restore();
  refresh();repaint();
  return selected;
 };
 const step=t=>{
  neutral();if(!bound||!selected||issue||reduced.matches||document.hidden)return;
  const u=(t%9.7+9.7)%9.7,i=Math.floor(u/.60),q=u-i*.60;
  // Isolate every independently staggered pane in its own exact phase slot. The stock shared cue is untouched.
  if(!valid.has(i))return;
  const ramp=(c,s)=>{const v=Math.max(0,1-Math.abs(q-c)/s);return v*v*(3-2*v);};
  bank.value[i]=1-.76*ramp(.20,.17)-.39*ramp(.45,.095);
 };
 b.onclick=()=>choose(!selected);
 const visible=()=>{if(document.hidden||reduced.matches){restore();}else if(selected){attach();}repaint();};
 reduced.addEventListener('change',visible);document.addEventListener('visibilitychange',visible);
 signal.addEventListener('abort',()=>{restore();reduced.removeEventListener('change',visible);document.removeEventListener('visibilitychange',visible);b.remove();},{once:true});
 refresh();
 return Object.freeze({choose,step,neutral,readback:()=>({eligible:[...valid],selected,gain:Array.from(bank.value),bound,compiled,issue,stockHooks:mat.onBeforeCompile===old&&mat.customProgramCacheKey===oldKey})});
}


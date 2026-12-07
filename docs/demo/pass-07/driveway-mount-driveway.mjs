import profile from './driveway-driveway-fx-bindings.mjs';
import {prepareStage as existingLampBridge} from './driveway-stock-lamp-bridge.mjs';
import {createMachineEffects} from './driveway-machine-effects.mjs';
import {installDrivewaySlowBlink} from './driveway-driveway-slow-blink.mjs';
import {attachR38Visuals} from './driveway-r38-driveway-port.mjs';
import {createDrivewayMotion} from './driveway-eight-original-moves.mjs';
export const modelFile='../Driveway - brick plane and compact Draco.glb';
export {profile};
export async function mountDriveway({T,gltf,body,mode='preview',reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches??false}){
 const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',body)),x=>x.toString(16).padStart(2,'0')).join('');
 if(sha!==profile.modelSHA||body.byteLength!==profile.modelBytes||!['preview','ar'].includes(mode))throw Error('Wrong Driveway runtime file');
 const raw=gltf.parser.json.nodes.slice(0,34);
 const nodes=await Promise.all(raw.map((_,i)=>gltf.parser.getDependency('node',i)));
 const root=gltf.scene;
 if(nodes.some(o=>o.parent!==root))throw Error('Driveway authored roots must stay independent');
 const motion=createDrivewayMotion(T,raw,nodes);const bridge=existingLampBridge(T,root);bridge.mountBeforeNativeController();
 const needles=nodes.slice(26,29);const roles=needles.map(x=>x.userData.animation_role);
 needles.forEach(x=>delete x.userData.animation_role);
 const native=createMachineEffects({THREE:T,model:root});native.setSteamEnabled(false);bridge.enableOptics();
 needles.forEach((x,i)=>x.userData.animation_role=roles[i]);
 const blink=installDrivewaySlowBlink({bridge,lenses:bridge.families.map(x=>x.proxy),preference:null});
 blink.configure(true,reduced);
 const art=attachR38Visuals(T,root,profile);
 let visible=true,tracked=mode==='preview',enabled=true,t=0,last=null,m=true;
 function frame(now){
  const live=visible&&tracked&&enabled&&!reduced,dt=last===null?0:Math.min(80,Math.max(0,now-last));last=now;
  if(live!==m){motion.gate('enabled',live);t=0;m=live;}
  if(live){t+=dt;motion.step(dt);}
  blink.beforeNativeTick();native.update(live?dt:0,t,{running:live,hidden:!visible,tracked,reducedMotion:reduced,startup:motion.status().startup,releaseRemaining:motion.status().release,elapsed:t*.001});
  blink.afterNativeTick(live?dt:0,native.getDiagnostics().lamps.map(a=>a.on));art.update(t*.001,live);
 }
 motion.gate('enabled',visible&&tracked&&!reduced);m=visible&&tracked&&!reduced;
 return {frame,visibility:v=>{visible=Boolean(v)},tracking:v=>{tracked=Boolean(v)},enable:v=>{enabled=Boolean(v)},motionPreference:v=>{reduced=Boolean(v);blink.configure(true,reduced)},lamp:i=>{const n=native.getInteractionTargets()[i];return n?native.interact('lamp',n.name):false;},trigger:(verb,n)=>{const ok=motion.event(verb,n);if(ok&&verb==='gear')art.burst();if(ok&&verb==='valve')art.turn(n===30||n===31?'right':'left',t*.001);return ok;},
 inspect:()=>({modelSHA:sha,motion:motion.status(),lights:native.getDiagnostics(),gains:blink.state().visualGains,art:art.inspect()}),
 dispose:()=>{motion.dispose();blink.dispose();bridge.rollbackBeforeNativeDispose();native.dispose();bridge.disposeAfterNative();art.dispose();}};
}


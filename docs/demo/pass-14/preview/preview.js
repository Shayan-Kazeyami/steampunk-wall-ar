import * as THREE from 'three'
import {GLTFLoader} from './vendor/GLTFLoader.js'
import {DRACOLoader} from './vendor/DRACOLoader.js'
import {OrbitControls} from './vendor/OrbitControls.js'
import {RoomEnvironment} from './vendor/RoomEnvironment.js'
import {mountHousePreviewSpecular} from './house-specular-preview.mjs'

const labels={
  'garage-right':'Garage Right','garage-left':'Garage Left',narrow:'Narrow',house:'House',
  'left-side':'Left Side','right-side':'Right Side',driveway:'Driveway',
}
const viewport=document.querySelector('#viewport')
const status=document.querySelector('#status')
const title=document.querySelector('#wall-title')
const retry=document.querySelector('#retry')
const nav=document.querySelector('#walls')
const buttons={}
let requested='driveway',loaded=null,sceneRoot=null,config=null,sequence=0,loading=null,bounds=null,kind='front'
let wallPatch=null

const scene=new THREE.Scene()
scene.background=new THREE.Color('#23231f')
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
renderer.outputColorSpace=THREE.SRGBColorSpace
renderer.toneMapping=THREE.ACESFilmicToneMapping
renderer.toneMappingExposure=1.12
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
viewport.append(renderer.domElement)

const pmrem=new THREE.PMREMGenerator(renderer)
const room=new RoomEnvironment(renderer)
const environment=pmrem.fromScene(room,.04)
scene.environment=environment.texture
room.dispose()
pmrem.dispose()
scene.add(new THREE.HemisphereLight(0xe9f0ff,0x7b5f43,1.15))
for(const [color,intensity,x,y,z] of [[0xffddaf,2,-2,3,5],[0xc1dcff,1.15,3,1,4]]){
  const light=new THREE.DirectionalLight(color,intensity)
  light.position.set(x,y,z)
  scene.add(light)
}
const camera=new THREE.PerspectiveCamera(35,1,.001,100)
camera.position.set(0,0,2)
const controls=new OrbitControls(camera,renderer.domElement)
controls.enableDamping=false
controls.addEventListener('change',draw)
const draco=new DRACOLoader()
draco.setDecoderPath(new URL('./vendor/draco/',location.href).href)
draco.setWorkerLimit(2)
const loader=new GLTFLoader()
loader.setDRACOLoader(draco)

function draw(){renderer.render(scene,camera)}
function resize(){
  const width=viewport.clientWidth,height=viewport.clientHeight
  if(!width || !height)return
  renderer.setSize(width,height,false)
  camera.aspect=width/height
  camera.updateProjectionMatrix()
  if(bounds)fit(kind)
  else draw()
}
const observer=new ResizeObserver(resize)
observer.observe(viewport)

function fit(pose){
  if(!bounds)return
  kind=pose
  const center=bounds.getCenter(new THREE.Vector3())
  const toward=pose==='angled'?new THREE.Vector3(.47,.20,1).normalize():new THREE.Vector3(0,0,1)
  const side=new THREE.Vector3(0,1,0).cross(toward).normalize()
  const up=toward.clone().cross(side)
  const tan=Math.tan(THREE.MathUtils.degToRad(camera.fov*.5))
  let distance=0
  for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){
    const point=new THREE.Vector3(x,y,z).sub(center)
    distance=Math.max(distance,point.dot(toward)+Math.abs(point.dot(side))/(tan*camera.aspect),point.dot(toward)+Math.abs(point.dot(up))/tan)
  }
  const bodySize=bounds.getSize(new THREE.Vector3()).length()
  distance*=1.17
  controls.target.copy(center)
  controls.minDistance=bodySize*.18
  controls.maxDistance=distance*4
  camera.position.copy(center).addScaledVector(toward,distance)
  camera.near=Math.max(.0001,distance*.01)
  camera.far=Math.max(20,distance*10)
  camera.updateProjectionMatrix()
  controls.update()
  draw()
}

function dispose(model){
  const geometries=new Set(),materials=new Set(),textures=new Set(),images=new Set()
  model.traverse(object=>{
    if(object.geometry)geometries.add(object.geometry)
    const slots=Array.isArray(object.material)?object.material:[object.material]
    for(const material of slots)if(material){
      materials.add(material)
      for(const value of Object.values(material))if(value?.isTexture)textures.add(value)
    }
  })
  model.removeFromParent()
  geometries.forEach(value=>value.dispose())
  materials.forEach(value=>value.dispose())
  textures.forEach(texture=>{texture.dispose();if(texture.source?.data?.close)images.add(texture.source.data)})
  images.forEach(image=>image.close())
}

function assetUrl(path){
  if(!config.assetCommit)return new URL(path,location.href)
  return new URL(path,'https://raw.githubusercontent.com/Shayan-Kazeyami/steampunk-wall-ar/'+config.assetCommit+'/v14-preview/wip78/')
}

async function loadWall(id){
  if(!Object.hasOwn(labels,id) || !config?.wallModels[id] || (loaded===id && !loading))return
  const token=++sequence
  const abort=new AbortController()
  loading?.abort()
  loading=abort
  requested=id
  retry.hidden=true
  delete document.body.dataset.ready
  status.textContent='Loading wall…'
  title.textContent=labels[id]
  for(const [other,button] of Object.entries(buttons))button.setAttribute('aria-pressed',String(other===id))
  if(sceneRoot){
    wallPatch?.dispose()
    wallPatch=null
    dispose(sceneRoot)
    sceneRoot=null
    bounds=null
    loaded=null
    draw()
  }
  try{
    const pin=config.wallModels[id]
    if(pin.path!=='assets/'+id+'.glb' || !/^[a-f0-9]{64}$/.test(pin.sha256) || !Number.isSafeInteger(pin.bytes))
      throw Error('Wall identity changed.')
    const source=await fetch(assetUrl(pin.path),{signal:abort.signal,redirect:'error'})
    if(!source.ok)throw Error('The wall could not be loaded.')
    const bytes=await source.arrayBuffer()
    if(bytes.byteLength!==pin.bytes)throw Error('The wall download is incomplete.')
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('')
    if(hash!==pin.sha256)throw Error('The wall asset changed. Reload the preview.')
    if(token!==sequence)return
    const gltf=await loader.parseAsync(bytes,new URL('./assets/',location.href).href)
    if(token!==sequence){dispose(gltf.scene);return}
    const box=new THREE.Box3().setFromObject(gltf.scene,true)
    if(box.isEmpty()){dispose(gltf.scene);throw Error('The wall asset contains no visible bounds.')}
    let patch=null
    if(id==='house'){
      try{patch=await mountHousePreviewSpecular(THREE,gltf)}
      catch(error){console.warn(error)}
    }
    if(token!==sequence){patch?.dispose();dispose(gltf.scene);return}
    wallPatch=patch
    sceneRoot=gltf.scene
    scene.add(sceneRoot)
    bounds=box
    fit('front')
    loaded=id
    status.textContent=''
    document.body.dataset.ready=id
  }catch(error){
    if(token!==sequence)return
    delete document.body.dataset.ready
    status.textContent=error.message || 'The wall could not be opened.'
    retry.hidden=false
    console.error(error)
  }finally{
    if(token===sequence)loading=null
  }
}
for(const [id,label] of Object.entries(labels)){
  const button=document.createElement('button')
  button.textContent=label
  button.dataset.wall=id
  button.setAttribute('aria-pressed','false')
  button.addEventListener('click',()=>{
    history.replaceState(null,'','#'+id)
    loadWall(id)
  })
  nav.append(button)
  buttons[id]=button
}
document.querySelector('#front').addEventListener('click',()=>fit('front'))
document.querySelector('#angle').addEventListener('click',()=>fit('angled'))
retry.addEventListener('click',()=>loadWall(requested))
addEventListener('hashchange',()=>loadWall(location.hash.slice(1)))
window.v14Preview=()=>({build:config?.build,wall:loaded,revision:THREE.REVISION,
  triangles:renderer.info.render.triangles,draws:renderer.info.render.calls,canvas:[renderer.domElement.width,renderer.domElement.height],
  assetBytes:loaded?config.wallModels[loaded].bytes:null,houseSpecular:wallPatch?.status().active??false})
try{
  const res=await fetch('./assets/manifest.json')
  if(!res.ok)throw Error('Preview manifest unavailable.')
  config=await res.json()
  if(config?.build!=='steampunk-v14-wip78-preview-01'||config.camera!==false||
    (config.assetCommit!==undefined&&!/^[a-f0-9]{40}$/.test(config.assetCommit))||
    Object.keys(labels).some(id=>!config.wallModels?.[id]))
    throw Error('Preview manifest incomplete.')
  const wall=location.hash.slice(1)
  loadWall(Object.hasOwn(labels,wall)?wall:requested)
}catch(error){status.textContent=error.message;console.error(error)}


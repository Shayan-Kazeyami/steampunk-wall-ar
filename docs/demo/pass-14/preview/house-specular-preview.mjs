
/** Camera-free WIP78 House preview. Owns one reversible material clone. */
const NODE='HS | Brick backing | baked normal plane';
const MATERIAL='HS | Brick backing | authored specular restored';
const MAP_SHA='776dd776d348b03f2d40eb8c72fe25175e2920836fd94d71f5fd1fc73fc348ab';
const DRACO_SHA='1e7a5c190aae18e6c47ca990fda12a3fa8a94ee53b68f52515dcf643375102f5';
const SHADERS={
  setup:'a2d2edf03f795a1358282c90e611b2074f79aa053dd9a36d6dc19a184756cfcf',
  brdf:'9954c660cb287ddc5cc2d624a7d6e64290b98fda1001082926c5f85f564e8887',
  fragment:'3fa0fc1813e7e62438575976219bcffe7694f848ef6ad07d251320d9e7b3dfb6',
};
const inputsAndFresnel=`
float hsEta;
float hsMetalness;
vec3 hsMetalF0;
float hsLevel(vec3 rgb) {
  // Cycles converts Non-Color RGB to the Linear Rec.709 Y component.
  return dot(rgb, vec3(0.212638999710, 0.715168675955, 0.072192292707));
}
float hsDielectric(float c, float eta) {
  if (eta <= 1.0) return 0.0;
  float t = sqrt(1.0 - (1.0 - c*c) / (eta*eta));
  float rs = (c - eta*t) / (c + eta*t);
  float rp = (eta*c - t) / (eta*c + t);
  return 0.5 * (rs*rs + rp*rp);
}
`;
function check(condition,message) {
  if (!condition) throw new Error('WIP78 House specular: '+message);
}
function one(source,needle,replacement) {
  const parts=source.split(needle);
  check(parts.length===2,'shader anchor mismatch');
  return parts.join(replacement);
}
async function sha(bytes) {
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
}
async function patchShader(T) {
  const stock={setup:T.ShaderChunk.lights_physical_fragment,
    brdf:T.ShaderChunk.lights_physical_pars_fragment,fragment:T.ShaderLib.physical.fragmentShader};
  for(const [key,source] of Object.entries(stock))
    check(await sha(new TextEncoder().encode(source))===SHADERS[key],'unexpected r158 '+key);
  let setup=one(stock.setup,
    'specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;',
    'specularIntensityFactor *= 2.0 * hsLevel(texture2D(specularIntensityMap, vSpecularIntensityMapUv).rgb);');
  setup=one(setup,'#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;',`
    float hsRatio = (material.ior - 1.0) / (material.ior + 1.0);
    float hsRootF0 = sqrt(specularIntensityFactor * hsRatio * hsRatio);
    hsEta = (1.0 + hsRootF0) / (1.0 - hsRootF0);
    hsMetalness = metalnessFactor;
    hsMetalF0 = diffuseColor.rgb;
    material.specularF90 = 1.0;
    #ifdef USE_IRIDESCENCE
    material.iridescence = iridescence;`);
  const start=stock.brdf.indexOf('vec3 BRDF_GGX( ');
  check(start>=0,'missing base direct GGX');
  // Leave the separate clearcoat BRDF and the standard metallic term as authored.
  const brdf=stock.brdf.slice(0,start)+one(stock.brdf.slice(start),
    'vec3 F = F_Schlick( f0, f90, dotVH );',`
    vec3 F = mix(vec3(hsDielectric(dotVH, hsEta)),
      F_Schlick(hsMetalF0, 1.0, dotVH), hsMetalness);`);
  const fragment=one(one(stock.fragment,
    '#include <lights_physical_pars_fragment>',inputsAndFresnel+brdf),
    '#include <lights_physical_fragment>',setup);
  return {stock:stock.fragment,fragment};
}

export async function mountHousePreviewSpecular(T,gltf) {
  check(T.REVISION==='158','expected Three r158');
  const {parser}=gltf,j=parser.json;
  const n=j.nodes[925],mesh=j.meshes[921],p=mesh?.primitives?.[0],m=j.materials[8];
  check(n?.name===NODE && n.mesh===921 && j.nodes.filter(o=>o.name===NODE).length===1 &&
    mesh?.name==='HS | Brick projection | 2 triangles' && mesh.primitives.length===1 &&
    p.material===8 && j.accessors[p.indices].count===6 && j.accessors[p.attributes.POSITION].count===4 &&
    j.meshes.filter(o=>o.primitives.some(q=>q.material===8)).length===1 &&
    m?.name===MATERIAL && m.extensions.KHR_materials_ior.ior===1.4500000476837158,
    'receiver/material ownership changed');
  const info=m.extensions.KHR_materials_specular;
  check(info.specularTexture.index===25 && (info.specularTexture.texCoord??0)===0 &&
    !info.specularTexture.extensions && info.specularFactor===undefined &&
    info.specularColorFactor===undefined && info.specularColorTexture===undefined,
    'signed specular route changed');
  const entry=j.textures[25], imageIndex=entry.extensions?.EXT_texture_webp?.source ?? entry.source;
  const image=j.images[imageIndex];
  const sourceView=p.extensions.KHR_draco_mesh_compression.bufferView;
  check(image?.mimeType==='image/webp' && image.bufferView!==undefined,'signed RGB WebP required');
  // Draco transfers its cached bufferView. Read the intact parent buffer instead.
  async function fromParent(index) {
    const view=j.bufferViews[index];
    const buffer=await parser.getDependency('buffer',view.buffer);
    return new Uint8Array(buffer,view.byteOffset??0,view.byteLength);
  }
  const [specularBytes,geometryBytes,owner,shader]=await Promise.all([
    fromParent(image.bufferView),fromParent(sourceView),
    parser.getDependency('node',925),patchShader(T),
  ]);
  check(await sha(specularBytes)===MAP_SHA && await sha(geometryBytes)===DRACO_SHA,
    'signed texture or geometry data changed');
  const mat=owner.material,geo=owner.geometry;
  check(owner.isMesh && !owner.isInstancedMesh && geo.index.count===6 && geo.attributes.uv.count===4 &&
    mat?.isMeshPhysicalMaterial && mat.name===MATERIAL && mat.ior===1.4500000476837158 &&
    mat.specularIntensity===1 && mat.specularColor.equals(new T.Color(1,1,1)) &&
    !mat.specularColorMap && !mat.iridescence && !mat.transmission && !!mat.map &&
    !!mat.normalMap && !!mat.roughnessMap && mat.roughnessMap===mat.metalnessMap &&
    !!mat.clearcoatMap && !!mat.clearcoatRoughnessMap && mat.onBeforeCompile===T.Material.prototype.onBeforeCompile,
    'decoded backing/material is not in the stock state');
  const spec=mat.specularIntensityMap;
  check(spec?.isTexture && spec.channel===0 && spec.colorSpace===T.NoColorSpace && !spec.flipY &&
    spec.image.width===1024 && spec.image.height===662 && spec.matrix.equals(new T.Matrix3()),
    'unexpected signed RGB sampler');
  const candidate=mat.clone();
  candidate.onBeforeCompile=compiled=>{
    check(compiled.fragmentShader===shader.stock,'unexpected physical fragment');
    compiled.fragmentShader=shader.fragment;
  };
  candidate.customProgramCacheKey=()=> 'wip78-house-signed-rgb-specular-r158';
  owner.material=candidate;
  let disposed=false;
  return Object.freeze({
    dispose() {
      if(disposed)return;
      check(owner.material===candidate && owner.geometry===geo,'receiver changed during preview');
      owner.material=mat;
      candidate.dispose();
      disposed=true;
    },
    status() {return {active:!disposed,node:925,mesh:921,primitive:0,material:8,sourceTexture:25};},
  });
}



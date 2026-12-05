export const STOCK_DRIVEWAY_SHA256='4ed8086fd426cae2e5b57349367459b77a5b5ccfbc901b2514fef65d85f63534';
export const DRIVEWAY_BORDER_NAME='SourceBorderSideReturns';
const SOURCE_CONTOUR=[[-.49999984,-.22116711],[.49999987,-.16688943],[.49999993,.22116553],[-.49999984,.22116553]];
const FRONT_Z=.02749649;
const PROFILE_TOL=5e-5;
function assert(ok,why){if(!ok)throw new Error('Driveway stock border rejected: '+why);}
export function attachDrivewayExteriorBorder({THREE,modelRoot,verifiedAssetSha256}){
 assert(verifiedAssetSha256===STOCK_DRIVEWAY_SHA256,'unverified exact response');
 assert(modelRoot?.isObject3D&&!modelRoot.getObjectByName(DRIVEWAY_BORDER_NAME),'model absent or already mounted');
 const back=[],atlas=[];
 modelRoot.traverse(o=>{
  if(!o.isMesh)return;
  if(['mobile_3 | DRIVEWAY WALL','mobile_3_|_DRIVEWAY_WALL','mobile_3__DRIVEWAY_WALL'].includes(o.name))back.push(o);
  if(!Array.isArray(o.material)&&o.material?.name==='Driveway_Mobile_Atlas'){
    let p=o;while(p&&p!==modelRoot&&!p.name.startsWith('Polished_Static_Fittings'))p=p.parent;
    if(p&&p!==modelRoot)atlas.push(o);
  }
 });
 assert(back.length===1&&atlas.length===1,'authored receiver or donor ambiguous');
 const B=back[0], S=atlas[0];assert(S.geometry.attributes.uv&&S.material.map,'atlas UV0 missing');
 modelRoot.updateWorldMatrix(true,true);
 const inv=modelRoot.matrixWorld.clone().invert(),t=new THREE.Vector3(),X=new THREE.Matrix4();
 X.multiplyMatrices(inv,B.matrixWorld);
 let backZ=Infinity,left=Infinity,right=-Infinity;
 let attr=B.geometry.attributes.position;
 for(let i=0;i<attr.count;i++){t.fromBufferAttribute(attr,i).applyMatrix4(X);backZ=Math.min(backZ,t.z);left=Math.min(left,t.x);right=Math.max(right,t.x);}
 assert(Math.abs(left+.5)<=.001&&Math.abs(right-.5)<=.001&&backZ<0&&backZ>-.02,'receiver bounds');
 X.multiplyMatrices(inv,S.matrixWorld);attr=S.geometry.attributes.position;const uv=S.geometry.attributes.uv,samples=[];
 for(let i=0;i<attr.count;i++){
  t.fromBufferAttribute(attr,i).applyMatrix4(X);if(Math.abs(t.z-FRONT_Z)>PROFILE_TOL)continue;
  const diagonal=.05427769574053177*(t.x+.49999984)-.22116711;
  if(Math.min(Math.abs(t.x+.49999984),Math.abs(t.x-.49999993),Math.abs(t.y-.22116553),Math.abs(t.y-diagonal))>PROFILE_TOL)continue;
  samples.push([t.x,t.y,uv.getX(i),uv.getY(i)]);
 }
 assert(samples.length>=8,'known source atlas UV samples absent');
 const p=[],u=[],f=[],sides=[];
 for(let side=0;side<4;side++){
  const a=SOURCE_CONTOUR[side],b=SOURCE_CONTOUR[(side+1)%4],offset=p.length/3;let maxDistance=0;
  for(let i=0;i<=32;i++){
   const h=i/32,x=a[0]+(b[0]-a[0])*h,y=a[1]+(b[1]-a[1])*h;
   let best=samples[0],distance=Infinity;
   for(const d of samples){const L=(d[0]-x)**2+(d[1]-y)**2;if(L<distance){distance=L;best=d;}}
   maxDistance=Math.max(maxDistance,Math.sqrt(distance));p.push(x,y,FRONT_Z,x,y,backZ);u.push(best[2],best[3],best[2],best[3]);
   if(i<32){const k=offset+2*i;f.push(k,k+1,k+2,k+2,k+1,k+3);}
  }
  sides.push({side:['skew-bottom','right','top','left'][side],maxNearestAtlasDonorModelDistance:maxDistance});
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));geometry.setIndex(f);geometry.computeVertexNormals();geometry.computeBoundingBox();geometry.computeBoundingSphere();
 const material=S.material.clone();material.name='Source_Border_Return_Atlas';material.normalMap=null;material.aoMap=null;material.vertexColors=false;material.side=THREE.DoubleSide;
 const object3D=new THREE.Mesh(geometry,material);object3D.name=DRIVEWAY_BORDER_NAME;object3D.userData.source_border=['Boundary.040','Boundary.049'];object3D.userData.source_supported_extension=true;
 modelRoot.add(object3D);
 let live=true;return {object3D,stats:{frontZ:FRONT_Z,backZ,sourceContour:SOURCE_CONTOUR.map(x=>x.slice()),triangles:f.length/3,expectedDraws:1,samples:samples.length,sides},remove(){if(!live)return;live=false;object3D.removeFromParent();geometry.dispose();material.dispose();}};
}

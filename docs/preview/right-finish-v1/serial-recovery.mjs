export function armRightSerialImages(loader,signal){
 if(!loader?.register||!signal)throw Error('Right serial image preflight');
 let t=Promise.resolve(),first=null,decoded=0,inFlight=0,peak=0;
 loader.register(parser=>({name:'KZ_RIGHT_PRIVATE_SERIAL_IMAGES',
 beforeRoot(){
  const load=parser.loadImageSource.bind(parser),pending=new Map();
  parser.loadImageSource=(id,...args)=>{
   if(pending.has(id))return pending.get(id).then(x=>x.clone());
   const p=t.then(async()=>{
    if(first||signal.aborted)throw first??Error('Right resource verification cancelled');
    inFlight++;peak=Math.max(peak,inFlight);
    let stop;
    const cancel=new Promise((_,r)=>{stop=()=>r(Error('Right image verification cancelled'));signal.addEventListener('abort',stop,{once:true})});
    try{
     const x=await Promise.race([load(id,...args),cancel]);
     if(!x?.isTexture||!x.image?.width||!x.image?.height)throw Error('Missing decoded texture source '+id);
     decoded++;return x;
    }catch(e){first=e;throw e}
    finally{inFlight--;signal.removeEventListener('abort',stop);}
   });
   pending.set(id,p);t=p.catch(()=>{});return p;
  };
 },async afterRoot(){await t;if(first)throw first;}
 }));
 return {getReceipt(){if(first||signal.aborted||inFlight)throw first??Error('Right image gate pending');return {decoded,peakActive:peak};}};
}

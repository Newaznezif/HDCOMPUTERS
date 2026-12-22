// Best-effort per-instance protection. A shared gateway limit is still needed for distributed traffic.
export function createRateLimiter(limit:number,windowMs:number,maxKeys=10000){
  const entries=new Map<string,{count:number;reset:number}>();
  return (key:string,now=Date.now())=>{
    const current=entries.get(key);
    if(current&&current.reset>now){if(current.count>=limit)return false;current.count++;return true;}
    if(entries.size>=maxKeys){
      for(const [k,v] of entries){if(v.reset<=now)entries.delete(k);}
      if(entries.size>=maxKeys&&!entries.has(key))return false;
    }
    entries.set(key,{count:1,reset:now+windowMs});return true;
  };
}

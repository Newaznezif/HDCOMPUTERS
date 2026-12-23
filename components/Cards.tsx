import Link from "next/link";
import {type Product,type Settings,priceText,availability,productTitle} from "@/lib/types";
import {imageUrl} from "@/lib/db";
import {CompareButton} from "./Compare";
import Icon from "./Icon";
import {shopContact,shopWhatsapp} from "./ShopIdentity";

export function inquiryMessage(p:Product){
  return `Hello HD Computers, I'm interested in the ${productTitle(p)} listed at ${priceText(p)}. Is it available at South Get Plaza 110, Addis Ababa?`;
}
export function inquiryLink(p:Product,s?:Settings){
  const message=inquiryMessage(p);
  const whatsapp=s?shopWhatsapp(s):shopContact.whatsapp;
  return whatsapp+"?text="+encodeURIComponent(message);
}
export function productSpecBadges(p:Product){
  const processor=p.specs.processor||"Not specified";
  const generation=p.specs.generation;
  const cpu= generation&&!processor.toLowerCase().includes(generation.toLowerCase())?`${processor} · ${generation} Gen`:processor;
  const ram=p.specs.ram?(p.specs.ram.replace(/\s*GB/i,"")+"GB RAM"):"RAM not specified";
  const storage=p.specs.storage?`${p.specs.storage.replace(/\s*GB/i,"")}GB ${p.specs.storage_type||"Storage"}`:"Storage not specified";
  const graphics=p.specs.graphics||"";
  const dedicated=/\b(RTX|GTX|Radeon RX|Arc A)\b/i.test(graphics);
  const inches=(p.specs.display||"").match(/([\d.]+)\s*(?:in|inch)/i)?.[1];
  const resolution=p.specs.resolution||"";
  const panel=resolution.includes("1920")?"FHD":resolution.includes("2560")?"QHD":resolution.includes("3840")?"4K":resolution.includes("1366")?"HD":resolution;
  const display=inches?`${inches}″ ${panel}`.trim():p.specs.display||"Display not specified";
  return [
    {label:"CPU",value:cpu},
    {label:"RAM",value:ram},
    {label:"SSD",value:storage},
    {label:dedicated?"GPU":"Display",value:dedicated?graphics.replace("NVIDIA GeForce ",""):display}
  ];
}
export function Photo({path,alt=""}:{path?:string;alt?:string}){
  return <div className="photo">{path?<img src={imageUrl(path)} alt={alt} loading="lazy" decoding="async"/>:<div className="placeholder"><Icon name="image"/> Image not provided</div>}</div>;
}
export function Cards({items,settings}:{items:Product[];settings?:Settings}){
  return items.length?<div className="product-grid">{items.map(p=>{
    const title=productTitle(p),verifiedCondition=!p.demo&&p.condition&&p.condition.toLowerCase()!=="unverified",telegram=settings?.socials.telegram;
    return <article className="product-card" key={p.id}>
      <Link className="card-image-link" href={"/product/"+p.slug} aria-label={"View "+title}><Photo path={p.images[0]?.path} alt={p.images[0]?.alt||title}/></Link>
      <div className="cardbody">
        <div className="card-top"><span className="kicker">{p.brand}</span><span className="badge">{availability(p)}</span></div>
        <h3><Link href={"/product/"+p.slug}>{title}</Link></h3>
        {verifiedCondition&&<span className="condition-badge">{p.condition}</span>}
        <div className="spec-chips spec-grid">{productSpecBadges(p).map(v=><span key={v.label}><small>{v.label}</small><strong>{v.value}</strong></span>)}</div>
        <div className="card-bottom"><div><strong>{priceText(p)}</strong>{p.warranty&&<span className="trust-note"><Icon name="shield" width={13} height={13}/> Warranty: {p.warranty}</span>}</div><Link className="text-link" href={"/product/"+p.slug}>Details <Icon name="arrow" width={16} height={16}/></Link></div>
        <div className="card-actions"><a className="text-link" href={inquiryLink(p,settings)} target="_blank" rel="noreferrer"><Icon name="message" width={17} height={17}/> WhatsApp</a><a className="text-link call-link" href={"tel:"+shopContact.telephone}><Icon name="phone" width={16} height={16}/> Call</a>{telegram&&/^https:\/\//.test(telegram)&&<a className="text-link" href={telegram+(telegram.includes("?")?"&":"?")+"text="+encodeURIComponent(inquiryMessage(p))} target="_blank" rel="noreferrer"><Icon name="send" width={15} height={15}/> Telegram</a>}<CompareButton id={p.id} name={title}/></div>
      </div>
    </article>;
  })}</div>:<div className="empty"><Icon name="search" width={28} height={28}/><h3>No matching computers</h3><p>Adjust your filters or <Link href="/catalogue">view the full catalogue</Link>.</p></div>;
}

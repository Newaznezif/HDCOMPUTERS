import Link from "next/link";
import {type Product,type Settings,priceText,availability} from "@/lib/types";
import {imageUrl,siteUrl} from "@/lib/db";
import {CompareButton} from "./Compare";
import Icon from "./Icon";
import {SaveButton} from "./SavedComputers";
import {shopContact,shopWhatsapp} from "./ShopIdentity";
export function inquiryLink(p:Product,s?:Settings){
  const message="Ask about "+p.name+" ("+p.model+")\n"+siteUrl()+"/product/"+p.slug;
  const whatsapp=s?shopWhatsapp(s):shopContact.whatsapp;
  return whatsapp+"?text="+encodeURIComponent(message);
}
export function Photo({path,alt=""}:{path?:string;alt?:string}){
  return <div className="photo">{path?<img src={imageUrl(path)} alt={alt} loading="lazy" decoding="async"/>:<div className="placeholder"><Icon name="image"/> Image not provided</div>}</div>;
}
export function Cards({items,settings}:{items:Product[];settings?:Settings}){
  return items.length?<div className="product-grid">{items.map(p=><article className="product-card" key={p.id}>
    <Link className="card-image-link" href={"/product/"+p.slug} aria-label={"View "+p.name}><Photo path={p.images[0]?.path} alt={p.images[0]?.alt||p.name}/></Link>
    <div className="cardbody"><div className="card-top"><span className="kicker">{p.brand}</span><span className="badge">{availability(p)}</span></div>
      <h3><Link href={"/product/"+p.slug}>{p.name}</Link></h3><p className="model">{p.model}</p>
      <div className="spec-chips">{[p.specs.processor,p.specs.ram,p.specs.storage].filter(Boolean).map(v=><span key={v}>{v}</span>)}</div>
      <div className="card-bottom"><strong>{priceText(p)}</strong><Link className="text-link" href={"/product/"+p.slug}>Details <Icon name="arrow" width={16} height={16}/></Link></div>
      <div className="card-actions"><a className="text-link" href={inquiryLink(p,settings)}><Icon name="message" width={17} height={17}/> Inquire</a><CompareButton id={p.id} name={p.name}/><SaveButton id={p.id} name={p.name}/></div>
    </div>
  </article>)}</div>:<div className="empty"><Icon name="search" width={28} height={28}/><h3>No matching computers</h3><p>Adjust your filters or <Link href="/catalogue">view the full catalogue</Link>.</p></div>;
}

import Link from "next/link";
import {type Product,type Settings,availability,priceText,label,specKeys} from "@/lib/types";
import {imageUrl,siteUrl} from "@/lib/db";
import {Cards,inquiryLink} from "./Cards";
import {CompareButton} from "./Compare";
import Gallery from "./Gallery";
import QR from "./QR";
import Icon from "./Icon";
import {SaveButton} from "./SavedComputers";

export default function ProductDetail({product:p,products,settings,reviews}:{product:Product;products:Product[];settings:Settings;reviews:Record<string,unknown>[]}){
  const groups:[string,string[]][]=[["Performance",["processor_make","processor","generation","speed","ram","ram_type","graphics"]],["Storage & display",["storage","storage_type","display","resolution","display_type"]],["System & connectivity",["os","ports","wireless","battery","keyboard","weight"]],["Additional details",Object.keys(p.specs).filter(k=>!specKeys.includes(k))]];
  const related=products.filter(x=>x.id!==p.id&&x.category===p.category).slice(0,3);
  return <section className="shell page-section stack">
    <Link href="/catalogue" className="back-link">← Catalogue</Link>
    <div className="product-detail">
      <Gallery name={p.name} images={p.images.map(i=>({src:imageUrl(i.path),alt:i.alt}))}/>
      <div className="detail-summary">
        <div className="kicker">{p.brand} · {p.category}</div><h1>{p.name}</h1><p className="model">{p.model}</p>
        <div className="detail-status"><span className="badge">{availability(p)}</span><span>Condition · {p.condition}</span>{p.warranty&&<span>Warranty · {p.warranty}</span>}</div>
        <div className="detail-price">{priceText(p)}</div>
        <p>{p.description}</p>
        <div className="spec-chips">{[p.specs.processor,p.specs.ram,p.specs.storage,p.specs.graphics].filter(Boolean).map(v=><span key={v}>{v}</span>)}</div>
        <div className="detail-actions"><a className="button" href={inquiryLink(p,settings)}><Icon name="message"/> WhatsApp inquiry</a><CompareButton id={p.id} name={p.name}/><SaveButton id={p.id} name={p.name}/></div>
        <details className="share-details"><summary>Share product</summary><a href={"mailto:?subject="+encodeURIComponent(p.name)+"&body="+encodeURIComponent(siteUrl()+"/product/"+p.slug)}>Share by email</a><QR url={siteUrl()+"/product/"+p.slug}/></details>
      </div>
    </div>
    <section className="spec-panel"><div className="kicker">Technical details</div><h2>Specifications</h2>
      <div className="spec-groups">{groups.filter(([,keys])=>keys.some(k=>p.specs[k])).map(([heading,keys])=><div className="spec-group" key={heading}><h3>{heading}</h3><table><tbody>{keys.filter(k=>p.specs[k]).map(k=><tr key={k}><th scope="row">{label(k)}</th><td>{p.specs[k]}</td></tr>)}</tbody></table></div>)}</div>
      {p.warranty&&<p>Warranty · {p.warranty}</p>}
    </section>
    <section className="spec-panel"><h2>Verified purchase reviews</h2>{reviews.length?reviews.map(r=><div className="panel" key={String(r.id)}>{String(r.rating)}/5 · Verified purchase<p>{String(r.body)}</p></div>):<p className="muted">No approved reviews yet.</p>}</section>
    {!!related.length&&<section className="stack"><h2>Similar computers</h2><Cards items={related} settings={settings}/></section>}
  </section>;
}

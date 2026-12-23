import Link from "next/link";
import {type Product,type Settings,availability,priceText,label,specKeys,productTitle} from "@/lib/types";
import {imageUrl,siteUrl} from "@/lib/db";
import {Cards,inquiryLink,inquiryMessage,productSpecBadges} from "./Cards";
import {CompareButton} from "./Compare";
import Gallery from "./Gallery";
import QR from "./QR";
import Icon from "./Icon";
import {shopContact} from "./ShopIdentity";

export default function ProductDetail({product:p,products,settings,reviews}:{product:Product;products:Product[];settings:Settings;reviews:Record<string,unknown>[]}){
  const title=productTitle(p);
  const groups:[string,string[]][]=[["Performance",["processor_make","processor","generation","speed","ram","ram_type","graphics"]],["Storage & display",["storage","storage_type","display","resolution","display_type"]],["System & connectivity",["os","ports","wireless","battery","keyboard","weight"]],["Additional details",Object.keys(p.specs).filter(k=>!specKeys.includes(k))]];
  const related=products.filter(x=>x.id!==p.id&&x.category===p.category).slice(0,3);
  const telegram=settings.socials.telegram;
  const verifiedCondition=!p.demo&&p.condition&&p.condition.toLowerCase()!=="unverified";
  return <section className="shell page-section stack">
    <Link href="/catalogue" className="back-link">← Catalogue</Link>
    <div className="product-detail">
      <Gallery name={title} images={p.images.map(i=>({src:imageUrl(i.path),alt:i.alt}))}/>
      <div className="detail-summary">
        <div className="kicker">{p.brand} · {p.category}</div><h1>{title}</h1>
        <div className="detail-status"><span className="badge">{availability(p)}</span>{verifiedCondition&&<span className="condition-badge">{p.condition}</span>}{p.warranty&&<span className="trust-note"><Icon name="shield" width={14} height={14}/> Warranty: {p.warranty}</span>}</div>
        <div className="detail-price">{priceText(p)}</div>
        <p>{p.description}</p>
        <div className="spec-chips spec-grid">{productSpecBadges(p).map(v=><span key={v.label}><small>{v.label}</small><strong>{v.value}</strong></span>)}</div>
        <div className="detail-actions">
          <a className="button" href={inquiryLink(p,settings)} target="_blank" rel="noreferrer"><Icon name="message"/> WhatsApp inquiry</a>
          <a className="button secondary" href={"tel:"+shopContact.telephone}><Icon name="phone"/> Call shop</a>
          {telegram&&/^https:\/\//.test(telegram)&&<a className="button secondary" href={telegram+(telegram.includes("?")?"&":"?")+"text="+encodeURIComponent(inquiryMessage(p))} target="_blank" rel="noreferrer"><Icon name="send"/> Telegram</a>}
          <CompareButton id={p.id} name={title}/>
        </div>
        <details className="share-details"><summary>Share product</summary><a href={"mailto:?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(siteUrl()+"/product/"+p.slug)}>Share by email</a><QR url={siteUrl()+"/product/"+p.slug}/></details>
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

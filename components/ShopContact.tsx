import Link from "next/link";
import {type Product,type Settings} from "@/lib/types";
import {imageUrl,siteUrl} from "@/lib/db";
import MapLoader from "./MapLoader";
import Icon from "./Icon";
export default function ShopContact({settings:s,products,product,location}:{settings:Settings;products:Product[];product?:string;location:boolean}){
  const p=products.find(x=>x.slug===product);
  const directions="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s.address);
  return <section className="shell page-section stack">
    <div className="page-heading"><div className="kicker">HD Computers · Visit & contact</div><h1>{location?"Visit the shop":"Contact HD Computers"}</h1><p>{location?"Find the physical shop in Bole, Addis Ababa.":"Ask about a computer or get directions to the shop."}</p></div>
    <div className="contact-layout"><div className="contact-card shop-address"><div className="category-icon"><Icon name="pin"/></div><div className="kicker">Physical shop</div><h2>{s.name}</h2><p>{s.address}</p>
      <a className="button" href={directions}><Icon name="diagonal"/> Open directions</a>{s.hours&&<p>Opening hours · {s.hours}</p>}{s.about&&<p>{s.about}</p>}
    </div><div className="contact-card"><div className="category-icon"><Icon name="message"/></div><h2>{p?"Product inquiry":"Contact options"}</h2>
      {p&&<p>Ask the shop about <Link href={"/product/"+p.slug}>{p.name}</Link>.</p>}
      {s.phone&&<a className="button secondary" href={"tel:"+s.phone}>Call {s.phone}</a>}
      {s.whatsapp&&<a className="button secondary" href={"https://wa.me/"+s.whatsapp+(p?"?text="+encodeURIComponent("Ask about "+p.name+"\n"+siteUrl()+"/product/"+p.slug):"")}>WhatsApp</a>}
      {s.email&&<a className="button secondary" href={"mailto:"+s.email}>{s.email}</a>}
      {Object.entries(s.socials).filter(([,v])=>/^https:\/\//.test(v)).map(([k,v])=><a className="text-link" key={k} href={v}>{k}</a>)}
      {!s.phone&&!s.whatsapp&&!s.email&&!Object.keys(s.socials).length&&<p>Visit the shop to make an in-person inquiry.</p>}
      <Link className="text-link" href="/catalogue">Browse computers <Icon name="arrow"/></Link>
    </div></div>
    {s.latitude!=null&&s.longitude!=null&&<MapLoader lat={s.latitude} lng={s.longitude} name={s.name}/>}
    {!!s.photos.length&&<div className="thumbs">{s.photos.map(p=><img key={p} src={imageUrl(p)} alt="Shop photograph"/>)}</div>}
  </section>;
}

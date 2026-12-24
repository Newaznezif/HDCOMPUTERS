import Link from "next/link";
import {type Product,type Settings,productTitle} from "@/lib/types";
import Icon from "./Icon";
import {shopAddress,shopContact,shopPhone,shopWhatsapp} from "./ShopIdentity";
import {inquiryMessage} from "./Cards";
export default function ShopContact({settings:s,products,product,location}:{settings:Settings;products:Product[];product?:string;location:boolean}){
  const p=products.find(x=>x.slug===product);
  const address=shopAddress(s),phone=shopPhone(s);
  const directions="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address);
  const mapEmbed="https://www.google.com/maps?q="+encodeURIComponent(address)+"&output=embed";
  const whatsapp=shopWhatsapp(s)+(p?"?text="+encodeURIComponent(inquiryMessage(p)):"");
  const telegram=s.socials.telegram;
  return <section className="shell page-section stack visit-page">
    <div className="page-heading"><div className="kicker">HD Computers · Addis Ababa</div><h1>{location?"Visit HD Computers":"Talk to our team"}</h1><p>{location?"Find our shop, check the opening hours and get directions.":"Ask about a computer, confirm availability or plan a visit."}</p></div>
    <div className="visit-layout">
      <div className="visit-details">
        <div className="visit-detail-card visit-address-card">
          <div className="category-icon"><Icon name="pin"/></div><div className="kicker">Our shop</div><h2>HD Computers</h2>
          <address>{address}</address>
          <div className="visit-hours"><Icon name="clock" width={17} height={17}/><span><strong>Opening hours</strong><br/>Mon–Sat, 8:30 AM – 6:30 PM</span></div>
          <a className="button" href={directions} target="_blank" rel="noreferrer"><Icon name="diagonal"/> Get directions</a>
        </div>
        <div className="visit-detail-card">
          <div className="kicker">Contact directly</div><h2>How can we help?</h2>
          {p&&<p>Ask about <strong>{productTitle(p)}</strong> at {p.price_confirmed===false?"our current listed price":new Intl.NumberFormat("en-ET").format(p.price)+" ETB"}.</p>}
          <a className="contact-method" href={"tel:"+shopContact.telephone}><span className="contact-method-icon"><Icon name="phone"/></span><span><strong>Call the shop</strong><small>{phone}</small></span><Icon name="diagonal"/></a>
          <a className="contact-method whatsapp-method" href={whatsapp} target="_blank" rel="noreferrer"><span className="contact-method-icon"><Icon name="message"/></span><span><strong>WhatsApp</strong><small>Send a direct inquiry</small></span><Icon name="diagonal"/></a>
          {telegram&&/^https:\/\//.test(telegram)&&<a className="contact-method" href={telegram+(p?(telegram.includes("?")?"&":"?")+"text="+encodeURIComponent(inquiryMessage(p)):"")} target="_blank" rel="noreferrer"><span className="contact-method-icon"><Icon name="send"/></span><span><strong>Telegram</strong><small>Message HD Computers</small></span><Icon name="diagonal"/></a>}
          {s.email&&<a className="contact-method" href={"mailto:"+s.email}><span className="contact-method-icon"><Icon name="message"/></span><span><strong>Email</strong><small>{s.email}</small></span><Icon name="diagonal"/></a>}
          <Link className="text-link" href="/catalogue">Browse computers <Icon name="arrow"/></Link>
        </div>
      </div>
      <div className="visit-map-wrap"><div className="visit-map-heading"><div><div className="kicker">Find us</div><h2>South Get Plaza 110</h2></div><span>Addis Ababa, Ethiopia</span></div>
        <iframe className="visit-map" src={mapEmbed} title="Map showing HD Computers at South Get Plaza 110, Addis Ababa" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
        <p className="map-caption">Map results use the shop&apos;s written address. Use the directions link to confirm the exact entrance and floor before travelling.</p>
      </div>
    </div>
  </section>;
}

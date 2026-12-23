import Link from "next/link";
import {type Product,type Settings,productTitle} from "@/lib/types";
import {Cards} from "./Cards";
import Icon,{type IconName} from "./Icon";
import {shopAddress} from "./ShopIdentity";
import {imageUrl} from "@/lib/db";
import HeroSearch from "./HeroSearch";

const categories:{name:string;icon:IconName;caption:string}[]=[
  {name:"Business laptops",icon:"business",caption:"Office & travel"},
  {name:"Student laptops",icon:"study",caption:"Study & everyday"},
  {name:"Gaming computers",icon:"game",caption:"Gaming & graphics"},
  {name:"Desktop computers",icon:"desktop",caption:"At your desk"},
  {name:"Workstations",icon:"workstation",caption:"Technical work"}
];
export default function Storefront({products,settings}:{products:Product[];settings:Settings}){
  const lineup=[
    {label:"Business",product:products.find(p=>p.category.toLowerCase().includes("business"))},
    {label:"Study",product:products.find(p=>p.category.toLowerCase().includes("student"))},
    {label:"Gaming",product:products.find(p=>p.category.toLowerCase().includes("gaming"))}
  ];
  return <>
    <section className="home-hero"><div className="shell hero-layout">
      <div className="hero-copy">
        <div className="kicker"><span className="kicker-line"/> Computer retail · Addis Ababa</div>
        <h1>Find your next computer. <em>Make it count.</em></h1>
        <p>Business laptops, student essentials and gaming performance. Explore the range, compare the details and talk directly with HD Computers.</p>
        <HeroSearch products={products}/>
        <div className="hero-actions"><Link className="button" href="/catalogue">Explore computers <Icon name="arrow"/></Link><Link className="button secondary" href="/contact">Contact the shop</Link></div>
        <Link className="hero-location" href="/location"><Icon name="pin" width={17} height={17}/> Visit HD Computers in Addis Ababa <Icon name="diagonal" width={14} height={14}/></Link>
      </div>
      <div className="hero-stage hero-lineup" aria-label="Explore business, student and gaming computers">
        <div className="lineup-heading"><span className="kicker">Built around what you do</span><span className="lineup-count">01 — 03</span></div>
        <div className="lineup-grid">{lineup.map(({label,product},i)=><Link className={"lineup-item lineup-item-"+i} href={product?"/product/"+product.slug:"/catalogue"} key={label}>
          {product?.images[0]?.path?<img src={imageUrl(product.images[0].path)} alt={productTitle(product)} fetchPriority={i===0?"high":"auto"}/>:<div className="lineup-fallback"><Icon name={i===0?"business":i===1?"study":"game"} width={42} height={42}/></div>}
          <span>{label}<Icon name="diagonal" width={14} height={14}/></span>
        </Link>)}</div>
        <div className="lineup-footer"><span>HD COMPUTERS</span><span>WORK · LEARN · PLAY</span></div>
      </div>
    </div></section>
    <section className="home-proofbar" aria-label="Shop with HD Computers"><div className="shell home-proofbar-inner">
      <div className="home-proof-item"><span className="home-proof-icon"><Icon name="search" width={19} height={19}/></span><span>Explore the range<small>Find a computer for your needs</small></span></div>
      <div className="home-proof-item"><span className="home-proof-icon"><Icon name="compare" width={19} height={19}/></span><span>Compare specifications<small>Check the details side by side</small></span></div>
      <div className="home-proof-item"><span className="home-proof-icon"><Icon name="message" width={19} height={19}/></span><span>Talk to the shop<small>Ask about price and availability</small></span></div>
    </div></section>
    <section className="shell home-section">
      <div className="section-heading"><div className="kicker">Browse by use</div><h2>Find your category</h2></div>
      <div className="category-grid">{categories.map(({name,icon,caption})=><Link className="category-tile" href={"/catalogue?category="+encodeURIComponent(name)} key={name}>
        <div className="category-icon"><Icon name={icon} width={25} height={25}/></div>
        <strong>{name}</strong><span>{caption}</span><Icon className="category-arrow" name="diagonal" width={16} height={16}/>
      </Link>)}</div>
    </section>
    <section className="feature-band"><div className="shell home-section">
      <div className="section-heading split"><div><div className="kicker">Explore the range</div><h2>Featured computers</h2></div><Link className="text-link" href="/catalogue">View catalogue <Icon name="arrow"/></Link></div>
      <Cards items={products.filter(p=>p.featured).slice(0,6)} settings={settings}/>
    </div></section>
    <section className="shell home-section">
      <div className="section-heading"><div className="kicker">Customer support</div><h2>Make a confident choice</h2></div>
      <div className="value-grid">{([["laptop","Find the right fit","Explore computers for work, study, creative projects and play."],["chip","Compare the details","Review processors, memory, storage, graphics and displays side by side."],["message","Talk to the shop","Ask about a specific model, its price and current availability."]] as const).map(([icon,h,p])=><div key={h}><div className="category-icon"><Icon name={icon}/></div><h3>{h}</h3><p>{p}</p></div>)}</div>
    </section>
    <section className="shell home-section"><div className="visit-panel"><div className="visit-icon"><Icon name="pin" width={28} height={28}/></div><div><div className="kicker">Visit HD Computers</div><h2>See us in Addis Ababa</h2><p>{shopAddress(settings)}</p></div><Link className="button" href="/location">Shop details & directions <Icon name="arrow"/></Link></div></section>
    <section className="final-cta"><div className="shell split"><div><h2>Found a computer you like?</h2><p>Ask about the exact model and current availability.</p></div><Link className="button" href="/contact">Contact the shop <Icon name="arrow"/></Link></div></section>
  </>;
}

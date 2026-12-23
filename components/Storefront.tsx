import Link from "next/link";
import {type Product,type Settings} from "@/lib/types";
import {Cards} from "./Cards";
import Icon,{type IconName} from "./Icon";

const categories:{name:string;icon:IconName;caption:string}[]=[
  {name:"Business laptops",icon:"business",caption:"Office & travel"},
  {name:"Student laptops",icon:"study",caption:"Study & everyday"},
  {name:"Gaming computers",icon:"game",caption:"Gaming & graphics"},
  {name:"Desktop computers",icon:"desktop",caption:"At your desk"},
  {name:"Workstations",icon:"workstation",caption:"Technical work"}
];
export default function Storefront({products,settings}:{products:Product[];settings:Settings}){
  return <>
    <section className="home-hero"><div className="shell hero-layout">
      <div className="hero-copy">
        <div className="kicker"><span className="kicker-line"/> Computer retail <span className="hero-kicker-divider">/</span> Addis Ababa</div>
        <h1>The right computer.<br/><em>A smarter way forward.</em></h1>
        <p>Discover laptops, desktops and workstations for your work, education and everyday ambitions. Compare specifications and find the right machine with HD Computers.</p>
        <div className="hero-actions">
          <Link className="button" href="/catalogue">Explore computers <Icon name="arrow"/></Link>
          <Link className="button secondary" href="/contact">Talk to our team</Link>
        </div>
        <div className="hero-proof" aria-label="What you can do at HD Computers">
          <span><Icon name="laptop" width={16} height={16}/> Explore computers</span>
          <span><Icon name="sliders" width={16} height={16}/> Compare specifications</span>
        </div>
        <Link className="hero-location" href="/location"><Icon name="pin" width={17} height={17}/> Find our store in Addis Ababa <Icon name="diagonal" width={14} height={14}/></Link>
      </div>
      <div className="hero-stage">
        <div className="hero-visual-label"><span className="hero-visual-dot"/> EXPLORE THE COLLECTION</div>
        <div className="stage-image"><img src="/catalogue/hero-air.webp" alt="Representative product photograph of an Apple MacBook Air" fetchPriority="high"/></div>
        <div className="stage-caption">
          <div><span className="kicker">A closer look</span><strong>Apple MacBook Air</strong><small>Representative photography · Model availability not implied</small></div>
          {products.some(p=>p.slug==="macbook-air")&&<Link href="/product/macbook-air" aria-label="View MacBook Air details"><Icon name="diagonal"/></Link>}
        </div>
        <div className="hero-visual-index" aria-hidden="true">HD <span>COMPUTERS</span></div>
      </div>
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
      <p className="sample-note">Starter listings are illustrative configurations. Condition and availability remain unverified.</p>
      <Cards items={products.filter(p=>p.featured).slice(0,6)} settings={settings}/>
    </div></section>
    <section className="shell home-section">
      <div className="section-heading"><div className="kicker">Customer support</div><h2>Here to help you choose</h2></div>
      <div className="value-grid">{([["laptop","Selection guidance","Discuss computers suited to your work, study or creative needs."],["chip","Specification support","Ask about processors, memory, storage and graphics."],["message","Direct inquiries","Speak with the shop about individual computers and in-person options."]] as const).map(([icon,h,p])=><div key={h}><div className="category-icon"><Icon name={icon}/></div><h3>{h}</h3><p>{p}</p></div>)}</div>
    </section>
    <section className="shell home-section"><div className="visit-panel"><div className="visit-icon"><Icon name="pin" width={28} height={28}/></div><div><div className="kicker">Visit the physical shop</div><h2>{settings.name}</h2><p>{settings.address}</p></div><Link className="button" href="/location">Location & directions <Icon name="arrow"/></Link></div></section>
    <section className="final-cta"><div className="shell split"><div><h2>Need help choosing?</h2><p>Ask the shop about a computer or explore the catalogue.</p></div><Link className="button" href="/contact">Contact the shop <Icon name="arrow"/></Link></div></section>
  </>;
}

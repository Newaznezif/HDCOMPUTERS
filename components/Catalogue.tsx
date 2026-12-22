import Link from "next/link";
import {type Product,type Settings,specKeys,label,filterProducts} from "@/lib/types";
import {Cards} from "./Cards";
import Icon from "./Icon";
import FilterPanel from "./FilterPanel";

export default function Catalogue({products,settings,query:q}:{products:Product[];settings:Settings;query:Record<string,string>}){
  const keys=["brand","category","kind","condition",...specKeys.filter(k=>["processor_make","processor","generation","ram","storage","storage_type","graphics","display"].includes(k))];
  const values=(k:string)=>[...new Set(products.map(p=>specKeys.includes(k)?p.specs[k]:String(p[k as keyof Product]||"")))].filter(Boolean).sort();
  const select=(k:string)=><label key={k}>{label(k)}<select name={k} defaultValue={q[k]||""}><option value="">All {label(k).toLowerCase()}</option>{values(k).map(v=><option key={v}>{v}</option>)}</select></label>;
  const advanced=keys.filter(k=>!["brand","category"].includes(k)&&values(k).length);
  const active=Object.entries(q).filter(([k,v])=>v&&!["q","sort"].includes(k));
  const remove=(key:string)=>{const params=new URLSearchParams(q);params.delete(key);return "/catalogue"+(params.size?"?"+params.toString():"")};
  const found=filterProducts(products,q);
  return <section className="shell page-section catalogue-page">
    <div className="page-heading"><div className="kicker">Computer collection</div><h1>Computer catalogue</h1><p>Browse the collection and compare specifications.</p></div>
    <form className="catalogue-layout" id="search">
      <div className="catalogue-toolbar">
        <div className="search-field"><Icon name="search"/><input name="q" aria-label="Search computers by brand, model or processor" placeholder="Search brand, model or processor" defaultValue={q.q||""}/><button>Search</button></div>
        <label className="sort-field">Sort by<select name="sort" defaultValue={q.sort||"new"}><option value="new">Newest</option><option value="name">Name</option><option value="price-low">Price low to high</option><option value="price-high">Price high to low</option></select></label>
      </div>
      <FilterPanel active={active.length}>
        {["category","brand"].filter(k=>values(k).length).map(select)}
        <details className="advanced-filters" open={advanced.some(k=>!!q[k])||!!q.min||!!q.max||!!q.availability||undefined}>
          <summary>Technical filters</summary><div className="filter-fields expanded">{advanced.map(select)}
            {products.some(p=>!p.demo)&&<label>Availability<select name="availability" defaultValue={q.availability||""}><option value="">All</option>{["Available","Reserved","Out of stock"].map(v=><option key={v}>{v}</option>)}</select></label>}
            {products.some(p=>p.price_confirmed!==false)&&["min","max"].map(k=><label key={k}>{k==="min"?"Minimum":"Maximum"} price (ETB)<input name={k} type="number" min="0" defaultValue={q[k]}/></label>)}
          </div>
        </details>
        <div className="filter-actions"><button>Apply filters</button><Link href="/catalogue">Clear filters</Link></div>
      </FilterPanel>
      <div className="catalogue-results">
        <div className="results-heading"><h2>Computers</h2><span role="status">{found.length} {found.length===1?"result":"results"}</span></div>
        {!!active.length&&<div className="active-filters">{active.map(([k,v])=><Link key={k} href={remove(k)} aria-label={`Remove ${label(k)} filter: ${v}`}>{v} ×</Link>)}</div>}
        <Cards items={found} settings={settings}/>
      </div>
    </form>
  </section>;
}

import Link from "next/link";
import {type Product,type Settings,specKeys,label,filterProducts} from "@/lib/types";
import {Cards} from "./Cards";
import Icon from "./Icon";

export default function Catalogue({products,settings,query:q}:{products:Product[];settings:Settings;query:Record<string,string>}){
  const keys=["brand","category","kind","condition",...specKeys.filter(k=>["processor_make","processor","generation","ram","storage","storage_type","graphics","display"].includes(k))];
  const values=(k:string)=>[...new Set(products.map(p=>specKeys.includes(k)?p.specs[k]:String(p[k as keyof Product]||"")))].filter(Boolean).sort();
  const select=(k:string)=><label key={k}>{label(k)}<select name={k} defaultValue={q[k]||""}><option value="">All {label(k).toLowerCase()}</option>{values(k).map(v=><option key={v}>{v}</option>)}</select></label>;
  const advanced=keys.filter(k=>!["brand","category"].includes(k)&&values(k).length);
  const found=filterProducts(products,q);
  return <section className="shell page-section stack">
    <div className="page-heading"><div className="kicker">Computer collection</div><h1>Computer catalogue</h1><p>Search and compare specifications across the starter catalogue.</p></div>
    <form className="catalogue-tools" id="search">
      <div className="search-field"><Icon name="search"/><input name="q" aria-label="Search computers by brand, model or processor" placeholder="Search computers" defaultValue={q.q||""}/><button>Search</button></div>
      <div className="filter-row">{["category","brand"].filter(k=>values(k).length).map(select)}
        <label>Sort by<select name="sort" defaultValue={q.sort||"new"}><option value="new">Newest</option><option value="name">Name</option><option value="price-low">Price low to high</option><option value="price-high">Price high to low</option></select></label>
      </div>
      <details className="advanced-filters" open={advanced.some(k=>!!q[k])||!!q.min||!!q.max||!!q.availability||undefined}>
        <summary><Icon name="sliders"/> More filters</summary>
        <div className="fields">{advanced.map(select)}
          {products.some(p=>!p.demo)&&<label>Availability<select name="availability" defaultValue={q.availability||""}><option value="">All</option>{["Available","Reserved","Out of stock"].map(v=><option key={v}>{v}</option>)}</select></label>}
          {products.some(p=>p.price_confirmed!==false)&&["min","max"].map(k=><label key={k}>{k==="min"?"Minimum":"Maximum"} price<input name={k} type="number" min="0" defaultValue={q[k]}/></label>)}
        </div>
      </details>
      <div className="filter-actions"><button className="secondary">Apply filters</button><Link href="/catalogue">Clear filters</Link></div>
    </form>
    <div className="results-heading"><h2>Computers</h2><span role="status">{found.length} {found.length===1?"result":"results"}</span></div>
    <Cards items={found} settings={settings}/>
  </section>;
}

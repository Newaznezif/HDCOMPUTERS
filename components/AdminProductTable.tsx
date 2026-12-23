"use client";
import {useState} from "react";
import Link from "next/link";
import {type Product,availability,priceText} from "@/lib/types";
export default function AdminProductTable({products}:{products:Product[]}){
  const [query,setQuery]=useState(""),[status,setStatus]=useState("all");
  const rows=products.filter(p=>[p.name,p.model,p.brand].join(" ").toLowerCase().includes(query.trim().toLowerCase())&&(status==="all"||(status==="published"?p.published:!p.published)));
  return <>
    <div className="results-heading"><p className="muted" role="status">{rows.length} of {products.length} product records</p><Link className="button" href="/admin/products/new">Add product</Link></div>
    <div className="admin-table-tools"><label>Search products<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, model or brand"/></label>
      <label>Publication status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Draft</option></select></label></div>
    {rows.length>0&&<div className="admin-product-list">{rows.map(p=><article key={p.id}><div><strong>{p.name}</strong><span className="table-sub">{p.model}</span><span className="badge">{p.published?"Published":"Draft"} · {availability(p)}</span></div><Link className="text-link" aria-label={"Edit "+p.name} href={"/admin/products/"+p.id}>Edit</Link><strong>{priceText(p)}</strong></article>)}</div>}
    {rows.length?<div className="scroll admin-table" tabIndex={0} aria-label="Product management table"><table>
      <thead><tr><th scope="col">Product</th><th scope="col">Price</th><th scope="col">Status</th><th scope="col">Action</th></tr></thead>
      <tbody>{rows.map(p=><tr key={p.id}><th scope="row">{p.name}<span className="table-sub">{p.model}</span></th><td>{priceText(p)}</td><td><span className="badge">{p.published?"Published":"Draft"}</span><span className="table-sub">{availability(p)}</span></td><td><Link className="text-link" aria-label={"Edit "+p.name} href={"/admin/products/"+p.id}>Edit</Link></td></tr>)}</tbody>
    </table></div>:<div className="empty"><h3>No products found</h3><p>Change the search or status filter, or add a product.</p><button className="secondary" type="button" onClick={()=>{setQuery("");setStatus("all")}}>Clear filters</button></div>}
  </>;
}

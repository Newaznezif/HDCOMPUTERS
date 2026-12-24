"use client";
import {useSyncExternalStore} from "react";
import Link from "next/link";
import {parseSaved,toggleSaved} from "@/lib/saved";
import {CompareButton} from "./Compare";
import Icon from "./Icon";

const key="hd-computers:saved";
let fallback="[]";
function subscribe(callback:()=>void) {
  window.addEventListener("saved-computers",callback);
  window.addEventListener("storage",callback);
  return ()=>{window.removeEventListener("saved-computers",callback);window.removeEventListener("storage",callback)};
}
function snapshot() {
  try { return window.localStorage.getItem(key) || fallback; } catch { return fallback; }
}
const serverSnapshot=()=>"[]";
function update(id:string) {
  fallback=JSON.stringify(toggleSaved(parseSaved(snapshot()),id));
  try { window.localStorage.setItem(key,fallback); } catch {}
  window.dispatchEvent(new Event("saved-computers"));
}
function useSaved() {
  return parseSaved(useSyncExternalStore(subscribe,snapshot,serverSnapshot));
}
export function SaveButton({id,name}:{id:string;name:string}) {
  const saved=useSaved().includes(id);
  return <button type="button" className="secondary save-button" aria-label={"Save "+name} aria-pressed={saved} onClick={()=>update(id)}>
    <Icon name="bookmark" width={17} height={17}/>{saved?"Saved":"Save"}
  </button>;
}

export type SavedProduct = {
  id:string; slug:string; name:string; model:string; price:string; availability:string;
  image?:{src:string;alt:string}; specs:string[];
};
export function SavedList({products}:{products:SavedProduct[]}) {
  const ids=useSaved();
  const selected=ids.map(id=>products.find(p=>p.id===id)).filter((p):p is SavedProduct=>!!p);
  const missing=ids.filter(id=>!products.some(p=>p.id===id));
  if(!ids.length) return <div className="empty saved-empty"><Icon name="bookmark" width={32} height={32}/>
    <h2>No saved computers yet</h2><p>Save computers from the catalogue to find them again in this browser.</p>
    <Link className="button" href="/catalogue">Browse catalogue <Icon name="arrow"/></Link>
  </div>;
  return <div className="stack">
    <div className="results-heading"><p role="status">{selected.length} saved {selected.length===1?"computer":"computers"}</p><Link className="text-link" href="/catalogue">Browse catalogue <Icon name="arrow"/></Link></div>
    {!!missing.length&&<div className="sample-note"><p>Some saved computers are no longer listed.</p>{missing.map(id=><button className="secondary" type="button" key={id} onClick={()=>update(id)}>Remove unavailable entry</button>)}</div>}
    {!!selected.length&&<div className="product-grid">{selected.map(p=><article className="product-card" key={p.id}>
      <Link className="card-image-link" href={"/product/"+p.slug} aria-label={"View "+p.name}><div className="photo">
        {p.image?<img src={p.image.src} alt={p.image.alt} loading="lazy"/>:<div className="placeholder"><Icon name="image"/> Image not provided</div>}
      </div></Link>
      <div className="cardbody"><span className="badge">{p.availability}</span><h3><Link href={"/product/"+p.slug}>{p.name}</Link></h3>
        <p className="model">{p.model}</p><div className="spec-chips">{p.specs.map((s,i)=><span key={i}>{s}</span>)}</div>
        <div className="card-bottom"><strong>{p.price}</strong><Link className="text-link" href={"/product/"+p.slug}>Details <Icon name="arrow" width={16} height={16}/></Link></div>
        <div className="card-actions"><SaveButton id={p.id} name={p.name}/><CompareButton id={p.id} name={p.name}/></div>
      </div>
    </article>)}</div>}
  </div>;
}

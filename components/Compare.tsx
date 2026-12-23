"use client";
import {useSyncExternalStore,useState} from "react";
import Link from "next/link";
import {type Product,priceText,availability,productTitle} from "@/lib/types";
import Icon from "./Icon";

function subscribe(callback:()=>void){window.addEventListener("compare",callback);window.addEventListener("storage",callback);return()=>{window.removeEventListener("compare",callback);window.removeEventListener("storage",callback)}}
const snapshot=()=>localStorage.getItem("compare")||"[]";
const serverSnapshot=()=>"[]";
const labelSnapshot=()=>localStorage.getItem("compareLabels")||"{}";
function useSelection(){
  const raw=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
  try{const value:unknown=JSON.parse(raw);return Array.isArray(value)?value.filter((id):id is string=>typeof id==="string").slice(0,3):[]}catch{return []}
}
function useLabels(){
  const raw=useSyncExternalStore(subscribe,labelSnapshot,()=>"{}");
  try{return JSON.parse(raw) as Record<string,string>}catch{return {}}
}
function update(ids:string[],item?:{id:string;name:string}){
  localStorage.setItem("compare",JSON.stringify(ids));
  let labels:Record<string,string>={};try{labels=JSON.parse(localStorage.getItem("compareLabels")||"{}")}catch{}
  if(item){if(ids.includes(item.id))labels[item.id]=item.name;else delete labels[item.id]}
  for(const id of Object.keys(labels))if(!ids.includes(id))delete labels[id];
  localStorage.setItem("compareLabels",JSON.stringify(labels));
  window.dispatchEvent(new Event("compare"));
}
export function CompareCount(){const ids=useSelection();return ids.length?<span className="compare-count" aria-label={ids.length+" computers selected"}>{ids.length}</span>:null}
export function CompareButton({id,name}:{id:string;name?:string}){
  const ids=useSelection(),selected=ids.includes(id);
  return <button type="button" className="secondary" aria-label={name?(selected?"Remove "+name+" from comparison":"Compare "+name):undefined} aria-pressed={selected} disabled={!selected&&ids.length>=3} onClick={()=>update(selected?ids.filter(x=>x!==id):[...ids,id].slice(0,3),{id,name:name||"Selected computer"})}>
    <Icon name={selected?"check":"compare"} width={17} height={17}/>{selected?"Remove":ids.length>=3?"Compare full":"Compare"}
  </button>;
}
export function Comparison({products}:{products:Product[]}){
  const ids=useSelection(),[diff,setDiff]=useState(false);
  const selected=ids.map(id=>products.find(p=>p.id===id)).filter((p):p is Product=>!!p);
  if(!selected.length)return <div className="stack">
    <div className="empty compare-empty"><Icon name="compare" width={32} height={32}/><h2>Build your comparison</h2><p>Choose two or three computers to compare their specifications.</p><Link className="button" href="/catalogue">Browse catalogue <Icon name="arrow"/></Link></div>
    {!!products.length&&<section className="spec-panel"><h2>Start with a computer</h2><div className="compare-suggestions">{products.slice(0,3).map(p=><div key={p.id}><Link href={"/product/"+p.slug}>{productTitle(p)}</Link><span>{priceText(p)}</span><CompareButton id={p.id} name={productTitle(p)}/></div>)}</div></section>}
  </div>;
  const rows:[string,(p:Product)=>string][]=[["Price",priceText],["Processor",p=>p.specs.processor||"Not specified"],["Generation",p=>p.specs.generation||"Not specified"],["RAM",p=>p.specs.ram||"Not specified"],["Storage",p=>p.specs.storage||"Not specified"],["Graphics",p=>p.specs.graphics||"Not specified"],["Display",p=>p.specs.display||"Not specified"],["Operating system",p=>p.specs.os||"Not specified"],["Battery",p=>p.specs.battery||"Not specified"],["Condition",p=>p.demo?"Confirm with shop":p.condition],["Warranty",p=>p.warranty||"Confirm with shop"],["Availability",availability]];
  return <div className="spec-panel stack">
    <div className="split"><label><span><input type="checkbox" checked={diff} onChange={e=>setDiff(e.target.checked)}/> Show differences only</span></label><Link className="text-link" href="/catalogue">Choose computers <Icon name="arrow"/></Link></div>
    {selected.length===1&&<p className="compare-scroll-hint">Add another computer to compare specifications.</p>}
    {selected.length>1&&<p className="compare-scroll-hint">Scroll sideways to see all computer columns.</p>}
    <div className="scroll compare-table" tabIndex={0} aria-label="Computer specification comparison"><table><thead><tr><th scope="col">Specification</th>{selected.map(p=><th scope="col" key={p.id}><Link href={"/product/"+p.slug}>{productTitle(p)}</Link><CompareButton id={p.id} name={productTitle(p)}/></th>)}</tr></thead>
      <tbody>{rows.filter(([,fn])=>!diff||new Set(selected.map(fn)).size>1).map(([name,fn])=><tr key={name} className={selected.length>1&&new Set(selected.map(fn)).size>1?"different":""}><th scope="row">{name}</th>{selected.map(p=><td key={p.id}>{fn(p)}</td>)}</tr>)}</tbody></table></div>
  </div>;
}
export function CompareTray(){
  const ids=useSelection(),labels=useLabels();
  return ids.length?<aside className="compare-tray" aria-label="Comparison selection">
    <div className="compare-selected"><span role="status">{ids.length}/3 selected</span>{ids.map(id=><span className="compare-selected-name" key={id}>{labels[id]||"Selected computer"}</span>)}</div>
    <Link className="button" href="/compare">Compare Specs Now <Icon name="arrow"/></Link>
    <button type="button" className="secondary" onClick={()=>update([])}>Clear</button>
  </aside>:null;
}

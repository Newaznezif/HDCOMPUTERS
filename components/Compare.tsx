"use client";
import {useSyncExternalStore,useState} from "react";
import Link from "next/link";
import {type Product,priceText,availability} from "@/lib/types";
import Icon from "./Icon";

function subscribe(callback:()=>void){window.addEventListener("compare",callback);window.addEventListener("storage",callback);return()=>{window.removeEventListener("compare",callback);window.removeEventListener("storage",callback)}}
const snapshot=()=>localStorage.getItem("compare")||"[]";
const serverSnapshot=()=>"[]";
function useSelection(){
  const raw=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
  try{const value:unknown=JSON.parse(raw);return Array.isArray(value)?value.filter((id):id is string=>typeof id==="string").slice(0,3):[]}catch{return []}
}
function update(ids:string[]){localStorage.setItem("compare",JSON.stringify(ids));window.dispatchEvent(new Event("compare"))}
export function CompareButton({id}:{id:string}){
  const ids=useSelection(),selected=ids.includes(id);
  return <button type="button" className="secondary" aria-pressed={selected} disabled={!selected&&ids.length>=3} onClick={()=>update(selected?ids.filter(x=>x!==id):[...ids,id].slice(0,3))}>
    <Icon name={selected?"check":"compare"} width={17} height={17}/>{selected?"Remove":ids.length>=3?"Compare full":"Compare"}
  </button>;
}
export function Comparison({products}:{products:Product[]}){
  const ids=useSelection(),[diff,setDiff]=useState(false);
  const selected=ids.map(id=>products.find(p=>p.id===id)).filter((p):p is Product=>!!p);
  if(!selected.length)return <div className="empty compare-empty"><Icon name="compare" width={32} height={32}/><h2>Build your comparison</h2><p>Choose two or three computers from the catalogue to compare their specifications.</p><Link className="button" href="/catalogue">Browse catalogue <Icon name="arrow"/></Link></div>;
  const rows:[string,(p:Product)=>string][]=[["Price",priceText],["Processor",p=>p.specs.processor||"Not specified"],["Generation",p=>p.specs.generation||"Not specified"],["RAM",p=>p.specs.ram||"Not specified"],["Storage",p=>p.specs.storage||"Not specified"],["Graphics",p=>p.specs.graphics||"Not specified"],["Display",p=>p.specs.display||"Not specified"],["Operating system",p=>p.specs.os||"Not specified"],["Battery",p=>p.specs.battery||"Not specified"],["Condition",p=>p.condition],["Warranty",p=>p.warranty||"Not specified"],["Availability",availability]];
  return <div className="spec-panel stack">
    <div className="split"><label><span><input type="checkbox" checked={diff} onChange={e=>setDiff(e.target.checked)}/> Show differences only</span></label><Link className="text-link" href="/catalogue">Choose computers <Icon name="arrow"/></Link></div>
    {selected.length===1&&<p className="sample-note">Add another computer to compare specifications.</p>}
    <div className="scroll"><table><thead><tr><th scope="col">Specification</th>{selected.map(p=><th scope="col" key={p.id}><Link href={"/product/"+p.slug}>{p.name}</Link><CompareButton id={p.id}/></th>)}</tr></thead>
      <tbody>{rows.filter(([,fn])=>!diff||new Set(selected.map(fn)).size>1).map(([name,fn])=><tr key={name} className={selected.length>1&&new Set(selected.map(fn)).size>1?"different":""}><th scope="row">{name}</th>{selected.map(p=><td key={p.id}>{fn(p)}</td>)}</tr>)}</tbody></table></div>
  </div>;
}

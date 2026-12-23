"use client";
import {useMemo,useState,type FormEvent} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import type {Product} from "@/lib/types";
import {productTitle} from "@/lib/types";
import Icon from "./Icon";
export default function HeroSearch({products}:{products:Product[]}){
  const [query,setQuery]=useState("");
  const router=useRouter();
  const matches=useMemo(()=>{
    const q=query.trim().toLowerCase();
    if(q.length<2)return [];
    return products.filter(p=>p.published&&[p.name,p.brand,p.model,p.category,...Object.values(p.specs)].join(" ").toLowerCase().includes(q)).slice(0,5);
  },[products,query]);
  function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const q=query.trim();if(q)router.push("/catalogue?q="+encodeURIComponent(q))}
  return <div className="hero-search-wrap">
    <form className="hero-search" onSubmit={submit} role="search">
      <Icon name="search" width={20} height={20}/>
      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search model, processor or RAM" aria-label="Search computers by model, processor or RAM" aria-autocomplete="list" aria-expanded={query.trim().length>=2} aria-controls="hero-search-results"/>
      <button type="submit">Search</button>
    </form>
    {query.trim().length>=2&&<div className="hero-search-results" id="hero-search-results" role="listbox" aria-label="Matching computers">
      {matches.length?matches.map(p=><Link href={"/product/"+p.slug} key={p.id} role="option" onClick={()=>setQuery("")}><span>{productTitle(p)}</span><small>{p.specs.processor||p.specs.ram||p.category}</small><Icon name="diagonal" width={15} height={15}/></Link>):<p>No matches yet. <button type="button" onClick={()=>router.push("/catalogue?q="+encodeURIComponent(query))}>Search the full catalogue</button></p>}
    </div>}
  </div>;
}

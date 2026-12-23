"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import Icon from "./Icon";
import Brand from "./Brand";
import {CompareCount} from "./Compare";

export default function Header({name,logo}:{name:string;logo:string|null}){
  const path=usePathname();
  const [open,setOpen]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  useEffect(()=>{if(!open)return;const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);toggle.current?.focus()}};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey)},[open]);
  const links=[["/catalogue","Catalogue"],["/compare","Compare"],["/location","Visit us"],["/contact","Contact"]];
  return <header className="site-header">
    <div className="shell header-inner">
      <Brand name={name} logo={logo} onNavigate={()=>setOpen(false)}/>
      <nav className={open?"main-nav is-open":"main-nav"} aria-label="Main navigation" id="main-nav">
        {links.map(([url,title])=><Link key={url} href={url} aria-current={path===url||path.startsWith(url+"/")?"page":undefined} onClick={()=>setOpen(false)}>{title}{url==="/compare"&&<CompareCount/>}</Link>)}
      </nav>
      <div className="header-tools"><Link className="icon-button" href="/catalogue#search" aria-label="Search catalogue"><Icon name="search"/></Link><button ref={toggle} className="icon-button menu-toggle" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}><Icon name={open?"check":"menu"}/></button></div>
    </div>
  </header>;
}

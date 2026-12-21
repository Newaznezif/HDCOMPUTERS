"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import Icon from "./Icon";

export default function Header({name,logo}:{name:string;logo:string|null}){
  const path=usePathname();
  const [open,setOpen]=useState(false);
  const links=[["/catalogue","Catalogue"],["/compare","Compare"],["/location","Visit us"],["/contact","Contact"]];
  return <header className="site-header">
    <div className="utility"><div className="shell utility-inner"><span>Computer retail</span><span><Icon name="pin" width={14} height={14}/> Bole, Addis Ababa</span></div></div>
    <div className="shell header-inner">
      <Link href="/" className="brand" onClick={()=>setOpen(false)}>{logo?<img src={logo} alt=""/>:<span className="mark">HD</span>}<span>{name}<small>COMPUTER RETAIL</small></span></Link>
      <nav className={open?"main-nav is-open":"main-nav"} aria-label="Main navigation" id="main-nav">
        {links.map(([url,title])=><Link key={url} href={url} aria-current={path===url||path.startsWith(url+"/")?"page":undefined} onClick={()=>setOpen(false)}>{title}</Link>)}
      </nav>
      <div className="header-tools"><Link className="icon-button" href="/catalogue#search" aria-label="Search catalogue"><Icon name="search"/></Link><button className="icon-button menu-toggle" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}><Icon name={open?"check":"menu"}/></button></div>
    </div>
  </header>;
}

"use client";
import {useState} from "react";
import Icon from "./Icon";
export default function FilterPanel({children,active}:{children:React.ReactNode;active:number}){
  const [expanded,setExpanded]=useState(active>0);
  return <aside className="filter-panel" aria-label="Catalogue filters">
    <div className="filter-title"><Icon name="sliders"/><strong>Filters</strong></div>
    <button type="button" className="filter-toggle secondary" aria-expanded={expanded} aria-controls="filter-fields" onClick={()=>setExpanded(!expanded)}><Icon name="sliders"/> Filters {active>0&&`(${active})`}</button>
    <div id="filter-fields" className={expanded?"filter-fields expanded":"filter-fields"}>{children}</div>
  </aside>;
}

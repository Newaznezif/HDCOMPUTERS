"use client";
import {useState} from "react";
import Icon from "./Icon";
export default function Gallery({images,name}:{images:{src:string;alt:string}[];name:string}){
  const [index,setIndex]=useState(0);
  const current=images[index]||images[0];
  return <div className="gallery"><div className="gallery-main">{current?<img src={current.src} alt={current.alt||name}/>:<div className="placeholder"><Icon name="image"/> Image not provided</div>}</div>
    {images.length>1&&<div className="gallery-thumbs" aria-label="Product images">{images.map((img,i)=><button className={i===index?"selected":""} key={img.src} type="button" aria-label={"Show image "+(i+1)} aria-pressed={i===index} onClick={()=>setIndex(i)}><img src={img.src} alt=""/></button>)}</div>}
  </div>;
}

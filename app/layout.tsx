import "./globals.css";
import "leaflet/dist/leaflet.css";
import type {Metadata} from "next";
import {settings,imageUrl} from "@/lib/db";
import Link from "next/link";
import {defaults} from "@/lib/types";
export const metadata:Metadata={title:{default:"HD Computers | Addis Ababa",template:"%s | HD Computers"},description:"Explore computers and specifications at HD Computers in Bole, Addis Ababa."};
export default async function Layout({children}:{children:React.ReactNode}){let s=defaults;try{s=await settings()}catch{} return <html lang="en"><body><header><div className="shell nav"><Link href="/" className="brand">{s.logo?<img src={imageUrl(s.logo)} alt=""/>:<span className="mark">HD</span>}<span>{s.name}<small>COMPUTER RETAIL</small></span></Link><nav><Link href="/catalogue">Catalogue</Link><Link href="/compare">Compare</Link><Link href="/location">Visit us</Link><Link href="/contact">Contact</Link></nav></div></header><main>{children}</main><footer><div className="shell foot"><div><strong>{s.name}</strong><p>{s.address}</p></div><div className="row"><Link href="/credits">Photo credits</Link><Link href="/admin">Manager access</Link></div></div></footer></body></html>}
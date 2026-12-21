import Link from "next/link";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import type {Metadata} from "next";
import {settings,imageUrl} from "@/lib/db";
import {defaults} from "@/lib/types";
import Header from "@/components/Header";
export const metadata:Metadata={title:{default:"HD Computers | Addis Ababa",template:"%s | HD Computers"},description:"Explore computers and specifications at HD Computers in Bole, Addis Ababa."};
export default async function Layout({children}:{children:React.ReactNode}){let s=defaults;try{s=await settings()}catch{} return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header name={s.name} logo={s.logo?imageUrl(s.logo):null}/><main id="main">{children}</main><footer className="site-footer"><div className="shell footer-grid"><div><div className="brand"><span className="mark">HD</span><span>{s.name}<small>COMPUTER RETAIL</small></span></div><p>{s.address}</p></div><div><strong>Explore</strong><Link href="/catalogue">Computer catalogue</Link><Link href="/compare">Compare computers</Link></div><div><strong>Visit & contact</strong><Link href="/location">Location & directions</Link><Link href="/contact">Contact the shop</Link></div><div><strong>Information</strong><Link href="/credits">Photo credits</Link><Link href="/admin">Manager access</Link></div></div></footer></body></html>}


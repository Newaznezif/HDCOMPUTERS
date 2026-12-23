import Link from "next/link";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import "./retail.css";
import "./phase4.css";
import "./phase5.css";
import type {Metadata} from "next";
import {settings,imageUrl} from "@/lib/db";
import {defaults} from "@/lib/types";
import Header from "@/components/Header";
import Brand from "@/components/Brand";
import {CompareTray} from "@/components/Compare";
import {shopPhone} from "@/components/ShopIdentity";

export const metadata:Metadata={title:{default:"HD Computers | Addis Ababa",template:"%s | HD Computers"},description:"Explore computers and specifications at HD Computers, South Get Plaza 110, Addis Ababa, Ethiopia."};
export default async function Layout({children}:{children:React.ReactNode}){
  let s=defaults;
  try{s=await settings()}catch{}
  const logo=s.logo?imageUrl(s.logo):null;
  const phone=shopPhone(s);
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet"/></head><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header name={s.name} logo={logo}/>
    <main id="main">{children}</main>
    <CompareTray/>
    <footer className="site-footer"><div className="shell footer-grid">
      <div><Brand name={s.name} logo={logo}/><a href={"tel:"+phone.replace(/[^+\d]/g,"")}>{phone}</a></div>
      <div><strong>Explore</strong><Link href="/catalogue">Computer catalogue</Link><Link href="/compare">Compare computers</Link></div>
      <div><strong>Visit & contact</strong><Link href="/location">Visit HD Computers</Link><Link href="/contact">Contact the shop</Link></div>
      <div><strong>Information</strong><Link href="/credits">Photo credits</Link><Link href="/admin">Manager access</Link></div>
    </div></footer>
  </body></html>;
}

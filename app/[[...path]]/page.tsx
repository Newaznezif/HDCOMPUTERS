import Link from "next/link";
import {notFound,redirect} from "next/navigation";
import type {Metadata} from "next";
import {products,settings,admin,configured,imageUrl,siteUrl,db} from "@/lib/db";
import {label,money,availability} from "@/lib/types";
import Storefront from "@/components/Storefront";
import Catalogue from "@/components/Catalogue";
import ProductDetail from "@/components/ProductDetail";
import ShopContact from "@/components/ShopContact";
import {Comparison} from "@/components/Compare";
import {AdminNav,Login,ProductForm,SaleForm,Moderation,SettingsForm} from "@/components/Admin";
import QR from "@/components/QR";
type Props={params:Promise<{path?:string[]}>;searchParams:Promise<Record<string,string>>};
export const dynamic="force-dynamic";
export async function generateMetadata({params}:Props):Promise<Metadata>{const path=(await params).path||[];if(path[0]==="product"){const p=(await products()).find(x=>x.slug===path[1]);if(p)return {title:p.name,description:p.description,openGraph:{title:p.name,description:p.description,url:siteUrl()+"/product/"+p.slug,...(p.images[0]?{images:[imageUrl(p.images[0].path)]}:{})}}}return {title:path.length?label(path[0]):"Computer retail"}}
export default async function Page({params,searchParams}:Props){const path=(await params).path||[],q=await searchParams;const [ps,s]=await Promise.all([products(),settings()]);const route=path[0]||"";
if(!route)return <Storefront products={ps} settings={s}/>;
if(route==="catalogue")return <Catalogue products={ps} settings={s} query={q}/>;
if(route==="product"){const p=ps.find(x=>x.slug===path[1]);if(!p)notFound();let reviews:Record<string,unknown>[]=[];if(configured()){const c=await db();const r=await c.from("reviews").select("id,rating,body").eq("product_id",p.id).eq("status","approved");reviews=r.data||[]}return <ProductDetail product={p} products={ps} settings={s} reviews={reviews}/>;}
if(route==="compare")return <section className="shell page-section stack"><div className="page-heading"><div className="kicker">Computer selection</div><h1>Compare computers</h1><p>Review specifications side by side to find your fit.</p></div><Comparison products={ps}/></section>;
if(route==="contact"||route==="location")return <ShopContact settings={s} products={ps} product={q.product} location={route==="location"}/>;
if(route==="admin"){if(path[1]==="login")return <section className="shell section"><Login/></section>;try{await admin()}catch{redirect("/admin/login")}const c=await admin();const section=path[1]||"overview";const all=await products(true);let body:React.ReactNode;
if(section==="overview"){const [sales,reviews]=await Promise.all([c.from("sales").select("*").order("created_at",{ascending:false}),c.from("reviews").select("id,status")]);const metrics=[["Total products",all.length],["Published",all.filter(p=>p.published).length],["Available",all.filter(p=>availability(p)==="Available").length],["Out of stock",all.filter(p=>availability(p)==="Out of stock").length],["Reserved",all.filter(p=>availability(p)==="Reserved").length],["Recorded sales",sales.data?.length||0],["Pending reviews",reviews.data?.filter(r=>r.status==="pending").length||0]];body=<><div className="grid">{metrics.map(([k,v])=><div className="panel" key={k}><p className="muted">{k}</p><div className="price">{v}</div></div>)}</div><h2>Recent sales</h2>{sales.data?.length?sales.data.slice(0,10).map(r=><p key={r.id}>{r.created_at.slice(0,10)} · {money(Number(r.total))}</p>):<p>No recorded sales yet.</p>}</>}
else if(section==="products"){if(path[2]==="new")body=<ProductForm/>;else if(path[2]){const p=all.find(x=>x.id===path[2]);if(!p)notFound();body=<><Link href={"/product/"+p.slug}>Preview public page</Link><QR url={siteUrl()+"/product/"+p.slug}/><ProductForm p={p}/></>}else body=<><Link className="button" href="/admin/products/new">Add product</Link>{all.map(p=><div className="panel row" key={p.id}><span>{p.name} · {p.published?"Published":"Draft"} · {availability(p)}</span><Link href={"/admin/products/"+p.id}>Edit</Link></div>)}</>}
else if(section==="sales"){const {data}=await c.from("sales").select("*").order("created_at",{ascending:false});body=<><SaleForm products={all.filter(p=>p.stock>p.reserved)}/><h2>Sales history</h2>{data?.length?data.map(r=><div className="panel" key={r.id}>{r.created_at.slice(0,10)} · {r.quantity} units · {money(Number(r.total))}</div>):<p>No sales recorded.</p>}</>}
else if(section==="reviews"){const {data}=await c.from("reviews").select("*").order("created_at",{ascending:false});body=data?.length?<Moderation reviews={data}/>:<p>No reviews submitted.</p>}
else if(section==="settings")body=<SettingsForm s={s}/>;else notFound();return <section className="shell section stack"><div className="eyebrow">Management</div><h1>{label(section)}</h1><AdminNav/>{body}</section>}
notFound()}


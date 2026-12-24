import {developmentCatalogue} from "./catalogue-fallback";
import {resolveSiteUrl} from "./site-url";
import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
import {defaults, type Product,type Settings} from "./types";
export const configured=()=>Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
export async function db(){if(!configured())throw new Error("Supabase is not configured."); const jar=await cookies();return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>jar.getAll(),setAll:values=>{try{values.forEach(({name,value,options})=>jar.set(name,value,options))}catch{}}}})}
export async function admin(){const c=await db();const {data:{user}}=await c.auth.getUser();if(!user)throw new Error("Sign in required.");const {data}=await c.from("admins").select("user_id").eq("user_id",user.id).maybeSingle();if(!data)throw new Error("Administrator access required.");return c;}
export async function products(all=false):Promise<Product[]>{if(!configured())return all?[]:developmentCatalogue(process.env.NODE_ENV);const c=all?await admin():await db();let query=c.from("products").select("*");if(!all)query=query.eq("published",true);const {data,error}=await query.order("created_at",{ascending:false}).limit(1000);if(error)throw new Error("Unable to load products.");return (data??[]) as Product[];}
export async function settings():Promise<Settings>{if(!configured())return defaults;const c=await db();const {data,error}=await c.from("business_settings").select("*").eq("id",1).maybeSingle();if(error)throw new Error("Unable to load shop information.");return data?{...defaults,...data}:defaults;}
export function imageUrl(path:string){if(path.startsWith("/catalogue/"))return path;return process.env.NEXT_PUBLIC_SUPABASE_URL+"/storage/v1/object/public/shop-images/"+path.split("/").map(encodeURIComponent).join("/")}
export function siteUrl(){return resolveSiteUrl({NEXT_PUBLIC_SITE_URL:process.env.NEXT_PUBLIC_SITE_URL,VERCEL_ENV:process.env.VERCEL_ENV,VERCEL_URL:process.env.VERCEL_URL})}

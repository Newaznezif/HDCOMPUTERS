import type {MetadataRoute} from "next";
import {products,siteUrl} from "@/lib/db";
export const dynamic="force-dynamic";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const base=siteUrl();return ["","/catalogue","/contact","/location","/compare",...(await products()).map(p=>"/product/"+p.slug)].map(p=>({url:base+p}));}

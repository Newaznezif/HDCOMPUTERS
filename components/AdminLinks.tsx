"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
export default function AdminLinks(){
  const path=usePathname();
  return <>{[["/admin","Overview"],["/admin/products","Products"],["/admin/sales","Sales"],["/admin/reviews","Reviews"],["/admin/settings","Business settings"]].map(([url,name])=>
    <Link key={url} href={url} aria-current={path===url||url!=="/admin"&&path.startsWith(url+"/")?"page":undefined}>{name}</Link>
  )}</>;
}

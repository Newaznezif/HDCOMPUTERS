import Link from "next/link";
import {type Product,availability,priceText,label} from "@/lib/types";
import {AdminNav} from "./Admin";
import Icon from "./Icon";

export function AdminWorkspace({section,children}:{section:string;children:React.ReactNode}){
  return <section className="shell admin-workspace">
    <aside className="workspace-sidebar"><div className="workspace-label"><Icon name="shield"/><span>Management</span></div><AdminNav/></aside>
    <div className="workspace-content stack"><div className="workspace-heading"><div className="kicker">HD Computers management</div><h1>{section==="overview"?"Inventory overview":label(section)}</h1></div>{children}</div>
  </section>;
}
export function AdminProducts({products}:{products:Product[]}){
  return <>
    <div className="results-heading"><p className="muted">{products.length} product records</p><Link className="button" href="/admin/products/new">Add product</Link></div>
    <div className="scroll admin-table" tabIndex={0} aria-label="Product management table"><table>
      <thead><tr><th scope="col">Product</th><th scope="col">Price</th><th scope="col">Status</th><th scope="col">Action</th></tr></thead>
      <tbody>{products.map(p=><tr key={p.id}><th scope="row">{p.name}<span className="table-sub">{p.model}</span></th><td>{priceText(p)}</td><td><span className="badge">{p.published?"Published":"Draft"}</span><span className="table-sub">{availability(p)}</span></td><td><Link className="text-link" href={"/admin/products/"+p.id}>Edit</Link></td></tr>)}</tbody>
    </table></div>
  </>;
}

import {type Product,label} from "@/lib/types";
import AdminProductTable from "./AdminProductTable";
import {AdminNav} from "./Admin";
import Icon from "./Icon";

export function AdminWorkspace({section,children}:{section:string;children:React.ReactNode}){
  return <section className="shell admin-workspace">
    <aside className="workspace-sidebar"><div className="workspace-label"><Icon name="shield"/><span>Management</span></div><AdminNav/></aside>
    <div className="workspace-content stack"><div className="workspace-heading"><div className="kicker">HD Computers management</div><h1>{section==="overview"?"Inventory overview":label(section)}</h1></div>{children}</div>
  </section>;
}
export function AdminProducts({products}:{products:Product[]}){return <AdminProductTable products={products}/>}

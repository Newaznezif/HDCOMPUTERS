import ActionForm from "./ActionForm";
import {saveProduct,archiveProduct,uploadImage,recordSale,moderate,saveSettings,login,logout} from "@/app/actions";
import {type Product,type Settings,specKeys,label} from "@/lib/types";
import AdminLinks from "./AdminLinks";
import Icon from "./Icon";

export function Login(){
  return <div className="panel max-w-md stack login-panel">
    <div className="category-icon"><Icon name="shield"/></div>
    <div><div className="kicker">Management</div><h1>Manager login</h1><p className="muted">Sign in to manage the shop catalogue.</p></div>
    <ActionForm action={login} submit="Sign in">
      <label>Email<input name="email" type="email" required autoComplete="username"/></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password"/></label>
    </ActionForm>
  </div>;
}
export function AdminNav(){
  return <nav className="adminnav" aria-label="Management"><AdminLinks/><form action={logout}><button className="secondary">Sign out</button></form></nav>;
}
export function ProductForm({p}:{p?:Product}){
  return <div className="panel stack">
    <h2>{p?"Edit product":"Add product"}</h2>
    <ActionForm action={saveProduct} submit="Save product">
      {p&&<input type="hidden" name="id" value={p.id}/>}
      <fieldset><legend>Product information</legend><div className="fields">
        {(["name","model","brand","category"] as const).map(k=><label key={k}>{label(k)}<input name={k} defaultValue={p?.[k]} required maxLength={160}/></label>)}
        <label>Type<select name="kind" defaultValue={p?.kind||"Laptop"}>{["Laptop","Desktop","Accessory","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Condition<select name="condition" defaultValue={p?.condition||"New"}><option>New</option><option>Used</option><option>Unverified</option></select></label>
      </div>
      <label>Description<textarea name="description" defaultValue={p?.description}/></label>
      <label>Warranty<input name="warranty" defaultValue={p?.warranty||""}/></label></fieldset>
      <fieldset><legend>Pricing and inventory</legend><div className="fields">
        {(["price","stock","reserved"] as const).map(k=><label key={k}>{label(k)}{k==="price"?" (ETB)":""}<input name={k} type="number" min="0" step={k==="price"?"0.01":"1"} required={k!=="price"} defaultValue={k==="price"&&p?.price_confirmed===false?"":p?.[k]??(k==="price"?"":0)}/></label>)}
      </div>
      <label><span><input type="checkbox" name="price_confirmed" defaultChecked={p?.price_confirmed!==false&&!!p}/> Price confirmed</span></label></fieldset>
      <fieldset><legend>Technical specifications</legend><div className="fields">
        {specKeys.map(k=><label key={k}>{label(k)}<input name={"spec_"+k} defaultValue={p?.specs[k]||""}/></label>)}
      </div><label>Additional specifications (JSON object)<textarea name="specs" defaultValue={JSON.stringify(Object.fromEntries(Object.entries(p?.specs||{}).filter(([k])=>!specKeys.includes(k))),null,2)}/></label></fieldset>
      <fieldset><legend>Publication</legend>
        <label><span><input type="checkbox" name="demo" defaultChecked={p?.demo??false}/> Sample catalogue entry</span></label>
        <p className="muted">To replace a sample, update the specifications and images, uncheck sample, and enter verified stock and price.</p>
        <label><span><input type="checkbox" name="published" defaultChecked={p?.published}/> Published</span></label>
        <label><span><input type="checkbox" name="featured" defaultChecked={p?.featured}/> Featured</span></label>
      </fieldset>
    </ActionForm>
    {p&&<>
      <h3>Product images</h3>
      <ActionForm action={uploadImage} submit="Upload image">
        <input type="hidden" name="id" value={p.id}/><label>Image (JPEG, PNG, WebP, max 5 MB)<input type="file" name="image" accept="image/jpeg,image/png,image/webp" required/></label>
        <label>Image description<input name="alt"/></label><label><span><input type="checkbox" name="replace"/> Replace existing images</span></label>
      </ActionForm>
      <ActionForm action={archiveProduct} submit="Unpublish product" confirmText="Unpublish this product? It will no longer appear in the public catalogue."><input type="hidden" name="id" value={p.id}/></ActionForm>
    </>}
  </div>;
}
export function SaleForm({products}:{products:Product[]}){
  return <div className="panel stack"><h2>Record a sale</h2><ActionForm action={recordSale} submit="Record sale and issue review link">
    <label>Product<select name="product" required>{products.map(p=><option key={p.id} value={p.id}>{p.name} · {p.stock-p.reserved} available</option>)}</select></label>
    <div className="fields"><label>Quantity<input type="number" name="quantity" min="1" defaultValue="1" required/></label>
    <label>Sale date<input type="date" name="sale_date" required defaultValue={new Date().toISOString().slice(0,10)}/></label>
    <label>Unit sale price (ETB)<input type="number" name="price" min="0" step=".01" required/></label></div>
  </ActionForm></div>;
}
export function Moderation({reviews}:{reviews:Record<string,unknown>[]}){
  return <div className="stack">{reviews.map(r=><div className="panel stack" key={String(r.id)}>
    <div className="results-heading"><strong>{String(r.rating)}/5</strong><span className="badge">{String(r.status)}</span></div><p>{String(r.body)}</p>
    <ActionForm action={moderate} submit="Update review"><input type="hidden" name="id" value={String(r.id)}/><label>Status<select name="status" defaultValue={String(r.status)}>{["pending","approved","rejected","hidden"].map(s=><option key={s}>{s}</option>)}</select></label></ActionForm>
  </div>)}</div>;
}
export function SettingsForm({s}:{s:Settings}){
  return <div className="panel stack"><h2>Business details</h2><ActionForm action={saveSettings} submit="Save business settings">
    <div className="fields">{(["name","address","phone","whatsapp","email","hours","about","logo","latitude","longitude"] as const).map(k=><label key={k}>{label(k)}<input name={k} defaultValue={s[k]??""} required={k==="name"||k==="address"}/></label>)}</div>
    <label>Shop image paths, one per line<textarea name="photos" defaultValue={s.photos.join("\n")}/></label>
    <label>Social links (JSON object)<textarea name="socials" defaultValue={JSON.stringify(s.socials,null,2)}/></label>
  </ActionForm><h2>Upload branding or shop photo</h2><ActionForm action={uploadImage} submit="Upload image"><label>Image<input type="file" name="image" accept="image/jpeg,image/png,image/webp" required/></label></ActionForm></div>;
}

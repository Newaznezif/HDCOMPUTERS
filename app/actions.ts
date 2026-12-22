"use server";
import {admin,db,siteUrl} from "@/lib/db";
import {productSchema,reviewSchema,settingsSchema,slugify} from "@/lib/validation";
import {createRateLimiter} from "@/lib/rate-limit";
import {revalidatePath} from "next/cache";
import {headers} from "next/headers";
import {randomBytes,createHash} from "node:crypto";
import {redirect} from "next/navigation";

export type Result={error?:string;message?:string;link?:string};
const hash=(s:string)=>createHash("sha256").update(s).digest("hex");
const fail=():Result=>({error:"Operation failed. Check your access and try again."});
const reviewLimit=createRateLimiter(20,10*60*1000);
const invalid=(issues:{path:PropertyKey[];message:string}[]):Result=>({error:issues.map(i=>`${i.path.join(".")||"Details"}: ${i.message}`).join(" ").slice(0,400)});

export async function login(_:Result,f:FormData):Promise<Result>{
  try{
    const c=await db();
    const {error}=await c.auth.signInWithPassword({email:String(f.get("email")),password:String(f.get("password"))});
    if(error)return {error:"Invalid login."};
    try{await admin()}catch{await c.auth.signOut();return {error:"Administrator access required."}}
  }catch{return {error:"Sign-in is unavailable. Check the shop configuration."}}
  redirect("/admin");
}
export async function logout(){const c=await db();await c.auth.signOut();redirect("/admin/login")}

export async function saveProduct(_:Result,f:FormData):Promise<Result>{
  try{
    const c=await admin();
    const specs=JSON.parse(String(f.get("specs")||"{}"));
    for(const [key,value] of f.entries())if(key.startsWith("spec_")&&String(value).trim())specs[key.slice(5)]=String(value).trim();
    const parsed=productSchema.safeParse({name:f.get("name"),model:f.get("model"),brand:f.get("brand"),category:f.get("category"),kind:f.get("kind"),condition:f.get("condition"),price:f.get("price")||0,demo:f.has("demo"),price_confirmed:f.has("price_confirmed")&&String(f.get("price")||"").trim()!=="",stock:f.get("stock"),reserved:f.get("reserved"),published:f.has("published"),featured:f.has("featured"),description:f.get("description"),warranty:f.get("warranty")||"",specs});
    if(!parsed.success)return invalid(parsed.error.issues);
    const id=String(f.get("id")||""),p=parsed.data;
    const result=id?await c.from("products").update(p).eq("id",id).select("id").single():await c.from("products").insert({...p,slug:slugify(p.name)+"-"+randomBytes(4).toString("hex")}).select("id").single();
    if(result.error)return fail();
    revalidatePath("/","layout");return {message:"Product saved."};
  }catch{return {error:"Invalid product data or access denied."}}
}
export async function archiveProduct(_:Result,f:FormData):Promise<Result>{
  try{const c=await admin();const {error}=await c.from("products").update({published:false}).eq("id",String(f.get("id"))).select("id").single();if(error)return fail();revalidatePath("/","layout");return {message:"Product unpublished. Sales history is retained."}}catch{return fail()}
}
export async function uploadImage(_:Result,f:FormData):Promise<Result>{
  try{
    const c=await admin(),file=f.get("image");
    if(!(file instanceof File)||file.size>5*1024*1024||file.size<12)return {error:"Choose an image under 5 MB."};
    const b=Buffer.from(await file.arrayBuffer());
    const ext=b[0]===0xff&&b[1]===0xd8&&b[2]===0xff?"jpg":b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))?"png":b.toString("ascii",0,4)==="RIFF"&&b.toString("ascii",8,12)==="WEBP"?"webp":null;
    if(!ext)return {error:"Only JPEG, PNG and WebP images are accepted."};
    const bucket=c.storage.from("shop-images"),path=randomBytes(16).toString("hex")+"."+ext;
    const {error}=await bucket.upload(path,b,{contentType:ext==="jpg"?"image/jpeg":"image/"+ext,upsert:false});
    if(error)return {error:"Image upload failed. Check storage access and try again."};
    const id=String(f.get("id")||"");
    if(!id)return {message:"Image uploaded. Copy this path into the business settings.",link:path};
    const {data,error:readError}=await c.from("products").select("images").eq("id",id).single();
    if(readError||!data){await bucket.remove([path]);return {error:"Product could not be loaded. Check the product and try again."}}
    const result=await c.from("products").update({images:[...(f.has("replace")?[]:data.images),{path,alt:String(f.get("alt")||"Product image").slice(0,200)}]}).eq("id",id).select("id").single();
    if(result.error){await bucket.remove([path]);return {error:"Image could not be attached to the product."}}
    revalidatePath("/","layout");return {message:"Image added."};
  }catch{return fail()}
}
export async function recordSale(_:Result,f:FormData):Promise<Result>{
  try{
    const c=await admin(),quantity=Number(f.get("quantity")),rawPrice=String(f.get("price")??"").trim(),price=Number(rawPrice);
    if(!rawPrice||!Number.isSafeInteger(quantity)||quantity<1||quantity>2147483647||!Number.isFinite(price)||price<0||price>999999999999.99)return {error:"Enter a positive whole quantity and a valid ETB price."};
    const token=randomBytes(32).toString("hex");
    const {error}=await c.rpc("record_sale",{p_product:String(f.get("product")),p_quantity:quantity,p_price:price,p_token_hash:hash(token),p_sale_date:String(f.get("sale_date")||new Date().toISOString().slice(0,10))});
    if(error)return {error:"Sale could not be recorded. Check the product and available stock."};
    revalidatePath("/","layout");return {message:"Sale recorded. Copy this private one-time review link now.",link:siteUrl()+"/review#token="+token};
  }catch{return fail()}
}
export async function submitReview(_:Result,f:FormData):Promise<Result>{
  try{
    const h=await headers(),ip=(h.get("x-vercel-forwarded-for")||h.get("x-forwarded-for")||"unknown").split(",")[0].trim();
    if(!reviewLimit(hash(ip)))return {error:"Too many attempts. Please try again later."};
    const parsed=reviewSchema.safeParse(Object.fromEntries(f));
    if(!parsed.success)return {error:"Enter a valid review and purchase link."};
    const c=await db(),{error}=await c.rpc("submit_review",{p_token_hash:hash(parsed.data.token),p_rating:parsed.data.rating,p_body:parsed.data.body});
    if(error)return {error:"This review link is invalid, expired or already used."};
    revalidatePath("/","layout");return {message:"Review submitted for moderation."};
  }catch{return fail()}
}
export async function moderate(_:Result,f:FormData):Promise<Result>{
  try{const c=await admin(),status=String(f.get("status"));if(!["approved","rejected","hidden","pending"].includes(status))return fail();
    const {error}=await c.from("reviews").update({status}).eq("id",String(f.get("id"))).select("id").single();if(error)return fail();revalidatePath("/","layout");return {message:"Review updated."}
  }catch{return fail()}
}
export async function saveSettings(_:Result,f:FormData):Promise<Result>{
  try{
    const c=await admin(),str=(k:string)=>String(f.get(k)||"").trim(),optional=(k:string)=>str(k)||null;
    const lat=str("latitude"),lng=str("longitude");
    const parsed=settingsSchema.safeParse({name:str("name"),address:str("address"),phone:optional("phone"),whatsapp:optional("whatsapp"),email:optional("email"),hours:optional("hours"),about:optional("about"),logo:optional("logo"),photos:str("photos").split("\n").map(x=>x.trim()).filter(Boolean),socials:JSON.parse(str("socials")||"{}"),latitude:lat?Number(lat):null,longitude:lng?Number(lng):null});
    if(!parsed.success)return invalid(parsed.error.issues);
    const {error}=await c.from("business_settings").update(parsed.data).eq("id",1).select("id").single();
    if(error)return fail();revalidatePath("/","layout");return {message:"Business settings saved."};
  }catch{return {error:"Check the settings and social links JSON, then try again."}}
}

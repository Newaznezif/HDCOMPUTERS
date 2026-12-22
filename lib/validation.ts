import {z} from "zod";
export const productSchema=z.object({name:z.string().trim().min(1).max(160),model:z.string().trim().min(1).max(100),brand:z.string().trim().min(1).max(80),category:z.string().trim().min(1).max(80),kind:z.enum(["Laptop","Desktop","Accessory","Other"]),condition:z.enum(["New","Used","Unverified"]),price:z.coerce.number().finite().nonnegative(),demo:z.boolean().default(false),price_confirmed:z.boolean().default(true),stock:z.coerce.number().int().min(0),reserved:z.coerce.number().int().min(0),published:z.boolean(),featured:z.boolean(),description:z.string().max(10000),warranty:z.string().max(500),specs:z.record(z.string().max(80),z.string().max(500))}).refine(p=>p.reserved<=p.stock,{message:"Reserved quantity exceeds stock"});
export const reviewSchema=z.object({token:z.string().regex(/^[a-f0-9]{64}$/),rating:z.coerce.number().int().min(1).max(5),body:z.string().trim().min(10).max(3000)});
export function slugify(s:string){return s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80)||"product"}

const imagePath=z.string().max(300).regex(/^(?:[a-f0-9]{32}\.(?:jpg|png|webp)|\/catalogue\/[a-zA-Z0-9_-]+\.webp)$/);
const httpsUrl=z.string().max(500).refine(value=>{try{const url=new URL(value);return url.protocol==="https:"&&!url.username&&!url.password}catch{return false}},"Use a valid HTTPS URL.");
export const settingsSchema=z.object({
  name:z.string().trim().min(1).max(160),address:z.string().trim().min(1).max(500),
  phone:z.string().regex(/^\+?[\d ()-]{7,25}$/).nullable(),whatsapp:z.string().regex(/^\d{8,15}$/).nullable(),
  email:z.email().max(254).nullable(),hours:z.string().max(300).nullable(),about:z.string().max(2000).nullable(),
  logo:imagePath.nullable(),photos:z.array(imagePath).max(30),socials:z.record(z.string().trim().min(1).max(60),httpsUrl),
  latitude:z.number().finite().min(-90).max(90).nullable(),longitude:z.number().finite().min(-180).max(180).nullable(),
}).refine(s=>(s.latitude===null)===(s.longitude===null),"Enter both coordinates or leave both blank.");

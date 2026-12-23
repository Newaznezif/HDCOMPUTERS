import type {Settings} from "@/lib/types";
export const shopContact={
  name:"HD Computers",
  address:"South Get Plaza 110, Addis Ababa, Ethiopia",
  phone:"+251 94 340 3531",
  telephone:"+251943403531",
  whatsapp:"https://wa.me/251943403531"
} as const;
export function shopAddress(_s:Settings){return shopContact.address}
export function shopPhone(_s:Settings){return shopContact.phone}
export function shopWhatsapp(_s:Settings){return shopContact.whatsapp}

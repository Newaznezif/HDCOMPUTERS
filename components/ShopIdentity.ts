import {defaults,type Settings} from "@/lib/types";
// Public contact details supplied for the storefront.
export const shopContact={
  name:"HD Computers",
  address:"HD Computers, South Get Plaza 110, Addis Ababa, Ethiopia",
  phone:"+251 94 340 3531",
  telephone:"+251943403531",
  whatsapp:"https://wa.me/251943403531"
} as const;
export function shopAddress(s:Settings){return !s.address||s.address===defaults.address?shopContact.address:s.address}
export function shopPhone(s:Settings){return s.phone||shopContact.phone}
export function shopWhatsapp(s:Settings){return s.whatsapp?"https://wa.me/"+s.whatsapp.replace(/\D/g,""):shopContact.whatsapp}

"use client";
import {useEffect,useState} from "react";
import QRCode from "qrcode";
export default function QR({url}:{url:string}){const [src,setSrc]=useState("");useEffect(()=>{QRCode.toDataURL(url,{width:220,margin:2}).then(setSrc).catch(()=>setSrc(""))},[url]);return src?<img src={src} width={150} height={150} alt="QR code for this link"/>:null}

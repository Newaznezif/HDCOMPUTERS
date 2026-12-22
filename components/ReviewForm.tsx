"use client";
import {useSyncExternalStore} from "react";
import ActionForm from "./ActionForm";
import {submitReview} from "@/app/actions";

const subscribe=(callback:()=>void)=>{window.addEventListener("hashchange",callback);return()=>window.removeEventListener("hashchange",callback)};
const snapshot=()=>new URLSearchParams(window.location.hash.slice(1)).get("token")||"";
const serverSnapshot=()=>"";
export default function ReviewForm({legacyToken}:{legacyToken?:string}){
  const fragment=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
  const token=fragment||legacyToken;
  if(!token||!/^[a-f0-9]{64}$/.test(token))return <p>A valid one-time purchase link is required. Ask the shop for your review link.</p>;
  return <ActionForm action={submitReview} submit="Submit review">
    <input type="hidden" name="token" value={token}/>
    <label>Rating<select name="rating" defaultValue="5">{[5,4,3,2,1].map(n=><option key={n}>{n}</option>)}</select></label>
    <label>Your review<textarea name="body" minLength={10} maxLength={3000} required/></label>
  </ActionForm>;
}

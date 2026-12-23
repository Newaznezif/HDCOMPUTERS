"use client";
import {useActionState} from "react";
import QR from "./QR";
import type {Result} from "@/app/actions";
export default function ActionForm({action,children,submit,confirmText}:{action:(s:Result,f:FormData)=>Promise<Result>;children:React.ReactNode;submit:string;confirmText?:string}){const [state,fn,pending]=useActionState(action,{});return <form action={fn} className="stack" onSubmit={e=>{if(confirmText&&!window.confirm(confirmText))e.preventDefault()}}>{children}<div><button disabled={pending}>{pending?"Working…":submit}</button></div>{state.error&&<p role="alert" className="error">{state.error}</p>}{state.message&&<p role="status" className="success">{state.message}</p>}{(state.link?.includes("/review?token=")||state.link?.includes("/review#token="))&&<QR url={state.link!}/>}{state.link&&<input aria-label="Copy result" readOnly value={state.link} onFocus={e=>e.target.select()}/>}</form>}

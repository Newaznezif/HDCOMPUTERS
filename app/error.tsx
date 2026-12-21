"use client";
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <section className="shell page-section"><div className="panel stack" role="alert"><h1>Unable to load this page</h1><p>Please try again.</p><div><button onClick={reset}>Try again</button></div></div></section>}

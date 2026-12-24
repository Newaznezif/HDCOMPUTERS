"use client";
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <section className="shell page-section"><div className="panel stack" role="alert"><h1>Shop information is unavailable</h1><p>We could not load the latest information. Please try again.</p><div><button onClick={reset}>Try again</button></div></div></section>}

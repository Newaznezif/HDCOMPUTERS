import ReviewForm from "@/components/ReviewForm";
export const dynamic="force-dynamic";
export const metadata={title:"Verified purchase review",robots:{index:false,follow:false},referrer:"no-referrer" as const};
export default async function Review({searchParams}:{searchParams:Promise<{token?:string}>}){const {token}=await searchParams;return <section className="shell section"><div className="panel max-w-xl stack"><h1>Verified purchase review</h1><ReviewForm legacyToken={token}/></div></section>}

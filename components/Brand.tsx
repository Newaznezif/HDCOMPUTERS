import Link from "next/link";
export default function Brand({name,logo,onNavigate}:{name:string;logo:string|null;onNavigate?:()=>void}){
  return <Link href="/" className="brand" onClick={onNavigate}>
    {logo?<img src={logo} alt=""/>:<span className="mark" aria-hidden="true">HD</span>}
    <span>{name}<small>COMPUTER RETAIL</small></span>
  </Link>;
}

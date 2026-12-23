import type {SVGProps} from "react";

const paths = {
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  diagonal: <><path d="M6 18 18 6M8 6h10v10"/></>,
  laptop: <><rect x="4" y="4" width="16" height="12" rx="2"/><path d="m4 16-2 4h20l-2-4M9 20h6"/></>,
  business: <><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V5h8v3M3 13h18m-10 0v2h2v-2"/></>,
  study: <><path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v7"/></>,
  game: <><path d="M7 7h10c3 0 4 3 5 9s-3 5-6 1H8c-3 4-7 5-6-1s2-9 5-9Z"/><path d="M7 10v5m-2-2.5h4m7-1h.1m2 3h.1"/></>,
  desktop: <><rect x="3" y="3" width="18" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/></>,
  workstation: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 4h8m-8 6h2"/></>,
  compare: <><path d="M4 7h14l-3-3m5 13H6l3 3M18 7l-3 3M6 17l3-3"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  message: <><path d="M4 4h16v12H9l-5 4V4Z"/><path d="M8 9h8m-8 3h5"/></>,\n  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.7a2 2 0 0 1-.6 1.8L7.7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.8-.6l2.7.5a2 2 0 0 1 1.5 1.8Z"/></>,\n  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,\n  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></>,
  sliders: <><path d="M3 7h18M3 17h18"/><circle cx="8" cy="7" r="2" fill="currentColor"/><circle cx="16" cy="17" r="2" fill="currentColor"/></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
  check: <><path d="m4 12 5 5L20 6"/></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/></>,
  shield: <><path d="m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Z"/><path d="m8 12 3 3 5-6"/></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/></>,
} satisfies Record<string,React.ReactNode>;
export type IconName=keyof typeof paths;
export default function Icon({name,...props}:SVGProps<SVGSVGElement>&{name:IconName}){
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ButtonHTMLAttributes, CSSProperties, PointerEvent, ReactNode } from "react";
import { bookingIsExternal, siteConfig } from "@/lib/site-config";

type PremiumCTAProps={children:ReactNode;href?:string;booking?:boolean;className?:string;ariaLabel?:string;showArrow?:boolean;loading?:boolean} & Omit<ButtonHTMLAttributes<HTMLButtonElement>,"children"|"className">;

export function PremiumCTA({children,href,booking=false,className="",ariaLabel,showArrow=true,loading=false,disabled,...buttonProps}:PremiumCTAProps){
 const destination=booking?siteConfig.bookingUrl:href;const external=Boolean(destination&&/^https?:\/\//i.test(destination));
 const track=(event:PointerEvent<HTMLElement>)=>{if(event.pointerType==="touch")return;const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty("--x",`${event.clientX-rect.left}px`);event.currentTarget.style.setProperty("--y",`${event.clientY-rect.top}px`);event.currentTarget.style.setProperty("--o","1")};
 const leave=(event:PointerEvent<HTMLElement>)=>event.currentTarget.style.setProperty("--o","0");
 const content=<><span className="premium-cta-label">{loading?"…":children}</span>{showArrow&&<ArrowRight className="premium-cta-arrow" size={16}/>}<span className="premium-cta-glow" aria-hidden="true"/><span className="premium-cta-line" aria-hidden="true"/></>;
 const shared={className:`premium-cta ${className}`.trim(),"aria-label":ariaLabel,"aria-busy":loading||undefined,onPointerMove:track,onPointerLeave:leave,style:{"--x":"50%","--y":"50%","--o":"0"} as CSSProperties};
 if(destination){if(external)return <a {...shared} href={destination} target="_blank" rel="noopener noreferrer">{content}</a>;return <Link {...shared} href={destination}>{content}</Link>}
 return <button {...buttonProps} {...shared} disabled={disabled||loading}>{content}</button>
}

export function BookingLink({children,className="",ariaLabel,showArrow=true}:{children:ReactNode;className?:string;ariaLabel?:string;showArrow?:boolean}){return <PremiumCTA booking className={className} ariaLabel={ariaLabel} showArrow={showArrow}>{children}</PremiumCTA>}

export function bookingLinkProps(){return bookingIsExternal?{href:siteConfig.bookingUrl,target:"_blank" as const,rel:"noopener noreferrer"}:{href:siteConfig.bookingUrl}}

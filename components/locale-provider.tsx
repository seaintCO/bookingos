"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { copy, type Locale } from "@/lib/i18n";

type LocaleContextValue={locale:Locale;setLocale:(locale:Locale)=>void;dictionary:typeof copy.en|typeof copy.es};
const LocaleContext=createContext<LocaleContextValue|null>(null);

export function LocaleProvider({initialLocale,children}:{initialLocale:Locale;children:React.ReactNode}){
 const[locale,setLocaleState]=useState<Locale>(initialLocale);
 const setLocale=(next:Locale)=>{setLocaleState(next);document.cookie=`booking_os_locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;localStorage.setItem("booking_os_locale",next);document.documentElement.lang=next};
 useEffect(()=>{document.documentElement.lang=locale},[locale]);
 useEffect(()=>{const sync=(event:StorageEvent)=>{if(event.key==="booking_os_locale"&&(event.newValue==="en"||event.newValue==="es"))setLocaleState(event.newValue)};window.addEventListener("storage",sync);return()=>window.removeEventListener("storage",sync)},[]);
 const value=useMemo(()=>({locale,setLocale,dictionary:copy[locale]}),[locale]);
 return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
export function useLocale(){const value=useContext(LocaleContext);if(!value)throw new Error("useLocale must be used within LocaleProvider");return value}

export function LanguageToggle({className=""}:{className?:string}){const{locale,setLocale}=useLocale();return <div className={`language-toggle ${className}`} role="group" aria-label={locale==="es"?"Seleccionar idioma":"Select language"}><button aria-pressed={locale==="en"} className={locale==="en"?"active":""} onClick={()=>setLocale("en")}>EN</button><span aria-hidden="true">|</span><button aria-pressed={locale==="es"} className={locale==="es"?"active":""} onClick={()=>setLocale("es")}>ES</button></div>}

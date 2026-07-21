import assert from "node:assert/strict";
import test from "node:test";
import React, { useState } from "react";
import { act, create, type ReactTestInstance } from "react-test-renderer";
import { LocaleProvider, LanguageToggle, useLocale } from "../components/locale-provider";
import { HeroSystem } from "../components/hero-system";
import { BookingDemo } from "../components/booking-demo";
import { Header } from "../components/site-chrome";
import { HomeExperience } from "../components/home-experience";
import { PremiumCTA } from "../components/ui/premium-cta";
import { siteConfig } from "../lib/site-config";

const store=new Map<string,string>();
Object.assign(globalThis,{
 document:{cookie:"",documentElement:{lang:"en"}},
 localStorage:{getItem:(key:string)=>store.get(key)??null,setItem:(key:string,value:string)=>store.set(key,value)},
 window:{addEventListener:()=>{},removeEventListener:()=>{}},
 self:globalThis,
 requestIdleCallback:(callback:()=>void)=>{callback();return 1},
 cancelIdleCallback:()=>{},
 IS_REACT_ACT_ENVIRONMENT:true,
});

function textOf(node:ReactTestInstance):string{return node.children.map(child=>typeof child==="string"?child:textOf(child)).join("")}
function button(root:ReactTestInstance,label:string){const found=root.findAllByType("button").find(node=>textOf(node).includes(label)||node.props["aria-label"]===label);assert.ok(found,`button ${label} should exist`);return found}

function StatefulLocaleFixture(){const{locale}=useLocale();const[value,setValue]=useState("");return <><LanguageToggle/><input aria-label="preserved" value={value} onChange={event=>setValue(event.target.value)}/><p>{locale==="es"?"Formulario preservado":"Form preserved"}</p></>}

test("English/Spanish switching persists and preserves mounted form state",async()=>{store.clear();let tree!:ReturnType<typeof create>;await act(()=>{tree=create(<LocaleProvider initialLocale="en"><StatefulLocaleFixture/></LocaleProvider>)});const input=tree.root.findByProps({"aria-label":"preserved"});await act(()=>input.props.onChange({target:{value:"Kitchen project"}}));await act(()=>button(tree.root,"ES").props.onClick());assert.equal(input.props.value,"Kitchen project");assert.match(textOf(tree.root),/Formulario preservado/);assert.equal(store.get("booking_os_locale"),"es");assert.match(String(globalThis.document.cookie),/booking_os_locale=es/);tree.unmount()});

test("hero progresses, preserves state across locale changes, confirms, and resets",async()=>{store.clear();let tree!:ReturnType<typeof create>;await act(()=>{tree=create(<LocaleProvider initialLocale="en"><LanguageToggle/><HeroSystem/></LocaleProvider>)});await act(()=>button(tree.root,"Bathroom").props.onClick());await act(()=>button(tree.root,"Continue").props.onClick());const description=tree.root.findByType("textarea");await act(()=>description.props.onChange({target:{value:"Replace the shower and tile"}}));await act(()=>button(tree.root,"Simulate photo upload").props.onClick());await act(()=>tree.root.findByProps({"aria-label":"Remove photo 1"}).props.onClick());assert.match(textOf(tree.root),/2 sample photos added/);await act(()=>button(tree.root,"ES").props.onClick());assert.equal(tree.root.findByType("textarea").props.value,"Replace the shower and tile");assert.match(textOf(tree.root),/2 fotos de muestra agregadas/);await act(()=>button(tree.root,"Continuar").props.onClick());const date=tree.root.findByProps({"aria-label":"Fecha de cotización"});const time=tree.root.findByProps({"aria-label":"Horario de llegada"});await act(()=>date.props.onChange({target:{value:"2026-08-15"}}));await act(()=>time.props.onChange({target:{value:"4:00 PM"}}));await act(()=>button(tree.root,"Confirmar cotización").props.onClick());assert.match(textOf(tree.root),/Confirmación enviada/);await act(()=>tree.root.findByProps({"aria-label":"Reiniciar demo"}).props.onClick());assert.match(textOf(tree.root),/¿Qué proyecto tienes en mente?/);tree.unmount()});

test("booking sandbox validation translates and progress survives locale switching",async()=>{store.clear();let tree!:ReturnType<typeof create>;await act(()=>{tree=create(<LocaleProvider initialLocale="en"><LanguageToggle/><BookingDemo/></LocaleProvider>)});await act(()=>button(tree.root,"Continue").props.onClick());await act(()=>button(tree.root,"Continue").props.onClick());assert.match(textOf(tree.root),/Choose a service/);await act(()=>button(tree.root,"Bathroom remodel").props.onClick());await act(()=>button(tree.root,"ES").props.onClick());assert.ok(tree.root.findAllByType("button").some(node=>textOf(node).includes("Baño")&&node.props.className.includes("selected")));assert.match(textOf(tree.root),/Selecciona un servicio|Baño/);tree.unmount()});

test("mobile navigation opens, exposes locale controls, and closes on navigation",async()=>{store.clear();let tree!:ReturnType<typeof create>;await act(()=>{tree=create(<LocaleProvider initialLocale="en"><Header/></LocaleProvider>)});const menu=tree.root.findByProps({"aria-label":"Toggle menu"});await act(()=>menu.props.onClick());assert.equal(tree.root.findByType("nav").props.className,"nav-links open");assert.equal(tree.root.findAllByProps({className:"language-toggle mobile-language"}).length,1);const firstLink=tree.root.findByType("nav").findAllByType("a")[0];await act(()=>firstLink.props.onClick({defaultPrevented:true,currentTarget:{nodeName:"A"}}));assert.equal(tree.root.findByType("nav").props.className,"nav-links");tree.unmount()});

test("primary customer CTAs point to working application routes",async()=>{store.clear();let tree!:ReturnType<typeof create>;await act(()=>{tree=create(<LocaleProvider initialLocale="en"><HomeExperience/></LocaleProvider>)});const hrefs=new Set(tree.root.findAllByType("a").map(node=>node.props.href));for(const href of ["/sandbox/booking-page","/sandbox/business-website","/packages/booking-page","/packages/business-system","/marketing","/enterprise","/checkout/booking-page",siteConfig.bookingUrl])assert.ok(hrefs.has(href),`missing CTA destination ${href}`);const booking=tree.root.findAllByType("a").find(node=>node.props.href===siteConfig.bookingUrl);assert.equal(booking?.props.target,"_blank");assert.equal(booking?.props.rel,"noopener noreferrer");tree.unmount()});

test("premium CTA supports external links, pointer glow, loading, and disabled buttons",async()=>{let links!:ReturnType<typeof create>;await act(()=>{links=create(<PremiumCTA booking ariaLabel="Book a call">Book a call</PremiumCTA>)});const anchor=links.root.findByType("a");assert.equal(anchor.props.href,siteConfig.bookingUrl);assert.equal(anchor.props.target,"_blank");const values=new Map<string,string>();anchor.props.onPointerMove({pointerType:"mouse",clientX:25,clientY:15,currentTarget:{getBoundingClientRect:()=>({left:5,top:5}),style:{setProperty:(key:string,value:string)=>values.set(key,value)}}});assert.equal(values.get("--x"),"20px");assert.equal(values.get("--y"),"10px");let action!:ReturnType<typeof create>;await act(()=>{action=create(<PremiumCTA loading disabled>Submit</PremiumCTA>)});assert.equal(action.root.findByType("button").props.disabled,true);links.unmount();action.unmount()});

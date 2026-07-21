import Link from "next/link";
import { BarChart3, Bot, Building2, ChevronDown, CircleDollarSign, LayoutDashboard, ListTodo, PhoneCall, Search, Settings, ShieldAlert, Target, Users } from "lucide-react";
import { signOut } from "@/app/app/actions";

const nav = [
  [LayoutDashboard, "Overview", "/app"], [Search, "Lead engine", "/app/campaigns"], [Building2, "Leads & accounts", "/app/leads"],
  [Target, "Pipeline", "/app/pipeline"], [PhoneCall, "Call log", "/app/calls"], [ListTodo, "Tasks", "/app/tasks"],
  [ShieldAlert, "IDS", "/app/ids"], [Bot, "Automations", "/app/automations"], [BarChart3, "Reports", "/app/reports"],
];

export function AppShell({ children, organizationName, memberName, role }: { children: React.ReactNode; organizationName: string; memberName: string; role: string }) {
  return <div className="min-h-screen bg-[#f3f5f1] lg:grid lg:grid-cols-[252px_1fr]">
    <aside className="hidden bg-[#111713] px-4 py-5 text-white lg:flex lg:flex-col">
      <Link href="/app" className="flex items-center gap-2 px-3 text-sm font-semibold tracking-[-.03em]"><span className="h-2 w-2 rounded-full bg-[#71e3a6] shadow-[0_0_14px_#71e3a6]"/>SEAINT <span className="text-[#8ee7b1]">Sales OS</span></Link>
      <button className="mt-7 flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[.045] p-3 text-left"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#63d895]/15 text-xs font-semibold text-[#8ee7b1]">{organizationName.slice(0,2).toUpperCase()}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{organizationName}</span><span className="block text-xs capitalize text-white/40">{role}</span></span><ChevronDown size={14} className="text-white/40"/></button>
      <nav className="mt-6 space-y-1">{nav.map(([Icon,label,href])=><Link key={String(href)} href={String(href)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/[.065] hover:text-white"><Icon size={17}/>{String(label)}</Link>)}</nav>
      <div className="mt-auto space-y-1 border-t border-white/10 pt-4">
        <Link href="/app/team" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/55 hover:bg-white/[.065] hover:text-white"><Users size={17}/>Team</Link>
        <Link href="/app/billing" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/55 hover:bg-white/[.065] hover:text-white"><CircleDollarSign size={17}/>Plans & usage</Link>
        <Link href="/app/settings" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/55 hover:bg-white/[.065] hover:text-white"><Settings size={17}/>Settings</Link>
        <form action={signOut}><button className="mt-3 w-full rounded-xl border border-white/10 bg-white/[.045] p-3 text-left"><span className="block truncate text-sm font-medium">{memberName}</span><span className="text-xs text-white/40">Sign out</span></button></form>
      </div>
    </aside>
    <div className="min-w-0">
      <header className="flex h-16 items-center justify-between border-b border-[#e2e4df] bg-white px-5 lg:hidden"><span className="text-sm font-semibold">SEAINT <span className="text-[#286248]">Sales OS</span></span><Link href="/app/campaigns" className="rounded-lg bg-[#286248] px-3 py-2 text-xs font-medium text-white">Find leads</Link></header>
      {children}
    </div>
  </div>;
}

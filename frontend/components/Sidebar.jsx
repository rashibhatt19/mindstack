"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Brain, CalendarDays, ChevronRight, Command, LayoutDashboard, LogOut, Menu, MessageCircle, Settings2, X } from "lucide-react";
import Brand from "./Brand";

const workspaceLinks = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "All memories", href: "/memories", icon: Bookmark },
  { label: "Events & reminders", href: "/events", icon: CalendarDays },
  { label: "AI assistant", href: "/assistant", icon: MessageCircle },
];

function WorkspaceLinks({ pathname, closeMenu }) {
  return (
    <>
      <p className="px-3 pb-2 pt-6 text-[9px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</p>
      {workspaceLinks.map(({ label, href, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} onClick={closeMenu} className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-semibold transition ${active ? "bg-violet-50 text-brand" : "text-slate-500 hover:bg-slate-50 hover:text-ink"}`}>
            <Icon size={16} strokeWidth={active ? 2.3 : 1.8} />
            <span>{label}</span>
            {href === "/assistant" && <span className="ml-auto rounded-full bg-violet-100 px-1.5 py-0.5 text-[9px] text-brand">AI</span>}
          </Link>
        );
      })}
      <p className="px-3 pb-2 pt-7 text-[9px] font-bold uppercase tracking-[.18em] text-slate-400">Personal</p>
      <Link href="/settings" onClick={closeMenu} className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-semibold transition ${pathname === "/settings" ? "bg-violet-50 text-brand" : "text-slate-500 hover:bg-slate-50 hover:text-ink"}`}><Settings2 size={16} /> Settings</Link>
    </>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="fixed left-4 top-4 z-40 grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-ink shadow-sm lg:hidden" aria-label="Open navigation"><Menu size={18} /></button>
      {open && <button aria-label="Close navigation overlay" onClick={closeMenu} className="fixed inset-0 z-40 bg-ink/30 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-slate-200 bg-white px-4 transition-transform duration-200 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-2"><Brand /><button onClick={closeMenu} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 lg:hidden" aria-label="Close navigation"><X size={17} /></button></div>
        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5"><div className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500 text-[10px] font-bold text-white">RB</span><span className="min-w-0 flex-1"><span className="block truncate text-[11px] font-semibold text-ink">Rashi’s space</span><span className="mt-0.5 block text-[9px] text-slate-400">Personal workspace</span></span><ChevronRight size={14} className="text-slate-400" /></div></div>
        <nav className="mt-1 flex-1"><WorkspaceLinks pathname={pathname} closeMenu={closeMenu} /></nav>
        <Link href="/assistant" onClick={closeMenu} className="mb-3 rounded-2xl bg-ink p-3.5 text-white"><span className="flex items-center gap-2 text-[11px] font-semibold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-violet-200"><Brain size={15} /></span>Mindstack AI</span><span className="mt-2 block text-[10px] leading-4 text-slate-300">Find a thought from your memory.</span><span className="mt-2 inline-flex items-center gap-1 text-[9px] font-semibold text-violet-200"><Command size={11} /> Ask anything <ChevronRight size={12} /></span></Link>
        <div className="flex items-center gap-2 border-t border-slate-100 px-2 py-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-amber-100 text-[10px] font-bold text-amber-800">RB</span><span className="min-w-0 flex-1"><span className="block truncate text-[10px] font-semibold text-ink">Rashi Bhatt</span><span className="block truncate text-[9px] text-slate-400">Free plan</span></span><Link href="/login" aria-label="Log out" title="Log out" className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-ink"><LogOut size={15} /></Link></div>
      </aside>
    </>
  );
}

"use client";

import Link from "next/link";
import { Bell, Plus, Sparkles } from "lucide-react";
import Sidebar from "./Sidebar";

export default function WorkspaceLayout({ children, title, subtitle, action, actionHref, onAction }) {
  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <Sidebar />
      <div className="min-h-screen lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 pl-[68px] backdrop-blur sm:px-8 sm:pl-[76px] lg:px-9">
          <div className="min-w-0">
            <p className="hidden text-[10px] font-medium text-slate-400 sm:block">Your space / <span className="text-slate-600">{title}</span></p>
            <h1 className="truncate text-sm font-bold tracking-tight text-ink sm:mt-1 sm:text-[15px]">{title}</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/assistant" className="hidden items-center gap-1.5 rounded-xl bg-violet-50 px-3 py-2 text-[10px] font-semibold text-brand transition hover:bg-violet-100 sm:inline-flex"><Sparkles size={13} /> Ask Mindstack</Link>
            {action && (onAction
              ? <button type="button" onClick={onAction} className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-3 py-2.5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-violet-700 sm:px-4 sm:text-xs"><Plus size={15} />{action}</button>
              : <Link href={actionHref || "/memories"} className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-3 py-2.5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-violet-700 sm:px-4 sm:text-xs"><Plus size={15} />{action}</Link>)}
            <Link href="/events" aria-label="View events and reminders" title="Events and reminders" className="relative grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-brand"><Bell size={16} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" /></Link>
            <span className="hidden h-8 w-8 place-items-center rounded-full bg-amber-100 text-[10px] font-bold text-amber-800 sm:grid">RB</span>
          </div>
        </header>

        <main className="mx-auto max-w-[1240px] px-5 pb-12 pt-7 sm:px-8 sm:pt-9 lg:px-9">
          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-[-.04em] text-ink sm:text-[27px]">{title === "Dashboard" ? "Welcome back, Rashi!" : title}</h2>
            {subtitle && <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:text-sm">{subtitle}</p>}
          </div>
          {children}
        </main>
        <footer className="border-t border-slate-200/70 px-5 py-4 text-center text-[9px] text-slate-400 sm:px-8">A little space for everything you want to remember.</footer>
      </div>
    </div>
  );
}

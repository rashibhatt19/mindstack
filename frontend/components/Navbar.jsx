"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Brand from "./Brand";

const links = [{ label: "Home", href: "/" }, { label: "Features", href: "/#features" }, { label: "About", href: "/#about" }, { label: "Login", href: "/login" }];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl"><div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8"><Brand /><nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">{links.map((item) => <Link key={item.label} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-brand">{item.label}</Link>)}</nav><div className="hidden items-center gap-3 md:flex"><Link href="/signup" className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700">Sign up <ArrowUpRight size={15} /></Link></div><button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-ink md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X size={19} /> : <Menu size={19} />}</button></div>{open && <nav className="border-t border-slate-100 bg-white px-5 py-3 md:hidden" aria-label="Mobile navigation">{links.map((item) => <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-mist">{item.label}</Link>)}<Link href="/signup" onClick={() => setOpen(false)} className="mt-2 block rounded-xl bg-brand px-3 py-3 text-center text-sm font-semibold text-white">Create your account</Link></nav>}</header>;
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Brand from "./Brand";

export default function Footer() {
  return <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between"><div><Brand /><p className="mt-3 max-w-xs text-xs leading-5 text-slate-500">A little space for everything you want to remember.</p></div><nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-slate-500" aria-label="Footer navigation"><Link href="/" className="hover:text-brand">Home</Link><Link href="/#features" className="hover:text-brand">Features</Link><Link href="/dashboard" className="hover:text-brand">Dashboard</Link><Link href="/memories" className="hover:text-brand">Memories</Link><Link href="/assistant" className="hover:text-brand">AI assistant</Link><Link href="/login" className="hover:text-brand">Login</Link></nav><Link href="/signup" className="inline-flex w-fit items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-700">Try Mindstack <ArrowUpRight size={14} /></Link></div><div className="border-t border-slate-100 px-5 py-4 text-center text-[10px] text-slate-400">© 2025 Mindstack · Your Mind, Organized.</div></footer>;
}

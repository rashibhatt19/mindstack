"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Fingerprint, LockKeyhole, Mail, Sparkles, UserRound } from "lucide-react";
import Brand from "./Brand";

export default function AuthForm({ mode = "login" }) {
  const signup = mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (signup && form.get("password") !== form.get("confirmPassword")) {
      setNotice("Those passwords don’t match yet. Please check them and try again.");
      return;
    }
    setNotice(signup
      ? "Your details look good. Account creation isn’t connected in this frontend demo."
      : "Your details look good. Sign in isn’t connected in this frontend demo.");
  }

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[1fr_.88fr]">
      <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-16">
        <Brand />
        <Link href="/" className="mt-10 inline-flex w-fit items-center gap-2 text-xs font-medium text-slate-500 hover:text-brand"><ArrowLeft size={14} /> Back home</Link>
        <div className="mx-auto flex w-full max-w-[410px] flex-1 flex-col justify-center py-12">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-50 text-brand"><Fingerprint size={21} /></span>
          <h1 className="mt-5 text-3xl font-semibold tracking-[-.05em] text-ink">{signup ? "Make space for" : "Welcome back to"}<br /><span className="text-brand">{signup ? "what matters." : "your mind."}</span></h1>
          <p className="mt-2 text-sm text-slate-500">{signup ? "Create a space for the things you want to remember." : "Pick up right where your thoughts left off."}</p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            {signup && <label className="block text-[11px] font-semibold text-slate-700">Full name<span className="relative mt-2 block"><UserRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input name="name" required autoComplete="name" minLength={2} placeholder="Your name" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-xs outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-50" /></span></label>}
            <label className="block text-[11px] font-semibold text-slate-700">Email address<span className="relative mt-2 block"><Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input name="email" required type="email" autoComplete="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-xs outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-50" /></span></label>
            <label className="block text-[11px] font-semibold text-slate-700">Password<span className="relative mt-2 block"><LockKeyhole size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input name="password" required type={showPassword ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} minLength={8} placeholder="At least 8 characters" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-10 text-xs outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-50" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPassword ? <EyeOff size={15} /> : <Eye size={15} />}</button></span></label>
            {signup && <label className="block text-[11px] font-semibold text-slate-700">Confirm password<input name="confirmPassword" required type={showPassword ? "text" : "password"} minLength={8} placeholder="Re-enter your password" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-xs outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-50" /></label>}
            {!signup && <div className="flex justify-end"><button type="button" onClick={() => setNotice("Password recovery isn’t connected in this frontend demo.")} className="text-[10px] font-semibold text-brand hover:text-violet-800">Forgot password?</button></div>}
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-xs font-semibold text-white shadow-md shadow-violet-100 transition hover:bg-violet-700">{signup ? "Create account" : "Log in"} <ArrowRight size={15} /></button>
          </form>

          <button onClick={() => setNotice("Google sign in is a visual placeholder and isn’t connected.")} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"><span className="grid h-5 w-5 place-items-center rounded-full border border-slate-200 text-[10px] font-bold text-blue-600">G</span> Continue with Google</button>
          {notice && <p role="status" className="mt-4 rounded-xl border border-violet-100 bg-violet-50 px-3 py-2.5 text-[10px] leading-5 text-violet-800">{notice}</p>}
          <p className="mt-5 text-center text-xs text-slate-500">{signup ? "Already have an account?" : "New to Mindstack?"} <Link href={signup ? "/login" : "/signup"} className="font-semibold text-brand hover:text-violet-800">{signup ? "Log in" : "Create an account"}</Link></p>
        </div>
        <p className="text-[9px] text-slate-400">By continuing, you agree to keep your thoughts in good company.</p>
      </section>

      <aside className="relative hidden overflow-hidden bg-ink p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 opacity-30"><div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-violet-600 blur-[100px]" /><div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-blue-600 blur-[120px]" /></div>
        <div className="relative"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-violet-200"><Sparkles size={22} /></span><blockquote className="mt-10 max-w-md text-3xl font-medium leading-[1.25] tracking-[-.04em]">“Whatever you don’t want to forget, save it. Whatever you need to remember, find it here.”</blockquote><p className="mt-5 text-sm text-slate-300">A little more headspace, one thought at a time.</p></div>
        <div className="relative rounded-2xl border border-white/10 bg-white/[.06] p-4"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-violet-200">Your mind, organized</p><div className="mt-4 flex items-center gap-2 text-xs text-slate-200"><span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10"><Sparkles size={13} /></span> Keep your thoughts close. Find them in a flash.</div></div>
      </aside>
    </main>
  );
}

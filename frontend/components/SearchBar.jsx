import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange, placeholder = "Search anything in your memory...", className = "" }) {
  return <label className={`flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-400 shadow-sm transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-100 ${className}`}><Search size={17} className="shrink-0" /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="min-w-0 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-slate-400" />{value && <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="grid h-6 w-6 place-items-center rounded-md hover:bg-slate-100"><X size={14} /></button>}</label>;
}

"use client";
import { useEffect, useMemo, useState } from "react";
import { Bookmark, Plus, Search, Sparkles } from "lucide-react";
import WorkspaceLayout from "@/components/WorkspaceLayout";
import SearchBar from "@/components/SearchBar";
import MemoryCard from "@/components/MemoryCard";
import MemoryForm from "@/components/MemoryForm";
import { initialMemories } from "@/data/memories";

const categories = ["All", "Personal", "Work", "Ideas", "Study"];
function savedDate() { return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date()); }

export default function MemoriesPage() {
  const [memories, setMemories] = useState(initialMemories);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  useEffect(() => { if (new URLSearchParams(window.location.search).get("new") === "1") setOpen(true); }, []);
  const filtered = useMemo(() => memories.filter((memory) => (category === "All" || memory.category === category) && `${memory.title} ${memory.description} ${memory.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [memories, category, query]);
  function save(values) { if (editing) setMemories((all) => all.map((item) => item.id === editing.id ? { ...item, ...values } : item)); else setMemories((all) => [{ id: crypto.randomUUID(), ...values, date: `Today, ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`, icon: "sparkles", tone: "violet" }, ...all]); setOpen(false); setEditing(null); }
  function edit(memory) { setEditing(memory); setOpen(true); }
  function close() { setOpen(false); setEditing(null); }
  return <WorkspaceLayout title="My memories" subtitle="The ideas, notes, and details you decided to keep." action="Add memory" onAction={() => { setEditing(null); setOpen(true); }}><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><SearchBar value={query} onChange={setQuery} placeholder="Search titles, notes, or tags..." className="w-full sm:max-w-md" /><div className="flex items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1 shadow-sm scrollbar-none">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-semibold transition ${category === item ? "bg-ink text-white" : "text-slate-500 hover:bg-slate-50 hover:text-ink"}`}>{item}</button>)}</div></div><div className="mb-4 mt-6 flex items-center justify-between"><p className="text-[11px] text-slate-500"><span className="font-semibold text-ink">{filtered.length} {filtered.length === 1 ? "memory" : "memories"}</span> {category === "All" ? "in your collection" : `in ${category}`}</p><span className="inline-flex items-center gap-1.5 text-[10px] text-slate-400"><Search size={12} /> Search stays in this demo session</span></div>{filtered.length ? <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((memory) => <MemoryCard key={memory.id} memory={memory} onEdit={edit} onDelete={(id) => setMemories((all) => all.filter((item) => item.id !== id))} />)}</div> : <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-violet-50 text-brand"><Bookmark size={21} /></span><h2 className="mt-4 text-sm font-semibold text-ink">No memories found</h2><p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">Try another search or category, or save a new thought for later.</p><button onClick={() => { setEditing(null); setOpen(true); }} className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Plus size={14} /> Add a memory</button></div>}<div className="mt-7 flex items-start gap-3 rounded-2xl border border-violet-100 bg-violet-50/70 p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white text-brand"><Sparkles size={15} /></span><p className="text-[10px] leading-5 text-slate-600"><span className="font-semibold text-ink">A note about this demo:</span> New memories, edits, and deletes work in your current browser session. They use local sample data and are not saved to a server.</p></div><MemoryForm open={open} memory={editing} onClose={close} onSave={save} /></WorkspaceLayout>;
}

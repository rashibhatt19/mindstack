import Link from "next/link";

export default function Card({ icon: Icon, eyebrow, title, description, accent = "violet", href = "/signup" }) {
  const styles = { violet: "bg-violet-100 text-violet-700", blue: "bg-sky-100 text-sky-700", amber: "bg-amber-100 text-amber-700", rose: "bg-rose-100 text-rose-700" };
  return <Link href={href} className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-soft"><span className={`grid h-12 w-12 place-items-center rounded-2xl ${styles[accent] || styles.violet}`}><Icon size={21} strokeWidth={1.8} /></span><span className="mt-6 block text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">{eyebrow}</span><span className="mt-2 block text-lg font-semibold tracking-tight text-ink">{title}</span><span className="mt-2 block text-sm leading-6 text-slate-500">{description}</span><span className="mt-5 inline-block text-xs font-semibold text-brand transition group-hover:translate-x-1">Discover more →</span></Link>;
}

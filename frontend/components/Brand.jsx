import Link from "next/link";
import { Brain } from "lucide-react";

export default function Brand({ light = false, compact = false }) {
  return <Link href="/" className={`inline-flex items-center gap-2.5 font-bold tracking-tight ${light ? "text-white" : "text-ink"}`} aria-label="Mindstack home"><span className={`grid h-9 w-9 place-items-center rounded-xl ${light ? "bg-white/15 text-white" : "bg-brand text-white"}`}><Brain size={19} strokeWidth={2.3} /></span>{!compact && <span className="text-[17px]">mindstack<span className={light ? "text-violet-200" : "text-brand"}>.</span></span>}</Link>;
}

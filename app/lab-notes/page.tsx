import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { labNotes } from "@/lib/labContent";

export default function LabNotesPage() {
  return (
    <main className="relative min-h-screen bg-[#06080c] px-5 py-8 text-white md:px-8 md:py-10 xl:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,188,255,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,80,80,0.06),transparent_24%)]" />
      <div className="absolute inset-0 bg-black/72" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/42 md:text-xs">Lab Notes</p>
            <h1 className="mt-2 text-4xl font-semibold md:text-6xl">Experiments, breakdowns, and what the lab learned.</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 md:text-base">
              More structured than thoughts, less polished than portfolio — the open notebook layer where process, failures, and lessons stay visible.
            </p>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-md bg-white/5 px-4 py-2 text-sm text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-white/10 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to lab
          </Link>
        </div>

        <div className="space-y-5">
          {labNotes.map((note) => (
            <article key={note.title} className="bg-[linear-gradient(180deg,rgba(16,21,28,0.82),rgba(9,12,17,0.92))] p-6 shadow-[0_18px_42px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-white/42">
                <span>{note.project}</span>
                <span className="text-white/22">•</span>
                <span>{note.theme}</span>
              </div>
              <h2 className="text-2xl font-semibold">{note.title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/68 md:text-base">{note.body}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

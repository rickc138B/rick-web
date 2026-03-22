import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { thoughtsFeed } from "@/lib/labContent";

export default function ThoughtsPage() {
  return (
    <main className="relative min-h-screen bg-[#06080c] px-5 py-8 text-white md:px-8 md:py-10 xl:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,188,255,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,80,80,0.05),transparent_24%)]" />
      <div className="absolute inset-0 bg-black/76" />

      <div className="relative mx-auto max-w-4xl">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/42 md:text-xs">Thoughts</p>
            <h1 className="mt-2 text-4xl font-semibold md:text-6xl">Raw transmissions from the lab.</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 md:text-base">
              Short-form fragments, observations, and systems thoughts — less formal than lab notes, but still worth keeping on the record.
            </p>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-md bg-white/5 px-4 py-2 text-sm text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-white/10 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to lab
          </Link>
        </div>

        <div className="space-y-5">
          {thoughtsFeed.map((entry) => (
            <article key={entry.title} className="bg-[linear-gradient(180deg,rgba(15,19,25,0.78),rgba(8,11,16,0.88))] p-6 shadow-[0_16px_36px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="mb-3 inline-flex rounded-full bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/46 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                {entry.tag}
              </div>
              <h2 className="text-2xl font-semibold">{entry.title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/68 md:text-base">{entry.body}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

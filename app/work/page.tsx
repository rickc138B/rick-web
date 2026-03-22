import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projectEntries } from "@/lib/labContent";

export default function WorkPage() {
  return (
    <main className="relative min-h-screen bg-[#06080c] px-5 py-8 text-white md:px-8 md:py-10 xl:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,188,255,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,80,80,0.07),transparent_24%)]" />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/42 md:text-xs">Work</p>
            <h1 className="mt-2 text-4xl font-semibold md:text-6xl">Built things worth keeping on the bench.</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68 md:text-base">
              Selected systems, scanners, automations, and lab experiments that survived contact with reality.
            </p>
          </div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-md bg-white/5 px-4 py-2 text-sm text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-white/10 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to lab
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projectEntries.map((project) => (
            <article key={project.slug} className="bg-[linear-gradient(180deg,rgba(16,21,28,0.84),rgba(9,12,17,0.92))] p-6 shadow-[0_20px_48px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">{project.theme}</p>
                  <h2 className="mt-2 text-2xl font-semibold">{project.name}</h2>
                </div>
                <span className="rounded-full bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/48 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  {project.kind}
                </span>
              </div>
              <p className="text-base font-medium text-white/88">{project.oneLiner}</p>
              <p className="mt-4 text-sm leading-7 text-white/68">{project.websiteCopy}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

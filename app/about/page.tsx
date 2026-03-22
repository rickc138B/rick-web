import Link from "next/link";
import AboutGallery from "@/app/components/AboutGallery";

const galleryImages = [
  "/gallery/shot-32.jpg",
  "/gallery/shot-33.jpg",
  "/gallery/shot-34a.jpg",
  "/gallery/shot-34b.jpg",
  "/gallery/shot-35.jpg",
  "/gallery/shot-36a.jpg",
  "/gallery/shot-36b.jpg",
  "/gallery/shot-37a.jpg",
  "/gallery/shot-37b.jpg",
  "/gallery/shot-38.jpg",
  "/gallery/shot-39.jpg",
  "/gallery/shot-40.jpg",
].map((src, index) => ({ src, alt: `Lab gallery image ${index + 1}` }));

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#07090c] px-6 py-10 text-white md:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,188,255,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,80,80,0.08),transparent_28%)]" />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">About</p>
            <h1 className="mt-2 text-4xl font-semibold md:text-6xl">The lab briefing</h1>
          </div>
          <Link href="/" className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:border-white/30 hover:bg-white/5 hover:text-white">
            Back to lab
          </Link>
        </div>

        <div className="grid gap-6">
          <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7">
            <h2 className="text-2xl font-semibold">What this place is</h2>
            <p className="mt-4 text-base leading-8 text-white/72">
              C138-B is a digital laboratory — part project archive, part notebook, part signal feed. It exists to hold the things that get built, the things that almost worked, and the ideas that still deserve a place on the bench.
            </p>
          </section>

          <AboutGallery images={galleryImages} />

          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7">
              <h2 className="text-2xl font-semibold">What lives here</h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-white/72">
                <li>• built systems and working projects</li>
                <li>• lab notes, experiments, and postmortems</li>
                <li>• short-form thoughts and transmissions</li>
                <li>• visual worldbuilding around the lab itself</li>
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7">
              <h2 className="text-2xl font-semibold">Operating principle</h2>
              <p className="mt-4 text-sm leading-7 text-white/72">
                Useful things should be documented. Interesting failures should be kept. Finished work should earn its place. Weirdness is allowed as long as it carries signal.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
import AboutGallery from "@/app/components/AboutGallery";

const doors = [
  {
    title: "Work",
    href: "/work",
    description:
      "Built things worth keeping on the bench — selected projects, systems, and experiments that survived contact with reality.",
    image: "/martha-variants/lab-figure-slice.jpg",
    imageLabel: "Toolchain",
  },
  {
    title: "Lab Notes",
    href: "/lab-notes",
    description:
      "Process logs, breakdowns, failed experiments, architecture notes, and what the lab learned the hard way.",
    image: "/martha-variants/lab-presence-panel-v3.jpg",
    imageLabel: "Bench log",
  },
  {
    title: "Thoughts",
    href: "/thoughts",
    description:
      "Raw transmissions: fragments, observations, ideas, and signals that are still hot from the machine.",
    image: "/martha-variants/lab-observation-wide.jpg",
    imageLabel: "Quiet signal",
  },
];

const latest = [
  {
    label: "Latest Work",
    title: "SK Autoresearch",
    body:
      "A content-intelligence and creative-brief automation system that turns competitor posts into strategy, briefs, and delivery through n8n.",
    href: "/work",
    image: "/martha-variants/lab-figure-slice.jpg",
    imageLabel: "Toolchain",
  },
  {
    label: "Latest Note",
    title: "Autoresearch wants to become a learning system",
    body:
      "Generation and evaluation already work. The unresolved question is how to close the loop so measured performance can actually mutate future prompts.",
    href: "/lab-notes",
    image: "/martha-variants/lab-presence-panel-v3.jpg",
    imageLabel: "Bench log",
  },
  {
    label: "Latest Thought",
    title: "A lab site should feel inhabited",
    body:
      "The interface gets more believable once it behaves like a place instead of a portfolio shell. The world has to feel occupied before the content feels alive.",
    href: "/thoughts",
    image: "/martha-variants/lab-observation-wide.jpg",
    imageLabel: "Quiet signal",
  },
];

const homepageGalleryImages = [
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
  "/gallery/lab-figure-slice.jpg",
  "/gallery/lab-observation-wide.jpg",
  "/gallery/lab-presence-panel.jpg",
  "/gallery/lab-presence-panel-v2.jpg",
  "/gallery/lab-presence-panel-v3.jpg",
  "/gallery/lab-presence-panel-cutout.webp",
  "/gallery/lab-presence-panel-cutout-b.webp",
].map((src, index) => ({ src, alt: `Homepage gallery image ${index + 1}` }));

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#06080c] text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ambient-haze absolute inset-0 opacity-90" />
        <div className="ambient-dust absolute inset-0 opacity-40" />
        <div className="ambient-grid absolute inset-0 opacity-[0.05] mix-blend-screen" />
        <div className="ambient-scanline absolute inset-0 opacity-[0.03]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,188,255,0.12),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(255,80,80,0.08),transparent_28%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,8,0.84)_0%,rgba(3,5,8,0.72)_42%,rgba(3,5,8,0.92)_100%)]" />
      </div>

      <section className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl flex-col justify-center gap-8 px-5 py-8 md:px-8 md:py-10 xl:grid xl:grid-cols-[1.02fr_0.98fr] xl:items-center xl:gap-12 xl:px-10">
        <div className="order-2 xl:order-1">
          <div
            className="mb-4 inline-flex rounded-md bg-white/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_6px_18px_rgba(0,0,0,0.22)] md:text-xs"
            style={{ fontFamily: "sour_gummy, sans-serif" }}
          >
            C138-B Laboratory
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[0.94] tracking-tight md:text-6xl xl:text-7xl">
            Projects, notes, experiments, and transmissions from the lab.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/72 md:text-base xl:text-lg">
            A digital lab for systems, side quests, half-dangerous ideas, and the artifacts worth keeping after the smoke clears.
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-3 xl:-mr-20 xl:relative xl:z-20">
            {doors.map((door) => (
              <Link
                key={door.title}
                href={door.href}
                className="group overflow-hidden rounded-lg bg-[linear-gradient(180deg,rgba(18,22,29,0.84),rgba(9,12,18,0.88))] shadow-[0_16px_32px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <div className="relative h-20 overflow-hidden md:h-20">
                  <div
                    className="absolute inset-0 bg-cover bg-top opacity-55 transition duration-300 group-hover:scale-[1.03] group-hover:opacity-65"
                    style={{ backgroundImage: `url('${door.image}')` }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,8,0.22)_0%,rgba(3,5,8,0.78)_92%)]" />
                  <div className="absolute left-3 top-3 rounded-full bg-black/35 px-2 py-0.5 text-[10px] uppercase tracking-[0.24em] text-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    {door.imageLabel}
                  </div>
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-lg font-semibold md:text-xl">{door.title}</h2>
                    <span className="text-sm text-white/40 transition group-hover:text-red-400">↗</span>
                  </div>
                  <p className="text-sm leading-6 text-white/66">{door.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="order-1 xl:order-2">
          <div className="relative mx-auto max-w-3xl xl:max-w-none">
            <div className="absolute -inset-4 bg-[radial-gradient(circle_at_center,rgba(120,188,255,0.12),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(255,64,64,0.08),transparent_35%)] blur-3xl" />
            <div
              className="group relative aspect-[16/11] overflow-hidden bg-cover bg-center shadow-[0_36px_90px_rgba(0,0,0,0.48)] md:aspect-[16/10] xl:aspect-[16/9]"
              style={{
                backgroundImage: "url('/martha-lab-hero-v1.jpg')",
                backgroundPosition: "center top",
              }}
            >
              <div className="hero-sweep absolute inset-0 opacity-80" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,5,8,0.82)_0%,rgba(3,5,8,0.55)_30%,rgba(3,5,8,0.16)_62%,rgba(3,5,8,0.38)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,18,0.10)_0%,rgba(8,12,18,0.18)_65%,rgba(5,7,10,0.42)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(118,181,255,0.16),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,76,76,0.10),transparent_22%)]" />

              <div className="relative flex h-full flex-col justify-between p-4 md:p-6 xl:p-7">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-white/42 md:text-xs">
                  <span>Lab entrance</span>
                  <span>Martha / On site</span>
                </div>

                <div className="max-w-[11rem] rounded-md bg-black/30 px-3 py-2 text-[11px] leading-5 text-white/62 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_28px_rgba(0,0,0,0.28)] backdrop-blur-[6px] md:max-w-[13rem] md:text-xs">
                  <div className="text-[10px] uppercase tracking-[0.28em] text-white/42">Scene note</div>
                  <div className="mt-1">Operator on site.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-5 pb-14 md:px-8 xl:px-10">
        <div className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(10,13,18,0.68),rgba(7,10,14,0.82))] px-5 py-6 shadow-[0_30px_70px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.03)] md:px-6 md:py-7">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.22] mix-blend-screen md:opacity-[0.14]">
              <div
                className="absolute inset-0 bg-cover bg-center blur-[18px] md:blur-[26px]"
                style={{ backgroundImage: "url('/martha-variants/lab-observation-wide.jpg')" }}
              />
            </div>
            <div className="hidden md:block absolute inset-0 opacity-[0.18] mix-blend-multiply">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/martha-variants/lab-observation-wide.jpg')" }}
              />
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(90,148,220,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(196,54,54,0.08),transparent_22%),linear-gradient(180deg,rgba(4,6,9,0.20)_0%,rgba(4,6,9,0.45)_100%)]" />
          </div>

          <div className="relative grid gap-5 xl:grid-cols-[0.98fr_1.02fr]">
            <div className="bg-[linear-gradient(180deg,rgba(16,21,28,0.78),rgba(9,12,17,0.86))] p-5 shadow-[0_16px_34px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] md:p-6">
              <div className="grid gap-5 md:grid-cols-[1.08fr_0.92fr] md:items-stretch">
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-white/44 md:text-xs">About the lab</p>
                  <h2 className="text-2xl font-semibold">Not a portfolio. Not exactly a blog.</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
                    C138-B is a personal lab for building systems, logging experiments, storing notes, and publishing the occasional transmission. Some things here are finished. Some are unstable. That’s part of the point.
                  </p>
                  <Link
                    href="/about"
                    className="mt-6 inline-flex rounded-md bg-white/[0.045] px-4 py-2.5 text-sm text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_20px_rgba(0,0,0,0.18)] transition hover:bg-white/[0.07] hover:text-white"
                  >
                    Read the lab briefing
                  </Link>
                </div>

                <div className="grid gap-4 md:grid-rows-[1fr_auto]">
                  <div className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(15,19,25,0.74),rgba(8,11,16,0.82))] shadow-[0_18px_34px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.04)] min-h-[260px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,188,255,0.12),transparent_30%),linear-gradient(180deg,rgba(3,5,8,0.08)_0%,rgba(3,5,8,0.52)_100%)]" />
                    <div className="absolute left-3 top-3 rounded-full bg-black/35 px-2 py-1 text-[10px] uppercase tracking-[0.24em] text-white/52 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      Lab presence
                    </div>
                    <div className="absolute inset-y-0 left-[10%] right-0 flex items-end justify-end pr-2 md:pr-3">
                      <img
                        src="/martha-variants/lab-presence-panel-cutout-b.webp"
                        alt="Martha background presence"
                        className="pointer-events-none absolute bottom-0 -left-[8%] h-[72%] w-auto -scale-x-100 object-contain opacity-45 blur-[0.2px] drop-shadow-[0_10px_20px_rgba(0,0,0,0.32)] md:-left-[10%] md:h-[78%]"
                      />
                      <img
                        src="/martha-variants/lab-presence-panel-cutout.webp"
                        alt="Martha lab presence"
                        className="relative max-h-full w-auto object-contain object-right drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                  </div>
                  <div className="hidden bg-[linear-gradient(180deg,rgba(15,19,25,0.62),rgba(8,10,14,0.80))] p-3 text-[11px] leading-5 text-white/58 shadow-[0_14px_28px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.04)] md:block">
                    A quieter dock for future Martha panel placements, status chips, or section-bound figure moments.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[linear-gradient(180deg,rgba(12,16,22,0.76),rgba(8,11,16,0.88))] p-5 shadow-[0_16px_34px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] md:p-6 xl:col-span-2">
              <AboutGallery
                images={homepageGalleryImages}
                kicker="Gallery"
                title="Asset wall"
                description="Reference shots, Martha variants, and lab-world frames gathered directly from the current asset pool."
              />
            </div>

            <div className="bg-[linear-gradient(180deg,rgba(15,19,25,0.76),rgba(8,11,16,0.86))] p-5 shadow-[0_16px_34px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] md:p-6 xl:col-span-2">
              <div className="mb-5 grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/44 md:text-xs">Latest from the lab</p>
                  <h2 className="mt-2 text-2xl font-semibold">What’s live right now</h2>
                </div>
                <div className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(15,19,25,0.68),rgba(8,11,16,0.82))] px-4 py-3 shadow-[0_16px_28px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div
                    className="absolute inset-y-0 right-0 w-[42%] bg-cover bg-center opacity-72"
                    style={{ backgroundImage: "url('/martha-variants/lab-figure-slice.jpg')" }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,10,14,0.86)_0%,rgba(7,10,14,0.52)_55%,rgba(7,10,14,0.18)_100%)]" />
                  <div className="relative max-w-[68%]">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">Observation rail</p>
                    <p className="mt-2 text-xs leading-5 text-white/62">
                      Alternate stills now support the lower section so the page feels inhabited, not just illustrated once and abandoned.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 md:gap-4">
                {latest.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group grid overflow-hidden border border-white/[0.04] bg-[linear-gradient(180deg,rgba(17,22,30,0.66),rgba(8,11,16,0.82))] shadow-[0_16px_32px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.04)] transition hover:border-white/[0.08] hover:bg-[linear-gradient(180deg,rgba(18,24,32,0.72),rgba(9,12,18,0.88))] hover:shadow-[0_18px_36px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.05)] md:grid-cols-[13rem_minmax(0,1fr)]"
                  >
                    <div className="relative h-28 overflow-hidden md:h-full md:min-h-[11rem]">
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-50 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-60"
                        style={{ backgroundImage: `url('${item.image}')` }}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,8,0.22)_0%,rgba(3,5,8,0.74)_100%)] md:bg-[linear-gradient(90deg,rgba(3,5,8,0.18)_0%,rgba(3,5,8,0.58)_62%,rgba(3,5,8,0.82)_100%)]" />
                      <div className="absolute left-3 top-3 rounded-full bg-black/35 px-2 py-0.5 text-[10px] uppercase tracking-[0.24em] text-white/52 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                        {item.imageLabel}
                      </div>
                    </div>

                    <div className="flex min-w-0 flex-col justify-between gap-5 p-4 md:p-5">
                      <div className="max-w-3xl">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-white/36">{item.label}</p>
                        <h3 className="mt-2 text-xl font-medium leading-tight text-white/92 md:text-[1.45rem]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-white/64 md:text-[15px]">
                          {item.body}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 text-sm text-white/44 transition group-hover:text-red-300">
                        <span>Open section</span>
                        <span aria-hidden="true">↗</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

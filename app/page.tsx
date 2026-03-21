import Link from "next/link";

const doors = [
  {
    title: "Work",
    href: "/work",
    description:
      "Built things worth keeping on the bench — selected projects, systems, and experiments that survived contact with reality.",
  },
  {
    title: "Lab Notes",
    href: "/lab-notes",
    description:
      "Process logs, breakdowns, failed experiments, architecture notes, and what the lab learned the hard way.",
  },
  {
    title: "Thoughts",
    href: "/thoughts",
    description:
      "Raw transmissions: fragments, observations, ideas, and signals that are still hot from the machine.",
  },
];

const latest = [
  {
    label: "Latest Work",
    title: "Workbench is being rebuilt",
    body: "Project cards and case studies will live here once the lab layout is stable.",
    href: "/work",
  },
  {
    label: "Latest Note",
    title: "Lab notes are coming online",
    body: "This section will hold breakdowns, experiments, and postmortems — more structure than thoughts, less polish than portfolio.",
    href: "/lab-notes",
  },
  {
    label: "Latest Thought",
    title: "Signals are already archived",
    body: "The thoughts page is the most alive part of the site right now — the closest thing to live transmissions from the lab.",
    href: "/thoughts",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#07090c] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,188,255,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,80,80,0.10),transparent_30%)]" />
      <div className="absolute inset-0 bg-black/55" />

      <section className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8 md:px-10 xl:grid xl:grid-cols-[1.08fr_0.92fr] xl:items-center xl:gap-14 xl:py-10">
        <div className="order-1 xl:order-2">
          <div className="relative mx-auto max-w-2xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0f14]/80 p-2.5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:rounded-[2rem] sm:p-3">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_30%,transparent_70%,rgba(255,0,0,0.08))]" />
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] border border-white/10 bg-cover bg-[center_top] sm:aspect-[5/6] md:aspect-[16/11] md:rounded-[1.5rem] xl:aspect-[16/9]"
              style={{ backgroundImage: "url('/martha-lab-hero-v1.jpg')" }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,6,9,0.18)_0%,rgba(4,6,9,0.12)_28%,rgba(4,6,9,0.18)_56%,rgba(4,6,9,0.72)_100%)] md:bg-[linear-gradient(90deg,rgba(4,6,9,0.82)_0%,rgba(4,6,9,0.46)_32%,rgba(4,6,9,0.08)_72%,rgba(4,6,9,0.30)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(118,181,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,76,76,0.10),transparent_24%)]" />
              <div className="relative flex h-full flex-col justify-between p-4 sm:p-5 md:p-7">
                <div className="flex items-start justify-between gap-3 text-[9px] uppercase tracking-[0.24em] text-white/55 sm:text-[10px] md:text-xs md:tracking-[0.28em]">
                  <span className="max-w-[11rem] sm:max-w-none">Homepage hero candidate</span>
                  <span className="text-right">Martha / Lab Scene</span>
                </div>

                <div className="space-y-3 md:max-w-sm md:space-y-4">
                  <div className="inline-flex w-fit rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-white/60 backdrop-blur-sm sm:text-xs">
                    Lab entrance
                  </div>
                  <div className="max-w-[15rem] rounded-2xl border border-white/10 bg-black/28 p-3.5 backdrop-blur-sm sm:max-w-[17rem] md:bg-black/35 md:p-4">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/45">Scene note</p>
                    <p className="mt-2 text-sm leading-5 text-white/76 sm:text-[15px] sm:leading-6">
                      Martha stays visible on mobile now — this pass keeps the atmosphere, but moves the commentary into a smaller bottom card instead of parking a big block over the image.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="order-2 xl:order-1">
          <div
            className="mb-3 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-white/70 sm:mb-4 sm:text-xs sm:tracking-[0.28em]"
            style={{ fontFamily: "sour_gummy, sans-serif" }}
          >
            C138-B Laboratory
          </div>

          <h1 className="max-w-3xl text-[2.6rem] font-semibold leading-[0.94] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
            Projects, notes, experiments, and transmissions from the lab.
          </h1>

          <p className="mt-4 max-w-2xl text-[15px] leading-6 text-white/75 sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
            A digital lab for systems, side quests, half-dangerous ideas, and the artifacts worth keeping after the smoke clears.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/12"
            >
              Enter the workbench
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
            >
              Read the briefing
            </Link>
          </div>

          <div className="mt-7 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3">
            {doors.map((door) => (
              <Link
                key={door.title}
                href={door.href}
                className="group rounded-2xl border border-white/12 bg-white/[0.03] p-4 transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] sm:p-5"
              >
                <div className="mb-2.5 flex items-center justify-between sm:mb-3">
                  <h2 className="text-lg font-semibold sm:text-xl">{door.title}</h2>
                  <span className="text-sm text-white/45 transition group-hover:text-red-400">↗</span>
                </div>
                <p className="text-sm leading-6 text-white/70">{door.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-4 px-4 pb-10 sm:px-6 sm:pb-12 md:px-10 xl:grid-cols-[0.95fr_1.05fr] xl:gap-6">
        <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 sm:rounded-[1.75rem] sm:p-7">
          <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-white/45 sm:text-xs sm:tracking-[0.28em]">About the lab</p>
          <h2 className="text-xl font-semibold sm:text-2xl">Not a portfolio. Not exactly a blog.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/72 sm:mt-4 sm:text-base sm:leading-7">
            C138-B is a personal lab for building systems, logging experiments, storing notes, and publishing the occasional transmission. Some things here are finished. Some are unstable. That’s part of the point.
          </p>
          <Link
            href="/about"
            className="mt-5 inline-flex rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:bg-white/5 hover:text-white sm:mt-6"
          >
            Read the lab briefing
          </Link>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 sm:rounded-[1.75rem] sm:p-7">
          <div className="mb-4 flex items-center justify-between sm:mb-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 sm:text-xs sm:tracking-[0.28em]">Latest from the lab</p>
              <h2 className="mt-2 text-xl font-semibold sm:text-2xl">What’s live right now</h2>
            </div>
          </div>
          <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
            {latest.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-white/25 hover:bg-black/30 sm:p-5"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/40 sm:text-xs sm:tracking-[0.24em]">{item.label}</p>
                <h3 className="mt-2.5 text-base font-medium sm:mt-3 sm:text-lg">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-white/65 sm:mt-3">{item.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

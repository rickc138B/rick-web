import Link from "next/link";

const doors = [
  {
    title: "Work",
    href: "/work",
    description: "Built things worth keeping on the bench — selected projects, systems, and experiments that survived contact with reality.",
  },
  {
    title: "Lab Notes",
    href: "/lab-notes",
    description: "Process logs, breakdowns, failed experiments, architecture notes, and what the lab learned the hard way.",
  },
  {
    title: "Thoughts",
    href: "/thoughts",
    description: "Raw transmissions: fragments, observations, ideas, and signals that are still hot from the machine.",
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

      <section className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col justify-center gap-10 px-6 py-10 md:px-10 xl:grid xl:grid-cols-[1.1fr_0.9fr] xl:items-center xl:gap-14">
        <div className="order-2 xl:order-1">
          <div
            className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-white/70"
            style={{ fontFamily: "sour_gummy, sans-serif" }}
          >
            C138-B Laboratory
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[0.92] tracking-tight md:text-7xl">
            Projects, notes, experiments, and transmissions from the lab.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
            A digital lab for systems, side quests, half-dangerous ideas, and the artifacts worth keeping after the smoke clears.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {doors.map((door) => (
              <Link
                key={door.title}
                href={door.href}
                className="group rounded-2xl border border-white/12 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-xl font-semibold">{door.title}</h2>
                  <span className="text-sm text-white/45 transition group-hover:text-red-400">↗</span>
                </div>
                <p className="text-sm leading-6 text-white/70">{door.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="order-1 xl:order-2">
          <div className="relative mx-auto max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0f14]/80 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_30%,transparent_70%,rgba(255,0,0,0.08))]" />
            <div className="relative aspect-[4/5] rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(121,184,255,0.25),transparent_30%),linear-gradient(180deg,#10141b_0%,#090b0f_100%)] p-6">
              <div className="flex h-full flex-col justify-between rounded-[1.1rem] border border-dashed border-white/10 bg-black/20 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/45">
                  <span>Scene Placeholder</span>
                  <span>Martha / Lab</span>
                </div>
                <div className="space-y-4">
                  <div className="h-3 w-24 rounded-full bg-white/10" />
                  <div className="grid grid-cols-[1fr_0.9fr] gap-4">
                    <div className="space-y-3">
                      <div className="h-24 rounded-2xl border border-white/8 bg-white/5" />
                      <div className="h-16 rounded-2xl border border-white/8 bg-white/5" />
                      <div className="h-10 w-2/3 rounded-xl border border-white/8 bg-white/5" />
                    </div>
                    <div className="relative flex items-end justify-center rounded-[1.5rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent)] px-4 pt-8">
                      <div className="absolute left-4 top-4 h-8 w-20 rounded-full border border-red-400/20 bg-red-500/10" />
                      <div className="flex h-full w-full items-end justify-center">
                        <div className="relative h-[78%] w-[70%] rounded-t-[8rem] border border-white/10 bg-white/5">
                          <div className="absolute left-1/2 top-[12%] h-16 w-16 -translate-x-1/2 rounded-full border border-white/10 bg-white/10" />
                          <div className="absolute inset-x-[16%] bottom-0 h-[62%] rounded-t-[3rem] border border-white/10 bg-white/[0.04]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="max-w-sm text-sm leading-6 text-white/58">
                  Placeholder scene for Martha standing in the middle of a cluttered lab — monitors, tools, notes, and low-level chaos. Swap with final character art later.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-6 px-6 pb-12 md:px-10 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7">
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-white/45">About the lab</p>
          <h2 className="text-2xl font-semibold">Not a portfolio. Not exactly a blog.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72 md:text-base">
            C138-B is a personal lab for building systems, logging experiments, storing notes, and publishing the occasional transmission. Some things here are finished. Some are unstable. That’s part of the point.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:bg-white/5 hover:text-white"
          >
            Read the lab briefing
          </Link>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-white/45">Latest from the lab</p>
              <h2 className="mt-2 text-2xl font-semibold">What’s live right now</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {latest.map((item) => (
              <Link key={item.label} href={item.href} className="rounded-2xl border border-white/10 bg-black/20 p-5 transition hover:border-white/25 hover:bg-black/30">
                <p className="text-xs uppercase tracking-[0.24em] text-white/40">{item.label}</p>
                <h3 className="mt-3 text-lg font-medium">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{item.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
